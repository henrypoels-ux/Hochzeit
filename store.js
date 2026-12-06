// Datenhaltung: Supabase (geteilt, mit Login) oder Demo (localStorage)
const cfg = window.HZ_CONFIG || {};
const LS_ITEMS = "hz_items_v1";
const LS_NAME = "hz_demo_name";

function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16);
  });
}

export const Store = {
  mode: (cfg.supabaseUrl && cfg.supabaseAnonKey) ? "supabase" : "demo",
  client: null,
  items: [],
  user: null,          // { name, email }
  onChange: () => {},

  async init() {
    if (this.mode === "supabase") {
      const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      this.client = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      const { data } = await this.client.auth.getSession();
      if (!data.session) return "login";
      return await this._afterLogin(data.session);
    }
    const name = localStorage.getItem(LS_NAME);
    if (!name) return "pickname";
    this.user = { name, email: "" };
    this.items = JSON.parse(localStorage.getItem(LS_ITEMS) || "[]");
    return "ok";
  },

  async _afterLogin(session) {
    const email = session.user.email;
    const { data: m, error } = await this.client.from("members").select("name").eq("email", email).maybeSingle();
    let name = m?.name;
    if (!name) {
      // E-Mail-Groß/Kleinschreibung tolerieren
      const { data: all } = await this.client.from("members").select("email,name");
      name = (all || []).find(r => r.email.toLowerCase() === email.toLowerCase())?.name;
    }
    if (!name) return "noaccess";
    this.user = { name, email };
    await this.reload();
    this.client.channel("items-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "items" }, p => {
        if (p.eventType === "DELETE") this.items = this.items.filter(i => i.id !== p.old.id);
        else {
          const idx = this.items.findIndex(i => i.id === p.new.id);
          if (idx >= 0) this.items[idx] = p.new; else this.items.push(p.new);
        }
        this.onChange(true);
      }).subscribe();
    return "ok";
  },

  async reload() {
    const { data, error } = await this.client.from("items").select("*").order("created_at").limit(10000);
    if (error) throw error;
    this.items = data;
  },

  async login(email, password) {
    if (password) {
      const { error } = await this.client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      location.reload();
    } else {
      const { error } = await this.client.auth.signInWithOtp({
        email, options: { emailRedirectTo: location.origin + location.pathname, shouldCreateUser: true }
      });
      if (error) throw error;
      return "sent";
    }
  },

  async logout() {
    if (this.mode === "supabase") await this.client.auth.signOut();
    else localStorage.removeItem(LS_NAME);
    location.reload();
  },

  setDemoName(name) { localStorage.setItem(LS_NAME, name); },

  _persistDemo() { localStorage.setItem(LS_ITEMS, JSON.stringify(this.items)); },

  get(id) { return this.items.find(i => i.id === id); },

  list(kind, chapter) {
    return this.items.filter(i => i.kind === kind && (chapter == null || i.chapter === chapter));
  },

  async save(item) {
    const now = new Date().toISOString();
    const row = { id: item.id || uuid(), kind: item.kind, chapter: item.chapter, data: item.data || {} };
    if (this.mode === "supabase") {
      const { data, error } = await this.client.from("items").upsert(row).select().single();
      if (error) throw error;
      const idx = this.items.findIndex(i => i.id === data.id);
      if (idx >= 0) this.items[idx] = data; else this.items.push(data);
      return data;
    }
    const existing = this.get(row.id);
    const full = existing
      ? { ...existing, ...row, updated_at: now, updated_by: this.user.name }
      : { ...row, created_at: now, created_by: this.user.name, updated_at: now, updated_by: this.user.name };
    if (existing) Object.assign(existing, full); else this.items.push(full);
    this._persistDemo();
    return full;
  },

  async saveMany(items) {
    if (this.mode === "supabase") {
      const rows = items.map(i => ({ id: i.id || uuid(), kind: i.kind, chapter: i.chapter, data: i.data || {} }));
      for (let k = 0; k < rows.length; k += 200) {
        const { data, error } = await this.client.from("items").insert(rows.slice(k, k + 200)).select();
        if (error) throw error;
        for (const d of data) if (!this.get(d.id)) this.items.push(d);
      }
      return;
    }
    for (const i of items) await this.save(i);
  },

  async remove(id) {
    if (this.mode === "supabase") {
      const { error } = await this.client.from("items").delete().eq("id", id);
      if (error) throw error;
    }
    this.items = this.items.filter(i => i.id !== id);
    if (this.mode === "demo") this._persistDemo();
  },

  async upload(file, chapter) {
    const safe = file.name.replace(/[^\w.\-]+/g, "_");
    const path = `${chapter}/${uuid()}-${safe}`;
    if (this.mode === "supabase") {
      const { error } = await this.client.storage.from("dokumente").upload(path, file, { contentType: file.type });
      if (error) throw error;
    } else {
      if (file.size > 1.5 * 1024 * 1024) throw new Error("Im Demo-Modus max. 1,5 MB pro Datei");
      const dataUrl = await new Promise((res, rej) => {
        const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file);
      });
      try { localStorage.setItem("hz_file_" + path, dataUrl); }
      catch { throw new Error("Browser-Speicher voll (Demo-Modus)"); }
    }
    return { path, name: file.name, size: file.size, type: file.type };
  },

  async fileUrl(path) {
    if (this.mode === "supabase") {
      const { data, error } = await this.client.storage.from("dokumente").createSignedUrl(path, 3600);
      if (error) throw error;
      return data.signedUrl;
    }
    return localStorage.getItem("hz_file_" + path);
  },

  async removeFile(path) {
    if (this.mode === "supabase") await this.client.storage.from("dokumente").remove([path]);
    else localStorage.removeItem("hz_file_" + path);
  }
};
