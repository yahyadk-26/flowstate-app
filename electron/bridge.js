const http = require('http');

let state = {
  isBlocking: false,
  remainingSeconds: 0,
  totalSeconds: 0,
  deflectedCount: 0,
  allowedDomains: [
    "missionjeet.com",
    "gemini.google.com",
    "youtube.com",
    "youtu.be",
    "googlevideo.com",
    "ytimg.com",
    "accounts.google.com",
    "google.com",
    "gstatic.com"
  ]
};

let server = null;

function startBridgeServer(port = 5174) {
  if (server) return;

  server = http.createServer((req, res) => {
    // CORS headers for extension fetch
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.url === '/api/status' && req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(state));
      return;
    }

    if (req.url === '/api/deflect' && req.method === 'POST') {
      state.deflectedCount += 1;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true, deflectedCount: state.deflectedCount }));
      return;
    }

    if (req.url === '/api/status' && req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          updateBridgeState(parsed);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, state }));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid JSON' }));
        }
      });
      return;
    }

    res.writeHead(404);
    res.end();
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`[FlowState Bridge] Running on http://127.0.0.1:${port}`);
  });

  server.on('error', (err) => {
    console.warn(`[FlowState Bridge] Server error:`, err.message);
  });
}

function updateBridgeState(partial) {
  state = {
    ...state,
    ...partial
  };
}

function getBridgeState() {
  return state;
}

module.exports = {
  startBridgeServer,
  updateBridgeState,
  getBridgeState
};
