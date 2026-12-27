# USW — Unisoft World (`usw-v2`)

Web application for **Unisoft World** — a React + Vite frontend with an Express + Supabase backend, a Groq-powered AI chatbot, and a built-in admin dashboard deployed on Vercel.

**Live Site:** [https://www.unisoftworld.in/](https://www.unisoftworld.in/)

---

## Features

- **Public Website:** Home, About, Services & Products, Projects (with detail pages), Support, Contact, and Privacy Policy routes.
- **UI & Motion:** Tailwind CSS, Framer Motion, GSAP, Lenis smooth scrolling, and responsive brand/client logo carousels.
- **AI Chatbot:** `/api/chat` proxy backed by Groq (`qwen/qwen3.8-27b`) with input validation and per-IP rate limiting (20 req/min).
- **Admin Dashboard (`/admin/`):** Static admin interface served from `public/admin/` to manage products, projects, and services.
- **Authentication & Rate Limiting:** Signed-token admin auth (`/api/auth/login`) with constant-time comparison and per-IP failed-login throttling (5 attempts / 15 min).
- **Security Headers & CSP:** Configured in both Express (`api/index.js`) and `vercel.json`.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, React Router 7, Tailwind CSS 4, Framer Motion, GSAP, Lenis, Lucide React
- **Backend:** Express 5 (CommonJS under `api/`), Supabase (`@supabase/supabase-js`)
- **AI:** Groq Chat API (`GROQ_API_KEY`)
- **Deployment:** Vercel (`vercel.json` rewrites `/api/*` → `/api/index.js`, SPA fallback → `/index.html`, `/admin` → `/admin/`)

---

## Project Structure

```text
usw-v2/
├── api/
│   ├── index.js            # Express app entry point (local server & Vercel serverless)
│   ├── lib/
│   │   ├── authToken.js    # Token signing & safe equality helpers
│   │   └── supabase.js     # Supabase client setup
│   ├── middleware/
│   │   └── auth.js         # Admin auth middleware for write routes
│   └── routes/
│       ├── auth.js         # POST /api/auth/login
│       ├── chat.js         # POST /api/chat (Groq proxy + rate limiter)
│       ├── products.js     # CRUD /api/products
│       ├── projects.js     # CRUD /api/projects
│       └── services.js     # CRUD /api/services
├── public/
│   ├── admin/              # Static admin panel (/admin/)
│   ├── brands/             # Brand logos
│   ├── certificates/       # Partner certificates
│   ├── logos/              # Client logos
│   └── projects/           # Project images
├── src/
│   ├── components/         # Navbar, Footer, Chatbot, cards, sliders, forms
│   ├── data/               # Static brand, certificate, and client data
│   ├── layouts/            # MainLayout
│   ├── lib/                # DataContext, chatbotContext, chatbotService, utils
│   ├── pages/              # Route pages (Home, About, Projects, Contact, etc.)
│   └── App.jsx             # Router configuration
├── vite.config.js          # Dev proxy (/api → :3000) & /admin/ fallback
└── vercel.json             # Security headers, CSP, redirects, rewrites
```

---

## Environment Variables

Create a `.env` file in the project root (do not commit it):

| Variable | Required | Description |
| --- | --- | --- |
| `SUPABASE_URL` | Yes | Supabase project URL (also falls back to `VITE_SUPABASE_URL`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key (also falls back to `VITE_SUPABASE_KEY`) |
| `ADMIN_TOKEN` | Yes | Secret used to sign/verify admin auth tokens |
| `ADMIN_USERNAME` | Yes | Admin panel login username |
| `ADMIN_PASSWORD` | Yes | Admin panel login password |
| `GROQ_API_KEY` | Yes (for chat) | API key for `/api/chat` |
| `PORT` | No | Local API server port (defaults to `3000`) |

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the API server** (runs on `http://localhost:3000`):
   ```bash
   npm run api
   ```

3. **Start the Vite dev server** in a second terminal (proxies `/api` → `http://localhost:3000` and serves `/admin/`):
   ```bash
   npm run dev
   ```

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run api` | Start Express API server (`node api/index.js`) |
| `npm run build` | Build production frontend bundle |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the repository |

---

## API Endpoints

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api` | Public | API welcome message |
| `POST` | `/api/auth/login` | Public | Admin login (returns signed token) |
| `POST` | `/api/chat` | Public | Chatbot completion proxy (rate-limited) |
| `GET` | `/api/products` | Public | List products |
| `GET` | `/api/products/:id` | Public | Get product by ID |
| `POST` | `/api/products` | Admin | Create product |
| `PUT` | `/api/products/:id` | Admin | Update product |
| `DELETE` | `/api/products/:id` | Admin | Delete product |
| `GET` | `/api/projects` | Public | List projects |
| `GET` | `/api/projects/:id` | Public | Get project by ID |
| `POST` | `/api/projects` | Admin | Create project |
| `PUT` | `/api/projects/:id` | Admin | Update project |
| `DELETE` | `/api/projects/:id` | Admin | Delete project |
| `GET` | `/api/services` | Public | List services |
| `GET` | `/api/services/:id` | Public | Get service by ID |
| `POST` | `/api/services` | Admin | Create service |
| `PUT` | `/api/services/:id` | Admin | Update service |
| `DELETE` | `/api/services/:id` | Admin | Delete service |

---

## Deployment

Configured for **Vercel**:
- `/api/*` rewrites to the Express serverless entry point (`api/index.js`).
- `/admin` redirects permanently to `/admin/` (served from `public/admin/`).
- All other routes fall back to `/index.html` for client-side routing.
- Add all required environment variables in your Vercel project settings before deploying.
