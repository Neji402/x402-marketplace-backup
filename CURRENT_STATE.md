# Session State — 27 May 2026

**Date/time written:** Wednesday 27 May 2026, mid-afternoon UK

---

## IN PROGRESS: CDP Bazaar / x402 indexing for AutoScrape — 28 May 2026

### Step 1 audit findings (completed 28 May 2026, morning UK)

**Blocker: AutoScrape does not implement x402.** All 5 endpoints return HTTP 200 (valid params) or 400 (missing params). No `payment-required`/`x-payment-required` headers, no `/.well-known/x402.json`, no x402 OpenAPI extension. The API is entirely free/open — PayAPI Market lists it as a directory entry but is not a payment proxy.

**PayAPI Market is a directory, not a payment proxy.** Third-party listings store a base_url and description only. No MCP server, no x402 proxy, no facilitator routing exists for any third-party listing. "Live on the marketplace" = listed in the directory, not payment-enforced.

**Existing Bazaar integration covers only Chet's 11 Railway APIs.** The Railway MCP server (`web-production-18a32.up.railway.app`) returns x402 v2 HTTP 402 with CDP Facilitator (`https://api.cdp.coinbase.com/platform/v2/x402`), has `/.well-known/x402.json` with full Bazaar extension blocks (`extensions.bazaar.info`, `extensions.bazaar.schema`). No equivalent exists for any third-party provider.

**CDP Bazaar ecosystem submissions are closed.** x402-foundation README explicitly states this. Active community directories: x402scan.com, Agentic.Market, Pay.sh, app.ampersend.ai/discover. `docs.cdp.coinbase.com/bazaar` returns 404.

**Full x402 status of all 13 live third-party listings (audited 28 May 2026):**
- Katsushi/bittensorman — OSS2API, URL2AI: **402 gated, x402 v1, correct USDC on Base** ✓
- Paul Wisely — x402 Agent-Payment Infrastructure: 200 on root, x402-aware CORS headers but no gate
- TensorFeed — TensorFeed: base_url `/api` returns **404** (broken)
- Andy Mitchell — all 4 listings: **200, open, no x402**
- Ava Torres — all 5 listings: **200, open, no x402**

**Next decision needed from Chet:** Direction on AutoScrape/Ava — no contact made, waiting. No code changes made.

---

## COMPLETED: Payment status distinction on marketplace listings — 28 May 2026

### Final verified state (end of day 28 May 2026)

