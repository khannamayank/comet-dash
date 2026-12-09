// Comet Dash relay server: serves index.html and connects two players per room code.
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');
const PORT = process.env.PORT || 8080;

const server = http.createServer((req, res) => {
  if (req.url === '/health'){ res.end('ok'); return; }
  fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
    if (err){ res.writeHead(404); res.end('index.html not found'); return; }
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'}); res.end(data);
  });
});

server.on('connection', sock => sock.setNoDelay(true)); // send small messages immediately
const wss = new WebSocketServer({ server, maxPayload: 16 * 1024 });
const rooms = new Map(); // code -> { host, guest }
const ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ';
const send = (ws, o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
function newCode(){
  for (;;){
    let c = ''; for (let i = 0; i < 4; i++) c += ALPHA[Math.floor(Math.random() * ALPHA.length)];
    if (!rooms.has(c)) return c;
  }
}

wss.on('connection', ws => {
  ws.alive = true; ws.room = null; ws.isHost = false;
  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', raw => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    if (m.t === 'create' && !ws.room){
      const c = newCode(); rooms.set(c, { host: ws, guest: null }); ws.room = c; ws.isHost = true;
      return send(ws, { t: 'created', code: c });
    }
    if (m.t === 'join' && !ws.room){
      const c = String(m.code || '').toUpperCase().slice(0, 4), r = rooms.get(c);
      if (!r) return send(ws, { t: 'error', m: 'Room not found. Check the code.' });
      if (r.guest) return send(ws, { t: 'error', m: 'That room is already full.' });
      r.guest = ws; ws.room = c;
      send(ws, { t: 'joined', code: c }); send(r.host, { t: 'peer' });
      return;
    }
    const r = rooms.get(ws.room); if (!r) return;
    // host -> guest: game snapshots ('s'); guest -> host: inputs ('i')
    if (ws.isHost && m.t === 's') { if (r.guest && r.guest.readyState === 1) r.guest.send(raw.toString()); }
    else if (!ws.isHost && m.t === 'i') { if (r.host.readyState === 1) r.host.send(raw.toString()); }
  });
  ws.on('close', () => {
    const r = rooms.get(ws.room); if (!r) return;
    if (ws.isHost){ rooms.delete(ws.room); if (r.guest){ send(r.guest, { t: 'peerleft' }); r.guest.room = null; } }
    else { r.guest = null; send(r.host, { t: 'peerleft' }); }
  });
});

// keep idle connections alive on hosts like Render
setInterval(() => wss.clients.forEach(ws => { if (!ws.alive) return ws.terminate(); ws.alive = false; ws.ping(); }), 25000);
server.listen(PORT, () => console.log('Comet Dash server on http://localhost:' + PORT));
