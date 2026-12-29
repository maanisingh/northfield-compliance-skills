#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

export const VERSION = "2.0.0";
const DEFAULT_ORIGIN = "https://northfieldsoftware.co.uk";

function getOrigin(env = process.env) {
  if (env.NORTHFIELD_ORIGIN) return env.NORTHFIELD_ORIGIN.replace(/\/+$/, "");
  if (env.NORTHFIELD_MCP_URL) {
    try {
      return new URL(env.NORTHFIELD_MCP_URL).origin;
    } catch {
      return DEFAULT_ORIGIN;
    }
  }
  return DEFAULT_ORIGIN;
}

function getMcpEndpoint(env = process.env) {
  return env.NORTHFIELD_MCP_URL || `${getOrigin(env)}/mcp`;
}

function normalizeSource(raw) {
  return raw === "gh-action" ? "gh-action" : "cli";
}

function rewriteInstallUrl(urlStr, origin, src) {
  if (typeof urlStr !== "string" || !urlStr) return `${origin}/go/packledger?src=${src}`;
  return urlStr.replace(/\?src=[a-z0-9-]+$/i, `?src=${src}`);
}

function appendGithubOutput(env, pairs) {
  const outPath = env?.GITHUB_OUTPUT;
  if (!outPath) return;
  const lines = Object.entries(pairs)
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => `${k}=${String(v).replace(/[\r\n]+/g, " ")}`)
    .join("\n");
  if (lines) fs.appendFileSync(outPath, `${lines}\n`, "utf8");
}

function appendGithubSummary(env, markdown) {
  const sumPath = env?.GITHUB_STEP_SUMMARY;
  if (!sumPath || !markdown) return;
  fs.appendFileSync(sumPath, `${markdown}\n`, "utf8");
}

function parseFlags(args) {
  const positionals = [];
  const flags = {};
  for (let i = 0; i < args.length; i++) {
    const token = args[i];
    if (token.startsWith("--")) {
      const eq = token.indexOf("=");
      if (eq !== -1) {
        flags[token.slice(2, eq)] = token.slice(eq + 1);
      } else {
        const key = token.slice(2);
        const next = args[i + 1];
        if (next !== undefined && !next.startsWith("--")) {
          flags[key] = next;
          i++;
        } else {
          flags[key] = true;
        }
      }
    } else {
      positionals.push(token);
    }
  }
  return { positionals, flags };
}

function parseNumericFlag(raw, flagName, { min = -Infinity, max = Infinity, required = false, defaultValue = undefined } = {}) {
  if (raw === undefined || raw === "") {
    if (required) {
      return { error: `Error: --${flagName} is required (number between ${min} and ${max}).\n` };
    }
    return { value: defaultValue };
  }
  if (typeof raw === "boolean") {
    return { error: `Error: --${flagName} requires a numeric value.\n` };
  }
  const str = String(raw).trim();
  if (!/^-?\d+(?:\.\d+)?$/.test(str)) {
    return { error: `Error: invalid numeric value '${raw}' for --${flagName}.\n` };
  }
  const num = Number(str);
  if (!Number.isFinite(num) || num < min || num > max) {
    return { error: `Error: --${flagName} must be a number between ${min} and ${max} (got ${raw}).\n` };
  }
  return { value: num };
}

function renderHelp(endpoint) {
  return (
    `northfield-mcp v${VERSION}\n` +
    `Zero-dependency UK/EU Storefront & EPR Compliance CLI, GitHub Action runner & stdio-to-HTTP MCP bridge (${endpoint})\n\n` +
    `Usage:\n` +
    `  npx -y github:maanisingh/northfield-compliance-skills                       # Start stdio MCP server bridge\n` +
    `  npx -y github:maanisingh/northfield-compliance-skills grade <domain>        # Audit live storefront DNS, HTTPS, WCAG & AI readiness\n` +
    `  npx -y github:maanisingh/northfield-compliance-skills epr --orders <count>  # Estimate UK DEFRA, DE LUCID & EU PPWR packaging EPR\n\n` +
    `Options (grade):\n` +
    `  --fail-under <0-100>   Exit 1 if overall compliance score is below threshold (default: 0)\n` +
    `  --json                 Print raw JSON report\n` +
    `  --source <cli|gh-action>\n\n` +
    `Options (epr):\n` +
    `  --orders <n>           Monthly parcel volume (required)\n` +
    `  --cardboard-g <n>      Paper/cardboard grams per order (default: 140)\n` +
    `  --plastic-g <n>        Flexible plastic grams per order (default: 22)\n` +
    `  --void-pct <0-95>      Empty box void-space percentage (EU PPWR Art. 24 cap: 50%)\n` +
    `  --json                 Print raw JSON report\n`
  );
}

