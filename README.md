## WebsiteForBusiness CMS

Headless, WordPress-like CMS for an IT services company, built with:

- Next.js App Router (no TypeScript)
- MongoDB + Mongoose
- Tailwind CSS
- JWT auth + role-based admin
- Cloudinary media storage

### Requirements

Create a `.env.local` file in the project root with at least:

```bash
MONGODB_URI="your-mongodb-atlas-connection-string"
MONGODB_DB_NAME="websiteforbusiness"

JWT_SECRET="a-long-random-secret"
JWT_EXPIRES_IN="7d"

ADMIN_EMAIL="admin@example.com"
ADMIN_PASSWORD="change-this-password"

CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

NEXT_PUBLIC_SITE_URL="https://your-production-domain.com"
```

On first successful login, an admin user is seeded from `ADMIN_EMAIL` and `ADMIN_PASSWORD`.

### Scripts

```bash
npm install
npm run dev     # start dev server on http://localhost:3000
npm run lint    # eslint
npm run build   # production build
npm start       # run built app
```

### Running locally

1. Install dependencies and create `.env.local`.
2. Run `npm run dev`.
3. Open `http://localhost:3000`.
4. Visit `http://localhost:3000/admin/login` and sign in with the seeded admin.

### Admin CMS

- `/admin/pages` – list pages, open visual page builder with live preview
- `/admin/theme` – manage global colors, fonts, and layout mode
- `/admin/media` – upload and manage media stored in Cloudinary
- `/admin/content` – overview of services, portfolio items, testimonials

### Branch strategy (GitHub)

- `main` – production-ready code deployed to Vercel
- `dev` – integration branch for new features
- Use feature branches like `feature/page-builder` and open pull requests into `dev`.

### Deployment (Vercel)

1. Push this project to a GitHub repository.
2. Create a new Vercel project and import the repo.
3. Configure the environment variables from `.env.local` in Vercel.
4. Set the production branch to `main`.

The app is ISR-enabled with `revalidate = 60` for marketing pages and exposes `/sitemap.xml` for SEO.
