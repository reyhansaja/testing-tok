import express from "express";
import { WebSocketServer } from "ws";
import cors from "cors";

// === EXPRESS SERVER ===
const app = express();
app.use(cors());
app.use(express.json());

// Replit memberi port via environment variable
const PORT = process.env.PORT || 3001;

app.get("/", (req, res) => {
  res.send("WebSocket Smart Home Server is running on Replit!");
});

// === WEBSOCKET SERVER ===
const wss = new WebSocketServer({ noServer: true });

// Broadcast helper
function broadcast(msg) {
  wss.clients.forEach(c => {
    if (c.readyState === 1) c.send(msg);
  });
}

wss.on("connection", ws => {
  console.log("Client connected!");

  ws.on("message", msg => {
    console.log("Received:", msg.toString());
    broadcast(msg.toString());
  });
});

// === START SERVER ===
const server = app.listen(PORT, () => {
  console.log(`Server ready on port ${PORT}`);
});

// Upgrade HTTP → WS
server.on("upgrade", (req, socket, head) => {
  wss.handleUpgrade(req, socket, head, ws => {
    wss.emit("connection", ws, req);
  });
});
