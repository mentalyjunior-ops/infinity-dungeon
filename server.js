// Servidor de Mazmorra de cinco: entrega el juego y reenvía el estado entre los jugadores de cada sala.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = process.env.PORT || 3000;
const MAX_PLAYERS = 5;
const page = fs.readFileSync(path.join(__dirname, 'index.html'));

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  if (pathname === '/' || pathname === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    return res.end(page);
  }
  res.writeHead(404);
  res.end('No encontrado');
});

const rooms = new Map(); // nombre de sala -> conjunto de conexiones
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 64 * 1024 });
let nextId = 1;

const send = (ws, data) => {
  if (ws.readyState === 1 && ws.bufferedAmount < 1e6) ws.send(JSON.stringify(data));
};

wss.on('connection', (ws, req) => {
  const code = (new URL(req.url, 'http://localhost').searchParams.get('sala') || 'general').slice(0, 20);
  if (!rooms.has(code)) rooms.set(code, new Set());
  const room = rooms.get(code);
  ws.id = 'j' + nextId++;
  ws.state = null;
  ws.alive = true;
  room.add(ws);

  send(ws, { now: Date.now() });
  for (const other of room) if (other !== ws && other.state) send(ws, { id: other.id, p: other.state });

  ws.on('pong', () => (ws.alive = true));
  ws.on('error', () => {});
  ws.on('message', (raw) => {
    let state;
    try { state = JSON.parse(raw); } catch { return; }
    if (!state || typeof state !== 'object') return;
    const joining = state.p && !(ws.state && ws.state.p);
    if (joining && [...room].filter((o) => o !== ws && o.state && o.state.p).length >= MAX_PLAYERS) {
      return send(ws, { full: 1 });
    }
    ws.state = state;
    for (const other of room) if (other !== ws) send(other, { id: ws.id, p: state });
  });
  ws.on('close', () => {
    room.delete(ws);
    for (const other of room) send(other, { bye: ws.id });
    if (!room.size) rooms.delete(code);
  });
});

// cierra las conexiones que dejaron de responder
setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.alive) { ws.terminate(); continue; }
    ws.alive = false;
    ws.ping();
  }
}, 30000);

server.listen(PORT, () => console.log('Mazmorra de cinco en el puerto ' + PORT));
