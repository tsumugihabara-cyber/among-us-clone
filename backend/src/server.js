import { Server } from "socket.io";
import express from "express";
import apiRouter from "./routes/api.js";
import cors from "cors";
import { registerRoomEvents } from "./events/roomEvents.js";
import { registerGameEvents } from "./events/gameEvents.js";
import 'dotenv/config';
import http from "http";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDistPath = path.resolve(__dirname, "../../frontend/dist");

const PORT = process.env.PORT || 3000;

function parseAllowedOrigins() {
  const raw = process.env.ALLOWED_ORIGIN || process.env.FRONTEND_URL || '*';
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const configuredOrigins = parseAllowedOrigins();

function isOriginAllowed(origin) {
  if (!origin) return true;
  if (configuredOrigins.includes('*')) return true;
  if (configuredOrigins.includes(origin)) return true;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }
  return false;
}

const corsOptions = {
  origin(origin, callback) {
    if (isOriginAllowed(origin)) {
      callback(null, origin || true);
    } else {
      callback(null, true);
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
};

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.static(frontendDistPath));
app.use('/', apiRouter);

app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/socket.io')) return next();
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});
  if (req.path.startsWith('/socket.io')) return next();
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: true,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  registerRoomEvents(io, socket);
  registerGameEvents(io, socket);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
