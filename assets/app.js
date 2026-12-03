'use strict';
/* ---------- utilities ---------- */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const el = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
const extOf = n => (n.lastIndexOf('.') > 0 ? n.slice(n.lastIndexOf('.') + 1).toLowerCase() : '');
const kindOf = n => { const e = extOf(n); return (e === 'md' || e === 'markdown') ? 'md' : e === 'json' ? 'json' : e === 'txt' ? 'txt' : null; };
const LS = {
  get(k, d) { try { const v = localStorage.getItem('snack.' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('snack.' + k, JSON.stringify(v)); } catch {} }
};
const P = d => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const ICON = {
  menu: P('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  chev: P('<path d="m9 18 6-6-6-6"/>'),
  folder: P('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  folderOpen: P('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v1"/><path d="M3 7v10a2 2 0 0 0 2 2h12.5a2 2 0 0 0 1.9-1.4L21.5 12a1.5 1.5 0 0 0-1.4-2H7.3a2 2 0 0 0-1.9 1.4L3 19"/>'),
  md: P('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
  json: P('<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1"/>'),
  filePlus: P('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14h6"/>'),
  folderPlus: P('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10v6M9 13h6"/>'),
  dots: P('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),
  sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
  moon: P('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),
  download: P('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),
  upload: P('<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>'),
  pdf: P('<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6z"/>'),
  wrap: P('<path d="M3 6h18M3 12h15a3 3 0 0 1 0 6h-4M3 18h7"/><path d="m16 16-2 2 2 2"/>'),
  format: P('<path d="M4 6h16M8 12h12M8 18h12M4 12h.01M4 18h.01"/>'),
  minify: P('<path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/>'),
  code: P('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
  split: P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/>'),
  eye: P('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  drive: P('<path d="M22 12H2M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/><path d="M6 16h.01M10 16h.01"/>'),
  browser: P('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>'),
  archive: P('<path d="M3 4h18v4H3zM5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>'),
  trash: P('<path d="M3 6h18M8 6V4h8v2M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14"/>'),
  edit: P('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  copy: P('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>'),
  move: P('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M10 13h6M13 10l3 3-3 3"/>'),
  open: P('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'),
  lock: P('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  info: P('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>'),
  palette: P('<path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.7-.9 1.4-1.9-.3-1 .4-2.1 1.5-2.1H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="14.5" cy="7" r="1"/>'),
  check: P('<path d="M5 12l5 5 9-10"/>'),
  auto: P('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>'),
  globe: P('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>'),
  txt: P('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 12h6M9 15h6M9 18h4"/>'),
  refresh: P('<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>'),
};
$$('[data-icon]').forEach(e => { e.insertAdjacentHTML('afterbegin', ICON[e.dataset.icon] || ''); });

/* ---------- IndexedDB ---------- */
const dbp = new Promise((res, rej) => {
  try {
    const r = indexedDB.open('snack-db', 1);
    r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('nodes', { keyPath: 'id' }); d.createObjectStore('kv'); };
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  } catch (e) { rej(e); }
});
dbp.catch(() => {});
function idbReq(store, mode, fn) {
  return dbp.then(db => new Promise((res, rej) => {
    const t = db.transaction(store, mode);
    const req = fn(t.objectStore(store));
    t.oncomplete = () => res(req ? req.result : undefined);
    t.onerror = t.onabort = () => rej(t.error);
  }));
}
const kv = {
  get: k => idbReq('kv', 'readonly', s => s.get(k)),
  set: (k, v) => idbReq('kv', 'readwrite', s => s.put(v, k)),
  del: k => idbReq('kv', 'readwrite', s => s.delete(k)),
};

/* ---------- state ---------- */
const S = {
  nodes: new Map(), be: null, cur: null, sel: null, kind: null,
  view: LS.get('view', 'split'), wrap: LS.get('wrap', true),
  expanded: new Set(LS.get('expanded', [])), dirty: false, drag: null,
  split: LS.get('split', 50), jsonOpen: new Map(),
};
const ed = $('#editor'), prev = $('#preview'), gutter = $('#gutter'), tree = $('#tree'), main = $('#main');
let saveTimer, previewTimer;

const kids = pid => [...S.nodes.values()].filter(n => n.parent === pid).sort((a, b) =>
  (a.type === b.type ? 0 : a.type === 'folder' ? -1 : 1) || a.name.localeCompare(b.name, LANG, { numeric: true, sensitivity: 'base' }));
const pathOf = id => { const p = []; let n = S.nodes.get(id); while (n) { p.unshift(n.name); n = S.nodes.get(n.parent); } return p.join('/'); };
const isDesc = (id, anc) => { let n = S.nodes.get(id); while (n) { if (n.id === anc) return true; n = S.nodes.get(n.parent); } return false; };
function checkName(pid, name, exceptId) {
  name = String(name).trim();
  if (!name) throw new Error(t('err.emptyName'));
  if (/[\/\\:*?"<>|]/.test(name)) throw new Error(t('err.badChars'));
  if (kids(pid).some(n => n.id !== exceptId && n.name.toLowerCase() === name.toLowerCase())) throw new Error(t('err.exists', { name }));
  return name;
}
function uniqueName(pid, name) {
  const taken = new Set(kids(pid).map(n => n.name.toLowerCase()));
  if (!taken.has(name.toLowerCase())) return name;
  const i = name.lastIndexOf('.'); const base = i > 0 ? name.slice(0, i) : name, ext = i > 0 ? name.slice(i) : '';
  for (let k = 2; ; k++) { const c = `${base} (${k})${ext}`; if (!taken.has(c.toLowerCase())) return c; }
}

/* ---------- backends ---------- */
class LocalBackend {
  constructor() { this.kind = 'local'; this.label = 'browser'; this.mem = false; }
  async load() {
    let list = [];
    try { list = await idbReq('nodes', 'readonly', s => s.getAll()); }
    catch { this.mem = true; toast(t('err.noStorage'), 'error'); }
    S.nodes = new Map(list.map(n => [n.id, n]));
    if (!list.length) {
      let seeded = false;
      try { seeded = await kv.get('seeded'); } catch {}
      if (!seeded) { await seed(this); kv.set('seeded', true).catch(() => {}); }
    }
  }
  put(n) { if (this.mem) return Promise.resolve(); const { handle, ...rest } = n; return idbReq('nodes', 'readwrite', s => s.put(rest)); }
  async read(id) { return S.nodes.get(id).content ?? ''; }
  async write(id, content) { const n = S.nodes.get(id); if (!n) return; n.content = content; n.updated = Date.now(); await this.put(n); }
  async createFile(pid, name, content = '') { const n = { id: uid(), type: 'file', name, parent: pid, content, updated: Date.now() }; S.nodes.set(n.id, n); await this.put(n); return n.id; }
  async createFolder(pid, name) { const n = { id: uid(), type: 'folder', name, parent: pid }; S.nodes.set(n.id, n); await this.put(n); return n.id; }
  async rename(id, name) { const n = S.nodes.get(id); n.name = name; await this.put(n); return id; }
  async move(id, pid) { const n = S.nodes.get(id); n.parent = pid; await this.put(n); return id; }
  async remove(id) {
    const ids = []; const walk = i => { ids.push(i); kids(i).forEach(k => walk(k.id)); }; walk(id);
    ids.forEach(i => S.nodes.delete(i));
    if (!this.mem) await idbReq('nodes', 'readwrite', s => { ids.forEach(i => s.delete(i)); });
  }
}

class FsBackend {
  constructor(root) { this.kind = 'fs'; this.root = root; this.label = root.name; this.q = new Map(); this.mod = new Map(); }
  dir(pid) { return pid === null ? this.root : S.nodes.get(pid).handle; }
  idFor(pid, name) { return (pid === null ? '' : pid + '/') + name; }
  async load() {
    const map = new Map();
    const walk = async (dh, pid) => {
      for await (const [name, h] of dh.entries()) {
        if (name.startsWith('.') || name === 'node_modules') continue;
        const id = this.idFor(pid, name);
        if (h.kind === 'directory') { map.set(id, { id, type: 'folder', name, parent: pid, handle: h }); await walk(h, id); }
        else if (kindOf(name)) map.set(id, { id, type: 'file', name, parent: pid, handle: h });
      }
    };
    await walk(this.root, null);
    S.nodes = map;
  }
  async read(id) { const f = await S.nodes.get(id).handle.getFile(); this.mod.set(id, f.lastModified); return f.text(); }
  write(id, content) {
    const n = S.nodes.get(id);
    const p = (this.q.get(id) || Promise.resolve()).then(async () => { const w = await n.handle.createWritable(); await w.write(content); await w.close(); this.mod.set(id, (await n.handle.getFile()).lastModified); });
    this.q.set(id, p.catch(() => {}));
    return p;
  }
  async exists(dh, name) {
    try { await dh.getFileHandle(name); return true; } catch {}
    try { await dh.getDirectoryHandle(name); return true; } catch {}
    return false;
  }
  async createFile(pid, name, content = '') {
    const dh = this.dir(pid);
    if (await this.exists(dh, name)) throw new Error(t('err.exists', { name }));
    const h = await dh.getFileHandle(name, { create: true });
    const w = await h.createWritable(); await w.write(content); await w.close();
    await this.load(); return this.idFor(pid, name);
  }
  async createFolder(pid, name) {
    const dh = this.dir(pid);
    if (await this.exists(dh, name)) throw new Error(t('err.exists', { name }));
    await dh.getDirectoryHandle(name, { create: true });
    await this.load(); return this.idFor(pid, name);
  }
  async remove(id) { const n = S.nodes.get(id); await this.dir(n.parent).removeEntry(n.name, { recursive: true }); await this.load(); }
  async copy(h, dst, name) {
    if (h.kind === 'file') {
      const f = await h.getFile(); const nh = await dst.getFileHandle(name, { create: true });
      const w = await nh.createWritable(); await w.write(await f.arrayBuffer()); await w.close();
    } else {
      const nd = await dst.getDirectoryHandle(name, { create: true });
      for await (const [cn, ch] of h.entries()) await this.copy(ch, nd, cn);
    }
  }
  async relocate(id, pid, name) {
    const n = S.nodes.get(id); const dst = this.dir(pid);
    const caseOnly = pid === n.parent && name.toLowerCase() === n.name.toLowerCase();
    if (!caseOnly && await this.exists(dst, name)) throw new Error(t('err.existsDest', { name }));
    let moved = false;
    if (typeof n.handle.move === 'function') {
      try { if (pid === n.parent) await n.handle.move(name); else await n.handle.move(dst, name); moved = true; } catch {}
    }
    if (!moved) {
      if (caseOnly) throw new Error(t('err.caseRename'));
      await this.copy(n.handle, dst, name);
      await this.dir(n.parent).removeEntry(n.name, { recursive: true });
    }
    await this.load(); return this.idFor(pid, name);
  }
  rename(id, name) { return this.relocate(id, S.nodes.get(id).parent, name); }
  move(id, pid) { return this.relocate(id, pid, S.nodes.get(id).name); }
}

/* ---------- seed content (textos em i18n.js) ---------- */
async function seed(be) {
  const sd = SEED[LANG];
  await be.createFile(null, sd.welcomeName, sd.welcome);
  const ex = await be.createFolder(null, sd.examples);
  await be.createFile(ex, sd.notesName, sd.notes);
  await be.createFile(ex, sd.configName, sd.config);
  S.expanded.add(ex); saveExpanded();
}

/* ---------- saving ---------- */
function setSave(state) {
  const e = $('#saveState');
  e.className = state; S.saveState = state;
  e.textContent = t({ saved: S.be?.kind === 'fs' ? 'save.savedDisk' : 'save.saved', saving: 'save.saving', dirty: 'save.dirty', error: 'save.error' }[state]);
}
async function flush() {
  clearTimeout(saveTimer);
  if (!S.dirty || !S.cur) return;
  const id = S.cur, content = ed.value;
  S.dirty = false; setSave('saving');
  try { await S.be.write(id, content); if (!S.dirty) setSave('saved'); }
  catch (e) { S.dirty = true; setSave('error'); toast(t('err.save', { msg: e.message }), 'error'); }
}
function onEdit() {
  if (!S.cur) return;
  S.dirty = true; setSave('dirty');
  clearTimeout(saveTimer); saveTimer = setTimeout(flush, 800);
  clearTimeout(previewTimer); previewTimer = setTimeout(() => { renderPreview(); updateCounts(); }, S.kind === 'json' ? 250 : 120);
  updateGutter();
}
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
addEventListener('pagehide', () => flush());
addEventListener('beforeunload', e => { if (S.dirty) { flush(); e.preventDefault(); e.returnValue = ''; } });

/* ---------- tree ---------- */
const saveExpanded = () => LS.set('expanded', [...S.expanded]);
function expandTo(id) { let n = S.nodes.get(S.nodes.get(id)?.parent); while (n) { S.expanded.add(n.id); n = S.nodes.get(n.parent); } saveExpanded(); }
function toggleFolder(id) { S.expanded.has(id) ? S.expanded.delete(id) : S.expanded.add(id); saveExpanded(); }
function renderTree() {
  tree.innerHTML = '';
  if (!S.nodes.size) { tree.innerHTML = `<div class="tree-empty">${t('tree.empty')}</div>`; return; }
  const frag = document.createDocumentFragment();
  const walk = (pid, depth) => {
    for (const n of kids(pid)) {
      const row = el('div', 'row' + (n.id === S.cur ? ' active' : '') + (n.id === S.sel && n.id !== S.cur ? ' sel' : ''));
      row.dataset.id = n.id; row.draggable = true; row.tabIndex = 0; row.setAttribute('role', 'treeitem');
      row.style.paddingLeft = (8 + depth * 14) + 'px';
      const open = S.expanded.has(n.id);
      if (n.type === 'folder') row.setAttribute('aria-expanded', open);
      row.innerHTML = (n.type === 'folder'
        ? `<span class="caret ${open ? 'open' : ''}">${ICON.chev}</span><span class="t-folder">${open ? ICON.folderOpen : ICON.folder}</span>`
        : `<span class="caret"></span>${{ json: '<span class="t-json">' + ICON.json + '</span>', txt: '<span class="t-txt">' + ICON.txt + '</span>' }[kindOf(n.name)] || '<span class="t-md">' + ICON.md + '</span>'}`)
        + `<span class="name"></span><button class="row-more" tabindex="-1" title="${t('actions')}" aria-label="${t('actions')}">${ICON.dots}</button>`;
      row.querySelector('.name').textContent = n.name;
      row.title = n.name;
      frag.append(row);
      if (n.type === 'folder' && open) walk(n.id, depth + 1);
    }
  };
  walk(null, 0);
  tree.append(frag);
}
function targetFolder() {
  const n = S.nodes.get(S.sel) || S.nodes.get(S.cur);
  if (!n) return null;
  return n.type === 'folder' ? n.id : n.parent;
}

/* ---------- opening & rendering ---------- */
const lastKey = () => S.be.kind === 'fs' ? 'last:fs:' + S.be.label : 'last:local';
async function openFile(id, force) {
  if (S.cur === id && !force) return;
  await flush();
  const n = S.nodes.get(id);
  if (!n || n.type !== 'file') return;
  let text;
  try { text = await S.be.read(id); } catch (e) { toast(t('err.open', { msg: e.message }), 'error'); return; }
  S.cur = id; S.sel = id; S.kind = kindOf(n.name); S.jsonOpen = new Map();
  ed.value = text; ed.scrollTop = 0; ed.setSelectionRange(0, 0);
  $('#previewPane').scrollTop = 0;
  LS.set(lastKey(), id);
  expandTo(id); updateChrome(); renderTree(); renderPreview(); updateGutter(); updateCounts(); updatePos(); setSave('saved');
  if (innerWidth < 760) setSidebar(false);
}
function showEmpty() {
  S.cur = null; S.kind = null; ed.value = ''; prev.innerHTML = '';
  updateChrome(); renderTree();
}
function updateChrome() {
  const n = S.cur && S.nodes.get(S.cur);
  document.body.classList.toggle('no-file', !n);
  document.body.dataset.kind = n ? S.kind : '';
  $('#curPath').textContent = n ? pathOf(n.id) : '';
  $('#stMode').textContent = n ? t('kind.' + S.kind) : '';
  if (!n) { $('#stPos').textContent = ''; $('#stCount').textContent = ''; }
  $('#wsName').textContent = S.be.kind === 'fs' ? S.be.label : t('ws.browser');
  $('#wsIcon').innerHTML = S.be.kind === 'fs' ? ICON.drive : ICON.browser;
  $('#stStore').textContent = S.be.kind === 'fs' ? t('store.fs', { name: S.be.label }) : t(S.be.mem ? 'store.mem' : 'store.browser');
  $('#localWhere').textContent = S.be.kind === 'fs' ? t('where.fs', { name: S.be.label }) : t(S.be.mem ? 'where.mem' : 'where.browser');
  document.title = n ? `${n.name} · Snack` : 'Snack';
}

function mdToHtml(src) {
  if (!window.marked || !window.DOMPurify) return `<p class="muted">${t('err.libs')}</p><pre>` + esc(src) + '</pre>';
  const html = DOMPurify.sanitize(marked.parse(src, { gfm: true }));
  const tmp = el('div'); tmp.innerHTML = html;
  if (window.hljs) tmp.querySelectorAll('pre code').forEach(c => { try { hljs.highlightElement(c); } catch {} });
  tmp.querySelectorAll('a[href]').forEach(a => { if (!a.getAttribute('href').startsWith('#')) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } });
  tmp.querySelectorAll('li > input[type=checkbox]').forEach(c => c.removeAttribute('disabled'));
  return tmp.innerHTML;
}
function renderPreview() {
  if (!S.cur || S.view === 'code') return;
  const src = ed.value;
  if (S.kind === 'md') { prev.className = 'md'; prev.innerHTML = mdToHtml(src); }
  else if (S.kind === 'txt') { prev.className = 'md txtview'; prev.textContent = src; }
  else { prev.className = 'jsonview'; renderJson(src); }
}
function describeJsonErr(e, src) {
  const m = e.message; const pos = /position (\d+)/.exec(m);
  if (pos) { const p = +pos[1]; const b = src.slice(0, p); return `${m} (${t('json.lineCol', { l: b.split('\n').length, c: p - b.lastIndexOf('\n') })})`; }
  return m;
}
function renderJson(src) {
  prev.innerHTML = '';
  if (!src.trim()) { prev.innerHTML = `<p class="muted">${t('json.emptyFile')}</p>`; return; }
  let v;
  try { v = JSON.parse(src); } catch (e) {
    const box = el('div', 'json-error'); box.innerHTML = `<strong>${t('json.invalid')}</strong>${esc(describeJsonErr(e, src))}`; prev.append(box); return;
  }
  prev.append(jsonNode(null, v, 0, '$', false));
}
function jsonNode(key, v, depth, path, isIdx) {
  const keyHtml = key === null ? '' : (isIdx ? `<span class="ji">${key}</span><span class="jp">: </span>` : `<span class="jk">${esc(JSON.stringify(key))}</span><span class="jp">: </span>`);
  if (v === null || typeof v !== 'object') {
    const row = el('div', 'jrow');
    const val = v === null ? '<span class="jnull">null</span>'
      : typeof v === 'string' ? `<span class="js">${esc(JSON.stringify(v))}</span>`
      : typeof v === 'number' ? `<span class="jn">${v}</span>`
      : `<span class="jbool">${v}</span>`;
    row.innerHTML = keyHtml + val; return row;
  }
  const arr = Array.isArray(v); const entries = arr ? v.map((x, i) => [i, x]) : Object.entries(v);
  const d = el('details');
  d.open = S.jsonOpen.has(path) ? S.jsonOpen.get(path) : depth < 3;
  d.addEventListener('toggle', () => S.jsonOpen.set(path, d.open));
  const s = el('summary');
  const n = entries.length;
  s.innerHTML = keyHtml + `<span class="jb" data-close="${arr ? ']' : '}'}">${arr ? '[' : '{'}</span><span class="jcount">${t(arr ? 'json.items' : 'json.keys', { n })}</span>`;
  d.append(s);
  const body = el('div', 'jchildren');
  entries.forEach(([k, x]) => body.append(jsonNode(k, x, depth + 1, path + '/' + k, arr)));
  d.append(body);
  const close = el('div', 'jclose'); close.textContent = arr ? ']' : '}'; d.append(close);
  return d;
}

/* toggle checkbox in preview -> source */
prev.addEventListener('click', e => {
  const cb = e.target.closest('input[type=checkbox]');
  if (!cb || S.kind !== 'md') return;
  e.preventDefault();
  const idx = $$('#preview li > input[type=checkbox]').indexOf(cb);
  if (idx < 0) return;
  const lines = ed.value.split('\n'); let count = -1, fence = false, offset = 0;
  for (const line of lines) {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence;
    const m = !fence && /^(\s*(?:[-*+]|\d+[.)])\s+\[)( |x|X)(\])/.exec(line);
    if (m && ++count === idx) {
      const at = offset + m[1].length;
      ed.focus(); ed.setSelectionRange(at, at + 1); insert(m[2] === ' ' ? 'x' : ' ');
      return;
    }
    offset += line.length + 1;
  }
});

/* ---------- editor helpers ---------- */
function insert(text) {
  ed.focus(); let ok = false;
  try { ok = text === '' ? document.execCommand('delete') : document.execCommand('insertText', false, text); } catch {}
  if (!ok) { ed.setRangeText(text, ed.selectionStart, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); }
}
function wrapSel(l, r = l) {
  const s = ed.selectionStart, e = ed.selectionEnd, sel = ed.value.slice(s, e);
  if (s >= l.length && ed.value.slice(s - l.length, s) === l && ed.value.slice(e, e + r.length) === r) {
    ed.setSelectionRange(s - l.length, e + r.length); insert(sel); ed.setSelectionRange(s - l.length, e - l.length); return;
  }
  insert(l + sel + r); ed.setSelectionRange(s + l.length, s + l.length + sel.length);
}
function updateGutter() {
  if (S.wrap) { gutter.hidden = true; return; }
  gutter.hidden = false;
  const n = ed.value.split('\n').length;
  if (n !== gutter._n) { let s = ''; for (let i = 1; i <= n; i++) s += i + '\n'; gutter.textContent = s; gutter._n = n; }
  gutter.scrollTop = ed.scrollTop;
}
function updatePos() {
  if (!S.cur) return;
  const s = ed.selectionStart, b = ed.value.slice(0, s);
  const sel = ed.selectionEnd - s;
  $('#stPos').textContent = t('pos', { l: b.split('\n').length, c: s - b.lastIndexOf('\n') }) + (sel ? t('pos.selected', { n: sel }) : '');
}
function updateCounts() {
  if (!S.cur) return;
  const v = ed.value;
  if (S.kind !== 'json') {
    const w = (v.match(/\S+/g) || []).length;
    $('#stCount').textContent = t('count.md', { n: w, c: v.length });
  } else {
    let ok = true; try { if (v.trim()) JSON.parse(v); } catch { ok = false; }
    $('#stCount').innerHTML = ok ? `<span class="ok">● ${t('json.valid')}</span>` : `<span class="bad">● ${t('json.invalid')}</span>`;
  }
}
ed.addEventListener('input', onEdit);
['keyup', 'click', 'select'].forEach(ev => ed.addEventListener(ev, updatePos));
ed.addEventListener('scroll', () => {
  gutter.scrollTop = ed.scrollTop;
  if (S.view === 'split' && S.kind !== 'json') {
    const pp = $('#previewPane'); const r = ed.scrollTop / Math.max(1, ed.scrollHeight - ed.clientHeight);
    pp.scrollTop = r * (pp.scrollHeight - pp.clientHeight);
  }
});
ed.addEventListener('keydown', e => {
  if (e.isComposing) return;
  const mod = e.ctrlKey || e.metaKey;
  if (e.key === 'Tab') {
    e.preventDefault();
    const s = ed.selectionStart, en = ed.selectionEnd, v = ed.value;
    const ls = v.lastIndexOf('\n', s - 1) + 1;
    if (e.shiftKey || (s !== en && v.slice(s, en).includes('\n'))) {
      const block = v.slice(ls, en);
      const nb = e.shiftKey ? block.replace(/^( {1,2}|\t)/gm, '') : block.replace(/^/gm, '  ');
      ed.setSelectionRange(ls, en); insert(nb); ed.setSelectionRange(ls, ls + nb.length);
    } else insert('  ');
    return;
  }
  if (e.key === 'Enter' && !e.shiftKey && !mod && !e.altKey) {
    const s = ed.selectionStart, v = ed.value, ls = v.lastIndexOf('\n', s - 1) + 1, line = v.slice(ls, s);
    let m, ins = null;
    if (S.kind === 'md' && (m = /^(\s*)([-*+]|\d+[.)])(\s+)(\[[ xX]\]\s+)?(.*)$/.exec(line))) {
      if (!m[5].trim() && ed.selectionEnd === s) { e.preventDefault(); ed.setSelectionRange(ls, s); insert(''); return; }
      let mk = m[2]; if (/\d/.test(mk)) mk = (parseInt(mk, 10) + 1) + mk.slice(-1);
      ins = '\n' + m[1] + mk + m[3] + (m[4] ? '[ ] ' : '');
    } else {
      const ind = /^[ \t]*/.exec(line)[0];
      if (S.kind === 'json' && /[\[{]\s*$/.test(line)) {
        ins = '\n' + ind + '  ';
        const after = v.slice(ed.selectionEnd);
        if (/^\s*[\]}]/.test(after) && !after.startsWith('\n')) { e.preventDefault(); insert(ins + '\n' + ind); const p = ls + line.length + ins.length; ed.setSelectionRange(p, p); return; }
      } else if (ind) ins = '\n' + ind;
    }
    if (ins !== null) { e.preventDefault(); insert(ins); }
    return;
  }
  if (mod && S.kind === 'md' && !e.shiftKey && !e.altKey) {
    if (e.key.toLowerCase() === 'b') { e.preventDefault(); wrapSel('**'); }
    else if (e.key.toLowerCase() === 'i') { e.preventDefault(); wrapSel('*'); }
  }
});

/* ---------- operations ---------- */
async function guard(fn) { try { return await fn(); } catch (e) { console.error(e); toast(e.message || String(e), 'error'); } }
function remap(oldId, newId) {
  if (oldId === newId) return;
  const fix = x => x === oldId ? newId : (typeof x === 'string' && x.startsWith(oldId + '/')) ? newId + x.slice(oldId.length) : x;
  S.cur = fix(S.cur); S.sel = fix(S.sel);
  S.expanded = new Set([...S.expanded].map(fix)); saveExpanded();
  if (S.cur) LS.set(lastKey(), S.cur);
}
async function newFile(pid = targetFolder(), type) {
  const r = await ask({
    title: t('newFile'), value: t('dlg.untitled'), type: type || LS.get('lastType', 'md'), okText: t('dlg.create'), selectAll: true,
    validate: (v, ty) => { let name = v.trim(); if (!kindOf(name)) name += '.' + ty; return checkName(pid, name); }
  });
  if (!r) return;
  LS.set('lastType', r.type);
  const name = r.value; const base = name.replace(/\.[^.]+$/, '');
  const content = { json: '{\n  \n}\n', txt: '' }[kindOf(name)] ?? `# ${base}\n\n`;
  const id = await S.be.createFile(pid, name, content);
  if (pid) S.expanded.add(pid); saveExpanded();
  await openFile(id);
  const p = kindOf(name) === 'json' ? 4 : content.length;
  ed.focus(); ed.setSelectionRange(p, p); updatePos();
}
async function newFolder(pid = targetFolder()) {
  const r = await ask({ title: t('newFolder'), value: t('newFolder'), okText: t('dlg.create'), selectAll: true, validate: v => checkName(pid, v) });
  if (!r) return;
  const id = await S.be.createFolder(pid, r.value);
  if (pid) S.expanded.add(pid);
  S.expanded.add(id); saveExpanded(); S.sel = id; renderTree();
}
async function renameNode(id) {
  const n = S.nodes.get(id);
  const r = await ask({
    title: t(n.type === 'folder' ? 'dlg.renameFolder' : 'dlg.renameFile'), value: n.name, okText: t('rename'), selectBase: n.type === 'file',
    validate: v => { const name = checkName(n.parent, v, id); if (n.type === 'file' && !kindOf(name)) throw new Error(t('err.ext')); return name; }
  });
  if (!r || r.value === n.name) return;
  await flush();
  const newId = await S.be.rename(id, r.value);
  remap(id, newId);
  if (S.cur && S.nodes.get(S.cur)) { S.kind = kindOf(S.nodes.get(S.cur).name); }
  renderTree(); updateChrome(); renderPreview(); updateCounts();
}
async function moveNode(id, pid) {
  const n = S.nodes.get(id);
  if (!n || n.parent === pid) return;
  if (pid !== null && (pid === id || isDesc(pid, id))) { toast(t('err.moveInto'), 'error'); return; }
  checkName(pid, n.name);
  await flush();
  const newId = await S.be.move(id, pid);
  remap(id, newId);
  if (pid) { S.expanded.add(pid); saveExpanded(); }
  renderTree(); updateChrome();
}
async function moveDialog(id) {
  const n = S.nodes.get(id);
  const opts = [{ value: '', label: t('move.root') }];
  const walk = (pid, depth) => kids(pid).forEach(k => {
    if (k.type !== 'folder' || k.id === id) return;
    opts.push({ value: k.id, label: '  '.repeat(depth + 1) + k.name }); walk(k.id, depth + 1);
  });
  walk(null, 0);
  const r = await ask({ title: t('move.title', { name: n.name }), msg: t('move.msg'), noInput: true, options: opts, selected: n.parent ?? '', okText: t('move') });
  if (!r) return;
  await moveNode(id, r.select === '' ? null : r.select);
}
async function deleteNode(id) {
  const n = S.nodes.get(id);
  const r = await ask({
    title: t('delete'), okText: t('delete'), danger: true, noInput: true,
    msg: t(n.type === 'folder' ? 'del.folder' : 'del.file', { name: n.name })
  });
  if (!r) return;
  const affects = S.cur && (S.cur === id || isDesc(S.cur, id));
  if (affects) { clearTimeout(saveTimer); S.dirty = false; }
  else await flush();
  await S.be.remove(id);
  if (S.sel === id || (S.sel && !S.nodes.has(S.sel))) S.sel = null;
  if (affects) showEmpty(); else renderTree();
}
async function duplicateNode(id) {
  const n = S.nodes.get(id); await flush();
  const content = await S.be.read(id);
  const i = n.name.lastIndexOf('.');
  const name = uniqueName(n.parent, n.name.slice(0, i) + t('copySuffix') + n.name.slice(i));
  const nid = await S.be.createFile(n.parent, name, content);
  await openFile(nid);
}
function downloadBlob(blob, name) {
  const a = el('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
async function downloadNode(id = S.cur) {
  const n = S.nodes.get(id); if (!n) return;
  if (n.type === 'folder') return downloadZip(id);
  const content = id === S.cur ? ed.value : await S.be.read(id);
  downloadBlob(new Blob([content], { type: { json: 'application/json', txt: 'text/plain' }[kindOf(n.name)] || 'text/markdown' }), n.name);
}
async function downloadZip(rootId = null) {
  if (!window.JSZip) { toast(t('err.zipLib'), 'error'); return; }
  await flush();
  const zip = new JSZip(); let count = 0;
  const walk = async (pid, folder) => {
    for (const k of kids(pid)) {
      if (k.type === 'folder') await walk(k.id, folder.folder(k.name));
      else { folder.file(k.name, k.id === S.cur ? ed.value : await S.be.read(k.id)); count++; }
    }
  };
  await walk(rootId, zip);
  if (!count) { toast(t('zip.none')); return; }
  const blob = await zip.generateAsync({ type: 'blob' });
  const name = rootId ? S.nodes.get(rootId).name : (S.be.kind === 'fs' ? S.be.label : 'snack-workspace');
  downloadBlob(blob, name + '.zip');
}
async function importFiles(files, pid = targetFolder()) {
  let last = null, skipped = 0;
  for (const f of files) {
    if (!kindOf(f.name)) { skipped++; continue; }
    last = await S.be.createFile(pid, uniqueName(pid, f.name), await f.text());
  }
  if (pid) { S.expanded.add(pid); saveExpanded(); }
  renderTree();
  if (skipped) toast(t('import.skipped', { n: skipped }));
  if (last) await openFile(last);
}

/* ---------- PDF ---------- */
const PRINT_CSS = `@page{margin:16mm 18mm}
html,body{height:auto!important;background:#fff!important}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
pre{white-space:pre-wrap;word-break:break-word;overflow:visible!important}
pre,blockquote,table,img,tr{break-inside:avoid}
h1,h2,h3,h4,h5,h6{break-after:avoid}
.md table{display:table}
.md a{color:inherit}`;
async function exportPdf() {
  if (S.kind === 'json' || !S.cur) return;
  await flush();
  const n = S.nodes.get(S.cur);
  const title = n.name.replace(/\.(md|markdown|txt)$/i, '');
  const f = el('iframe'); f.setAttribute('aria-hidden', 'true');
  f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';
  document.body.append(f);
  const d = f.contentDocument;
  d.open();
  d.write(`<!doctype html><html lang="${document.documentElement.lang}" data-theme="papel"><head><meta charset="utf-8"><title>${esc(title)}</title><link rel="stylesheet" href="${esc(new URL('assets/styles.css', document.baseURI).href)}"><style>${PRINT_CSS}</style></head><body class="print"><article class="${S.kind === 'txt' ? 'md txtview' : 'md'}">${S.kind === 'txt' ? esc(ed.value) : mdToHtml(ed.value)}</article></body></html>`);
  d.close();
  await Promise.race([
    Promise.all([
      new Promise(r => { const l = d.querySelector('link'); if (l.sheet) r(); else l.onload = l.onerror = r; }),
      ...[...d.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))
    ]),
    new Promise(r => setTimeout(r, 3000))
  ]);
  const old = document.title; document.title = title;
  const done = () => { document.title = old; setTimeout(() => f.remove(), 300); };
  f.contentWindow.addEventListener('afterprint', done);
  setTimeout(() => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(done, 60000); }, 50);
}

/* ---------- JSON tools ---------- */
function reformatJson(space) {
  try {
    const v = JSON.parse(ed.value);
    const out = JSON.stringify(v, null, space) + (space ? '\n' : '');
    if (out === ed.value) return;
    ed.focus(); ed.setSelectionRange(0, ed.value.length); insert(out); ed.setSelectionRange(0, 0); ed.scrollTop = 0;
  } catch (e) { toast(t('err.jsonInvalid', { msg: describeJsonErr(e, ed.value) }), 'error'); }
}

/* ---------- disk folder ---------- */
const supportsFS = 'showDirectoryPicker' in window;
async function switchBackend(be) {
  await flush();
  S.be = be; S.cur = null; S.sel = null;
  await be.load();
  be.kind === 'fs' ? startSync() : stopSync();
  updateChrome(); renderTree();
  const last = LS.get(lastKey(), null);
  if (last && S.nodes.has(last)) await openFile(last, true);
  else { const first = [...S.nodes.values()].find(n => n.type === 'file' && n.parent === null) || [...S.nodes.values()].find(n => n.type === 'file'); first ? await openFile(first.id, true) : showEmpty(); }
}
/* ---------- computer folder + sync ---------- */
const DEFAULT_FOLDER = 'snack-editor-offline';
async function showFolderDlg() {
  const d = $('#folderDlg');
  $('#folderOpts').hidden = !supportsFS; $('#folderUnsupported').hidden = supportsFS;
  let n = 0;
  if (S.be.kind === 'local') n = [...S.nodes.values()].filter(x => x.type === 'file').length;
  else { try { n = (await idbReq('nodes', 'readonly', s => s.getAll())).filter(x => x.type === 'file').length; } catch {} }
  $('#folderCopyRow').hidden = !n;
  $('#folderCopyLbl').textContent = t('folder.copy', { n });
  $('#folderCopy').checked = true;
  if (!d.open) d.showModal();
}
async function pickFolder(create) {
  let h;
  try { h = await window.showDirectoryPicker({ id: create ? 'snack-parent' : 'snack-folder', mode: 'readwrite', startIn: 'documents' }); }
  catch (e) { if (e.name === 'AbortError') return; throw e; }
  if (create && h.name !== DEFAULT_FOLDER) h = await h.getDirectoryHandle(DEFAULT_FOLDER, { create: true });
  const copy = !$('#folderCopyRow').hidden && $('#folderCopy').checked;
  $('#folderDlg').close();
  await connectFolder(h, copy);
}
async function connectFolder(h, copy) {
  const ok = !h.queryPermission || await h.queryPermission({ mode: 'readwrite' }) === 'granted' || await h.requestPermission({ mode: 'readwrite' }) === 'granted';
  if (!ok) { toast(t('folder.permission'), 'error'); return; }
  await flush();
  if (copy) {
    let list = [];
    if (S.be.kind === 'local') list = [...S.nodes.values()];
    else { try { list = await idbReq('nodes', 'readonly', s => s.getAll()); } catch {} }
    const n = await copyNodesToFolder(list, h);
    if (n) toast(t('folder.copied', { n }));
  }
  await switchBackend(new FsBackend(h));
  kv.set('dirHandle', h).catch(() => {}); LS.set('mode', 'fs');
  $('#fsBanner').hidden = true;
  toast(t('fs.editing', { name: h.name }));
}
/* copia arquivos do navegador para a pasta, sem sobrescrever o que já existe */
async function copyNodesToFolder(list, root) {
  const byId = new Map(list.map(n => [n.id, n]));
  const dirs = new Map([[null, root]]);
  const dirOf = async pid => {
    if (dirs.has(pid)) return dirs.get(pid);
    const n = byId.get(pid); if (!n) return root;
    const d = await (await dirOf(n.parent)).getDirectoryHandle(n.name, { create: true });
    dirs.set(pid, d); return d;
  };
  let count = 0;
  for (const n of list) {
    if (n.type !== 'file') continue;
    const d = await dirOf(n.parent);
    try { await d.getFileHandle(n.name); continue; } catch {}
    const fh = await d.getFileHandle(n.name, { create: true });
    const w = await fh.createWritable(); await w.write(n.content || ''); await w.close();
    count++;
  }
  return count;
}
/* sincroniza: relê a pasta a cada poucos segundos e quando a janela volta ao foco */
let syncTimer = null;
function startSync() { stopSync(); syncTimer = setInterval(() => { if (document.visibilityState === 'visible') syncFromDisk(); }, 3000); }
function stopSync() { clearInterval(syncTimer); syncTimer = null; }
addEventListener('focus', () => syncFromDisk());
const treeSig = () => [...S.nodes.keys()].sort().join('\n');
async function syncFromDisk(manual) {
  if (S.be?.kind !== 'fs' || S.syncing) return;
  S.syncing = true;
  const be = S.be;
  try {
    const before = treeSig();
    await be.load();
    if (S.be !== be) return;
    let changed = treeSig() !== before;
    if (S.cur && !S.nodes.has(S.cur)) {
      clearTimeout(saveTimer); S.dirty = false; showEmpty(); toast(t('sync.removed')); changed = false;
    } else if (S.cur && !S.dirty) {
      const id = S.cur, f = await S.nodes.get(id).handle.getFile();
      if (be.mod.get(id) !== f.lastModified) {
        const text = await f.text(); be.mod.set(id, f.lastModified);
        if (S.cur === id && !S.dirty && text !== ed.value) {
          const a1 = ed.selectionStart, a2 = ed.selectionEnd, sc = ed.scrollTop;
          ed.value = text; ed.setSelectionRange(Math.min(a1, text.length), Math.min(a2, text.length)); ed.scrollTop = sc;
          renderPreview(); updateCounts(); updateGutter(); updatePos();
        }
      }
    }
    if (changed) renderTree();
    if (manual) toast(t('sync.done'));
  } catch (e) {
    if (e.name === 'NotAllowedError' || e.name === 'NotFoundError') { stopSync(); toast(t('folder.lost'), 'error'); }
    else if (manual) toast(e.message, 'error');
  } finally { S.syncing = false; }
}
async function useLocal() { LS.set('mode', 'local'); await switchBackend(new LocalBackend()); checkSavedDir(); }
async function checkSavedDir() {
  const b = $('#fsBanner'); b.hidden = true;
  if (!supportsFS || S.be.kind === 'fs') return;
  let h; try { h = await kv.get('dirHandle'); } catch {}
  if (!h) return;
  if (LS.get('mode') === 'fs') {
    try { if (await h.queryPermission({ mode: 'readwrite' }) === 'granted') { await switchBackend(new FsBackend(h)); return; } } catch {}
  }
  b.innerHTML = `<div>${t('banner.folder')} <b></b></div><div class="acts"><button class="btn primary" id="reconn">${t('banner.reopen')}</button><button class="btn" id="forget">${t('banner.forget')}</button></div>`;
  b.querySelector('b').textContent = h.name;
  b.hidden = false;
  b.querySelector('#reconn').onclick = () => guard(async () => {
    if (await h.requestPermission({ mode: 'readwrite' }) !== 'granted') return;
    LS.set('mode', 'fs'); b.hidden = true; await switchBackend(new FsBackend(h));
  });
  b.querySelector('#forget').onclick = () => { kv.del('dirHandle').catch(() => {}); LS.set('mode', 'local'); b.hidden = true; };
}

/* ---------- menus, dialogs, toasts ---------- */
function toast(msg, type) {
  const t = el('div', 'toast-item ' + (type || '')); t.textContent = msg; $('#toast').append(t);
  setTimeout(() => t.classList.add('out'), type === 'error' ? 4500 : 2600);
  setTimeout(() => t.remove(), type === 'error' ? 4900 : 3000);
}
const ctx = $('#ctx');
function openMenu(items, x, y) {
  ctx.innerHTML = '';
  const add = (it, box) => {
    if (it === '-') { box.append(el('div', 'sep')); return; }
    if (it.header) { const h = el('div', 'menu-h'); h.textContent = it.header; box.append(h); return; }
    if (it.columns) { const g = el('div', 'menu-cols'); it.columns.forEach(col => { const c = el('div', 'menu-col'); col.forEach(x => add(x, c)); g.append(c); }); box.append(g); return; }
    const b = el('button', (it.danger ? 'danger' : '') + (it.checked ? ' checked' : '')); b.setAttribute('role', it.checked !== undefined ? 'menuitemradio' : 'menuitem');
    if (it.checked !== undefined) b.setAttribute('aria-checked', !!it.checked);
    const lead = it.swatch ? `<span class="swatch" style="background:${it.swatch[0]}"><i style="background:${it.swatch[1]}"></i><i style="background:${it.swatch[2]}"></i></span>` : (ICON[it.icon] || '<svg class="i"></svg>');
    b.innerHTML = lead + '<span class="m-label"></span>' + (it.checked ? ICON.check : '');
    b.querySelector('.m-label').textContent = it.label;
    if (it.disabled) b.disabled = true;
    b.onclick = () => { closeMenu(); guard(it.run); };
    box.append(b);
  };
  items.forEach(it => add(it, ctx));
  ctx.classList.toggle('menu-themes', !!items.themes);
  ctx.style.left = '0px'; ctx.style.top = '0px'; ctx.hidden = false;
  const r = ctx.getBoundingClientRect();
  ctx.style.left = Math.max(8, Math.min(x, innerWidth - r.width - 8)) + 'px';
  ctx.style.top = Math.max(8, Math.min(y, innerHeight - r.height - 8)) + 'px';
  (ctx.querySelector('button.checked') || ctx.querySelector('button:not(:disabled)'))?.focus();
}
function closeMenu() { ctx.hidden = true; }
document.addEventListener('pointerdown', e => { if (!ctx.hidden && !ctx.contains(e.target)) closeMenu(); }, true);
addEventListener('resize', closeMenu);
function nodeMenu(n) {
  if (!n) return [
    { label: t('newFile'), icon: 'filePlus', run: () => newFile(null) },
    { label: t('newFolder'), icon: 'folderPlus', run: () => newFolder(null) },
  ];
  if (n.type === 'folder') return [
    { label: t('menu.newFileHere'), icon: 'filePlus', run: () => newFile(n.id) },
    { label: t('menu.newFolderHere'), icon: 'folderPlus', run: () => newFolder(n.id) },
    '-',
    { label: t('rename'), icon: 'edit', run: () => renameNode(n.id) },
    { label: t('menu.moveTo'), icon: 'move', run: () => moveDialog(n.id) },
    { label: t('menu.downloadFolder'), icon: 'archive', run: () => downloadZip(n.id) },
    '-',
    { label: t('delete'), icon: 'trash', danger: true, run: () => deleteNode(n.id) },
  ];
  return [
    { label: t('menu.open'), icon: 'open', run: () => openFile(n.id) },
    { label: t('rename'), icon: 'edit', run: () => renameNode(n.id) },
    { label: t('menu.duplicate'), icon: 'copy', run: () => duplicateNode(n.id) },
    { label: t('menu.moveTo'), icon: 'move', run: () => moveDialog(n.id) },
    { label: t('download'), icon: 'download', run: () => downloadNode(n.id) },
    '-',
    { label: t('delete'), icon: 'trash', danger: true, run: () => deleteNode(n.id) },
  ];
}
function moreMenu() {
  const items = [
    { label: t('where'), icon: 'lock', run: showInfo },
    '-',
    { label: t('menu.importFiles'), icon: 'upload', run: () => $('#fileInput').click() },
    { label: t('menu.downloadAll'), icon: 'archive', run: () => downloadZip(null) },
    '-',
  ];
  if (S.be.kind === 'fs') {
    items.push({ label: t('menu.syncNow'), icon: 'refresh', run: async () => { await flush(); await syncFromDisk(true); } });
    items.push({ label: t('menu.changeFolder'), icon: 'drive', run: showFolderDlg });
    items.push({ label: t('menu.backBrowser'), icon: 'browser', run: useLocal });
  } else {
    items.push({ label: t('menu.useFolder'), icon: 'drive', run: showFolderDlg });
  }
  return items;
}

const dlg = $('#dlg');
function ask(o) {
  return new Promise(resolve => {
    const ac = new AbortController(); const sig = { signal: ac.signal };
    const inp = $('#dlgInput'), err = $('#dlgErr'), suf = $('#dlgSuffix'), typeSeg = $('#dlgType'), sel = $('#dlgSelect');
    let type = o.type, done = false;
    $('#dlgTitle').textContent = o.title;
    $('#dlgMsg').textContent = o.msg || ''; $('#dlgMsg').hidden = !o.msg;
    $('#dlgRow').hidden = !!o.noInput;
    $('#dlgSelRow').hidden = !o.options;
    if (o.options) { sel.innerHTML = ''; o.options.forEach(op => { const e = el('option'); e.value = op.value; e.textContent = op.label; sel.append(e); }); sel.value = o.selected ?? ''; }
    typeSeg.hidden = !o.type;
    inp.value = o.value || ''; err.textContent = '';
    const okBtn = $('#dlgOk'); okBtn.textContent = o.okText || 'OK'; okBtn.className = 'btn ' + (o.danger ? 'danger' : 'primary');
    const sync = () => {
      typeSeg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === type));
      suf.textContent = o.type && !kindOf(inp.value.trim()) ? '.' + type : '';
    };
    sync();
    const finish = val => { if (done) return; done = true; ac.abort(); if (dlg.open) dlg.close(); resolve(val); };
    const ok = () => {
      try { const value = o.validate ? o.validate(inp.value, type) : inp.value; finish({ value, type, select: sel.value }); }
      catch (e) { err.textContent = e.message; inp.focus(); }
    };
    typeSeg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { type = b.dataset.t; sync(); inp.focus(); } }, sig);
    inp.addEventListener('input', () => { err.textContent = ''; sync(); }, sig);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ok(); } }, sig);
    okBtn.addEventListener('click', ok, sig);
    $('#dlgCancel').addEventListener('click', () => finish(null), sig);
    dlg.addEventListener('close', () => finish(null), sig);
    dlg.showModal();
    if (!o.noInput) {
      inp.focus();
      if (o.selectBase) { const i = inp.value.lastIndexOf('.'); inp.setSelectionRange(0, i > 0 ? i : inp.value.length); }
      else inp.select();
    } else if (o.options) sel.focus(); else okBtn.focus();
  });
}

function showInfo() {
  const d = $('#info');
  if (!d.open) d.showModal();
  $('#infoOk').focus();
}
$('#infoOk').onclick = () => $('#info').close();
$('#info').addEventListener('close', () => LS.set('infoSeen', true));
$('#localBadge').onclick = showInfo;
$('#infoFolder').onclick = () => { $('#info').close(); guard(showFolderDlg); };
$('#folderCancel').onclick = () => $('#folderDlg').close();
$('#folderCreate').onclick = () => guard(() => pickFolder(true));
$('#folderOpen').onclick = () => guard(() => pickFolder(false));

/* ---------- view / theme / layout ---------- */
const THEMES = [{"id": "biscoito", "dark": false, "sw": ["#fbfaf7", "#d4622a", "#22201c"]}, {"id": "papel", "dark": false, "sw": ["#ffffff", "#2563eb", "#1b1f24"]}, {"id": "menta", "dark": false, "sw": ["#f4faf6", "#11845b", "#15291e"]}, {"id": "lavanda", "dark": false, "sw": ["#f8f6fc", "#7048e8", "#221b33"]}, {"id": "areia", "dark": false, "sw": ["#f7f1e6", "#b8641f", "#3b3127"]}, {"id": "solarized-light", "dark": false, "sw": ["#fdf6e3", "#268bd2", "#073642"]}, {"id": "gruvbox-light", "dark": false, "sw": ["#fbf1c7", "#af3a03", "#3c3836"]}, {"id": "catppuccin-latte", "dark": false, "sw": ["#eff1f5", "#8839ef", "#4c4f69"]}, {"id": "chocolate", "dark": true, "sw": ["#151413", "#ec7a3f", "#ece8e1"]}, {"id": "grafite", "dark": true, "sw": ["#17191c", "#5b9cff", "#e6e8eb"]}, {"id": "meia-noite", "dark": true, "sw": ["#0d1424", "#38bdf8", "#e3e9f5"]}, {"id": "floresta", "dark": true, "sw": ["#121a16", "#4fd18b", "#e2ede6"]}, {"id": "ameixa", "dark": true, "sw": ["#1a1422", "#c084fc", "#eee6f5"]}, {"id": "solarized-dark", "dark": true, "sw": ["#002b36", "#268bd2", "#e3dcc8"]}, {"id": "dracula", "dark": true, "sw": ["#282a36", "#bd93f9", "#f8f8f2"]}, {"id": "nord", "dark": true, "sw": ["#2e3440", "#88c0d0", "#eceff4"]}, {"id": "gruvbox-dark", "dark": true, "sw": ["#282828", "#fe8019", "#ebdbb2"]}, {"id": "monokai", "dark": true, "sw": ["#272822", "#a6e22e", "#f8f8f2"]}, {"id": "one-dark", "dark": true, "sw": ["#282c34", "#61afef", "#dcdfe4"]}, {"id": "catppuccin-mocha", "dark": true, "sw": ["#1e1e2e", "#cba6f7", "#cdd6f4"]}, {"id": "tokyo-night", "dark": true, "sw": ["#1a1b26", "#7aa2f7", "#c0caf5"]}];
function currentTheme() {
  let t = LS.get('theme', null);
  if (t === 'light') t = 'biscoito'; else if (t === 'dark') t = 'chocolate';
  return THEMES.some(x => x.id === t) ? t : null;
}
function applyTheme() {
  const cur = currentTheme();
  if (cur) document.documentElement.dataset.theme = cur; else delete document.documentElement.dataset.theme;
  const name = t(cur ? 'theme.' + cur : 'theme.auto');
  $('#btnTheme').title = t('theme.label', { name });
  $('#btnTheme').setAttribute('aria-label', t('theme.choose', { name }));
  updateFavicon();
}
function updateFavicon() {
  const cs = getComputedStyle(document.documentElement);
  const acc = cs.getPropertyValue('--accent').trim(), dot = cs.getPropertyValue('--surface').trim();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="${acc}" d="M12 2a10 10 0 1 0 10 10 3.5 3.5 0 0 1-4-4 3.5 3.5 0 0 1-4-4 2 2 0 0 1-2-2z"/><circle cx="8" cy="10" r="1.4" fill="${dot}"/><circle cx="12" cy="16" r="1.4" fill="${dot}"/><circle cx="16.5" cy="14" r="1.2" fill="${dot}"/></svg>`;
  $('link[rel="icon"]').href = 'data:image/svg+xml,' + encodeURIComponent(svg);
  let m = $('meta[name="theme-color"]');
  if (!m) { m = el('meta'); m.name = 'theme-color'; document.head.append(m); }
  m.content = dot;
}
function setTheme(t) { LS.set('theme', t); applyTheme(); }
function themeMenu() {
  const cur = currentTheme();
  const item = x => ({ label: t('theme.' + x.id), swatch: x.sw, checked: cur === x.id, run: () => setTheme(x.id) });
  const items = [
    { label: t('theme.autoLong'), icon: 'auto', checked: cur === null, run: () => setTheme(null) },
    { columns: [
      [{ header: t('theme.light') }, ...THEMES.filter(x => !x.dark).map(item)],
      [{ header: t('theme.dark') }, ...THEMES.filter(x => x.dark).map(item)],
    ] },
  ];
  items.themes = true;
  return items;
}
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ---------- language ---------- */
function applyLang() {
  applyStaticI18n();
  $('#langLabel').textContent = LANGS.find(l => l.id === LANG).short;
  applyTheme(); updateChrome(); renderTree(); renderPreview(); updatePos(); updateCounts();
  if (S.saveState) setSave(S.saveState);
  if (!$('#fsBanner').hidden) checkSavedDir();
}
function setLang(id) { LANG = id; LS.set('lang', id); applyLang(); }
function langMenu() {
  return LANGS.map(l => ({ label: l.name, icon: 'globe', checked: LANG === l.id, run: () => setLang(l.id) }));
}
function setView(v) {
  S.view = v; LS.set('view', v);
  main.dataset.view = v;
  $$('#viewSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === v));
  renderPreview();
}
function applyWrap() {
  ed.setAttribute('wrap', S.wrap ? 'soft' : 'off');
  ed.classList.toggle('nowrap', !S.wrap);
  $('#btnWrap').setAttribute('aria-pressed', S.wrap);
  gutter._n = -1; updateGutter();
}
function setSidebar(open) {
  document.body.classList.toggle('side-open', open);
  if (innerWidth >= 760) LS.set('side', open);
}
main.style.setProperty('--split', S.split + '%');

/* ---------- wiring ---------- */
$('#btnSidebar').onclick = () => setSidebar(!document.body.classList.contains('side-open'));
$('#backdrop').onclick = () => setSidebar(false);
$('#btnLang').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); openMenu(langMenu(), r.right - 200, r.bottom + 4); };
$('#btnTheme').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); openMenu(themeMenu(), r.right - 420, r.bottom + 4); };
$$('#viewSeg button').forEach(b => b.onclick = () => setView(b.dataset.view));
$('#btnWrap').onclick = () => { S.wrap = !S.wrap; LS.set('wrap', S.wrap); applyWrap(); };
$('#btnFormat').onclick = () => reformatJson(2);
$('#btnMinify').onclick = () => reformatJson(0);
$('#btnPdf').onclick = () => guard(exportPdf);
$('#btnDownload').onclick = () => guard(() => downloadNode());
$('#btnNewFile').onclick = () => guard(() => newFile());
$('#btnNewFolder').onclick = () => guard(() => newFolder());
$('#btnMore').onclick = e => { const r = e.currentTarget.getBoundingClientRect(); openMenu(moreMenu(), r.left, r.bottom + 4); };
$('#emptyMd').onclick = () => guard(() => newFile(targetFolder(), 'md'));
$('#emptyJson').onclick = () => guard(() => newFile(targetFolder(), 'json'));
$('#emptyImport').onclick = () => $('#fileInput').click();
$('#fileInput').onchange = e => { const fs = [...e.target.files]; e.target.value = ''; guard(() => importFiles(fs)); };

tree.addEventListener('click', e => {
  const row = e.target.closest('.row');
  if (!row) { S.sel = null; renderTree(); return; }
  const n = S.nodes.get(row.dataset.id);
  const more = e.target.closest('.row-more');
  if (more) { S.sel = n.id; renderTree(); const r = more.getBoundingClientRect(); openMenu(nodeMenu(n), r.left, r.bottom + 4); return; }
  S.sel = n.id;
  if (n.type === 'folder') { toggleFolder(n.id); renderTree(); }
  else guard(() => openFile(n.id)).then(renderTree);
  tree.querySelector(`.row[data-id="${CSS.escape(n.id)}"]`)?.focus({ preventScroll: true });
});
tree.addEventListener('contextmenu', e => {
  e.preventDefault();
  const row = e.target.closest('.row'); const n = row ? S.nodes.get(row.dataset.id) : null;
  if (n) { S.sel = n.id; renderTree(); }
  openMenu(nodeMenu(n), e.clientX, e.clientY);
});
tree.addEventListener('keydown', e => {
  const row = e.target.closest('.row'); if (!row) return;
  const n = S.nodes.get(row.dataset.id);
  const rows = $$('#tree .row'); const i = rows.indexOf(row);
  if (e.key === 'ArrowDown') { e.preventDefault(); rows[i + 1]?.focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); rows[i - 1]?.focus(); }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); row.click(); }
  else if (e.key === 'F2') { e.preventDefault(); guard(() => renameNode(n.id)); }
  else if (e.key === 'Delete') { e.preventDefault(); guard(() => deleteNode(n.id)); }
  else if ((e.key === 'ArrowRight' && n.type === 'folder' && !S.expanded.has(n.id)) || (e.key === 'ArrowLeft' && n.type === 'folder' && S.expanded.has(n.id))) {
    e.preventDefault(); toggleFolder(n.id); renderTree(); tree.querySelector(`.row[data-id="${CSS.escape(n.id)}"]`)?.focus();
  }
});
const clearDrop = () => { $$('.drop').forEach(x => x.classList.remove('drop')); };
const dropTarget = e => {
  const row = e.target.closest('.row');
  if (!row) return { pid: null, el: tree };
  const n = S.nodes.get(row.dataset.id);
  if (n.type === 'folder') return { pid: n.id, el: row };
  return { pid: n.parent, el: n.parent ? tree.querySelector(`.row[data-id="${CSS.escape(n.parent)}"]`) : tree };
};
tree.addEventListener('dragstart', e => {
  const row = e.target.closest('.row'); if (!row) return;
  S.drag = row.dataset.id; e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', S.nodes.get(S.drag).name);
});
tree.addEventListener('dragend', () => { S.drag = null; clearDrop(); });
tree.addEventListener('dragover', e => {
  const files = !S.drag && e.dataTransfer.types.includes('Files');
  if (!S.drag && !files) return;
  const t = dropTarget(e);
  if (S.drag && t.pid !== null && (t.pid === S.drag || isDesc(t.pid, S.drag))) return;
  e.preventDefault(); e.dataTransfer.dropEffect = files ? 'copy' : 'move';
  clearDrop(); (t.el || tree).classList.add('drop');
});
tree.addEventListener('dragleave', e => { if (!tree.contains(e.relatedTarget)) clearDrop(); });
tree.addEventListener('drop', e => {
  e.preventDefault(); const t = dropTarget(e); clearDrop();
  if (S.drag) { const id = S.drag; S.drag = null; guard(() => moveNode(id, t.pid)); }
  else if (e.dataTransfer.files.length) guard(() => importFiles([...e.dataTransfer.files], t.pid));
});
main.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
main.addEventListener('drop', e => { if (e.dataTransfer.files.length) { e.preventDefault(); guard(() => importFiles([...e.dataTransfer.files])); } });

/* split divider */
const divider = $('#divider');
divider.addEventListener('pointerdown', e => {
  e.preventDefault(); divider.setPointerCapture(e.pointerId);
  const r = main.getBoundingClientRect();
  const mv = ev => { S.split = Math.min(85, Math.max(15, (ev.clientX - r.left) / r.width * 100)); main.style.setProperty('--split', S.split + '%'); };
  const up = () => { divider.removeEventListener('pointermove', mv); divider.removeEventListener('pointerup', up); LS.set('split', S.split); };
  divider.addEventListener('pointermove', mv); divider.addEventListener('pointerup', up);
});
divider.addEventListener('dblclick', () => { S.split = 50; main.style.setProperty('--split', '50%'); LS.set('split', 50); });

/* global shortcuts */
document.addEventListener('keydown', e => {
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (e.key === 'Escape' && !ctx.hidden) { closeMenu(); return; }
  if (dlg.open || $('#info').open || $('#folderDlg').open) return;
  if (mod && k === 's') {
    e.preventDefault();
    if (e.shiftKey) guard(() => downloadNode());
    else if (S.cur) { flush().then(() => toast(t(S.be.kind === 'fs' ? 'toast.savedDisk' : 'toast.saved'))); }
  } else if (mod && k === 'p' && S.cur && S.kind !== 'json') { e.preventDefault(); guard(exportPdf); }
  else if (e.altKey && !mod && ['1', '2', '3'].includes(e.key) || e.altKey && ['Digit1', 'Digit2', 'Digit3'].includes(e.code)) {
    e.preventDefault(); setView(['code', 'split', 'preview'][+e.code.slice(-1) - 1]);
  } else if (e.altKey && !mod && e.code === 'KeyZ') { e.preventDefault(); $('#btnWrap').click(); }
  else if (e.altKey && e.shiftKey && e.code === 'KeyF' && S.kind === 'json') { e.preventDefault(); reformatJson(2); }
});

/* ---------- boot ---------- */
(async function init() {
  if (window.hljs) hljs.configure({ ignoreUnescapedHTML: true });
  applyStaticI18n(); $('#langLabel').textContent = LANGS.find(l => l.id === LANG).short;
  applyTheme(); setView(S.view); applyWrap();
  setSidebar(innerWidth >= 760 ? LS.get('side', true) : false);
  S.be = new LocalBackend();
  await S.be.load();
  updateChrome(); renderTree();
  const last = LS.get(lastKey(), null);
  if (last && S.nodes.has(last)) await openFile(last);
  else { const first = [...S.nodes.values()].find(n => n.type === 'file' && n.parent === null); first ? await openFile(first.id) : showEmpty(); }
  checkSavedDir();
  if (!LS.get('infoSeen', false)) showInfo();
})();
