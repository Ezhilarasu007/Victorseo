# VictorSEO

VictorSEO is a production-style SaaS platform for AI-powered YouTube SEO, analytics, campaign planning, and authentic creator growth support.

## 1. Installation

```bash
npm install
npm run dev
```

## 2. Environment variables

Create a `.env.local` file with the following variables:

```bash
NEXT_PUBLIC_APP_URL=https://www.victorseo.ai
NEXT_PUBLIC_SITE_NAME=VictorSEO
NEXTAUTH_URL=http://localhost:3333
NEXTAUTH_SECRET=replace-with-a-secure-random-secret
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
YOUTUBE_API_KEY=your-youtube-data-api-key
DATABASE_URL=postgresql://user:password@host:5432/victorseo
PAYMENT_VERIFY_URL=https://example.com/webhook
```

Do not commit `.env` files or any OAuth or payment secrets to GitHub.

## 3. Database setup

Use PostgreSQL or another production database to store users, profiles, OAuth connections, YouTube channels, videos, analytics snapshots, SEO reports, AI generations, campaigns, orders, payments, donations, referrals, subscriptions, notifications, support tickets, and audit logs. Add indexes to high-traffic tables and secure access with row-level security where supported.

## 4. OAuth setup

Configure official Google OAuth 2.0 using the minimum required scopes only. Use server-side code for token exchange and encrypt sensitive tokens at rest where the database supports it.

## 5. YouTube API setup

Use official YouTube Data API access only for authorized user data. Request only the necessary scopes and never access another person’s private YouTube information without explicit authorization.

## 6. Payment setup

Process payments and donations with server-side verification. Never trust frontend success states. Validate the payment outcome and webhook signatures before marking an order or donation successful.

## 7. Webhook setup

Expose a secure endpoint and verify signatures before updating order status, donation status, or unlock actions. This prevents spoofed success messages and ensures accurate accounting.

## 8. Development

```bash
npm run dev
```

## 9. Production build

```bash
npm run build
npm run start
```

## 10. Deployment

Deploy to a managed infrastructure such as Vercel or another Node.js environment with HTTPS, custom domains, environment management, and secure API access. Ensure your DNS, robots rules, and sitemap are configured for the production domain.

## 11. Security

- Secure authentication and role-based access
- Server-side authorization
- Input validation and sanitization
- HTTPS-only deployment
- CSRF and XSS protection
- Rate limiting and abuse detection
- Secret storage in environment variables only
- Comprehensive audit logging for sensitive actions

## 12. Troubleshooting

- Invalid URL: ensure it begins with http or https
- OAuth issues: verify redirect URIs and scopes
- YouTube errors: confirm API key and authorized access
- Payment issues: verify webhook signature and backend verification
- Build issues: run `npm run lint` and `npm run build`

## Compliance notice

VictorSEO does not sell fake engagement, bots, or guaranteed YouTube metrics. The platform is focused on legitimate SEO, content optimization, audience discovery, promotion strategy, and accountability.
