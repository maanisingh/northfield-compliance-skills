# Northfield Software Compliance, FinOps & Agent Skills (`uk.co.northfieldsoftware/mcp`)

[![Northfield Software MCP connector](https://glama.ai/mcp/connectors/uk.co.northfieldsoftware/mcp/badges/score.svg)](https://glama.ai/mcp/connectors/uk.co.northfieldsoftware/mcp)
[![Official MCP Registry](https://img.shields.io/badge/MCP%20Registry-uk.co.northfieldsoftware%2Fmcp-0ea5e9)](https://registry.modelcontextprotocol.io/v0.1/servers?search=northfieldsoftware)
[![Auth](https://img.shields.io/badge/Auth-None%20(Zero--Auth%20Read--Only)-16a34a)](https://northfieldsoftware.co.uk/mcp)
[![Support](https://img.shields.io/badge/Support-support%40northfieldsoftware.co.uk-1e293b)](mailto:support@northfieldsoftware.co.uk)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-maanisingh-northfield-compliance-skills-a8b3a6eb/badge.svg)](https://www.tensorblock.co/mcp/servers/github-maanisingh-northfield-compliance-skills-a8b3a6eb)


Official **NORTHFIELD SOFTWARE LTD** (`UK #17612178`) zero-auth **Streamable HTTP MCP server** (`https://northfieldsoftware.co.uk/mcp`), official `SKILL.md` agent playbooks, citation-grade UK/EU regulatory & architecture guides, runnable Gist cookbooks, and interactive UK/EU regulatory & B2B FinOps calculators.

- **Remote MCP Endpoint:** `https://northfieldsoftware.co.uk/mcp` (Protocol `2025-03-26` / `2025-06-18`, Streamable HTTP, `auth: none`, read-only)
- **Well-Known Metadata:** [`/.well-known/mcp.json`](https://northfieldsoftware.co.uk/.well-known/mcp.json) · [`/.well-known/agent-card.json`](https://northfieldsoftware.co.uk/.well-known/agent-card.json) · [`/llms.txt`](https://northfieldsoftware.co.uk/llms.txt)
- **Official MCP Registry ID:** `uk.co.northfieldsoftware/mcp`
- **Glama Connector:** https://glama.ai/mcp/connectors/uk.co.northfieldsoftware/mcp
- **Website & Tool Hub:** https://northfieldsoftware.co.uk · https://northfieldsoftware.co.uk/tools
- **Trust Center & Agency Co-Delivery:** [Trust Center](https://northfieldsoftware.co.uk/trust-center.html) · [For Agencies & Partners](https://northfieldsoftware.co.uk/for-agencies.html)
- **Support & Security Contact:** `support@northfieldsoftware.co.uk`

---

## 1-Click Install Snippets

### Cursor (1-Click Deeplink & `.cursor/mcp.json`)

- **1-Click Install:** [`cursor://anysphere.cursor-deeplink/mcp/install?name=northfield-compliance&config=eyJ1cmwiOiJodHRwczovL25vcnRoZmllbGRzb2Z0d2FyZS5jby51ay9tY3AifQ==`](cursor://anysphere.cursor-deeplink/mcp/install?name=northfield-compliance&config=eyJ1cmwiOiJodHRwczovL25vcnRoZmllbGRzb2Z0d2FyZS5jby51ay9tY3AifQ==)

Or add to `.cursor/mcp.json` (or `~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "northfield-compliance": {
      "url": "https://northfieldsoftware.co.uk/mcp"
    }
  }
}
```

### Claude Code (CLI & `.mcp.json`)

```bash
claude mcp add --transport http northfield-compliance https://northfieldsoftware.co.uk/mcp
```

Or commit `.mcp.json` at your repository root:

```json
{
  "mcpServers": {
    "northfield-compliance": {
      "type": "http",
      "url": "https://northfieldsoftware.co.uk/mcp"
    }
  }
}
```

### Antigravity (`~/.gemini/antigravity/mcp_config.json`)

```json
{
  "mcpServers": {
    "northfield-compliance": {
      "serverUrl": "https://northfieldsoftware.co.uk/mcp"
    }
  }
}
```

### ChatGPT / OpenAI & Custom HTTP MCP Clients

- **Server URL:** `https://northfieldsoftware.co.uk/mcp`
- **Transport:** `Streamable HTTP`
- **Authentication:** `None` (no API key, OAuth, or login wall required; all tools are read-only)

### Claude Desktop & Stdio MCP Clients (Zero-Install `npx` Bridge)

Run the zero-dependency stdio-to-HTTP JSON-RPC 2.0 wrapper (`bin/northfield-mcp.mjs`) directly with `npx` — no global install or `mcp-remote` package required:

```bash
npx -y github:maanisingh/northfield-compliance-skills
```

Add to **Claude Desktop** (`claude_desktop_config.json`) or any local stdio MCP harness:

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

Or build and run the included `Dockerfile` (`glama.json` verified):

```bash
docker build -t northfield-compliance-mcp .
docker run -i --rm northfield-compliance-mcp
```

*(Set `NORTHFIELD_MCP_URL` to override the default `https://northfieldsoftware.co.uk/mcp` endpoint if needed.)*

### Install Official `SKILL.md` Playbooks (`skills.sh`)

```bash
npx skills add maanisingh/northfield-compliance-skills
```

---

## Live Zero-Auth MCP Tools Directory (`https://northfieldsoftware.co.uk/mcp`)

All **22 live read-only tools** (16 core compliance, benchmark & FinOps tools plus 6 expanded UK/EU regulatory tools) verified against `tools/list` on `https://northfieldsoftware.co.uk/mcp`:

| # | Tool Name | Title | Description |
|---|---|---|---|
| 1 | `search_northfield_catalog` | Search Northfield Software Catalog | Search Northfield Software Ltd's 27+ live & enterprise compliance, FinOps, e-commerce, and offline mobile apps across Shopify, Stripe, Wix, Atlassian, Zendesk, monday.com, Apify, and Android. Returns marketplace install URLs, pricing tiers, and compliance standards. |
| 2 | `estimate_packaging_epr_compliance` | Estimate UK, EU PPWR & US Packaging EPR Compliance | Calculate annual packaging tonnage and threshold obligations across UK DEFRA RPD, Germany ZSVR LUCID, France CITEO, EU PPWR Article 24 (50% empty/void-space cap), and US State EPR (CA SB 54, OR, CO, MN, MD, WA), returning actionable steps and direct PackLedger install links. |
| 3 | `evaluate_checkout_fraud_3ds_strategy` | Evaluate Checkout Fraud & Selective 3DS 2.2 Strategy | Recommend pre-payment fraud blocking rules and selective 3D Secure 2.2 thresholds by average order value (AOV) and chargeback profile for e-commerce and Wix Stores, with direct install links to OrderShield and ClaimVault. |
| 4 | `compare_debt_snowball_vs_avalanche` | Compare Debt Snowball vs. Avalanche Payoff | Compute exact months-to-payoff and total interest saved between Debt Snowball (lowest balance first) and Debt Avalanche (highest APR first) strategies for a list of debts, linking to DebtThaw (offline FOSS Android app on Google Play & F-Droid). |
| 5 | `get_apify_actor_mcp_quickstart` | Get Apify Actor MCP & API Quickstart | Return ready-to-run MCP server config, curl, Python, and Node.js snippets for any of Northfield Software's 9 public Apify Store Actors (UK/EU tech jobs, Multi-ATS 619+ presets, UK & Poland property yields, AutoTrader UK, Docling RAG, US Court Opinions, EAA/WCAG crawler). |
| 6 | `get_uk_eu_compliance_benchmark_50k` | Get 100,015-Domain UK & EU Storefront Compliance Benchmark (Legacy Alias) | Backward-compatible alias returning exact empirical KPIs from Northfield Software's upgraded 100,015-domain (85,437 reachable, Shards 1-24: 88,555 census + 11,460 EU Single Market) UK & EU storefront compliance, DMARC, CSP/HSTS subsample, WCAG alt, and AI discovery (/llms.txt, mcp.json) audit, with optional platform filter and live PackLedger/PartnerLedger links. |
| 7 | `get_uk_eu_compliance_benchmark` | Get 100,015-Domain UK & EU Storefront Compliance Benchmark | Return exact empirical KPIs from Northfield Software's 100,015-domain (85,437 reachable, Shards 1-24: 88,555 .co.uk/.de/.fr/.nl/.eu census + 11,460 EU Single Market) UK & EU storefront compliance, DMARC, CSP (61,853/83,713 Shards 1-3 & 5-24), HSTS (51,147/82,056 Shards 5-24), WCAG alt, and AI discovery (/llms.txt, mcp.json) audit, plus the 24-model verified Int8 ONNX count. |
| 8 | `evaluate_pci_dss_643_script_csp` | Evaluate PCI DSS v4.0.1 Req. 6.4.3 & 11.6.1 Script & CSP | Audit checkout/payment-page HTML <script> tags and Content-Security-Policy headers against PCI DSS v4.0.1 Req. 6.4.3 (external vs same-origin vs inline inventory, W3C SRI digest lengths, crossorigin, payment SDKs vs marketing tags) and Req. 11.6.1 (script-src unsafe-inline/unsafe-eval/wildcard/reporting), returning a QSA Req. 6.4.3 written justification Markdown table. |
| 9 | `calculate_eu_cra_art14_deadlines` | Calculate EU CRA Article 14 Vulnerability & Incident Deadlines | Compute exact UTC deadlines under EU Cyber Resilience Act (Regulation (EU) 2024/2847) Article 14 (24h Early Warning, 72h Notification, 14d post-mitigation Final Report for actively exploited vulnerabilities or 1-month Final Report for severe incidents) plus conformity pathway and ENISA SRP/CSIRT filing duties. |
| 10 | `calculate_asc606_saas_revrec_waterfall` | Calculate ASC 606 / IFRS 15 SaaS RevRec Waterfall | Compute relative Standalone Selling Price (SSP) allocation between ratable SaaS subscriptions and point-in-time onboarding fees, optional mid-term expansion modifications, and a penny-reconciled monthly deferred revenue waterfall, linking to RevRecVault and PartnerLedger. |
| 11 | `evaluate_soc2_cc6_access_review_sla` | Evaluate SOC 2 Type II CC6 Access Review & SLA | Assess AICPA SOC 2 Type II CC6.1-CC6.3 quarterly access review coverage, 24-hour terminated-user revocation SLA compliance, service account key rotation, audit sample workload, and exception posture, linking to soc2-access-review-vault and Apify Actor #13. |
| 12 | `get_uk_eu_cohort_compliance_benchmark` | Get UK & EU Country or Platform Cohort Benchmark | Return exact empirical compliance rates (weak/missing DMARC, missing CSP, missing HSTS, low static img alt %, /llms.txt, /.well-known/mcp.json, shipping policy exposure), platform/vertical mix, sample priority domains, and recommended live Northfield apps for any of the 8 country or platform cohorts extracted from 100,015 audited domains. |
| 13 | `evaluate_dora_art28_roi_readiness` | Evaluate DORA Art. 28(3) RoI, ISO 17442 LEI & Art. 30 ICT Contracts | Score ESA 15-template Register of Information (B_01.01-B_07.01 + B_99.01) readiness under Regulation (EU) 2022/2554 & Implementing Regulation (EU) 2024/2956, validate 20-char ISO 17442 LEI via Mod 97-10, and analyze Art. 30(2)-(3) exit, audit, and subcontracting gaps, linking to dora-roi-ict-contract-vault (Forge #11) and Apify Actor #1. |
| 14 | `grade_domain_email_dns_security` | Grade Live Domain Email & DNS Security Posture | Passively audit live MX, RFC 7208 SPF (<=10 lookups), RFC 7489 DMARC, RFC 8461 MTA-STS, RFC 8460 TLS-RPT, BIMI, and DNS CAA records for any public domain over Cloudflare DNS-over-HTTPS. |
| 15 | `grade_live_storefront_posture` | Grade Live UK/EU Storefront & DNS Compliance Posture | Run an SSRF-immune live HTTPS and Cloudflare DoH compliance audit of any public storefront for Shopify/Wix/WooCommerce/Stripe/BigCommerce/Magento detection, HSTS/CSP/security headers, DMARC/SPF/MTA-STS, WCAG image alt & <html lang>, /llms.txt, /.well-known/mcp.json, /.well-known/security.txt, and 100,015-domain benchmark comparison. |
| 16 | `evaluate_eu_pay_transparency_art9_gap` | Evaluate EU Pay Transparency Art. 5/9 (>=5% Gap) & Annex III §4 Hiring AI | Deterministically evaluate Directive (EU) 2023/970 Art. 5 salary-band/pay-history compliance, Art. 9(1) >=5% gender pay-gap joint-assessment triggers & headcount reporting cadences, and Regulation (EU) 2024/1689 Annex III §4 hiring AI Art. 26 human oversight / Art. 5(1)(f) emotion-AI rules. |
| 17 | `evaluate_eu_data_act_cloud_switching` | Evaluate EU Data Act Art. 25–32 Cloud Switching & Egress Fee | Deterministically evaluate EU Data Act (Regulation (EU) 2023/2854 Art. 25, 29, 30, 32) cloud switching/egress fee legality (mandatory EUR 0.00 ban from 2027-01-12 under Art. 29(1) vs. direct-cost cap through 2027-01-11), 60-day notice ceiling, 30-day/210-day transitional exit SLA, >=30-day post-transition retrieval, and Art. 30/32 controls. |
| 18 | `evaluate_uk_eccta_fraud_procedures` | Evaluate UK ECCTA 2023 s.199 Failure-to-Prevent-Fraud Readiness | Deterministically evaluate UK Economic Crime and Corporate Transparency Act 2023 (ss. 199–206, in force 1 Sept 2025) large-organisation scope (>= 2 of 3: >250 staff, >£36M turnover, >£18M balance sheet) and score all 6 Home Office Reasonable Fraud Prevention Procedures principles. |
| 19 | `evaluate_psd2_sca_tra_exemption` | Evaluate EU/UK PSD2 RTS & PSR SCA TRA Exemption Thresholds | Deterministically evaluate EU/UK PSD2 RTS (Reg. 2018/389 Art. 11–18) & PSR Strong Customer Authentication exemptions: TRA fraud-rate ceilings (<=€100 @ <=0.13%, <=€250 @ <=0.06%, <=€500 @ <=0.01%), Low-Value <=€30/€100/<5 txns, Art. 17 Corporate B2B, and MIT network_transaction_id soft-decline prevention. |
| 20 | `evaluate_fda_part11_annex11_csv` | Evaluate FDA 21 CFR Part 11, EU GMP Annex 11 & GAMP 5 CSV Readiness | Deterministically evaluate FDA 21 CFR Part 11 (§11.10, §11.50, §11.70, §11.100), EU GMP Annex 11 & GAMP 5 Computerized System Validation (CSV) across GAMP categories 1/3/4/5, IQ/OQ/PQ RTM coverage, dual-meaning e-signatures, and ALCOA+ audit trails. |
| 21 | `evaluate_uk_dmcca_subscription_compliance` | Evaluate UK DMCCA 2024 Subscription & Drip-Pricing Exposure | Deterministically compute UK DMCCA 2024 CMA direct administrative fine ceilings (max(£300k, 10% turnover) and max(£15k/day, 5% daily turnover)), April 2025 drip pricing and Schedule 20 fake-review rules, and Part 4 Ch. 2 ss. 254–279 subscription controls (KPCI, renewal reminders, 14-day cooling-off, and 1-step online exit). |
| 22 | `evaluate_eu_mdr_art87_vigilance_sla` | Evaluate EU MDR Art. 87 Vigilance SLA & IEC 62304 SaMD Readiness | Deterministically compute EU MDR (Reg. 2017/745 Art. 83–87) serious incident vigilance deadlines (2d public health threat, 10d death/unanticipated deterioration, 15d other serious incident, or PMS/PSUR trend), map IEC 62304 Class A/B/C × MDR Class I–III deliverables, and enforce the ISO 13485 §8.5.2 CAPA VoE closure gate. |

---

## Technical & Regulatory Authority Guides (`guides/*.md`)

Citation-grade engineering architectures, empirical benchmark findings, and regulatory compliance deep dives:

| # | Guide | Topic & Key Findings | Companion Calculators & Products |
|---|---|---|---|
| 1 | [**The 2027 UK & EU Storefront Compliance, Security & AI-Agent Readiness Benchmark**](guides/01-100k-uk-eu-storefront-compliance-and-ai-agent-benchmark-2027.md) | Empirical study of **100,015** UK & EU domains (`85,437` reachable across 24 shards): `70.3%` weak/missing DMARC, `73.9%` missing CSP, `62.3%` missing HSTS, `21.9%` `/llms.txt`, `10.1%` `/.well-known/mcp.json`. | [MCP & Apify Config Builder](https://northfieldsoftware.co.uk/calculators/apify-mcp-config-builder.html) · [100K Benchmark](https://northfieldsoftware.co.uk/benchmarks/uk-eu-storefront-compliance-2027) |
| 2 | [**Automating Germany ZSVR LUCID XML & EU PPWR 40% Void-Space Compliance on Shopify**](guides/02-automating-germany-lucid-xml-and-eu-ppwr-40-percent-void-space-on-shopify.md) | Zero-PII webhook sanitization, 3D void-space math (`40%` guardrail vs. `50%` PPWR Art. 24 cap), 85th-percentile carton right-sizing, and 8-fraction ZSVR LUCID XML + SHA-256 export. | [Shopify PPWR Void-Space Grader](https://northfieldsoftware.co.uk/calculators/shopify-ppwr-void-space-grader.html) · [PackLedger](https://apps.shopify.com/packledger-5) |
| 3 | [**Idempotent Double-Entry Stripe Affiliate & Commission Clawback Ledger on Cloudflare D1**](guides/03-double-entry-stripe-affiliate-commission-clawbacks-on-cloudflare-d1.md) | Append-only `BigInt` minor-unit ledger, composite `(merchant_account_id, idempotency_key)` uniqueness, out-of-order `pending_charge_adjustments` replay, and won-dispute reinstatement. | [Stripe Affiliate Clawback Calculator](https://northfieldsoftware.co.uk/calculators/stripe-affiliate-clawback-calculator.html) · [PartnerLedger](https://marketplace.stripe.com/apps/partnerledger) |
| 4 | [**Selective 3D Secure 2.2 & Self-Funded Shipping Protection for Wix Stores**](guides/04-selective-3d-secure-2-2-and-self-funded-shipping-protection-for-wix-stores.md) | Native `@wix/ecom/service-plugins` pre-payment validation & `additionalFees` SPIs with bounded 2,000-key LRU velocity tracking, `2,200ms` timeout guard, and store-credit profit math. | [Wix Profit Protection Calculator](https://northfieldsoftware.co.uk/calculators/wix-profit-protection-calculator.html) · [OrderShield](https://www.wix.com/app-market/42eeef7b-398b-42ba-8af1-20b56e4cafe8) · [ClaimVault](https://www.wix.com/app-market/08cddf14-d95a-41c0-b86d-a9b29ce54362) |
| 5 | [**Zero-Egress Runs-on-Atlassian Forge Architecture for DORA, EU CRA, NIS2 & ISO 27001:2022**](guides/05-zero-egress-runs-on-atlassian-forge-architecture-for-dora-cra-and-iso27001.md) | Architectural proof of `0` `permissions.external` & `0` `remotes` across 14 Jira/Confluence Vaults (`@forge/kvs` + Forge SQL `mysql`), SHA-256 `prevHash->entryHash`, and UTC statutory timers. | [Atlassian Zero-Egress CISO Matrix](https://northfieldsoftware.co.uk/calculators/atlassian-zero-egress-ciso-matrix.html) · [Zero-Egress Suite](https://northfieldsoftware.co.uk/solutions/atlassian-zero-egress-compliance-suite) |

---

## Public Runnable Gists & Quickstarts

Zero-dependency runnable cookbooks (Python 3 stdlib, Node.js 20+ ESM, and valid JSON) wired directly to `https://northfieldsoftware.co.uk/mcp`:

| # | Gist Cookbook | Runtime / Format | What It Runs & Target Funnel |
|---|---|---|---|
| 1 | [`eu-ppwr-lucid-xml-packaging-epr-quickstart.md`](https://gist.github.com/maanisingh/a192b9a1a1dc610fb54efd2ffcf67cf1) | Python 3 stdlib | 3D void-space audit, 8-fraction ZSVR LUCID XML + SHA-256 digest, and live `estimate_packaging_epr_compliance` MCP call ([PackLedger](https://apps.shopify.com/packledger-5) · [PPWR Grader](https://northfieldsoftware.co.uk/calculators/shopify-ppwr-void-space-grader.html)). |
| 2 | [`stripe-double-entry-affiliate-clawback-webhook-pattern.md`](https://gist.github.com/maanisingh/05cac3edeb7c45ac84fb5f2517489642) | Node.js 20+ ESM | `BigInt` minor-unit commission math, out-of-order refund/dispute replay, Cloudflare D1 SQL schema, and live `search_northfield_catalog` MCP call ([PartnerLedger](https://marketplace.stripe.com/apps/partnerledger) · [Clawback Calculator](https://northfieldsoftware.co.uk/calculators/stripe-affiliate-clawback-calculator.html)). |
| 3 | [`claude-code-cursor-uk-eu-compliance-mcp-config.json`](https://gist.github.com/maanisingh/fdc8c938a5243a0ae1613293d30eee7a) | Valid JSON (`mcpServers`) | Ready-to-paste `mcpServers` config combining `northfield-compliance` HTTP MCP (`22` tools) + `@apify/actors-mcp-server` (9 public Actors) + calculator links ([MCP Config Builder](https://northfieldsoftware.co.uk/calculators/apify-mcp-config-builder.html)). |
| 4 | [`wix-selective-3ds2-checkout-fraud-spi-guide.md`](https://gist.github.com/maanisingh/4ac71cb51b5a5c0b711eb388d05f4abc) | Node.js 20+ ESM | Bounded 2,000-key LRU velocity guard, selective 3DS 2.2 rule engine, `withinSpiBudget` `1,200ms` timeout guard, and live `evaluate_checkout_fraud_3ds_strategy` MCP call ([OrderShield & ClaimVault](https://northfieldsoftware.co.uk/calculators/wix-profit-protection-calculator.html)). |
| 5 | [`atlassian-forge-zero-egress-dora-cra-checklist.md`](https://gist.github.com/maanisingh/53bec4d0e77260abe925d46b168052c1) | Python 3 stdlib | Forge `manifest.yml` zero-egress auditor, DORA `4h/72h/30d` & CRA `24h/72h` UTC deadline calculator, and live `calculate_eu_cra_art14_deadlines` MCP call ([Atlassian CISO Matrix](https://northfieldsoftware.co.uk/calculators/atlassian-zero-egress-ciso-matrix.html)). |

---

## Interactive Calculators & Graders (`https://northfieldsoftware.co.uk/calculators/*` & `/tools`)

All **9 standalone zero-signup, client-side interactive calculators** (no customer PII transmitted off your browser):

| # | Calculator | Direct Links | Purpose & Ecosystem Funnel |
|---|---|---|---|
| 1 | **EU PPWR Void-Space & Packaging EPR Grader** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/shopify-ppwr-void-space-grader.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools/eu-ppwr-packaging-epr-estimator) | Check EU PPWR Art. 24 void-space limits, Germany ZSVR LUCID XML, UK DEFRA RPD & US State EPR exposure (funnels to PackLedger). |
| 2 | **Stripe Affiliate GMV Tax & Clawback Calculator** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/stripe-affiliate-clawback-calculator.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools/stripe-affiliate-clawback-calculator) | Model SaaS affiliate GMV platform fees vs. automatic refund/dispute commission clawbacks (funnels to PartnerLedger). |
| 3 | **CISO Zero-Egress Atlassian Matrix + DORA/CRA Estimator** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/atlassian-zero-egress-ciso-matrix.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools/dora-nis2-incident-deadline-calculator) | Evaluate Runs-on-Atlassian zero-egress Jira/Confluence compliance posture and DORA/EU CRA reporting SLAs. |
| 4 | **Wix Store Chargeback, 3DS & Shipping Protection ROI Calculator** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/wix-profit-protection-calculator.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools/card-dispute-ratio-monitoring-calculator) | Quantify Visa VAMP/chargeback savings, selective 3DS 2.2 uplift & self-funded shipping protection margin (OrderShield & ClaimVault). |
| 5 | **MCP & Apify Compliance Config Generator** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/apify-mcp-config-builder.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools/ai-agent-llms-mcp-readiness-checker) | Generate 1-click Claude Desktop, Cursor, Antigravity & n8n configs for Northfield's public Apify Actors and MCP server. |
| 6 | **Visa CE 3.0 Readiness & Chargeback Threshold Calculator** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/gorgias-visa-ce3-calculator.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools/card-dispute-ratio-monitoring-calculator) | Check Visa Compelling Evidence 3.0 eligibility & dispute-ratio thresholds for DTC support teams (DisputeGuard AI Pro). |
| 7 | **Zendesk Storage Overage vs. BYO Cloudflare R2 Calculator** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/zendesk-r2-storage-savings-calculator.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools/zendesk-storage-finops-calculator) | Compare Zendesk attachment storage tier overages against zero-egress BYO Cloudflare R2 offloading (VaultFlow). |
| 8 | **RevOps Pipeline Waterfall & Airtable Dedupe Estimator** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/revops-waterfall-dedupe-estimator.html) · [Hub Tool](https://northfieldsoftware.co.uk/tools) | Estimate CRM lead-routing SLA leakage and cross-table duplicate record exposure (Cadence & MergeSafe AI). |
| 9 | **DebtThaw Snowball/Avalanche & AmpForge Conduit Preview** | [Calculator HTML](https://northfieldsoftware.co.uk/calculators/mobile-offline-preview-tools.html) · [Hub Tool](https://northfieldsoftware.co.uk/mobile) | Interactive offline-first amortization payoff comparison and NEC conduit fill preview for Android suites. |

Browse the full 34-tool directory at **https://northfieldsoftware.co.uk/tools** and the 100,015-domain UK/EU empirical compliance dataset at **https://northfieldsoftware.co.uk/benchmarks/uk-eu-storefront-compliance-2027**.

---

## Trust Center & Agency Partner Resources

- **Northfield Trust Center & Security Architecture:** https://northfieldsoftware.co.uk/trust-center.html — Zero-egress Runs-on-Atlassian data residency posture, SHA-256 hash-chained audit logs, zero-PII Shopify webhook sanitization, BYO Cloudflare R2 isolation, and subprocessor/DPA disclosures.
- **Agency & Solution Partner Co-Delivery Program:** https://northfieldsoftware.co.uk/for-agencies.html — Partner sandboxes, embeddable client calculators, Shopify Plus / Stripe / Atlassian / Gorgias / Zendesk / RevOps co-delivery briefs, and priority technical escalation (`hello@northfieldsoftware.co.uk`).

---

## Official Agent Skills (`skills/*/SKILL.md`)

| Skill | Repo Path | Hosted Canonical URL |
|---|---|---|
| UK & EU Storefront Compliance Audit | [`skills/uk-eu-storefront-compliance-audit/SKILL.md`](skills/uk-eu-storefront-compliance-audit/SKILL.md) | https://northfieldsoftware.co.uk/skills/uk-eu-storefront-compliance-audit/SKILL.md |
| Stripe B2B Revenue Governance | [`skills/stripe-b2b-revenue-governance/SKILL.md`](skills/stripe-b2b-revenue-governance/SKILL.md) | https://northfieldsoftware.co.uk/skills/stripe-b2b-revenue-governance/SKILL.md |
| Enterprise DORA, NIS2, EU CRA & SOC 2 Triage | [`skills/enterprise-dora-nis2-cra-soc2-triage/SKILL.md`](skills/enterprise-dora-nis2-cra-soc2-triage/SKILL.md) | https://northfieldsoftware.co.uk/skills/enterprise-dora-nis2-cra-soc2-triage/SKILL.md |

---

## Support & Legal Entity

- **Company:** NORTHFIELD SOFTWARE LTD (Registered in England & Wales `#17612178` · D-U-N-S `235620162`)
- **Address:** 89 Queens Head Road, Birmingham, B21 0QJ, United Kingdom
- **Support Email:** [`support@northfieldsoftware.co.uk`](mailto:support@northfieldsoftware.co.uk)
- **Privacy Policy:** https://northfieldsoftware.co.uk/privacy-policy.html
