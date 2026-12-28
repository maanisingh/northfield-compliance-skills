# The 2027 UK & EU Storefront Compliance, Security & AI-Agent Readiness Benchmark: Empirical Findings Across 100,015 Domains

**Published:** December 28, 2026 · **Author:** Northfield Software LTD (UK Company #17612178)  
**Dataset:** `uk_eu_storefront_compliance_2027_landmark_100k_shards_1_to_24` (`100,015` domains attempted, `85,437` reachable)  
**Interactive Benchmark & Free Calculators:** [northfieldsoftware.co.uk/benchmarks](https://northfieldsoftware.co.uk/benchmarks/uk-eu-storefront-compliance-2027) · [Live Storefront Compliance Grader](https://northfieldsoftware.co.uk/tools/live-uk-eu-storefront-compliance-grader) · [AI Agent `llms.txt` & MCP Checker](https://northfieldsoftware.co.uk/tools/ai-agent-llms-mcp-readiness-checker)

---

## Executive Summary

Between Q4 2026 and December 28, 2026, **Northfield Software LTD** audited **100,015 commercial UK and European domains** across 24 non-overlapping Tranco Top-1M shards (`88,555` census domains across `.co.uk`, `.de`, `.fr`, `.nl`, and `.eu` in Shards 1–22, plus `11,460` disjoint EU Single Market domains across `.it`, `.es`, `.pl`, `.se`, `.be`, `.at`, `.dk`, `.ie`, `.pt`, and `.fi` in Shards 23–24).

Of the `100,015` attempted domains, **`85,437` responded as reachable** (`85.4%`). Across those reachable properties, the gap between fast-moving AI discoverability (`/llms.txt`) and foundational security/regulatory hygiene (enforced DMARC, Content-Security-Policy, HSTS, WCAG 2.2 `alt` attributes, and machine-readable `/.well-known/mcp.json`) is stark:

| Metric | Measured Count | Denominator | Share | Primary Regulatory / Operational Impact |
| --- | ---: | ---: | ---: | --- |
| **Weak or missing DMARC** (`none` or absent) | `60,100` | `85,437` reachable | **70.3%** | Email spoofing exposure; Google/Yahoo bulk-sender enforcement |
| **Missing `Content-Security-Policy` header** | `61,853` | `83,713` measured subsample | **73.9%** | PCI DSS v4.0.1 Req. 6.4.3 & 11.6.1 payment script risk |
| **Missing `Strict-Transport-Security` (HSTS)** | `51,147` | `82,056` measured subsample | **62.3%** | Downgrade & cookie-hijacking exposure on checkout/auth |
| **Low image `alt` WCAG coverage** | `12,426` | `85,437` reachable | **14.5%** | European Accessibility Act (EAA) / WCAG 2.2 AA & BFSG exposure |
| **`/llms.txt` returning HTTP 200** | `18,685` | `85,437` reachable | **21.9%** | LLM ingestion & AI shopping-assistant citation readiness |
| **`/.well-known/mcp.json` returning HTTP 200** | `8,656` | `85,437` reachable | **10.1%** | Direct Model Context Protocol agent discovery |
| **Priority compliance gap targets** | `5,389` | `85,437` reachable | **6.3%** | Multi-gap domains flagged for remediation |

*(Methodological discipline: CSP and HSTS percentages are reported strictly against their measured subsamples of `83,713` and `82,056` reachable hosts rather than extrapolated across unmeasured shards.)*

---

## 1. Corpus Platform Distribution & Classification Architecture

```
100,015 Tranco Top-1M UK & EU Domains (24 Disjoint Shards)
  └── 85,437 Reachable HTTP/DNS Hosts
        ├── 14,923 DTC E-Commerce (Tesla T4 GPU-classified)
        ├──  3,149 Shopify Storefronts (774 exposing /policies/shipping-policy)
        ├──  2,653 WooCommerce Storefronts
        ├──    214 Stripe Payment / B2B SaaS Properties
        └──     59 Wix Storefronts
```

Every domain passed through a two-stage pipeline:
1. **Passive HTTP & DNS Telemetry:** Probing TLS/HSTS headers, `Content-Security-Policy` headers, `html[lang]`, image `alt` attribute ratios, `/policies/shipping-policy`, `/llms.txt`, `/.well-known/mcp.json`, and Cloudflare DoH `TXT` records for SPF and DMARC (`p=none` vs. `quarantine`/`reject`).
2. **GPU Vertical Classification (`Tesla T4`):** Classifying storefronts into `dtc_ecommerce` (`14,923` corpus sites), `media_publisher`, `b2b_saas`, `regulated_enterprise`, and `finance_enterprise` for cohort-specific regulatory mapping.

---

## 2. Country & Platform Cohort Breakdown (`5,389` Priority Targets)

When isolating the **`5,389` priority compliance-gap targets** across all 8 country and platform cohorts, platform architecture dictates which vulnerabilities dominate:

```
Weak/Missing DMARC by Priority Cohort (% of cohort)
Stripe (n=43)        [█████████████████░░░] 86.0% (37/43)
NL + BE (n=638)      [████████████████░░░░] 81.2% (518/638)
France (n=574)       [████████████████░░░░] 80.1% (460/574)
EU Single Mkt (843)  [███████████████░░░░░] 77.7% (655/843)
UK .co.uk (n=1,666)  [███████████████░░░░░] 76.9% (1,281/1,666)
Germany (n=1,620)    [██████████████░░░░░░] 72.0% (1,166/1,620)
Shopify (n=3,091)    [██████████████░░░░░░] 69.1% (2,135/3,091)
Wix (n=59)           [█████████████░░░░░░░] 64.4% (38/59)
```

| Cohort | Priority Targets | Weak/Missing DMARC | Missing CSP | Missing HSTS | Low Img `alt` WCAG | `/llms.txt` 200 | `/.well-known/mcp.json` | Shipping Policy Exposed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **UK (`.co.uk`)** | `1,666` | `76.9%` (`1,281`) | `36.3%` (`605`) | `34.5%` (`575`) | `9.4%` (`157`) | `62.1%` (`1,034`) | `0.5%` (`9`) | `1.3%` (`22`) |
| **Germany (`.de`)** | `1,620` | `72.0%` (`1,166`) | `33.3%` (`540`) | `28.8%` (`466`) | `13.4%` (`217`) | `66.0%` (`1,069`) | `1.0%` (`17`) | `34.7%` (`562`) |
| **France (`.fr`)** | `574` | `80.1%` (`460`) | `36.4%` (`209`) | `30.1%` (`173`) | `13.8%` (`79`) | `62.0%` (`356`) | `1.2%` (`7`) | `31.4%` (`180`) |
| **Benelux (`.nl`/`.be`)** | `638` | `81.2%` (`518`) | `54.1%` (`345`) | `49.4%` (`315`) | `11.6%` (`74`) | `47.6%` (`304`) | `1.1%` (`7`) | `10.2%` (`65`) |
| **EU Single Market** | `843` | `77.7%` (`655`) | `54.6%` (`460`) | `49.1%` (`414`) | `22.5%` (`190`) | `44.4%` (`374`) | `0.9%` (`8`) | `3.7%` (`31`) |
| **Shopify UK/EU** | `3,091` | `69.1%` (`2,135`) | `1.5%` (`45`) | `0.5%` (`15`) | `1.1%` (`35`) | `97.4%` (`3,011`) | `0.5%` (`16`) | `24.4%` (`755`) |
| **Wix Storefronts** | `59` | `64.4%` (`38`) | `98.3%` (`58`) | `6.8%` (`4`) | `5.1%` (`3`) | `88.1%` (`52`) | `10.2%` (`6`) | `1.7%` (`1`) |
| **Stripe Properties** | `43` | `86.0%` (`37`) | `81.4%` (`35`) | `72.1%` (`31`) | `53.5%` (`23`) | `11.6%` (`5`) | `2.3%` (`1`) | `7.0%` (`3`) |

### Three Key Engineering Takeaways

1. **Managed Platforms Fix Transport Security, Not DNS Auth:** Shopify stores in the priority cohort drop missing CSP to `1.5%` and missing HSTS to `0.5%`, yet **`69.1%` (`2,135/3,091`) still lack enforced DMARC (`quarantine`/`reject`)**. Custom stacks (`.nl`/`.be` and EU Single Market) miss CSP on `54.1%–54.6%` of priority domains.
2. **Cross-Border Shipping Policies Expose EPR Liability:** While only `1.6%` (`16/1,017`) of `.co.uk` Shopify priority targets expose `/policies/shipping-policy`, **`47.2%` (`493/1,045`) of `.de` Shopify stores and `44.0%` (`153/348`) of `.fr` Shopify stores** publish cross-border shipping policies—triggering Germany **ZSVR LUCID** and France **CITEO** packaging EPR from parcel #1 (`0 kg` threshold).
3. **The AI Agent Protocol Split:** Shopify (`97.4%`) and Wix (`88.1%`) already serve `/llms.txt` at scale, but **`/.well-known/mcp.json` remains below `1.5%` across almost every country cohort** (`0.5%` UK, `1.0%` DE, `1.2%` FR), leaving a wide moat for merchants and B2B SaaS products that expose structured MCP discovery.

---

## 3. Querying the Benchmark Programmatically via Zero-Auth MCP & Apify Actors

Rather than locking this dataset behind PDFs or lead forms, Northfield Software exposes both deterministic benchmark queries and live SSRF-safe passive graders over **Streamable HTTP MCP (`2025-03-26`, `auth: none`, 18 tools)** at `https://northfieldsoftware.co.uk/mcp` (Official MCP Registry: `uk.co.northfieldsoftware/mcp`).

```mermaid
flowchart LR
    A["Claude Code / Cursor / Antigravity"] -->|"Streamable HTTP (auth: none)"| B["https://northfieldsoftware.co.uk/mcp"]
    A -->|"npx skills add"| C["maansinghsidhu/northfield-apify-actors"]
    B --> D["18 Read-Only MCP Tools"]
    D --> D1["get_uk_eu_compliance_benchmark"]
    D --> D2["get_uk_eu_cohort_compliance_benchmark"]
    D --> D3["grade_live_storefront_posture (SSRF-Safe)"]
    D --> D4["grade_domain_email_dns_security (Cloudflare DoH)"]
    C --> E["9 Live Public Pay-Per-Event Apify Actors"]
    E --> F["17 Staged B2B Regulatory Auditors (Jan 5 Wave)"]
```

### Connect in Claude Code, Cursor, or Antigravity

Add the zero-auth MCP server to `.cursor/mcp.json` or `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "northfield-compliance": {
      "type": "http",
      "url": "https://northfieldsoftware.co.uk/mcp"
    },
    "northfield-apify": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--actors",
        "northfield_software/eaa-wcag-accessibility-crawler,northfield_software/docling-rag-document-extractor"
      ],
      "env": {
        "APIFY_TOKEN": "${APIFY_TOKEN}"
      }
    }
  }
}
```

Or install the `SKILL.md` agent pack directly:

```bash
npx skills add maansinghsidhu/northfield-apify-actors
```

### Live Tool Call Pattern (`grade_live_storefront_posture` + Cohort Comparison)

When an AI agent audits a storefront (`example.de`), it pairs `grade_live_storefront_posture` with `get_uk_eu_cohort_compliance_benchmark`:

```json
{
  "tool": "get_uk_eu_cohort_compliance_benchmark",
  "arguments": {
    "cohortSlug": "germany-de-lucid-verpackg-bfsg-storefront-benchmark-2027"
  }
}
```

For deeper automated headless crawling (Deque `axe-core` WCAG 2.2 AA / EAA DOM audits, multi-ATS career intelligence, and IBM Docling RAG extraction), our **9 live Pay-Per-Event Apify Actors** (`$1.00–$2.50 / 1,000 items`, covered by Apify's `$5/mo` free credit) run directly inside `@apify/actors-mcp-server`, followed by our **17 B2B regulatory posture auditors** (C2PA, 28-selector DKIM/DMARC/BIMI, 3-phase GDPR CMP dark-pattern differential, EU CRA RFC 9116/CSAF/SBOM, PCI DSS 6.4.3 SRI, and PPWR/CBAM/DPP).

---

## 4. Explore the Benchmark, Free Graders & Remediation Suites

- **Full 100,015-Domain Interactive Benchmark:** [northfieldsoftware.co.uk/benchmarks/uk-eu-storefront-compliance-2027](https://northfieldsoftware.co.uk/benchmarks/uk-eu-storefront-compliance-2027) (overview at [northfieldsoftware.co.uk/benchmarks](https://northfieldsoftware.co.uk/benchmarks))
- **Free Live Storefront Compliance Grader (Zero Signup):** [northfieldsoftware.co.uk/tools/live-uk-eu-storefront-compliance-grader](https://northfieldsoftware.co.uk/tools/live-uk-eu-storefront-compliance-grader)
- **Free AI Agent `llms.txt` & MCP Readiness Checker:** [northfieldsoftware.co.uk/tools/ai-agent-llms-mcp-readiness-checker](https://northfieldsoftware.co.uk/tools/ai-agent-llms-mcp-readiness-checker)
- **Apify & Agent Skills Suite (9 Live Public Actors):** [github.com/maansinghsidhu/northfield-apify-actors](https://github.com/maansinghsidhu/northfield-apify-actors) · [skills.sh/maansinghsidhu/northfield-apify-actors](https://www.skills.sh/maansinghsidhu/northfield-apify-actors)
- **Shopify Remediation Suite:** [PackLedger (Packaging EPR & PPWR — Live)](https://apps.shopify.com/packledger-5) · [AccessLedger (Code-Level WCAG 2.2 AA & EAA — No JS Overlays)](https://northfieldsoftware.co.uk/products)
- **Questions / Benchmark Raw Data Inquiries:** `support@northfieldsoftware.co.uk`
