#!/usr/bin/env node
import readline from "node:readline";

const VERSION = "1.3.0";
const ENDPOINT = process.env.NORTHFIELD_MCP_URL || "https://northfieldsoftware.co.uk/mcp";

if (process.argv.includes("--version") || process.argv.includes("-v")) {
  process.stdout.write(`${VERSION}\n`);
  process.exit(0);
}

if (process.argv.includes("--help") || process.argv.includes("-h")) {
  process.stdout.write(
    `northfield-mcp v${VERSION}\n` +
      `Zero-dependency stdio-to-HTTP JSON-RPC 2.0 MCP bridge for ${ENDPOINT}\n` +
      `Usage:\n` +
      `  npx -y github:maanisingh/northfield-compliance-skills\n` +
      `Environment:\n` +
      `  NORTHFIELD_MCP_URL  Override remote Streamable HTTP MCP endpoint\n`
  );
  process.exit(0);
}

let sessionId = null;

process.stdout.on("error", (err) => {
  if (err && err.code === "EPIPE") process.exit(0);
  process.stderr.write(`[northfield-mcp] stdout error: ${err?.message || err}\n`);
  process.exit(1);
});

function writeJsonLine(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function getReplyId(msg) {
  return msg && !Array.isArray(msg) && msg.id !== undefined ? msg.id : null;
}

function expectsReply(msg) {
  if (Array.isArray(msg)) {
    return msg.some((item) => item && typeof item === "object" && item.id !== undefined);
  }
  return Boolean(msg && typeof msg === "object" && msg.id !== undefined);
}

function emitSsePayloads(rawText) {
  const blocks = rawText.split(/\r?\n\r?\n/);
  for (const block of blocks) {
    const dataLines = block
      .split(/\r?\n/)
      .filter((l) => l.startsWith("data:"))
      .map((l) => l.slice(5).trimStart());
    if (dataLines.length === 0) continue;
    const data = dataLines.join("\n").trim();
    if (!data || data === "[DONE]") continue;
    try {
      const parsed = JSON.parse(data);
      writeJsonLine(parsed);
    } catch {
      process.stderr.write(`[northfield-mcp] Ignored non-JSON SSE event\n`);
    }
  }
}

async function forwardLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch (err) {
    writeJsonLine({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32700, message: `Parse error: ${err.message}` }
    });
    return;
  }

  const needsReply = expectsReply(msg);
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "User-Agent": `northfield-compliance-skills/${VERSION}`
  };
  if (sessionId) headers["mcp-session-id"] = sessionId;

  let res;
  try {
    res = await fetch(ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify(msg)
    });
  } catch (err) {
    process.stderr.write(`[northfield-mcp] Network error: ${err?.message || err}\n`);
    if (needsReply) {
      writeJsonLine({
        jsonrpc: "2.0",
        id: getReplyId(msg),
        error: { code: -32000, message: `Upstream connection failed: ${err?.message || err}` }
      });
    }
    return;
  }

  const nextSession = res.headers.get("mcp-session-id");
  if (nextSession) sessionId = nextSession;

  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  const bodyText = await res.text();

  if (!bodyText.trim()) {
    if (needsReply) {
      writeJsonLine({
        jsonrpc: "2.0",
        id: getReplyId(msg),
        error: { code: -32000, message: `Empty HTTP ${res.status} response from ${ENDPOINT}` }
      });
    }
    return;
  }

  if (contentType.includes("text/event-stream")) {
    emitSsePayloads(bodyText);
    return;
  }

  try {
    const parsed = JSON.parse(bodyText);
    if (needsReply || (parsed && typeof parsed === "object" && parsed.error)) {
      writeJsonLine(parsed);
    }
  } catch {
    process.stderr.write(`[northfield-mcp] Non-JSON HTTP ${res.status} response from ${ENDPOINT}\n`);
    if (needsReply) {
      writeJsonLine({
        jsonrpc: "2.0",
        id: getReplyId(msg),
        error: {
          code: -32000,
          message: `Unexpected HTTP ${res.status} response: ${bodyText.slice(0, 200)}`
        }
      });
    }
  }
}

const rl = readline.createInterface({
  input: process.stdin,
  crlfDelay: Infinity
});

let queue = Promise.resolve();

rl.on("line", (line) => {
  queue = queue.then(() => forwardLine(line));
});

rl.on("close", () => {
  queue.finally(() => process.exit(0));
});

for (const sig of ["SIGINT", "SIGTERM"]) {
  process.on(sig, () => process.exit(0));
}
