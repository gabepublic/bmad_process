/**
 * Custom server: Next.js HTTP + WebSocket at /ws/voice-session for AssemblyAI STT proxy.
 * Run with: pnpm dev:voice (or npx tsx server.ts). Loads .env.local so GOOGLE_APPLICATION_CREDENTIALS and ASSEMBLYAI_API_KEY are set.
 */
import next from "next";
import http from "http";
import fs from "fs";
import path from "path";
import { parse } from "url";
import { WebSocketServer } from "ws";
import { attachAssemblyAIToClientSocket } from "./services/voice-pipeline/voice-session-bridge";

// Load .env.local so TTS/STT env vars are available when running tsx server.ts (Node does not load it by default)
const envLocal = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envLocal)) {
  const content = fs.readFileSync(envLocal, "utf8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))
      value = value.slice(1, -1);
    if (!process.env[key]) process.env[key] = value;
  }
}

const dev = process.env.NODE_ENV !== "production";
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

async function main() {
  const app = next({ dev });
  const handle = app.getRequestHandler();
  await app.prepare();

  const server = http.createServer(async (req, res) => {
    const parsedUrl = parse(req.url ?? "", true);
    await handle(req, res, parsedUrl);
  });

  const wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (request, socket, head) => {
    const pathname = request.url ? parse(request.url).pathname : "";
    if (pathname === "/ws/voice-session") {
      const apiKey = process.env.ASSEMBLYAI_API_KEY;
      if (!apiKey) {
        socket.write("HTTP/1.1 503 Service Unavailable\r\n\r\n");
        socket.destroy();
        return;
      }
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit("connection", ws, request);
        attachAssemblyAIToClientSocket(ws, apiKey);
      });
    } else {
      socket.destroy();
    }
  });

  server.listen(port, () => {
    console.log(`> Ready on http://localhost:${port}`);
    console.log(`> WebSocket: ws://localhost:${port}/ws/voice-session`);
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      console.warn("> TTS: GOOGLE_APPLICATION_CREDENTIALS not set; Google TTS may fail. Set it in .env.local to the path of your service account JSON.");
    }
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