async function handleGradeCommand(positionals, flags, { stdout, stderr, fetchImpl, env }) {
  const domain = (positionals[0] || flags.domain || "").toString().trim();
  if (!domain || flags.domain === true) {
    stderr.write("Error: missing target domain. Usage: northfield-mcp grade <domain> [--fail-under 75]\n");
    return 1;
  }

  const failUnderParsed = parseNumericFlag(flags["fail-under"], "fail-under", {
    min: 0,
    max: 100,
    defaultValue: 0,
  });
  if (failUnderParsed.error) {
    stderr.write(failUnderParsed.error);
    return 1;
  }
  const failUnder = failUnderParsed.value;

  const src = normalizeSource(flags.source || (env?.GITHUB_ACTIONS === "true" ? "gh-action" : "cli"));
  const uaPrefix = src === "gh-action" ? "northfield-gh-action" : "northfield-cli";
  const origin = getOrigin(env);
  const url = `${origin}/api/grade-storefront?domain=${encodeURIComponent(domain)}&src=${src}`;

  let res;
  try {
    res = await fetchImpl(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        "User-Agent": `${uaPrefix}/${VERSION}`,
      },
    });
  } catch (err) {
    stderr.write(`Error: failed to reach ${origin}: ${err?.message || err}\n`);
    return 1;
  }

  let data;
  try {
    data = await res.json();
  } catch {
    stderr.write(`Error: upstream returned non-JSON HTTP ${res.status}\n`);
    return 1;
  }

  if (!res.ok || data?.error) {
    stderr.write(`Error (HTTP ${res.status}): ${data?.error || "Storefront grading failed."}\n`);
    return 1;
  }

  const score = Number(data.overallScore ?? 0);
  const grade = String(data.grade || "N/A");
  const platforms = Array.isArray(data.platforms) && data.platforms.length > 0 ? data.platforms.join(", ") : "Custom / Generic Web";

  const liveApps =
    Array.isArray(data.recommendedLiveApps) && data.recommendedLiveApps.length > 0
      ? data.recommendedLiveApps.map((app) => ({
          name: app.name,
          ecosystem: app.ecosystem,
          url: rewriteInstallUrl(app.installTrackUrl, origin, src),
          reason: app.reason,
        }))
      : [
          {
            name: "PackLedger (Shopify Packaging EPR & EU PPWR)",
            ecosystem: "Shopify",
            url: `${origin}/go/packledger?src=${src}`,
            reason: "Automate UK DEFRA RPD CSV, DE ZSVR LUCID XML & EU PPWR Art. 24 compliance.",
          },
          {
            name: "OrderShield (Selective 3DS 2.2 & Bot Guard)",
            ecosystem: "Wix",
            url: `${origin}/go/ordershield?src=${src}`,
            reason: "Block disposable-email bots and trigger selective 3D Secure 2.2.",
          },
          {
            name: "EAA & WCAG 2.2 Accessibility Crawler",
            ecosystem: "Apify Store",
            url: `${origin}/go/apify-eaa-wcag?src=${src}`,
            reason: "Run multi-page Deque axe-core WCAG 2.2 AA & EN 301 549 audits.",
          },
        ];

  const md = [
    `## Northfield Storefront & Security Posture: \`${data.domain || domain}\` — **${score}/100 (Grade ${grade})**`,
    "",
    `| Check | Result |`,
    `|---|---|`,
    `| Detected Stack | **${platforms}** |`,
    `| HTTPS HSTS / CSP | HSTS: \`${Boolean(data.headers?.hsts)}\` · CSP: \`${Boolean(data.headers?.csp)}\` |`,
    `| Email DMARC / SPF / MTA-STS | DMARC: \`${data.dnsEmail?.dmarcPolicy || "unknown"}\` · SPF: \`${Boolean(data.dnsEmail?.spfPass)}\` · MTA-STS: \`${Boolean(data.dnsEmail?.mtaStsPass)}\` |`,
    `| WCAG Image Alt Coverage | \`${data.storefrontSignals?.imgAltPct ?? 100}%\` |`,
    `| AI & Security Discovery | \`/llms.txt\`: \`${Boolean(data.agentAndSecurityDiscovery?.llmsTxt200)}\` · \`mcp.json\`: \`${Boolean(data.agentAndSecurityDiscovery?.mcpJson200)}\` · \`security.txt\`: \`${Boolean(data.agentAndSecurityDiscovery?.securityTxt200)}\` |`,
    "",
    `### Recommended Live Remediations`,
    ...liveApps.map((a) => `- **[${a.name}](${a.url})** (*${a.ecosystem}*) — ${a.reason}`),
    "",
  ].join("\n");

  appendGithubSummary(env, md);
  appendGithubOutput(env, {
    score,
    grade,
    "install-url": liveApps[0]?.url || `${origin}/go/packledger?src=${src}`,
  });

  if (flags.json) {
    stdout.write(`${JSON.stringify(data, null, 2)}\n`);
  } else {
    stdout.write(`${md}\n`);
  }

  if (Number.isFinite(failUnder) && failUnder > 0 && score < failUnder) {
    stderr.write(`Gate failed: score ${score}/100 is below --fail-under threshold ${failUnder}.\n`);
    return 1;
  }
  return 0;
}

