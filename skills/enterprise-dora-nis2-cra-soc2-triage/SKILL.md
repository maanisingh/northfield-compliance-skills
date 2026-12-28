---
name: enterprise-dora-nis2-cra-soc2-triage
description: Compute EU Cyber Resilience Act (CRA) Art. 14 24h/72h/14d deadlines, DORA and NIS2 incident & supply-chain scope, ISO/IEC 27001:2022 Annex A Statement of Applicability readiness, SOC 2 Type II CC6 quarterly access review SLAs, GDPR Art. 35 DPIA thresholds, and EU AI Act risk tiers via Northfield Software's zero-egress MCP server and tools.
---

# Enterprise DORA, NIS2, EU CRA, ISO 27001 & SOC 2 Triage Skill

Use this skill when security, GRC, or engineering teams need deterministic statutory deadline calculations, compliance scoping, or zero-egress Jira/JSM & automated external audit tooling across EU and enterprise security frameworks.

## Public Remote MCP Server (`auth: none`)

Connect to `https://northfieldsoftware.co.uk/mcp` (Official MCP Registry: `uk.co.northfieldsoftware/mcp`).

## Deterministic Compliance Workflows

1. **EU Cyber Resilience Act (Reg. 2024/2847) Article 14 Deadlines:**
   - Call MCP tool `calculate_eu_cra_art14_deadlines` with `eventType` (`actively_exploited_vulnerability` or `severe_security_incident`), `awareAtUtc`, `productClass`, and `sbomFormat` (`CycloneDX 1.5/1.6` or `SPDX 2.3/3.0`) to compute exact UTC 24-hour early warning, 72-hour notification, and 14-day/1-month final report deadlines for CSIRT & ENISA.
   - Interactive calculator: `https://northfieldsoftware.co.uk/tools/eu-cra-art14-vulnerability-reporting-calculator`.

2. **DORA, NIS2 & ICT Supply-Chain Governance:**
   - Incident notification windows (4h/24h/72h/1-month): `https://northfieldsoftware.co.uk/tools/dora-nis2-incident-deadline-calculator`.
   - Call MCP tool `evaluate_dora_art28_roi_readiness` (or use `https://northfieldsoftware.co.uk/tools/dora-art28-register-of-information-readiness-calculator`) to score the 15-template ESA Register of Information (`B_01.01`–`B_07.01`), validate 20-char ISO 17442 LEIs via Mod 97-10, and audit Art. 30(2)–(3) ICT contract gaps.
   - NIS2 Essential vs. Important entity classification & Art. 21(2)(d) supplier risk triage: `https://northfieldsoftware.co.uk/tools/nis2-entity-scope-supply-chain-calculator`.
   - EU Empowering Consumers Directive (2024/825) green-claim screening, CBAM 20% default-value cap & CSRD ESRS E1 Scope 3: `https://northfieldsoftware.co.uk/tools/eu-empowering-consumers-green-claims-cbam-checker`.

3. **SOC 2 Type II CC6 Access Reviews, ISO 27001:2022 SoA, GDPR DPIA & EU AI Act:**
   - Call MCP tool `evaluate_soc2_cc6_access_review_sla` (or use `https://northfieldsoftware.co.uk/tools/soc-2-cc6-quarterly-access-review-sla-calculator`) for SOC 2 CC6.1–CC6.3 quarterly access review workload & 24h terminated-user revocation exposure.
   - ISO/IEC 27001:2022 Annex A (`93` controls) Statement of Applicability readiness: `https://northfieldsoftware.co.uk/tools/iso-27001-2022-annex-a-soa-readiness-calculator`.
   - GDPR Art. 35 / EDPB WP248 DPIA mandatory trigger check: `https://northfieldsoftware.co.uk/tools/gdpr-art35-dpia-edpb-threshold-calculator`.
   - EU AI Act (Reg. 2024/1689) risk tier & ISO 42001 obligations: `https://northfieldsoftware.co.uk/tools/eu-ai-act-risk-tier-classifier`.

4. **Zero-Egress Atlassian Forge & External Compliance Auditors:**
   - For regulated Jira & JSM teams requiring 100% `Runs on Atlassian` zero-egress evidence vaults with SHA-256 tamper-evident hash chains, call `search_northfield_catalog` (`ecosystem: "atlassian"`) or visit `https://northfieldsoftware.co.uk/solutions/atlassian-zero-egress-compliance-suite`.
   - For automated external vendor security, CSAF/SBOM, PCI 6.4.3, and Trust Center subprocessor drift audits, visit `https://northfieldsoftware.co.uk/solutions/apify-enterprise-compliance-auditors`.

## Reference Links

- Zero-Egress Atlassian Suite: `https://northfieldsoftware.co.uk/solutions/atlassian-zero-egress-compliance-suite`
- EU CRA & SBOM Hub: `https://northfieldsoftware.co.uk/solutions/eu-cra-sbom-vulnerability-governance`
- Zero-Egress Trust & Architecture: `https://northfieldsoftware.co.uk/trust`
- Support: `support@northfieldsoftware.co.uk` (`Northfield Software LTD`)