**22 x402 verified listings (payment_verified = true):**
- Chet's 11 Railway APIs — hardcoded vf:true in JS array, no DB rows
- Katsushi/bittensorman — OSS2API `825be5d7` (renamed "OSS2API Multi-skill Agent API", 4-skill description), URL2AI `3919bb77`
- Andy Mitchell — M2M Trust Lean Six Sigma, UK Air Quality, Text Metrics, UK Waste Collection (all 4)
- Ava Torres — all 5 AutoScrape listings (base_urls updated by Ava to /x402/v1/* paths on autoscrape-api-seven.vercel.app)

**2 Listed (payment_verified = false):**
- Paul Wisely — x402 Agent-Payment Infrastructure
- TensorFeed — TensorFeed (base_url also returns 404)

**Infrastructure:** Supabase upgraded to Pro (28 May 2026 evening) — resolves silent write failures that occurred under free-tier quota cap. Earlier UPDATE attempts pre-upgrade may have silently failed without error.

**Frontend (this session):**
- payment_verified badge/pricing distinction deployed across App.jsx, ListingDetailPage.jsx, ProviderPage.jsx — commit `21354a2`
- ProviderPage ListingCard badge added (x402 verified / Listed) — commit `608122d`, deployed evening 28 May 2026

### COMPLETED: Bazaar indexing — Ava Torres 5 routes (29 May 2026)

Two rounds completed on 29 May 2026. Total spend: $0.10 USDC from buyer wallet `0x171d8021b98c53DCbB3c9C30CBbBeb1b01850fCA` (~$0.10 USDC remaining). AutoScrape should appear in Bazaar search within hours/days.

**Round 1 TX hashes (Base mainnet) — initial index:**
1. Business Registry (`/x402/v1/business-entity/search`) — `0xdb46331b...`
2. Building Permits (`/x402/v1/building-permits/search`) — `0xda2a7d12...`
3. SEC EDGAR (`/x402/v1/sec-edgar/filings`) — `0x2eab2864...`
4. IRS 990 (`/x402/v1/irs-990/search`) — `0xc6bd3ce3...`
5. WHOIS (`/x402/v1/whois/lookup`) — `0xe662c04e...`

**Round 2 TX hashes (Base mainnet) — expanded keyword metadata:**
1. Business Registry — `0x39bfc830129d5d9d926d3388ec7e4bab10d2b0a61d8034d1546d397353f0fd6b`
2. Building Permits — `0xd195d6eb0796017095443dc00e16a6324d62735386e2288d02f43d5a3b7e1464`
3. SEC EDGAR — `0x707f89d17e0628639c604085dabc4acc0e4f2a6b47322485d6bc96ba8af7e4b8`
4. IRS 990 — `0x70c15e1c4247c675de197ec0ae6d135e99404501cd12e04219212f6db8315e1b`
5. WHOIS — `0x147d040a42c16481a6e16b3ff0555b9829cd660449b8733a07dbd1ce4c2e5c15`

**Provider precedent:** PayAPI funded both rounds as a one-off for Ava's onboarding. Going forward, providers self-fund Bazaar re-index calls from their treasury once earning.

**Next:** Draft email to Ava Torres (`avatorresdev@gmail.com`) with round 2 tx hashes — no auto-send, Chet reviews first.

---

### COMPLETED: Founder post published — 31 May 2026

**Canonical URL:** `https://www.payapi.market/blog/the-week-payapi-started-telling-the-truth`
**Slug:** `the-week-payapi-started-telling-the-truth`
**Published:** 31 May 2026. Prerendered static HTML confirmed in build (21 routes total).
**Next:** Send Ava the link (draft email, no auto-send). This is the canonical URL for provider distribution.

---

### ~~FOUNDER POST — write Sunday 31 May, publish Monday 1 June before midday~~

**Slug:** TBD (something like `three-builders-one-week`)
**Length:** ~800-1200 words
**Language:** British English in body (no em-dashes, no AI-generated aesthetic). American spelling OK in SEO meta title only.
**Constraints:** No mention of BSC/Solana — post covers only what is live on Base.
**After publish:** Send Ava the link immediately (draft email, Chet sends).

---

**Opening hook:**
"This week three independent builders shipped real x402-payable APIs on PayAPI Market. One of them volunteered a sentence that says it better than I can."

---

**Section 2 — the verified-vs-listed distinction:**
- Most x402 marketplaces list APIs that do not actually charge anything
- This week's audit revealed 11 of 13 third-party listings on PayAPI Market were not x402-gated either
- Built a system that distinguishes verified (returns 402, real settlement) from listed (in directory, not yet payment-enabled)

---

**Section 3 — Ava's quote (verbatim, do not paraphrase):**
> "PayAPI was the first place where AutoScrape's public-records APIs were verified through the full agent-payment loop, not just listed: x402 challenge, CDP Facilitator settlement, and Bazaar discovery. That matters because buyers can route KYB, merchant underwriting, permit-lead, SEC EDGAR, IRS 990, and WHOIS checks through a real payable endpoint instead of a demo."

---

**Section 4 — the three providers:**
- **Andy Mitchell** — hobbyist who engineered properly. Four UK data APIs (M2M Trust, UK Air Quality, Text Metrics, UK Waste Collection) at energybilltoolkit.co.uk. Pushed back correctly on a wrong audit, fixed everything within hours.
- **Ava Torres / AutoScrape** — five US public-records APIs. Shipped x402-gated mirrors in 12 hours after honest feedback. Added Bazaar v2 metadata next morning. Now ranking #1 on Bazaar for SEC EDGAR and IRS 990 searches.
- **Katsushi (bittensorman)** — OSS2API Multi-skill Agent API (background removal, URL analysis, browser extraction, security scan) plus URL2AI Agent APIs.

---

**Closing CTA:**
"If you've got data agents would pay to query, the listing flow takes 10 minutes at payapi.market"

---

### Open tasks for tomorrow

**0. SECURITY — Rotate buyer test wallet (by Monday 1 June 2026):**
The private key for `0x171d8021b98c53DCbB3c9C30CBbBeb1b01850fCA` was exposed in the Claude Code chat transcript today (29 May 2026) during the Bazaar settlement session. Key was set via `BUYER_KEY=` env var at the shell prompt — not written to a file — but the transcript captures it.
- Move remaining USDC + ETH balance off this wallet to a fresh address
- Create a new CDP-managed wallet (MPC key, never exported) for future x402 test payments
- Retire the MetaMask-imported key — do not reuse for anything
- Deadline: before Monday 2 June 2026

**1. M2M Trust duplicate cleanup:**
Two rows exist for M2M Trust Lean Six Sigma API — investigate before touching:
- `c90c14a8-d8e3-4405-8dc8-dc685f9a1261`
- `2cd8b243-8162-4bc8-b0d2-edabe5e071b7`

Both currently `payment_verified = true`. Read-only SELECT first to confirm which is Andy's real listing, then DELETE the orphan only.

**2. Investigate silent pre-upgrade UPDATE failures:**
Earlier UPDATEs (Andy listing IDs from audit) silently failed pre-Pro upgrade — likely quota-related, already resolved by upgrade. Worth a quick check to confirm no other writes were silently dropped.

**3. New signup/submission notifications — future task:**
Currently no automated alert when a new provider signs up or a new listing is submitted. Options: (a) email-on-submit webhook, (b) admin page enhancement showing pending queue, or (c) daily digest email. Investigate AdminPage.jsx first to see what's already there. Priority: medium — affects how quickly Chet can respond to new providers.

**4. Endpoint-level URL/path support in listing model — future task (logged earlier)**

**Standing lesson:** Andy's real listing IDs did not match IDs from audit output. For all future UPDATEs, always `SELECT id, name FROM api_listings WHERE provider_id = '...'` first. Never use IDs derived from curl/audit output without a DB SELECT to verify.

---

## Standing rules (apply every session, no exceptions)

**No outbound communication.** Never send emails, Slack messages, LinkedIn messages, or any other outbound communication on Chet's behalf. Drafts only — Chet reviews and sends himself. If an instruction says "send X", treat it as "draft X for review". This applies regardless of which tool or API is available.

---

## COMPLETED: Wallet validation fix (3 layers) — 27 May 2026, evening UK

All three layers deployed and verified:
- **Layer 1 (DB):** CHECK constraints live in Supabase (`providers_wallet_format`, `providers_name_nonempty`, `providers_email_nonempty`, all `NOT VALID`). Confirmed `check_violation` (code 23514) on direct insert attempts with blank/short/ellipsis wallets.
- **Layer 2 (server):** `validateProviderFields()` in `store.js` throws before touching Supabase.
- **Layer 3 (client):** `validateStep0()` in `ListPage.jsx` blocks "Continue" on step 0; inline red errors per field; `handleSubmit()` re-validates as final guard.
- Deployed to production: commit `998ccda`, pushed to GitHub main.
- All 4 test cases passed. Two existing invalid records (ghost `587a7dfe`, Anthony `b892e854`) untouched as intended.

---

## What Chet is mid-way through

### (No active task — wallet validation complete)

Triggered by audit that found 2 invalid wallet addresses in the providers table:

1. **Ghost account** `587a7dfe-d12c-45e9-917d-4452e412b41d` — blank name, blank email, empty wallet string. Leave in place as evidence of the form bug.
2. **Anthony Millwater (Veklom)** `b892e854-b9b3-4136-a9f2-8ceebe8b7aac` — wallet stored as `0xCC34...3D1d` (13 chars, copy-pasted truncated display string). Leave in place so Anthony can return and update.

**DO NOT modify these two records.**

Veklom listing (`fdc0e027`) was rejected today — x402 settlement self-declared as future feature, all pay_to fields are `NOT_CONFIGURED`, product is Stripe + JWT auth. Chet is emailing Anthony manually.

---

## The Plan (approved, not yet started)

### What exists and where validation is missing

| Location | Current state |
|---|---|
| `ListPage.jsx` step 0 — provider signup form | No validation. "Continue" advances regardless. Empty name/email/wallet all pass. |
| `ListPage.jsx` step 3 — Review + submit | `handleSubmit()` calls `createProvider()` directly with no pre-submit check. |
| `store.js` — `createProvider()` | Passes all fields straight to Supabase with no guard. |
| `DashboardPage.jsx` | No wallet editing surface — providers cannot update wallet after signup. No change needed. |
| No settings/profile edit page exists | Confirmed — no such route or component. |
| `api/` server routes | `stripe-checkout.js`, `stripe-webhook.js`, `subscribe.js`, `health-check.js` — none accept wallet/provider fields. No changes needed. |
| Database | No check constraints on providers table currently. |

### Layer 1 — Client-side: `ListPage.jsx`

Add `validateStep0()` function that runs when user clicks "Continue" on step 0. Checks all three required fields, sets per-field error state. "Continue" button calls this before advancing. Errors render inline below each field in red. Wallet field checked against `^0x[a-fA-F0-9]{40}$`.

Error messages (exact):
- Wallet: `"Please enter a full Base wallet address (0x followed by 40 characters)"`
- Name: `"Please enter your name"`
- Email: `"Please enter a valid email address"`

Also add final guard in `handleSubmit()` (step 3) that re-runs same validation before calling `createProvider()`.

No changes to `Field` component itself — error messages render as `<p>` below input, similar to existing wallet hint text.

### Layer 2 — Server-side: `store.js` `createProvider()`

Add `validateProviderFields()` helper at top of function. If any field fails, throw an `Error` with the specific message (same text as client-side). Blocks the Supabase insert entirely. Thrown error surfaces in `ListPage.jsx`'s existing `setSubmitError()` handler.

### Layer 3 — Database: Supabase check constraints

Three `ALTER TABLE` statements via Supabase REST SQL endpoint (service role key):

```sql
ALTER TABLE providers
  ADD CONSTRAINT providers_wallet_format
    CHECK (wallet_address ~ '^0x[a-fA-F0-9]{40}$');

ALTER TABLE providers
  ADD CONSTRAINT providers_name_nonempty
    CHECK (length(trim(name)) > 0);

ALTER TABLE providers
  ADD CONSTRAINT providers_email_nonempty
    CHECK (length(trim(email)) > 0 AND email LIKE '%@%');
```

Note: check constraints do NOT retroactively reject existing rows — the two invalid records stay untouched.

### Order of operations

1. Add DB constraints first (if they fail, stop before touching code)
2. Add `store.js` server-side validation
3. Add `ListPage.jsx` client-side validation + inline errors
4. Build and deploy

---

## Current marketplace state

### Live APIs (22 total across 6 third-party providers + Chet's 11 hardcoded)

**Ava Torres** (`avatorresdev@gmail.com`, AutoScrape) — 5 live listings:
- Official US Business Registry Evidence API
- Merchant Risk WHOIS Domain Evidence API
- SEC EDGAR Filings Public Company Evidence API
- Building Permit Contractor Leads Evidence API
- IRS 990 Nonprofit Charity Grant Evidence API

**Andy Mitchell** (`hello@energybilltoolkit.co.uk`, Energy Bill Toolkit) — 4 live listings:
- M2M Trust Lean Six Sigma API
- UK Air Quality API
- Text Metrics API
- UK Waste Collection API

**Paul Wisely** (`paul@wiselyenterprisesllc.com`, Wisely Enterprises LLC) — 1 live listing:
- x402 Agent-Payment Infrastructure

**TensorFeed** (`contact@tensorfeed.ai`) — 1 live listing:
- TensorFeed

**Katsushi / bittensorman** (`katsushi2441@gmail.com`) — 2 live listings (approved 27 May 2026):
- OSS2API Background Removal
- URL2AI Agent APIs

### Pending / conditional

*(none)*

---

## COMPLETED: Katsushi/bittensorman approved — 27 May 2026, evening UK

**Katsushi (bittensorman)** `katsushi2441@gmail.com` — both listings flipped to `live` at 18:56 UTC.

- **OSS2API Background Removal** (`825be5d7-31b5-4a17-8b5f-f65e62cedc0d`) — `live`, base_url: `https://bittensorman.xyz/oss2api`
- **URL2AI Agent APIs** (`3919bb77-30a6-415f-91d2-ab56c90a8acb`) — `live`, base_url: `https://bittensorman.xyz/llm2api`

All endpoint checks passed on bittensorman.xyz (moved off DDNS, valid TLS on 443, HTTP 402 on all endpoints, canonical USDC on Base asset, correct pay_to on all 9 endpoints in x402.json). Provider profile slug: `bittensorman` → `https://payapi.market/provider/bittensorman`

### Rejected today

**Veklom Sovereign AI Hub API** (`fdc0e027`) — Anthony Millwater (`reprewindai@gmail.com`):
- Rejected: x402 settlement declared as future feature not yet active
- All pay_to fields are literal string `NOT_CONFIGURED`
- Product is Stripe + Bearer JWT, not x402
- Wallet on provider account is truncated display string `0xCC34...3D1d`
- Chet emailing Anthony manually from his own client

### Do not approve (standing block)

No current DO NOT APPROVE blocks beyond Veklom (now rejected).

---

## Outstanding tasks after the validation fix

### 1. Ava Torres founder post (THURSDAY 28 MAY 2026, 14:00 UK)
- Founder LinkedIn/Twitter post scheduled for Thursday 28 May 2026, 2pm UK time
- Awaiting Ava's fact-check reply before posting
- Post should reference Ava's 5 live listings and AutoScrape

### 2. Apify follow-up
- Follow-up sent to `jan@apify.com` today (27 May 2026)
- Awaiting response
- No further action needed until reply arrives

### 4. Future task: Endpoint/tool visibility on listing detail pages (logged 28 May 2026)
- Currently `/marketplace/[id]` shows name, description, price, network, MCP config — but NOT the underlying endpoints/tools the listing covers
- Triggered by Katsushi's request for OSS2API to show its 4 sub-skill paths
- Should be implemented consistently across all listings, not as a one-off
- **Not for now** — next week

### 5. Future task: Endpoint-level URL/path support in listing data model (logged 28 May 2026)
- Current model has one `base_url` per listing — conflates "where the listing lives" with "where payment is enforced"
- Triggered by both Katsushi (OSS2API multi-skill paths) and Andy Mitchell (base URL returns 200, /tools/* layer returns 402)
- Future schema should let providers declare individual endpoint paths under a service base, with payment enforcement at the path level
- **Not for now** — requires schema design, migration, and form updates

### 3. Future task: 402 confirmation checkbox on listing form
- The listing submission form should eventually require providers to confirm their endpoints return HTTP 402 before submitting
- **Not for today** — separate future task
- This is a UX/process improvement, not a validation fix

---

## Test cases to run after deployment

| # | Input | Expected result |
|---|---|---|
| 1 | Blank wallet field (empty string) | Client rejects with "Please enter a full Base wallet address (0x followed by 40 characters)". DB constraint blocks if somehow bypassed. |
| 2 | Too few characters, e.g. `0xABCD1234` (10 chars) | Client rejects with same wallet error message. |
| 3 | Exact value `0xCC34...3D1d` (the Anthony case — 13 chars with ellipsis) | Client rejects with same wallet error message. |
| 4 | Valid 42-char hex, e.g. `0x444faDBD6e1fed0cfBF7613b6C9f91b9021eeCBD` | All three layers pass. Form advances to step 1. |

---

## Key account/ID reference

| Entity | ID | Email |
|---|---|---|
| Ghost account | `587a7dfe-d12c-45e9-917d-4452e412b41d` | (blank) |
| Anthony Millwater / Veklom | `b892e854-b9b3-4136-a9f2-8ceebe8b7aac` | reprewindai@gmail.com |
| Katsushi / bittensorman | `6619d96e-aee1-4798-9d82-3374224b844f` | katsushi2441@gmail.com |
| Ava Torres / AutoScrape | `d3f8dd45-725f-4d93-9702-a4becb5fb96d` | avatorresdev@gmail.com |
| Andy Mitchell | `8bd05f3f-db92-44f5-9cc1-d17d2f37eecb` | hello@energybilltoolkit.co.uk |
| Paul Wisely | `a187ec9f-27ca-468a-a9df-b4c59e971b2a` | paul@wiselyenterprisesllc.com |
| TensorFeed | `0f7b5480-0c66-43f9-b220-48950c10d27c` | contact@tensorfeed.ai |
| Chet / test account | `a866ed0e-9d78-4d4c-bfed-1655bd7256e1` | ducatife@gmail.com |

---

## Supabase credentials (for DB operations)

- URL: `https://hgqrxihytykfxhnedhzv.supabase.co`
- Service role key: in `/tmp/.env.prod` (pulled via `vercel env pull`)
- Anon key: also in `/tmp/.env.prod`

---

*This file was written to preserve session state before context compaction. Delete after the validation task is complete and deployed.*