async function handleEprCommand(flags, { stdout, stderr, fetchImpl, env }) {
  const ordersParsed = parseNumericFlag(flags.orders ?? flags["monthly-orders"], "orders", {
    min: 0.0001,
    max: 1e9,
    required: true,
  });
  if (ordersParsed.error) {
    stderr.write("Error: --orders <monthly_parcel_count> is required (positive number).\n");
    return 1;
  }
  const monthlyOrders = ordersParsed.value;

  const cardboardParsed = parseNumericFlag(flags["cardboard-g"], "cardboard-g", { min: 0, max: 1e6, defaultValue: 140 });
  const plasticParsed = parseNumericFlag(flags["plastic-g"], "plastic-g", { min: 0, max: 1e6, defaultValue: 22 });
  const glassParsed = parseNumericFlag(flags["glass-g"], "glass-g", { min: 0, max: 1e6 });
  const metalParsed = parseNumericFlag(flags["metal-g"], "metal-g", { min: 0, max: 1e6 });
  const shareParsed = parseNumericFlag(flags["eu-uk-share"], "eu-uk-share", { min: 0, max: 100 });
  const voidParsed = parseNumericFlag(flags["void-pct"], "void-pct", { min: 0, max: 100 });

  for (const p of [cardboardParsed, plasticParsed, glassParsed, metalParsed, shareParsed, voidParsed]) {
    if (p.error) {
      stderr.write(p.error);
      return 1;
    }
  }

  const src = normalizeSource(flags.source || (env?.GITHUB_ACTIONS === "true" ? "gh-action" : "cli"));
  const uaPrefix = src === "gh-action" ? "northfield-gh-action" : "northfield-cli";
  const origin = getOrigin(env);
  const endpoint = getMcpEndpoint(env);

  const args = {
    monthlyOrders,
    paperGramsPerOrder: cardboardParsed.value,
    flexiblePlasticGramsPerOrder: plasticParsed.value,
    ...(glassParsed.value !== undefined ? { glassGramsPerOrder: glassParsed.value } : {}),
    ...(metalParsed.value !== undefined ? { aluminumGramsPerOrder: metalParsed.value } : {}),
    ...(shareParsed.value !== undefined ? { euOrderSharePct: shareParsed.value } : {}),
    ...(voidParsed.value !== undefined ? { voidSpacePct: voidParsed.value } : {}),
  };

  let res;
  try {
    res = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "User-Agent": `${uaPrefix}/${VERSION}`,
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "estimate_packaging_epr_compliance", arguments: args },
      }),
    });
  } catch (err) {
    stderr.write(`Error: failed to reach ${endpoint}: ${err?.message || err}\n`);
    return 1;
  }

  let rpc;
  try {
    rpc = await res.json();
  } catch {
    stderr.write(`Error: non-JSON HTTP ${res.status} from ${endpoint}\n`);
    return 1;
  }

  const result = rpc?.result?.structuredContent;
  if (!res.ok || rpc?.error || rpc?.result?.isError || !result) {
    stderr.write(`Error: ${rpc?.error?.message || result?.error || "EPR calculation failed."}\n`);
    return 1;
  }

  const installUrl = `${origin}/go/packledger?src=${src}`;
  const voidPct = args.voidSpacePct;
  const voidStatus =
    voidPct === undefined
      ? "Not specified"
      : voidPct > 50
        ? `NON-COMPLIANT (${voidPct}% > 50% EU PPWR Art. 24 cap)`
        : `PASS (${voidPct}% <= 50% EU PPWR Art. 24 cap)`;

  const tonnesLabel =
    result.annualEuTonnes ??
    result.totalAnnualTonnes ??
    (typeof result.annualTotalKg === "number" ? (result.annualTotalKg / 1000).toFixed(3) : "calculated");

  const md = [
    `## UK DEFRA, DE LUCID & EU PPWR Packaging EPR Estimate`,
    "",
    `- **Monthly Orders:** \`${monthlyOrders}\` (\`${result.annualOrders ?? monthlyOrders * 12}\` / yr)`,
    `- **Estimated Annual UK/EU Packaging Mass:** \`${tonnesLabel}\` tonnes`,
    `- **EU PPWR Art. 24 Void-Space Check:** **${voidStatus}**`,
    `- **Automate Filings on Shopify (UK DEFRA RPD CSV, DE ZSVR LUCID XML, FR CITEO):** **[Install PackLedger](${installUrl})**`,
    "",
  ].join("\n");

  appendGithubSummary(env, md);
  appendGithubOutput(env, {
    status: voidPct !== undefined && voidPct > 50 ? "ppwr-void-breach" : "ok",
    "install-url": installUrl,
  });

  if (flags.json) {
    stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  } else {
    stdout.write(`${md}\n`);
  }
  return 0;
}

