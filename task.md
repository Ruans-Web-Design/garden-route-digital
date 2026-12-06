# Build status
- Audited J92; approved price matching and placeholder contacts.
- User selected editorial scenic reference.
- Built responsive Home, Services, About, Contact and Privacy preview.
- No fabricated clients; original concepts labelled. Contact form previews and downloads locally only.
- Build and lint pass. Browser tested: package selection, preview form, download, mobile menu, FAQ, no mobile horizontal overflow or JS errors.
- Before launch: real contacts, domain/canonicals/sitemap, robots indexing enablement, actual enquiry delivery and final terms/privacy.

## Before the domain goes live (enquiry form)
- Enquiries are emailed only (no database). Sent from GMAIL_ADDRESS via GMAIL_APP_PASSWORD to g.routedigital@gmail.com.
- [ ] Revoke the app password shared in chat and create a new one; update GMAIL_APP_PASSWORD in `.env`.
- [ ] Test one real enquiry end to end: form submit, email arrives at g.routedigital@gmail.com.
- [ ] Once a domain is verified, optionally switch sendEmail to Resend with EMAIL_FROM on that domain.
