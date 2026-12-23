# Community updates and hosted giving

The header links to the proposed 2027 plan. Its updates pause on demand and become horizontally scrollable without animation for reduced motion. The workshop and discussion images are authorized community archive material. The packing line is an AI-adapted illustration and the clinical teaching scene is synthetic. Do not attribute a pictured event, beneficiary, or outcome to AIO.

## Enable Canadian giving

The website ships in enquiry mode. AIO controls the Stripe account and its bank destination. Do not enable donations until Stripe confirms the organization's eligibility and activity, including its geographic focus. Confirm the charitable purposes, designation policy, support inbox, cancellation process, refund process and account ownership.

1. In the Stripe dashboard for AIO, verify the Canadian organization, representative and payout account. Configure CAD card payments, confirmations, recurring donation management and support details. Confirm the domains for receipt links and service contacts.
2. For a protected Vercel Preview deployment only, set `AIO_STRIPE_MODE` to `test` and set the sensitive, server-only `AIO_STRIPE_SECRET_KEY` to a dedicated Stripe sandbox key. Prefer a restricted key with Checkout Sessions read and write permissions and only permissions required by the chosen checkout flow. Do not put a key in GitHub, browser code, messages or a public variable.
3. Redeploy. Test once and monthly with [Stripe test payments](https://docs.stripe.com/testing), including cancellation, failure, a refresh and the verified confirmation page. Verify the amount in CAD, program metadata, monthly renewal date, emails and cancellation in the Stripe sandbox. Confirm the preview domain allows returning from Checkout.
4. After approval, configure the corresponding production key and `AIO_STRIPE_MODE=live` only in Vercel Production, then redeploy. The live return URL uses www.azaninternational.org. Set provider and hosting rate limits and alerts before opening to traffic. Remove the mode and redeploy to stop new checkout sessions. Manage existing sessions and subscriptions in Stripe.
5. Use Stripe as the system of record for payments, refunds, subscriptions and reconciliation. The return screen checks the session directly, but a visitor may never return. This release does not use a local ledger or automate aid allocation. Use verified, deduplicated Stripe webhook events before adding downstream automation. A payment confirmation is not a charitable tax receipt.
