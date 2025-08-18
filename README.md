## Premium Accounting Website – React + Tailwind + Framer Motion + PHP + MySQL

This project delivers a modern, premium accounting website with a liquid glass (glassmorphism) aesthetic, animations, and a complete back-end system.

Stack:
- Frontend: React (Vite, TypeScript), TailwindCSS, Framer Motion, optional Chart.js
- Backend: PHP (PDO, sessions, bcrypt), MySQL

Key Features:
- Multi-page SPA (Home, About, Services, Portfolio, Blog, Contact) with glassmorphism UI
- Secure auth (bcrypt), Client Dashboard, Admin Panel
- Blog CMS, Services management, Portfolio, Testimonials
- File upload/download for clients, messaging, newsletter, appointments (optional)
- Multi-language (EN/FR), dark/light mode, SEO meta + OG tags

---

### 1) Project Structure

```
/backend
  /api               # PHP JSON APIs (auth, blog, services, uploads, messages, stats, etc.)
  /config            # Configuration, DB connection (PDO), sessions, i18n
  /migrations        # SQL schema + seed demo data
  /public            # Public web root (PHP pages that load the React app)
    index.php
    about.php
    services.php
    portfolio.php
    blog.php
    contact.php
    client.php
    admin.php
    /assets          # Place the built React app in here (vite build output)
    /uploads         # Client documents (secured)

/frontend            # React + Tailwind + Framer Motion app (Vite + TS)
  (install & build to output into backend/public/assets)

.env.example         # Environment template
README.md            # You are here
```

---

### 2) Prerequisites
- Node.js 18+ and npm (or pnpm/yarn)
- PHP 8.1+
- MySQL 8+ (or compatible)

Optional: A local web server such as Apache or Nginx. For quick testing, you can use `php -S localhost:8080 -t backend/public`.

---

### 3) Configuration

1. Copy the environment template and set values

```bash
cp .env.example .env
```

Edit `.env`:
- `APP_ENV=local|production`
- `APP_URL=http://localhost:8080`
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS`
- `APP_LOCALE=en` (or `fr`)

---

### 4) Database Setup

Create the database and import schema and demo data:

```bash
mysql -u <user> -p -e "CREATE DATABASE IF NOT EXISTS accounting_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -u <user> -p accounting_app < backend/migrations/schema.sql
mysql -u <user> -p accounting_app < backend/migrations/seed_demo.sql
```

Demo Accounts:
- Admin: `admin@example.com` / `Admin123!`
- Client: `client@example.com` / `Client123!`

---

### 5) Frontend – Install & Build

```bash
cd frontend
npm install
npm run build
```

This outputs a production build to `frontend/dist`. Copy (or configure) the build to the backend public assets folder:

```bash
rm -rf ../backend/public/assets
mkdir -p ../backend/public/assets
cp -r dist/* ../backend/public/assets/
```

During development:

```bash
npm run dev
```

Use the Vite dev server and set the API base URL in `frontend/src/config.ts` if needed.

---

### 6) Backend – Run

Quick test server:

```bash
php -S localhost:8080 -t backend/public
```

Then visit:
- `http://localhost:8080/` (Home)
- `http://localhost:8080/admin.php` (Admin Panel – loads React route `/admin`)
- `http://localhost:8080/client.php` (Client Dashboard – loads React route `/client`)

The PHP pages (e.g., `about.php`, `services.php`, etc.) are lightweight entry points that load the same React app, passing an initial route hint so deep links and SEO-friendly PHP routes work.

---

### 7) Security Notes
- Uses PHP sessions for auth; `password_hash`/`password_verify` for bcrypt
- CORS restricted by origin in `backend/api/bootstrap.php`
- File uploads stored under `backend/public/uploads/clients/<clientId>` with randomized names and mime checks
- Never commit real `.env`

---

### 8) Features Overview
- Glassmorphism UI with Tailwind utilities and custom styles
- Framer Motion animations (fade, slide, scale on hover)
- Multi-language (EN/FR)
- SEO meta + OG tags per route
- Blog CMS (create/edit/delete), Services manager, Portfolio, Testimonials
- Client file portal, messaging, notifications
- Newsletter subscription
- Optional: Appointments, Charts in admin (Chart.js)

---

### 9) API Summary

Auth:
- `POST /api/auth/register.php` – Register user (client)
- `POST /api/auth/login.php` – Login
- `GET /api/auth/me.php` – Current session user
- `POST /api/auth/logout.php` – Logout

Services:
- `GET /api/services/list.php`
- `POST /api/services/upsert.php` (admin)
- `POST /api/services/delete.php` (admin)

Blog:
- `GET /api/blog/list.php`
- `GET /api/blog/get.php?slug=...`
- `POST /api/blog/upsert.php` (admin)
- `POST /api/blog/delete.php` (admin)

Portfolio:
- `GET /api/portfolio/list.php`
- `POST /api/portfolio/upsert.php` (admin)
- `POST /api/portfolio/delete.php` (admin)

Messages:
- `POST /api/messages/send.php`
- `GET /api/messages/list.php` (admin)
- `POST /api/messages/mark_read.php` (admin)

Uploads:
- `POST /api/uploads/upload.php` (client/admin)
- `GET /api/uploads/list.php` (client/admin)
- `GET /api/uploads/download.php?id=...` (client/admin)

Newsletter:
- `POST /api/newsletter/subscribe.php`

Admin Stats:
- `GET /api/admin/stats.php` (admin)

---

### 10) Theming & i18n
- Tailwind configured for `class` dark mode; theme toggle stored in `localStorage`
- Basic EN/FR dictionaries on both client and server side

---

### 11) Development Tips
- When changing DB schema, update migrations and seeds
- Use Vite dev server for frontend development and `php -S` for backend
- For production, serve `backend/public` via Apache/Nginx and point the docroot there

---

### 12) License
MIT

