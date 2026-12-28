# Selective 3D Secure 2.2 and Self-Funded Shipping Protection for Wix Stores: Architecture & Profit Math

**Published:** December 28, 2026 · **Author:** Northfield Software LTD (UK Company #17612178)  
**Wix App Market:** [OrderShield (Fraud & Selective 3DS 2.2)](https://www.wix.com/app-market/42eeef7b-398b-42ba-8af1-20b56e4cafe8) · [ClaimVault (Self-Funded Shipping Protection)](https://www.wix.com/app-market/08cddf14-d95a-41c0-b86d-a9b29ce54362)  
**Free Interactive ROI Tool:** [Wix Store Chargeback, 3DS & Shipping Protection ROI Calculator](https://northfieldsoftware.co.uk/tools/wix-profit-protection-calculator) · [Wix Merchant Suite](https://northfieldsoftware.co.uk/solutions/wix-merchant-suite)

---

## Why Blanket 3DS and Third-Party Shipping Insurers Erode Wix Store Margins

Wix eCommerce merchants face two silent margin drains at checkout:
1. **Blanket 3D Secure vs. Unfiltered Card Testing:** Turning 3DS on for *100% of transactions* shifts liability, but forces friction onto clean domestic buyers—dropping conversion on mobile checkouts. Leaving 3DS completely off invites disposable-email bots and velocity card-testing attacks.
2. **Giving Away Shipping Protection Fees:** Third-party shipping insurance widgets add `1.5%–2.5%` to checkout and **keep the entire collected fee** (or take a major split), even when a merchant's actual transit loss rate is `1.2%–1.5%` and most buyers accept instant store credit over cash refunds.

In our **100,015-domain UK & EU storefront study**, the `59` Wix storefronts in the priority cohort showed `88.1%` `/llms.txt` adoption (`52/59`) and `93.2%` HSTS coverage (`55/59`), yet **`64.4%` (`38/59`) still had weak or missing DMARC** and **`98.3%` (`58/59`) lacked custom CSP headers**—making native Wix backend SPI enforcement essential instead of brittle client-side scripts.

---

## 1. Architecture: Pre-Payment Wix eCommerce SPIs with Bounded Latency

Both **OrderShield** (`ordershield-wix.web.app`) and **ClaimVault** (`claimvault-wix.web.app`) run as `@wix/cli` native Wix Cloud apps using official `@wix/ecom/service-plugins` SPIs—with zero external cookie dependencies and strict latency budgets so checkout never stalls.

```mermaid
flowchart TD
    A["Wix eCommerce Checkout"] --> B["OrderShield Pre-Payment Validations & Payment Settings SPI"]
    B -->|"Evaluates 7 Rule Types + Bounded 10-Min LRU Velocity"| C{"Risk Score 0-100"}
    C -->|"Disposable Email / Extreme Velocity"| D["BLOCK_CHECKOUT"]
    C -->|"High Value / Country Mismatch / Forwarder"| E["REQUIRE_3DS (requires3dSecure: true)"]
    C -->|"Low Risk Clean Buyer"| F["Frictionless Checkout (No 3DS Drop-Off)"]
    F --> G["ClaimVault Additional Fees SPI (2,200ms Timeout Guard)"]
    E --> G
    G -->|"Protection Toggled On (100% Fee Kept by Merchant)"| H["Wix Order + 6-Language ClaimVault Self-Serve Portal"]
    H -->|"Optional Gift Voucher SPI"| I["Instant Bonus Store Credit or Reship Settlement"]
```

### OrderShield: 7 Deterministic Risk Rules + Bounded Velocity Tracking

In `D:\wix\order-shield\src\backend\handlers.ts`, OrderShield evaluates 7 structured rule types across Wix Validations and Payment Settings SPIs:

```ts
const VALID_RULE_TYPES = new Set<RiskRuleType>([
  'DISPOSABLE_EMAIL',
  'HIGH_VALUE_3DS',
  'ADDRESS_MISMATCH',
  'HIGH_RISK_COUNTRY',
  'CART_QUANTITY_SPIKE',
  'FREIGHT_FORWARDER_PO_BOX',
  'REPEAT_VELOCITY',
]);

const VALID_RULE_ACTIONS = new Set<RiskRuleAction>([
  'BLOCK_CHECKOUT',
  'REQUIRE_3DS',
  'FLAG_FOR_REVIEW',
  'WARN_CHECKOUT',
]);

const VELOCITY_WINDOW_MS = 10 * 60_000;
const MAX_VELOCITY_KEYS = 2_000;
```

- **Disposable Email Blocker:** Blocks `75+` disposable email domains pre-payment before card-testing bots consume payment gateway attempts.
- **Selective 3DS 2.2 (`requires3dSecure: true`):** Challenges only high-value carts, billing/shipping mismatches, freight-forwarder PO boxes, or elevated velocity attempts—preserving frictionless conversion for clean repeat buyers.
- **Bounded Memory Safety:** Velocity tracking maintains a `2,000`-key LRU window over `10` minutes so serverless memory stays strictly bounded under traffic spikes.

### ClaimVault: Fail-Safe `additionalFees` SPI with `2,200ms` Guard

In `D:\wix\claim-vault\src\backend\spi-handlers.ts`, ClaimVault attaches checkout protection fees using `@wix/ecom/service-plugins` (`additionalFees`) while protecting Wix Checkout against slow storage calls:

```ts
export const ADDITIONAL_FEES_TIMEOUT_MS = 2200;
const MONTHLY_COUNT_TTL_MS = 5_000;
const SUBQUERY_BUDGET_MS = 1200;

async function withinBudget<T>(task: Promise<T>, fallback: T): Promise<{ value: T; ok: boolean }> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const value = await Promise.race([
      task,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('sub-query budget exceeded')), SUBQUERY_BUDGET_MS);
      }),
    ]);
    return { value, ok: true };
  } catch {
    return { value: fallback, ok: false };
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
```

Combined with a `WeakMap` last-good plan/tier cache (`lastGood`), `hashPiiValue` for privacy-preserving claimant lookups, and `createGiftVoucherSpiHandlers` for bonus store-credit settlements, ClaimVault keeps **100% of collected protection fees** inside the merchant's own Wix Payments payout.

---

## 2. Modeled Store Unit Economics (`wix-profit-protection-calculator.html`)

Using the exact transparent formulas from our zero-signup [Wix Store Profit Protection ROI Calculator](https://northfieldsoftware.co.uk/tools/wix-profit-protection-calculator), here is how selective 3DS 2.2 (`OrderShield`) and self-funded protection (`ClaimVault`) perform across three standard Wix store profiles (before adding `TermsVault` B2B Net 30 and `PostPulse` referral gains):

| Store Profile (Calculator Preset) | Monthly Orders × AOV | Blanket 3DS Conversion Preserved + Fraud Prevented (`OrderShield`) | Self-Funded Shipping Fees Kept (`ClaimVault`, 100% Retained) | Net Replacement COGS Cost | Monthly Plan Spend (`OrderShield` + `ClaimVault`) | Net Monthly Profit Retained (2-App Core) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| **DTC Apparel** (`$25k/mo`) | `335` × `$75` (`0.9%` CB) | `+$355 / mo` | `+$201 / mo` (`40%` opt-in @ `2.0%`) | `-$59 / mo` (`70%` credit share) | **`$34 / mo`** (`$15` + `$19`) | **`+$463 / mo`** (`+$5,556 / yr`) |
| **High-Ticket Gear** (`$80k/mo`) | `280` × `$285` (`1.4%` CB) | `+$1,472 / mo` | `+$914 / mo` (`52%` opt-in @ `2.2%`) | `-$470 / mo` (`60%` credit share) | **`$34 / mo`** (`$15` + `$19`) | **`+$1,882 / mo`** (`+$22,584 / yr`) |
| **B2B + Retail Hybrid** (`$120k/mo`) | `620` × `$95` (`0.8%` CB) | `+$812 / mo` | `+$530 / mo` (`45%` opt-in @ `2.0%`) | `-$139 / mo` (`75%` credit share) | **`$34 / mo`** (`$15` + `$19`) | **`+$1,169 / mo`** (`+$14,028 / yr`) |

*(Note: Both **OrderShield Free Guard** (`$0/mo`, 5 rules / 5 entries) and **ClaimVault Starter Free** (`$0/mo`, 25 protected orders/mo) include full free tiers for smaller stores.)*

---

## 3. Model Your Store's Numbers & Install Native Wix Apps

- **Free Client-Side Calculator (Embeddable via `<iframe>`):** [Wix Store Chargeback, 3DS & Shipping Protection ROI Calculator](https://northfieldsoftware.co.uk/tools/wix-profit-protection-calculator)
- **Install OrderShield on Wix App Market:** [OrderShield: Checkout Fraud & Selective 3DS 2.2](https://www.wix.com/app-market/42eeef7b-398b-42ba-8af1-20b56e4cafe8) · Portal: [ordershield-wix.web.app](https://ordershield-wix.web.app)
- **Install ClaimVault on Wix App Market:** [ClaimVault: Self-Funded Shipping Protection](https://www.wix.com/app-market/08cddf14-d95a-41c0-b86d-a9b29ce54362) · Portal: [claimvault-wix.web.app](https://claimvault-wix.web.app)
- **MCP Tool:** Call `evaluate_checkout_fraud_3ds_strategy` on `https://northfieldsoftware.co.uk/mcp`
- **Support & Wix Agency Inquiries:** `support@northfieldsoftware.co.uk`
