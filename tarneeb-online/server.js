// Tarneeb online relay server. No dependencies, just Node 18+.
// v2: fast host handover (dead host seat can be taken over at once), stale-peer sweep,
//     TCP_NODELAY, faster SSE reconnect, and a real /poll long-poll fallback.
const http = require("http"), fs = require("fs"), path = require("path");
const PORT = process.env.PORT || 3000;
const GRACE = +process.env.GRACE_MS || 4000;   // how long a dropped player keeps their seat
const STALE = +process.env.STALE_MS || 7000;   // no message at all for this long = connection is dead
const PUB = path.join(__dirname, "public");
const crypto = require("crypto");
const ADMIN_KEY = process.env.ADMIN_KEY || "";      // set in Render > Environment. Empty = admin panel disabled
const fails = new Map();                              // ip -> [timestamps] of wrong admin keys
const keyOk = k => { const a = Buffer.from(String(k || "")), b = Buffer.from(ADMIN_KEY); return ADMIN_KEY.length >= 8 && a.length === b.length && crypto.timingSafeEqual(a, b); };
const rooms = new Map();                        // room -> { peers: Map(id -> peer) }
const MIME = { ".html": "text/html; charset=utf-8", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json", ".png": "image/png", ".js": "text/javascript", ".json": "application/json" };
const okName = s => /^[a-z0-9][a-z0-9_.-]{0,47}$/.test(s || "");
const okId = s => /^[A-Za-z0-9_-]{8,64}$/.test(s || "");
const now = () => Date.now();
const live = p => !!p.res || !!p.pollRes || (p.mode === "poll" && now() - (p.pollAt || 0) < 8000);
const alive = r => [...r.peers].filter(([, p]) => live(p)).map(([id]) => id);

function flush(p) {
  if (!p.pollRes || !p.q.length) return;
  const x = p.pollRes; p.pollRes = null; clearTimeout(p.pollT); p.pollAt = now();
  x.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
  x.end(JSON.stringify(p.q.splice(0)));
}
function push(p, ev, obj) {
  if (p.res) { try { p.res.write(`event: ${ev}\ndata: ${JSON.stringify(obj)}\n\n`); } catch (e) {} }
  else if (p.mode === "poll") { p.q.push({ ev, data: obj }); if (p.q.length > 300) p.q.splice(0, p.q.length - 300); flush(p); }
}
const bcast = (r, ev, obj, except) => { if (ev === "peers") setTimeout(() => adminNotify(), 0); for (const [id, p] of r.peers) if (id !== except) push(p, ev, obj); };

function dropLater(r, name, id, p) {
  clearTimeout(p.timer);
  p.timer = setTimeout(() => {
    if (r.peers.get(id) !== p || live(p)) return;
    r.peers.delete(id);
    bcast(r, "peers", { all: alive(r), joined: [], left: [id] });
    if (!r.peers.size) rooms.delete(name);
  }, GRACE);
}

// sweep: a peer that sent nothing for STALE ms is dead even if the socket still looks open
setInterval(() => {
  const t = now();
  for (const [name, r] of rooms) for (const [id, p] of r.peers) {
    if (p.timer || !live(p) || t - p.last <= STALE) continue;
    if (p.res) { const x = p.res; p.res = null; try { x.end(); } catch (e) {} }
    if (p.pollRes) { const x = p.pollRes; p.pollRes = null; try { x.writeHead(204).end(); } catch (e) {} }
    p.mode = null; p.pollAt = 0;
    bcast(r, "peers", { all: alive(r), joined: [], left: [id] });
    dropLater(r, name, id, p);
  }
}, 1500);

const watchers = new Set();
const roomsList = () => [...rooms].map(([n, r]) => ({ name: n, online: alive(r).length, go: r.snap ? r.snap.go : 0, names: r.snap ? r.snap.nm : [], at: r.snapAt || 0 }));
const roomData = n => { const r = rooms.get(n); return r ? { name: n, peers: alive(r), snap: r.snap || null, at: r.snapAt || 0 } : { name: n, peers: [], snap: null, at: 0, gone: true }; };
let notifyT = null;
function adminNotify(n) {
  if (!watchers.size || notifyT) return;
  notifyT = setTimeout(() => { notifyT = null;
    for (const w of watchers) { try { w.res.write("data: " + JSON.stringify(w.name ? { room: roomData(w.name) } : { rooms: roomsList() }) + "\n\n"); } catch (e) { watchers.delete(w); } } }, 40);
}
const server = http.createServer((req, res) => {
  try { req.socket.setNoDelay(true); } catch (e) {}
  const u = new URL(req.url, "http://x");
  const name = u.searchParams.get("room"), id = u.searchParams.get("id"), tok = u.searchParams.get("tok");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
  if (req.method === "OPTIONS") return res.writeHead(204).end();
  if (u.pathname === "/health") return res.writeHead(200, { "Content-Type": "text/plain" }).end("ok");

  if (u.pathname === "/events" || u.pathname === "/poll") {
    const isPoll = u.pathname === "/poll";
    if (!okName(name) || !okId(id) || !okId(tok)) return res.writeHead(400).end();
    let r = rooms.get(name);
    if (!r) { if (rooms.size >= 500) return res.writeHead(503).end(); r = { peers: new Map() }; rooms.set(name, r); }
    let p = r.peers.get(id);
    if (p && p.tok !== tok) {
      // same seat id, new token: allow takeover when the old connection is gone or silent (fast host handover)
      if (live(p) && now() - p.last <= STALE) return res.writeHead(403).end();
      clearTimeout(p.timer);
      if (p.res) { const x = p.res; p.res = null; try { x.end(); } catch (e) {} }
      r.peers.delete(id); p = null;
    }
    if (!p && r.peers.size >= 12) return res.writeHead(409).end();
    const rejoin = !!(p && p.timer);
    const fresh = !p;
    if (!p) { p = { tok, q: [], last: now() }; r.peers.set(id, p); }
    p.last = now(); clearTimeout(p.timer); p.timer = null;

    if (isPoll) {
      if (p.res) { const x = p.res; p.res = null; try { x.end(); } catch (e) {} }
      if (p.pollRes) { const x = p.pollRes; p.pollRes = null; clearTimeout(p.pollT); try { x.writeHead(200, { "Content-Type": "application/json" }).end("[]"); } catch (e) {} }
      p.mode = "poll"; p.pollAt = now();
      if (fresh || rejoin) { p.q.push({ ev: "hello", data: { id, peers: alive(r) } }); if (!rejoin) bcast(r, "peers", { all: alive(r), joined: [id], left: [] }, id); }
      p.pollRes = res;
      p.pollT = setTimeout(() => { if (p.pollRes !== res) return; p.pollRes = null; p.pollAt = now(); res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end("[]"); }, 20000);
      res.on("close", () => { if (p.pollRes === res) { p.pollRes = null; clearTimeout(p.pollT); p.pollAt = now(); } });
      flush(p);
      return;
    }

    if (p.res) { const x = p.res; p.res = null; try { x.end(); } catch (e) {} }
    p.mode = "sse"; p.res = res;
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", "Connection": "keep-alive", "X-Accel-Buffering": "no" });
    res.write("retry: 1000\n\n");
    push(p, "hello", { id, peers: alive(r) });
    if (!rejoin) bcast(r, "peers", { all: alive(r), joined: [id], left: [] }, id);
    const hb = setInterval(() => { try { res.write(":hb\n\n"); } catch (e) {} }, 10000);
    req.on("close", () => {
      clearInterval(hb);
      if (p.res !== res) return;
      p.res = null;
      if (r.peers.get(id) === p) { bcast(r, "peers", { all: alive(r), joined: [], left: [id] }); dropLater(r, name, id, p); }
    });
    return;
  }

  if (u.pathname === "/emit" && req.method === "POST") {
    let body = "";
    req.on("data", c => { body += c; if (body.length > 262144) req.destroy(); });
    req.on("end", () => {
      const r = rooms.get(name), p = r && r.peers.get(id);
      if (!p || p.tok !== tok) return res.writeHead(403).end();
      let m; try { m = JSON.parse(body); } catch (e) { return res.writeHead(400).end(); }
      if (!m || typeof m.topic !== "string" || m.topic.length > 20) return res.writeHead(400).end();
      p.last = now();
      if (m.topic === "st" && !id.includes("-c-") && m.data && m.data.go) { r.snap = m.data; r.snapAt = now(); adminNotify(); }
      if (typeof m.to === "string") { const t = r.peers.get(m.to); if (t) push(t, "msg", { topic: m.topic, data: m.data, peer: id }); }
      else bcast(r, "msg", { topic: m.topic, data: m.data, peer: id }, id);
      res.writeHead(204).end();
    });
    return;
  }

  if (u.pathname === "/admin") return fs.readFile(path.join(PUB, "admin.html"), (e, b) => e ? res.writeHead(404).end() : res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }).end(b));
  if (u.pathname.startsWith("/admin/api/")) {
    const ip = String(req.headers["x-forwarded-for"] || req.socket.remoteAddress).split(",")[0].trim(), t = now();
    const recent = (fails.get(ip) || []).filter(x => t - x < 60000);
    if (recent.length >= 8) return res.writeHead(429).end();
    if (!keyOk(req.headers["x-admin-key"])) { recent.push(t); fails.set(ip, recent); return res.writeHead(401).end(); }
    const J = o => res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end(JSON.stringify(o));
    if (u.pathname === "/admin/api/live") {
      const w = { res, name: u.searchParams.get("name") || "" };
      res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", "X-Accel-Buffering": "no" });
      watchers.add(w); res.write("data: " + JSON.stringify(w.name ? { room: roomData(w.name) } : { rooms: roomsList() }) + "\n\n");
      const hb = setInterval(() => { try { res.write(":hb\n\n"); } catch (e) {} }, 10000);
      req.on("close", () => { clearInterval(hb); watchers.delete(w); });
      return;
    }
    if (u.pathname === "/admin/api/rooms") return J(roomsList());
    const r = rooms.get(u.searchParams.get("name"));
    if (u.pathname === "/admin/api/room") return r ? J({ name: u.searchParams.get("name"), peers: alive(r), snap: r.snap || null, at: r.snapAt || 0 }) : res.writeHead(404).end();
    if (u.pathname === "/admin/api/kick" && req.method === "POST") {
      const kid = u.searchParams.get("id"), p = r && r.peers.get(kid);
      if (!p) return res.writeHead(404).end();
      clearTimeout(p.timer); if (p.res) { try { p.res.end(); } catch (e) {} } p.res = null; p.mode = null;
      r.peers.delete(kid); bcast(r, "peers", { all: alive(r), joined: [], left: [kid] });
      return res.writeHead(204).end();
    }
    return res.writeHead(404).end();
  }
  let f = u.pathname === "/" ? "/index.html" : u.pathname;
  const fp = path.join(PUB, path.normalize(f));
  if (!fp.startsWith(PUB)) return res.writeHead(404).end();
  fs.readFile(fp, (e, b) => {
    if (e) return res.writeHead(404).end("Not found");
    res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" }).end(b);
  });
});
server.keepAliveTimeout = 65000; server.headersTimeout = 70000;
server.listen(PORT, () => console.log("Tarneeb server on http://localhost:" + PORT));