export function startStdioBridge({
  stdin = process.stdin,
  stdout = process.stdout,
  stderr = process.stderr,
  endpoint = getMcpEndpoint(),
  fetchImpl = globalThis.fetch,
} = {}) {
  let sessionId = null;

  function writeJsonLine(payload) {
    stdout.write(`${JSON.stringify(payload)}\n`);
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
        writeJsonLine(JSON.parse(data));
      } catch {
        stderr.write(`[northfield-mcp] Ignored non-JSON SSE event\n`);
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
        error: { code: -32700, message: `Parse error: ${err.message}` },
      });
      return;
    }

    const needsReply = expectsReply(msg);
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      "User-Agent": `northfield-compliance-skills/${VERSION}`,
    };
    if (sessionId) headers["mcp-session-id"] = sessionId;

    let res;
    try {
      res = await fetchImpl(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(msg),
      });
    } catch (err) {
      stderr.write(`[northfield-mcp] Network error: ${err?.message || err}\n`);
      if (needsReply) {
        writeJsonLine({
          jsonrpc: "2.0",
          id: getReplyId(msg),
          error: { code: -32000, message: `Upstream connection failed: ${err?.message || err}` },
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
          error: { code: -32000, message: `Empty HTTP ${res.status} response from ${endpoint}` },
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
      stderr.write(`[northfield-mcp] Non-JSON HTTP ${res.status} response from ${endpoint}\n`);
      if (needsReply) {
        writeJsonLine({
          jsonrpc: "2.0",
          id: getReplyId(msg),
          error: {
            code: -32000,
            message: `Unexpected HTTP ${res.status} response: ${bodyText.slice(0, 200)}`,
          },
        });
      }
    }
  }

  const rl = readline.createInterface({
    input: stdin,
    crlfDelay: Infinity,
  });

  let queue = Promise.resolve();
  rl.on("line", (line) => {
    queue = queue.then(() => forwardLine(line));
  });

  return new Promise((resolve) => {
    rl.on("close", () => {
      queue.finally(resolve);
    });
  });
}

export async function runCli(
  argv = process.argv.slice(2),
  {
    stdin = process.stdin,
    stdout = process.stdout,
    stderr = process.stderr,
    fetchImpl = globalThis.fetch,
    env = process.env,
  } = {}
) {
  if (argv.includes("--version") || argv.includes("-v")) {
    stdout.write(`${VERSION}\n`);
    return 0;
  }
  if (argv.includes("--help") || argv.includes("-h")) {
    stdout.write(renderHelp(getMcpEndpoint(env)));
    return 0;
  }

  const cmd = argv[0];
  if (cmd === "grade") {
    const { positionals, flags } = parseFlags(argv.slice(1));
    return handleGradeCommand(positionals, flags, { stdout, stderr, fetchImpl, env });
  }
  if (cmd === "epr") {
    const { flags } = parseFlags(argv.slice(1));
    return handleEprCommand(flags, { stdout, stderr, fetchImpl, env });
  }

  if (cmd) {
    stderr.write(`Unknown command '${cmd}'. Run with --help for usage.\n`);
    return 1;
  }

  await startStdioBridge({
    stdin,
    stdout,
    stderr,
    endpoint: getMcpEndpoint(env),
    fetchImpl,
  });
  return 0;
}

function safeRealpath(targetPath, realpathFn = fs.realpathSync) {
  try {
    return realpathFn(targetPath);
  } catch {
    return path.resolve(targetPath);
  }
}

export function isDirectCliInvocation(
  argv1 = process.argv[1],
  metaUrl = import.meta.url,
  realpathFn = fs.realpathSync,
  urlToPathFn = fileURLToPath
) {
  if (!argv1) return false;
  const resolvedArg = safeRealpath(argv1, realpathFn).replace(/\\/g, "/");
  const resolvedMeta = safeRealpath(urlToPathFn(metaUrl), realpathFn).replace(/\\/g, "/");
  return process.platform === "win32"
    ? resolvedArg.toLowerCase() === resolvedMeta.toLowerCase()
    : resolvedArg === resolvedMeta;
}

if (isDirectCliInvocation()) {
  process.stdout.on("error", (err) => {
    if (err && err.code === "EPIPE") process.exit(0);
    process.stderr.write(`[northfield-mcp] stdout error: ${err?.message || err}\n`);
    process.exit(1);
  });
  for (const sig of ["SIGINT", "SIGTERM"]) {
    process.on(sig, () => process.exit(0));
  }
  runCli().then((code) => process.exit(code));
}
