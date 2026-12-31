# Static hosting

The production image runs Caddy on PORT (default 8080). Build with Docker using --build-arg RAILWAY_ENVIRONMENT_NAME=production for public indexing. Next.js exports the eight pages and SEO files during the build. Run npm run dev for local development.

POST /api/contact goes over private networking to rt-contact.railway.internal:8080. Override CONTACT_UPSTREAM with a host and port for a different environment. Deploy functions/contact.ts separately as a Railway Bun Function with Serverless enabled. A Git push updates the web image only.

Set RESEND_API_KEY and CONTACT_FROM_EMAIL on the function. Use a sender verified in Resend. CONTACT_TO_EMAIL defaults to remittance@relianceandtrustmm.com. Until configured, visitors can open an email draft and send it themselves. Run node scripts/test-contact.mjs with Node 24 for a mocked delivery check.
