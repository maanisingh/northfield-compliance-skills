# Zero-Egress Runs-on-Atlassian Forge Architecture for DORA, EU CRA, NIS2 & ISO 27001:2022

**Published:** December 28, 2026 · **Author:** Northfield Software LTD (UK Company #17612178)  
**Suite & Calculators:** [Atlassian Zero-Egress Compliance Suite](https://northfieldsoftware.co.uk/solutions/atlassian-zero-egress-compliance-suite) · [EU CRA & SBOM Governance](https://northfieldsoftware.co.uk/solutions/eu-cra-sbom-vulnerability-governance) · [DORA/NIS2 Calculator](https://northfieldsoftware.co.uk/tools/dora-nis2-incident-deadline-calculator) · [EU CRA Art. 14 Calculator](https://northfieldsoftware.co.uk/tools/eu-cra-art14-vulnerability-reporting-calculator) · [ISO 27001 SoA Calculator](https://northfieldsoftware.co.uk/tools/iso-27001-2022-annex-a-soa-readiness-calculator)

---

## Why Enterprise CISOs Reject Traditional Compliance Marketplace Apps

When regulated European banks, SaaS vendors, or infrastructure operators manage **DORA**, **EU Cyber Resilience Act (CRA)**, **NIS2**, **GDPR**, or **ISO/IEC 27001:2022** workflows inside Jira and Confluence, procurement stalls on a single InfoSec question:

> *"Why are our unpatched CVE disclosures, incident timelines, vendor LEIs, and RoPA records leaving Atlassian Cloud to sit on a third-party SaaS backend?"*

Traditional Atlassian Connect apps—and Forge apps that declare external `remotes` or `permissions.external` fetch domains—force security teams to run full subprocessor reviews and data-residency carve-outs.

Across all **14 Northfield Runs-on-Atlassian Forge Vaults** (`nodejs22.x`), we eliminated that friction architecturally:
- **`0` `permissions.external` entries**
- **`0` `remotes` and `0` `connectModules`**
- **Automatic Atlassian Cloud Data Residency inheritance** via `@forge/kvs` Custom Entities (13 Jira/JSM apps) and Forge SQL `engine: mysql` (`PolicyVault` in Confluence Cloud)
- **SHA-256 hash-chained `audit_event` ledgers (`prevHash -> entryHash`)** with **100% browser-local auditor exports** (`pdf-lib`, `fflate` ZIP, OWASP-safe CSV, Canonical JSON, Markdown)

---

## 1. Zero-Egress Manifest & Storage Architecture

```mermaid
flowchart LR
    subgraph AC["Atlassian Cloud Tenant (Customer Data Residency)"]
        UI["Forge Custom UI (static/ui/dist)"] -->|"Local Browser Assembly: pdf-lib, fflate ZIP, OWASP CSV"| EXP["Auditor Evidence Dossier"]
        UI -->|"invoke()"| FN["Forge nodejs22.x Resolvers (0 permissions.external, 0 remotes)"]
        FN -->|"13 Jira / JSM Vaults"| KVS["@forge/kvs Custom Entities + SHA-256 prevHash->entryHash"]
        FN -->|"PolicyVault (Confluence)"| FSQL["Forge SQL (mysql) working_drafts + Semantic-AST SHA-256"]
    end
    EXT["External Vendor Cloud / 3rd-Party PDF Microservices"] -.->|"BLOCKED BY MANIFEST (0 Egress)"| FN
```

### Real `manifest.yml` Proof: `cra-sbom-vulnerability-vault` (Jira/JSM)

All 13 Jira and Jira Service Management compliance vaults request strictly three scopes (`storage:app`, `read:jira-work`, `read:jira-user`) and persist structured typed entities inside `@forge/kvs`:

```yaml
permissions:
  scopes:
    - storage:app
    - read:jira-work
    - read:jira-user

app:
  runtime:
    name: nodejs22.x
  storage:
    entities:
      - name: vulnerability_disclosure_record
        attributes:
          id: { type: string }
          issueKey: { type: string }
          projectKey: { type: string }
          title: { type: string }
          productName: { type: string }
          productVersion: { type: string }
          productClass: { type: string }
          disclosureType: { type: string }
          awareAtIso: { type: string }
          mitigationAvailableAt: { type: string }
          activeExploitation: { type: boolean }
```

### Real `manifest.yml` Proof: `PolicyVault` (Confluence Cloud)

Confluence's **PolicyVault** pairs Forge SQL (`engine: mysql`, `key: main`) with `working_drafts` isolation so unapproved ISO 27001 / SOC 2 policy edits **never leak into native Confluence Page History** until a Four-Eyes approval quorum (`ALL`, `M-of-N`, or `SEQUENTIAL` with anti-self-approval SoD) completes:

```yaml
modules:
  sql:
    - key: main
      engine: mysql
  confluence:contentBylineItem:
    - key: policyvault-page-byline
      title: PolicyVault
      resource: main-ui
      viewportSize: large
      viewportContainer: modal
```

Canonical Semantic-AST SHA-256 diffing distinguishes **Cosmetic Edits** (preserving valid employee Read & Understood attestations) from **Substantive Content Changes** (triggering fresh approval + re-attestation), before locking page restrictions atomically (`write:content.restriction:confluence`).

---

## 2. Statutory SLA & Countdown Engines Inside Jira/JSM

| Framework | Key Statutory Timers Modeled Deterministically in UTC |
| --- | --- |
| **EU DORA (Art. 19)** | `4h` initial notification (max `24h` from detection) → `72h` intermediate report → `30d` final report |
| **EU NIS2 (Art. 23)** | `24h` early warning → `72h` incident notification → `30d` final report |
| **EU CRA (Reg. 2024/2847 Art. 14, eff. Sept 11, 2026)** | `24h` early warning to CSIRT/ENISA SRP → `72h` vulnerability notification → `14d` final report post-mitigation |
| **AICPA SOC 2 Type II (CC6)** | CC6.2 `24h` terminated-user revocation SLA · CC6.3 `90d` quarterly access review · CC6.1 `90d` key rotation |
| **ISO/IEC 27001:2022 (Annex A)** | `93`-control SoA matrix (`A.5`–`A.8`, flagging all 11 new 2022 controls) with `90d`/`365d` freshness SLAs |

---

## 3. Complete 14-Vault Runs-on-Atlassian Portfolio

| # | Vault Name | Host | Statutory / Standard Scope | Key Zero-Egress Capabilities |
| --- | --- | --- | --- | --- |
| 1 | **PolicyVault** | Confluence | ISO 27001, ISO 9001, SOC 2, GDPR | Forge SQL `working_drafts`, Semantic-AST SHA-256 diffs, Four-Eyes quorums, Read & Understood campaigns |
| 2 | **Change Freeze Gate** | Jira & JSM | ISO 27001 A.8.32, SOC 2 CC8.1 | Fail-closed `jira:workflowValidator` transition blocker, Freeze Calendars, audited CAB overrides |
| 3 | **DORA & NIS2 Incident Vault** | Jira & JSM | EU DORA Art. 19, NIS2 Art. 23 | Live UTC `4h/24h/72h/30d` countdowns & major-incident classification |
| 4 | **DORA RoI & ICT Contract Vault** | Jira & JSM | DORA Art. 28(3) & 30, Reg. 2024/2956 | ESA 15-template Register of Information (`B_01.01–B_99.01`), ISO 17442 LEI Mod 97-10 validator, `B_05.02` 4th-party drift |
| 5 | **EU AI Act & ISO 42001 Risk Vault** | Jira & JSM | Reg. (EU) 2024/1689 & ISO 42001 | Art. 5/6 + Annex III/Art. 50 tiering, model training opt-out logs, AIMS & FRIA exports |
| 6 | **NIS2 & ISO 27036 Supply-Chain Vault** | Jira & JSM | NIS2 Art. 21(2)(d), ISO/IEC 27036 | ICT supplier tiering, 10-control ISO 27036 rubric, `<=24h` incident SLA & SBOM/MFA tracking |
| 7 | **GDPR RoPA & DPIA Privacy Vault** | Jira & JSM | GDPR Art. 30/35/36, EDPB WP248 | Art. 30 RoPA register, 9-criterion WP248 screening, 5×5 risk matrix, Art. 36 consultation gate |
| 8 | **EU CRA Art. 14 & SBOM Vault** | Jira & JSM | Reg. (EU) 2024/2847 (CRA Art. 14) | `24h/72h/14d` CSIRT/ENISA SRP timers, CycloneDX 1.5/1.6 & SPDX 2.3/3.0 PURL/CVE linkage |
| 9 | **PCI DSS 6.4.3 & 11.6.1 Script Vault** | Jira & JSM | PCI DSS v4.0.1 Req. 6.4.3 & 11.6.1 | W3C SRI (`sha256`/`384`/`512`) & CSP `script-src` diagnostics, 90d re-authorization, 7d drift diffing |
| 10 | **ISO 27001:2022 SoA Vault** | Jira & JSM | ISO/IEC 27001:2022 Clause 6.1.3(d) | Full 93-control Annex A matrix, inclusion/exclusion justification gates, `90d`/`365d` freshness |
| 11 | **SOC 2 Access Review Vault** | Jira & JSM | AICPA SOC 2 CC6.1–CC6.3 & CC6.6 | CC6.2 `24h` offboarding SLA, CC6.3 `90d` anti-self-approval reviews, service account key hygiene |
| 12 | **CBAM & CSRD Emissions Vault** | Jira & JSM | Reg. 2023/956, ESRS E1-6, Dir. 2024/825 | 6 CBAM CN-code sectors, tCO2e & EU ETS exposure, 20% default-cap alerts, ISO 14064-3 tracking |
| 13 | **Pay Transparency & AI Hiring Vault** | Jira & JSM | Dir. 2023/970 Art. 5/7/9, AI Act Annex III | Pre-interview pay-band gate, `>=5.0%` Art. 9 Joint Pay Assessment (`6m` clock), worker-rep notices |
| 14 | **EUDR & ESPR DPP Supply Vault** | Jira & JSM | Reg. 2023/1115 & Reg. 2024/1781 | 7 commodities, closed WGS84 GeoJSON polygons (`>4.0 ha`, `>=6` decimals), GTIN Mod-10 & GS1 Digital Link |

---

## 4. Test Statutory Calculators & Review the Zero-Egress Suite

- **Free Calculators (Zero Signup):**
  - [DORA & NIS2 Incident Deadline Calculator](https://northfieldsoftware.co.uk/tools/dora-nis2-incident-deadline-calculator)
  - [DORA Art. 28 Register of Information Calculator](https://northfieldsoftware.co.uk/tools/dora-art28-register-of-information-readiness-calculator)
  - [EU CRA Art. 14 Vulnerability Reporting Calculator](https://northfieldsoftware.co.uk/tools/eu-cra-art14-vulnerability-reporting-calculator)
  - [ISO 27001:2022 Annex A SoA Readiness Calculator](https://northfieldsoftware.co.uk/tools/iso-27001-2022-annex-a-soa-readiness-calculator)
- **Zero-Egress Suite & Architecture Briefs:** [Atlassian Zero-Egress Compliance Suite](https://northfieldsoftware.co.uk/solutions/atlassian-zero-egress-compliance-suite) · [EU CRA & SBOM Governance](https://northfieldsoftware.co.uk/solutions/eu-cra-sbom-vulnerability-governance) · [All Northfield Products](https://northfieldsoftware.co.uk/products)
- **MCP Integration:** Connect to `https://northfieldsoftware.co.uk/mcp` (`calculate_eu_cra_art14_deadlines`, `evaluate_dora_art28_roi_readiness`, `evaluate_soc2_cc6_access_review_sla`).
- **CISO / Atlassian Solution Partner Inquiries:** `support@northfieldsoftware.co.uk` / `hello@northfieldsoftware.co.uk`
