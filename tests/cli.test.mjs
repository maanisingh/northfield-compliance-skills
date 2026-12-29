import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import { runCli, startStdioBridge } from "../bin/northfield-mcp.mjs";

function createIoCapture() {
  let out = "";
  let err = "";
  return {
    stdout: { write: (s) => { out += String(s); } },
    stderr: { write: (s) => { err += String(s); } },
    getOut: () => out,
    getErr: () => err,
  };
}

test("prints v2.0.0 on --version", async () => {
  const io = createIoCapture();
  const code = await runCli(["--version"], { ...io, env: {} });
  assert.equal(code, 0);
  assert.equal(io.getOut().trim(), "2.0.0");
});

test("grade subcommand writes GITHUB_STEP_SUMMARY & GITHUB_OUTPUT with attributed /go/<slug>?src=gh-action links", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "nf-cli-"));
  const summaryPath = path.join(tmpDir, "summary.md");
  const outputPath = path.join(tmpDir, "output.txt");
  const io = createIoCapture();

  let calledUrl = "";
  let calledUa = "";
  const mockFetch = async (url, init) => {
    calledUrl = String(url);
    calledUa = init?.headers?.["User-Agent"] || "";
    return new Response(
      JSON.stringify({
        domain: "example.co.uk",
        overallScore: 88,
        grade: "A",
        platforms: ["Shopify"],
        headers: { hsts: true, csp: true },
        dnsEmail: { dmarcPolicy: "reject", spfPass: true, mtaStsPass: true },
        storefrontSignals: { imgAltPct: 92 },
        agentAndSecurityDiscovery: { llmsTxt200: true, mcpJson200: false, securityTxt200: true },
        gaps: ["no_mcp_json"],
        recommendedLiveApps: [
          {
            slug: "packledger",
            name: "PackLedger",
            ecosystem: "Shopify",
            installTrackUrl: "https://northfieldsoftware.co.uk/go/packledger?src=web",
            pricingSummary: "$0 Free / $29 Starter",
            reason: "Automate UK DEFRA & EU PPWR.",
          },
        ],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };

  const code = await runCli(
    ["grade", "example.co.uk", "--fail-under", "70", "--source", "gh-action"],
    {
      ...io,
      fetchImpl: mockFetch,
      env: { GITHUB_STEP_SUMMARY: summaryPath, GITHUB_OUTPUT: outputPath },
    }
  );

  assert.equal(code, 0);
  assert.match(calledUrl, /\/api\/grade-storefront\?domain=example\.co\.uk&src=gh-action/);
  assert.match(calledUa, /northfield-gh-action\/2\.0\.0/);

  const summary = fs.readFileSync(summaryPath, "utf8");
  assert.match(summary, /88\/100/);
  assert.match(summary, /https:\/\/northfieldsoftware\.co\.uk\/go\/packledger\?src=gh-action/);

  const ghOut = fs.readFileSync(outputPath, "utf8");
  assert.match(ghOut, /score=88/);
  assert.match(ghOut, /grade=A/);
});

test("grade subcommand exits 1 when score < --fail-under or when upstream returns HTTP 400", async () => {
  const ioLow = createIoCapture();
  const lowCode = await runCli(["grade", "example.co.uk", "--fail-under", "95"], {
    ...ioLow,
    env: {},
    fetchImpl: async () =>
      new Response(
        JSON.stringify({
          domain: "example.co.uk",
          overallScore: 82,
          grade: "B",
          platforms: [],
          headers: { hsts: true, csp: false },
          dnsEmail: { dmarcPolicy: "none", spfPass: true, mtaStsPass: false },
          storefrontSignals: { imgAltPct: 75 },
          agentAndSecurityDiscovery: { llmsTxt200: false, mcpJson200: false, securityTxt200: false },
          gaps: ["missing_csp"],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      ),
  });
  assert.equal(lowCode, 1);
  assert.match(ioLow.getErr(), /below --fail-under threshold 95/i);

  const ioBad = createIoCapture();
  const badCode = await runCli(["grade", "127.0.0.1"], {
    ...ioBad,
    env: {},
    fetchImpl: async () =>
      new Response(JSON.stringify({ error: "Please enter a valid public domain name." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
  });
  assert.equal(badCode, 1);
  assert.match(ioBad.getErr(), /valid public domain/i);
});

test("epr subcommand calls MCP estimate_packaging_epr_compliance and outputs /go/packledger?src=cli link", async () => {
  const io = createIoCapture();
  const code = await runCli(
    ["epr", "--orders", "4500", "--cardboard-g", "150", "--plastic-g", "20", "--void-pct", "58"],
    {
      ...io,
      env: {},
      fetchImpl: async (_url, init) => {
        const body = JSON.parse(init.body);
        assert.equal(body.method, "tools/call");
        assert.equal(body.params.name, "estimate_packaging_epr_compliance");
        assert.equal(body.params.arguments.monthlyOrders, 4500);
        assert.equal(body.params.arguments.voidSpacePct, 58);
        return new Response(
          JSON.stringify({
            jsonrpc: "2.0",
            id: body.id,
            result: {
              structuredContent: {
                annualOrders: 54000,
                totalAnnualTonnes: 9.99,
                ppwrVoidSpaceCompliant: false,
                voidSpacePct: 58,
              },
            },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      },
    }
  );
  assert.equal(code, 0);
  assert.match(io.getOut(), /https:\/\/northfieldsoftware\.co\.uk\/go\/packledger\?src=cli/);
  assert.match(io.getOut(), /58%/);
});

test("stdio MCP bridge forwards JSON-RPC initialize with User-Agent northfield-compliance-skills/2.0.0", async () => {
  const stdin = new PassThrough();
  const io = createIoCapture();
  let seenUa = "";

  const done = startStdioBridge({
    stdin,
    stdout: io.stdout,
    stderr: io.stderr,
    endpoint: "https://northfieldsoftware.co.uk/mcp",
    fetchImpl: async (_url, init) => {
      seenUa = init.headers["User-Agent"];
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          result: { serverInfo: { name: "northfield-software-mcp", version: "2.0.0" } },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    },
  });

  stdin.write(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }) + "\n");
  stdin.end();
  await done;

  assert.equal(seenUa, "northfield-compliance-skills/2.0.0");
  const parsed = JSON.parse(io.getOut().trim());
  assert.equal(parsed.result.serverInfo.version, "2.0.0");
});

test("rejects non-numeric, boolean, or out-of-range --fail-under and epr numeric flags instead of silently passing", async () => {
  for (const badArgs of [
    ["grade", "example.co.uk", "--fail-under", "abc"],
    ["grade", "example.co.uk", "--fail-under"],
    ["grade", "example.co.uk", "--fail-under", "120"],
    ["epr", "--orders"],
    ["epr", "--orders", "4500", "--void-pct", "abc"],
  ]) {
    const io = createIoCapture();
    const code = await runCli(badArgs, {
      ...io,
      env: {},
      fetchImpl: async () => new Response("{}", { status: 200 }),
    });
    assert.equal(code, 1, `expected exit 1 for ${badArgs.join(" ")}`);
  }

  // Empty --void-pct "" (as from empty GitHub Action input) must be treated as omitted, NOT coerced to 0% PASS
  const ioEmptyVoid = createIoCapture();
  const codeEmpty = await runCli(["epr", "--orders", "4500", "--void-pct", ""], {
    ...ioEmptyVoid,
    env: {},
    fetchImpl: async (_url, init) => {
      const body = JSON.parse(init.body);
      assert.equal(body.params.arguments.voidSpacePct, undefined);
      return new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          id: body.id,
          result: { structuredContent: { annualOrders: 54000, annualEuTonnes: 3.12 } },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    },
  });
  assert.equal(codeEmpty, 0);
  assert.match(ioEmptyVoid.getOut(), /Not specified/);
});

test("isDirectCliInvocation resolves POSIX npx bin symlinks to real script path", async () => {
  const mod = await import("../bin/northfield-mcp.mjs");
  assert.equal(typeof mod.isDirectCliInvocation, "function");
  const fakeImportMetaUrl = "file:///opt/pkg/bin/northfield-mcp.mjs";
  const fakeSymlinkArgv1 = "/opt/pkg/node_modules/.bin/northfield-mcp";
  const matched = mod.isDirectCliInvocation(
    fakeSymlinkArgv1,
    fakeImportMetaUrl,
    (p) => (p === fakeSymlinkArgv1 ? "/opt/pkg/bin/northfield-mcp.mjs" : p),
    () => "/opt/pkg/bin/northfield-mcp.mjs"
  );
  assert.equal(matched, true);
});
