/**
 * Custom server: Next.js HTTP + WebSocket at /ws/voice-session for AssemblyAI STT proxy.
 * Run with: pnpm dev (uses this server when available) or npx tsx server.ts
 */
import next from "next";
import http from "http";
import { parse } from "url";
import { WebSocketServer } from "ws";
import { attachAssemblyAIToClientSocket } from "./services/voice-pipeline/voice-session-bridge";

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
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
