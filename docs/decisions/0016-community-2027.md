# AIO community website, 2027

The December 2026 designer brief and annual plan expand the public phase. Existing service URLs stay valid. The homepage uses the supplied identity, a manual campaign carousel and five new AI illustrations. These images must not be presented as evidence of actual deliveries or beneficiaries.

## Public phase

- The sitemap is maintained in `src/lib/routes.ts`. Public content lives in `src/content`, with navigation and controls in the English dictionary.
- The annual targets describe intentions. Publish results and events only after confirmation. Obtain fluent review of Dari and Pashto help copy before rollout.
- The calculator uses client state only, a user-entered nisab or price per gram and 2.5% of eligible net wealth. Reference for the optional weights and convention is [Islamic Relief Canada](https://www.islamicreliefcanada.org/our-work/zakat_calculator). Verify the chosen method with AIO. There is no payment processor or claim of Zakat eligibility.
- Donation planning opens an email draft. No payment, subscription or official receipt is created. AIO must select and control its payment provider and confirm how gifts are restricted and reconciled.
- Public enquiries request minimal information. They prepare a user-reviewed draft unless an approved email transport and verified sender are configured at build time. Confirm the recipient, test delivery in staging with synthetic data and enable monitoring before launch. No clinical files, licence evidence, attachments or case database are handled here.

## Operating and rollout plan

Keep the existing Next.js hosting and repository under organization-controlled accounts. Verify the domain, hosting, mailbox, billing, recovery contacts and administrator access with AIO. Review dependencies monthly, test contact delivery after each release and retain a known-good deployment for rollback.

Suggested sequencing after public review, subject to staffing and policies:

1. Allow one to two weeks for copy, image, language and accessibility review and email setup.
2. Scope intake separately after agreeing to retention, data residency, responsible staff and incident response. Estimate four to eight weeks for authenticated applications, role checks, MFA, secure uploads and deletion tests.
3. Estimate another four to eight weeks for the case dashboard, partner register, volunteer scheduling, inventory, shipment records, reconciliation and audited reports. Test restore procedures and access separation before handling real cases.
4. Plan full translated pages and app API support after language review and security testing.

No additional paid service was provisioned. Existing hosting, domain renewal, email volume, payment fees, professional translation, secure storage, scanning and maintenance require separate supplier rates and usage estimates. These are planning assumptions, not vendor quotes or delivery commitments.
