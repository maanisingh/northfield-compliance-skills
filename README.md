# Northfield Storefront & Packaging Compliance Gate — GitHub Action, `npx` CLI & Zero-Auth MCP (`v2.0.0`)

[![Northfield Software MCP connector](https://glama.ai/mcp/connectors/uk.co.northfieldsoftware/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/uk.co.northfieldsoftware/mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-uk.co.northfieldsoftware%2Fmcp%20v2.0-0ea5e9)](https://registry.modelcontextprotocol.io/v0.1/servers?search=northfieldsoftware)
[![GitHub Action](https://img.shields.io/badge/GitHub%20Action-maanisingh%2Fnorthfield--compliance--skills%40v2-2563eb?logo=githubactions&logoColor=white)](./action.yml)
[![Auth](https://img.shields.io/badge/Auth-None%20(Zero--Auth%20Read--Only)-16a34a)](https://northfieldsoftware.co.uk/mcp)

Official **NORTHFIELD SOFTWARE LTD** (`UK #17612178`) **GitHub Action CI Compliance Gate**, zero-dependency **`npx` CLI**, **Streamable HTTP MCP server** (`https://northfieldsoftware.co.uk/mcp`, **46 read-only tools**), and `SKILL.md` agent playbooks for UK/EU e-commerce & SaaS teams.

---

## 1. Run in GitHub Actions CI (`uses: maanisingh/northfield-compliance-skills@v2`)

Audit your storefront's live **HTTPS/HSTS/CSP**, **DMARC/SPF/MTA-STS**, **WCAG 2.2 image-alt coverage**, **AI agent discovery** (`/llms.txt`, `/.well-known/mcp.json`), or **UK DEFRA / Germany LUCID / EU PPWR Art. 24 (50% void-space) Packaging EPR** on every deploy — with automatic Markdown scorecards posted directly to `$GITHUB_STEP_SUMMARY`:

```yaml
name: Storefront & Packaging Compliance Gate
on:
  push:
    branches: [main]
  schedule:
    - cron: "0 8 * * 1"

jobs:
  compliance-audit:
    runs-on: ubuntu-latest
    steps:
      - name: Grade Live Storefront DNS, CSP, WCAG & AI Readiness
        uses: maanisingh/northfield-compliance-skills@v2
        with:
          mode: grade
          domain: northfieldsoftware.co.uk
          fail-under: "75"

      - name: Check EU PPWR Art. 24 Void-Space & UK DEFRA / DE LUCID EPR
        uses: maanisingh/northfield-compliance-skills@v2
        with:
          mode: epr
          monthly-orders: "4500"
          cardboard-grams: "150"
          plastic-grams: "20"
          void-space-pct: "38"
```

---

## 2. Zero-Install `npx` CLI (`Node.js >= 18`, `0` Dependencies)

```bash
# Audit any public domain's HTTPS headers, DMARC/SPF, WCAG alt % & AI discovery
npx -y github:maanisingh/northfield-compliance-skills grade myshop.co.uk --fail-under 75

# Estimate annual UK DEFRA RPD, Germany ZSVR LUCID & EU PPWR Art. 24 packaging obligations
npx -y github:maanisingh/northfield-compliance-skills epr --orders 4500 --cardboard-g 150 --plastic-g 20 --void-pct 58
```

---

## 3. Live Self-Serve Northfield Apps (Automated Remediations)

When the CLI, GitHub Action, or MCP tools flag a compliance or revenue-leakage gap, install the matching production app directly:

| Ecosystem | Live Product | What It Automates | Install |
|---|---|---|---|
| **Shopify App Store** | **PackLedger** | Zero-PII SKU packaging weights, **Germany ZSVR LUCID XML**, **UK DEFRA RPD CSV**, **France CITEO CSV**, **EU PPWR Art. 24 3D Void-Space Lab** & SHA-256 DoC PDFs (`$0` Free / `$29` Starter). | [**Install on Shopify**](https://northfieldsoftware.co.uk/go/packledger?src=github) |
| **Stripe Marketplace** | **PartnerLedger** | Native Stripe Dashboard double-entry affiliate commission ledger with automatic refund & chargeback clawbacks (`£0` up to 3 partners). | [**Install on Stripe**](https://northfieldsoftware.co.uk/go/partnerledger?src=github) |
| **Wix App Market** | **OrderShield** | Pre-payment disposable-email & bot blocking + selective **3D Secure 2.2** risk triggers inside Wix Stores (`$0` Free Guard tier). | [**Install on Wix**](https://northfieldsoftware.co.uk/go/ordershield?src=github) |
| **Wix App Market** | **ClaimVault** | Self-funded checkout shipping protection where merchants keep **100% of protection fees** + branded claims portal. | [**Install on Wix**](https://northfieldsoftware.co.uk/go/claimvault?src=github) |
| **Wix App Market** | **TermsVault** | B2B Net-30/60 trade-credit limits, company tax-ID gating & invoice governance for Wix Stores. | [**Install on Wix**](https://northfieldsoftware.co.uk/go/termsvault?src=github) |
| **Apify Store** | **EAA & WCAG 2.2 Crawler** | Multi-page Deque `axe-core` WCAG 2.2 AA & EN 301 549 audits with component deduplication (`$5/mo` free Apify credit). | [**Run on Apify**](https://northfieldsoftware.co.uk/go/apify-eaa-wcag?src=github) |
| **Apify Store** | **Docling RAG Extractor** | IBM Docling + TableFormer layout-aware PDF/DOCX/Office to Markdown, tables & RAG chunks. | [**Run on Apify**](https://northfieldsoftware.co.uk/go/apify-docling-rag?src=github) |
| **Apify Store** | **9 Public Intelligence Actors** | Multi-ATS Jobs (`619+` presets), UK/EU Tech Jobs, StepStone, UK & Poland Property Yields, AutoTrader UK & US Court Citations. | [**Browse All 9 Actors**](https://northfieldsoftware.co.uk/go/apify-store?src=github) |
| **Google Play & F-Droid** | **DebtThaw & IronRack** | 100% offline, zero-ad Kotlin/Compose snowball/avalanche debt planner & gym progressive-overload tracker. | [**Google Play**](https://northfieldsoftware.co.uk/go/debt-thaw?src=github) · [**F-Droid**](https://northfieldsoftware.co.uk/go/fdroid?src=github) |

---

## 4. Connect to Claude Code, Cursor, Antigravity & Stdio MCP Clients

### Claude Code (1-Command HTTP MCP)
```bash
claude mcp add --transport http northfield-compliance https://northfieldsoftware.co.uk/mcp
```

### Cursor (`.cursor/mcp.json` or 1-Click Deeplink)
- **1-Click Install:** [`cursor://anysphere.cursor-deeplink/mcp/install?name=northfield-compliance&config=eyJ1cmwiOiJodHRwczovL25vcnRoZmllbGRzb2Z0d2FyZS5jby51ay9tY3AifQ==`](cursor://anysphere.cursor-deeplink/mcp/install?name=northfield-compliance&config=eyJ1cmwiOiJodHRwczovL25vcnRoZmllbGRzb2Z0d2FyZS5jby51ay9tY3AifQ==)

```json
{
  "mcpServers": {
    "northfield-compliance": {
      "url": "https://northfieldsoftware.co.uk/mcp"
    }
  }
}
```

### Claude Desktop & Stdio MCP Clients (Zero-Install `npx` Bridge)
When run with **no subcommand**, `bin/northfield-mcp.mjs` operates as a zero-dependency stdio-to-HTTP JSON-RPC 2.0 MCP bridge:

```json
{
  "mcpServers": {
    "northfield-compliance": {
      "command": "npx",
      "args": ["-y", "github:maanisingh/northfield-compliance-skills"]
    }
  }
}
```

### Install Official `SKILL.md` Playbooks (`skills.sh`)
```bash
npx skills add maanisingh/northfield-compliance-skills
```

- [`skills/uk-eu-storefront-compliance-audit/SKILL.md`](skills/uk-eu-storefront-compliance-audit/SKILL.md)
- [`skills/stripe-b2b-revenue-governance/SKILL.md`](skills/stripe-b2b-revenue-governance/SKILL.md)
- [`skills/enterprise-dora-nis2-cra-soc2-triage/SKILL.md`](skills/enterprise-dora-nis2-cra-soc2-triage/SKILL.md)

---

## 5. Citation-Grade Guides & Runnable Gist Cookbooks

- [**The 2027 UK & EU Storefront Compliance, Security & AI-Agent Readiness Benchmark (`100,015` Domains)**](guides/01-100k-uk-eu-storefront-compliance-and-ai-agent-benchmark-2027.md) — [Live Explorer](https://northfieldsoftware.co.uk/benchmarks/uk-eu-storefront-compliance-2027)
- [**Automating Germany ZSVR LUCID XML & EU PPWR 40% Void-Space Compliance on Shopify**](guides/02-automating-germany-lucid-xml-and-eu-ppwr-40-percent-void-space-on-shopify.md) — [Python Quickstart Gist](https://gist.github.com/maanisingh/a192b9a1a1dc610fb54efd2ffcf67cf1)
- [**Idempotent Double-Entry Stripe Affiliate & Commission Clawback Ledger on Cloudflare D1**](guides/03-double-entry-stripe-affiliate-commission-clawbacks-on-cloudflare-d1.md) — [Node.js Webhook Gist](https://gist.github.com/maanisingh/05cac3edeb7c45ac84fb5f2517489642)
- [**Selective 3D Secure 2.2 & Self-Funded Shipping Protection for Wix Stores**](guides/04-selective-3d-secure-2-2-and-self-funded-shipping-protection-for-wix-stores.md) — [Wix SPI Gist](https://gist.github.com/maanisingh/4ac71cb51b5a5c0b711eb388d05f4abc)
- [**Zero-Egress Runs-on-Atlassian Forge Architecture for DORA, EU CRA, NIS2 & ISO 27001:2022**](guides/05-zero-egress-runs-on-atlassian-forge-architecture-for-dora-cra-and-iso27001.md) — [Zero-Egress Auditor Gist](https://gist.github.com/maanisingh/53bec4d0e77260abe925d46b168052c1)

---

## Support & Legal Entity

- **Company:** NORTHFIELD SOFTWARE LTD (Registered in England & Wales `#17612178` · D-U-N-S `235620162`)
- **Address:** 89 Queens Head Road, Birmingham, B21 0QJ, United Kingdom
- **Support Email:** [`support@northfieldsoftware.co.uk`](mailto:support@northfieldsoftware.co.uk)
- **Trust Center & Privacy:** [Trust Center](https://northfieldsoftware.co.uk/trust-center.html) · [Privacy Policy](https://northfieldsoftware.co.uk/privacy-policy.html)
