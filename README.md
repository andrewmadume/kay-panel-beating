# KAY Panel Beating

React and TypeScript website for Bulawayo, Zimbabwe. Build: `npm ci` then `npm run build`. The GitHub Actions workflow deploys `dist/public` to GitHub Pages. In repository Settings → Pages, select **GitHub Actions** as the build source.

## Business configuration

Edit `config.ts` to provide the real telephone number, WhatsApp number (international digits only), company email, street address, hours and official social links. Only panel beating is initially confirmed. Confirm additional services before setting their `confirmed` flag. All current photographs are illustrative stock images, not KAY repair projects. Add verified matching before/after image URLs and project details to `projects` to activate comparisons.

## Email backend

GitHub Pages cannot execute backend code. Email submission therefore displays an explicit unavailable message on Pages until an external backend is connected. The included Cloudflare Worker backend in `server.js` supports Resend with image attachment validation. Configure `RESEND_API_KEY`, `COMPANY_EMAIL` and a verified `EMAIL_FROM` as runtime secrets. Never put credentials in frontend config. Deploy the Worker separately and adapt the frontend endpoint and backend origin validation to the exact public website origin, with a strict CORS policy. Configure rate limiting on the backend before enabling public email delivery.

`node verify.mjs` verifies application routes and backend rejection paths after building. Live email and WhatsApp delivery cannot be verified until real details are configured. Privacy retention/contact information and repair terms must be confirmed before accepting customer enquiries.

Photos: Unsplash illustrative automotive photography. Icons: Lucide. Fonts: Google Fonts Barlow Condensed and DM Sans.

## Detailing and protection
The overview is at /services/detailing-and-protection. Service content and card data live in care-services.tsx. Add a project category using vinyl-wrapping, paint-protection-film, ceramic-coating, detailing or car-covers to populate its filtered gallery. No Topclass-specific cover construction claims are attributed to KAY. Guarantee periods and installation schedules await business confirmation.
