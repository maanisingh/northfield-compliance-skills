# Building an Idempotent Double-Entry Stripe Affiliate & Commission Clawback Ledger on Cloudflare D1

**Published:** December 28, 2026 · **Author:** Northfield Software LTD (UK Company #17612178)  
**Stripe App Marketplace:** [PartnerLedger](https://marketplace.stripe.com/apps/partnerledger) (Free up to 3 active partners, **0% GMV fee**; Starter `£39/mo`, Growth `£89/mo`, Scale `£199/mo`)  
**Free Leakage Calculator:** [SaaS Affiliate GMV Tax & Chargeback Commission Leakage Calculator](https://northfieldsoftware.co.uk/tools/stripe-affiliate-clawback-calculator)

---

## Why Naive `invoice.paid` Affiliate Handlers Break in Production

Most affiliate tracking tutorials stop at `if (event.type === 'invoice.paid') creditCommission()`. In real Stripe production billing, four failure modes break that model immediately:

1. **Out-of-Order & At-Least-Once Webhooks:** `charge.refunded` or `charge.dispute.created` can arrive before `invoice.paid` commits, and Stripe retries failed deliveries across windows.
2. **Floating-Point Drift on Partial Refunds:** Computing `amount * 0.20` in IEEE-754 floats introduces 1-cent rounding drift across repeated partial refunds, causing cumulative clawbacks to exceed or trail the original credit.
3. **Won Disputes & Holdback Timing:** Paying out immediately on `invoice.paid` leaves no reserve for chargebacks, while permanent clawbacks fail to reinstate balances when `charge.dispute.closed` resolves `won`.
4. **GMV Percentage Taxes & Security Leakage:** External affiliate SaaS tools often tax `2%–5%` of attributed GMV on top of Stripe fees—and when email security scanners (like Outlook SafeLinks) prefetch magic links via `GET`, single-use partner portal tokens get burned before the partner clicks.

*(In our 100,015-domain UK/EU compliance audit, the `43` priority Stripe-linked properties also showed **`86.0%` weak/missing DMARC (`37/43`)** and **`81.4%` missing CSP (`35/43`)**, making secure, zero-external-script Stripe Dashboard extensions doubly important.)*

---

## 1. Architecture: Native Stripe UI Extensions + Cloudflare Workers + D1

When we engineered **PartnerLedger** (`co.uk.northfieldsoftware.partnerledger`) on **Cloudflare Workers + Hono + Cloudflare D1**, we modeled commissions strictly as an append-only integer minor-unit ledger across 5 native Stripe Dashboard viewports (`stripe.dashboard.fullpage`, Customer, Invoice, Subscription drawers, and `settings`) using 9 least-privilege OAuth scopes (`customer_read`, `invoice_read`, `subscription_read`, `coupon_write`, `promotion_code_write`, `charge_read`, `dispute_read`, `checkout_session_read`, `transfer_write`).

```mermaid
stateDiagram-v2
    [*] --> commission_pending : invoice.paid (30-day holdback, BigInt bps math)
    [*] --> void : Self-referral email/corporate domain match (0 minor)
    commission_pending --> commission_clawback : charge.refunded / dispute.created (proportional BigInt)
    [*] --> deferred_out_of_order : Refund/dispute arrives before invoice.paid
    deferred_out_of_order --> commission_clawback : Replayed automatically on invoice.paid
    commission_clawback --> commission_reinstated : charge.dispute.closed (status = won)
    commission_pending --> commission_payable : Cron maturePendingCommissions() at available_at <= now
    commission_payable --> payout_debit : RFC-4180 CSV Batch or Stripe Connect Express
```

---

## 2. Zero Floating-Point Money Math (`BigInt` Minor Units)

Every monetary column (`gross_amount_minor`, `commission_minor`, `amount_minor`) is stored as an `INTEGER` in minor units (pence/cents). Half-up basis-point rounding and proportional clawback clamping live in `packages/core/src/money.ts`:

```ts
// Half-up basis-point commission: (amountMinor * rateBps + 5000n) / 10000n
export function calculateCommissionMinor(
  amountMinor: number,
  commissionType: 'percentage' | 'fixed',
  rateBps: number,
  fixedAmountMinor: number,
): number {
  if (commissionType === 'percentage') {
    const result = (BigInt(amountMinor) * BigInt(rateBps) + 5_000n) / 10_000n;
    return Number(result);
  }
  return fixedAmountMinor;
}

// Proportional clawback clamped strictly to [0, original - alreadyClawedBack]
export function calculateProportionalClawbackMinor(params: {
  originalCommissionMinor: number;
  chargeAmountMinor: number;
  refundAmountMinor: number;
  alreadyClawedBackMinor: number;
}): number {
  if (params.chargeAmountMinor === 0) return 0;
  const remaining = Math.max(
    0,
    params.originalCommissionMinor - params.alreadyClawedBackMinor,
  );
  if (remaining === 0) return 0;

  const numerator =
    BigInt(params.originalCommissionMinor) * BigInt(params.refundAmountMinor);
  const denominator = BigInt(params.chargeAmountMinor);
  const proportional = (numerator + denominator / 2n) / denominator;
  const maxAllowed = BigInt(remaining);
  return Number(proportional > maxAllowed ? maxAllowed : proportional);
}
```

Clamping strictly to `originalCommissionMinor - alreadyClawedBackMinor` guarantees that multiple partial refunds—or a partial refund followed by a full chargeback—can **never** claw back more than 100% of the originally credited commission.

---

## 3. Append-Only D1 Schema & Composite Tenant Idempotency

Balances are never overwritten with `UPDATE balance = balance + X`. Every state transition appends an immutable row keyed by `UNIQUE (merchant_account_id, idempotency_key)`:

```sql
CREATE TABLE IF NOT EXISTS ledger_entries (
  id TEXT PRIMARY KEY,
  merchant_account_id TEXT NOT NULL,
  program_id TEXT NOT NULL,
  partner_id TEXT NOT NULL,
  stripe_invoice_id TEXT,
  stripe_charge_id TEXT,
  stripe_dispute_id TEXT,
  payout_batch_id TEXT,
  entry_type TEXT NOT NULL CHECK (entry_type IN (
    'commission_pending','commission_payable','commission_clawback',
    'commission_reinstated','payout_debit','manual_adjustment'
  )),
  currency TEXT NOT NULL,
  gross_amount_minor INTEGER NOT NULL,
  commission_minor INTEGER NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending','payable','settled','void')),
  available_at TEXT NOT NULL,
  note TEXT NOT NULL,
  idempotency_key TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (merchant_account_id, idempotency_key)
);
```

### Deterministic Idempotency Keys & Out-of-Order Reconciliation

1. **Webhook Gate (`POST /api/webhooks/stripe`):** Verifies raw-body `Stripe-Signature` HMAC-SHA256 (enforcing livemode vs. test channel parity), then inserts into `processed_stripe_events (stripe_account_id, stripe_event_id)`—returning `200 { received: true, duplicate: true }` on replay and releasing the marker inside a `catch` block on transient failure so Stripe retries cleanly.
2. **Engine Action Keys:**
   - `invoice:${stripeInvoiceId}` — initial `commission_pending` row (`holdback_days = 30` default)
   - `self_referral:${stripeInvoiceId}` — `0`-minor `void` audit row when customer matches partner email or non-freemail corporate domain (`gmail.com`, `outlook.com`, `yahoo.com`, `icloud.com` excluded)
   - `clawback:refund:${stripeChargeId}:${stripeEventId}` — proportional refund debit (paired with `insertRefundClawbackAtomic` when using `cumulativeRefundedMinor`)
   - `clawback:dispute:${stripeDisputeId}` & `reinstate:dispute:${stripeDisputeId}` — dispute debit & won-dispute restoration
3. **Out-of-Order Queue (`pending_charge_adjustments`):** When `processChargeRefund` or `processDisputeCreated` sees `originallyCreditedMinor <= 0`, it persists `{ status: 'deferred_out_of_order' }` in `pending_charge_adjustments`. As soon as `processPaidInvoice` commits, it invokes `applyPendingChargeAdjustments` to replay deferred adjustments in exact order.
4. **SafeLinks-Safe Magic Links & CSV Safety:** `GET /p/:programSlug/auth` sets `Referrer-Policy: no-referrer` and never burns the SHA-256 token hash; only explicit `POST /p/:programSlug/auth` consumes the 15-minute token and sets an `HttpOnly; Secure; SameSite=Lax` cookie. CSV payout exports neutralize `=`, `+`, `-`, `@`, `\t`, and `\r` formula prefixes.

---

## 4. Unit-Economics Comparison: GMV Tax vs. Flat 0% GMV Ledger

| Scenario (`£40,000/mo` Partner GMV, `20%` Commission) | Legacy `3%` GMV-Tax SaaS (No Auto-Clawback) | PartnerLedger Growth (`£89/mo`, `0%` GMV Fee) |
| --- | ---: | ---: |
| **Platform GMV Fee (`3%`)** | `£1,200 / mo` | **`£0 / mo`** |
| **Fixed SaaS Fee** | `£0 – £99 / mo` | **`£89 / mo`** |
| **Unrecovered Refund & Dispute Commission (`4%` refunds + `0.6%` disputes)** | `£368 / mo` leaked | **`£0` leaked (auto-clawed back)** |
| **Net Monthly Platform + Leakage Cost** | **`£1,568 – £1,667 / mo`** | **`£89 / mo`** |

---

## 5. Audit Your Leakage & Install PartnerLedger

- **Free Client-Side Leakage Calculator:** [SaaS Affiliate GMV Tax & Chargeback Commission Leakage Calculator](https://northfieldsoftware.co.uk/tools/stripe-affiliate-clawback-calculator)
- **Install PartnerLedger on Stripe App Marketplace:** [marketplace.stripe.com/apps/partnerledger](https://marketplace.stripe.com/apps/partnerledger) (Free up to 3 active partners, **0% GMV fee**, unlimited attributed volume) · Portal: [partnerledger.northfieldsoftware.co.uk](https://partnerledger.northfieldsoftware.co.uk)
- **10 Upcoming B2B FinOps Vaults (`D:\Stripe`):** Built on the same `BigInt` + Cloudflare D1 + SHA-256 hash-chained evidence engine (`RevRecVault`, `UsageCapVault`, `PreDisputeVault`, `TaxExemptionVault`, `LicenseKeyVault`, `SlaCreditVault`, `QuoteToCashVault`, `DunningLockVault`, `SepaMandateVault`, `MilestoneVault`) · Early access: `hello@northfieldsoftware.co.uk` | Support: `support@northfieldsoftware.co.uk`
