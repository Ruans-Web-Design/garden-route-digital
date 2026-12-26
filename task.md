# Build status
- Audited J92; approved price matching and placeholder contacts.
- User selected editorial scenic reference.
- Built responsive Home, Services, About, Contact and Privacy preview.
- No fabricated clients; original concepts labelled. Contact form previews and downloads locally only.
- Build and lint pass. Browser tested: package selection, preview form, download, mobile menu, FAQ, no mobile horizontal overflow or JS errors.
- Before launch: real contacts, domain/canonicals/sitemap, robots indexing enablement, actual enquiry delivery and final terms/privacy.

## Before the domain goes live (enquiry form)
- Enquiry form now opens a prefilled WhatsApp message to +27 82 209 0343. The email route and nodemailer were removed.
- [ ] Revoke the Gmail app password shared in chat (no longer used by the site; delete GMAIL_* from `.env` once revoked).
- [ ] Test one real enquiry end to end: form submit, email arrives at g.routedigital@gmail.com.
