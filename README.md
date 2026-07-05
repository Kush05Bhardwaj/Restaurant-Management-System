# Eozka DineOS

Eozka DineOS is a premium Restaurant Management System SaaS showcase built with Next.js 16 App Router, TypeScript, Tailwind CSS, shadcn-style UI primitives, Framer Motion, and Lucide icons.

It is designed as a polished frontend demo for restaurant operations: public marketing pages, mock authentication, role-based dashboards, QR menu, POS, kitchen workflow, tables, reservations, inventory, CRM, staff, reports, and settings.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn-style Radix UI primitives
- Framer Motion
- Lucide React icons
- Mock local data layer
- LocalStorage-backed demo auth and role switching

## Main Features

- Public SaaS showcase: landing page, pricing, about, contact, maintenance, SEO metadata, manifest, and custom 404.
- Demo auth: login, register, forgot password, reset password, validation, loading states, password reveal, and demo role picker.
- Role system: Restaurant Owner, Manager, Waiter, Kitchen Staff, Cashier, Customer, and Super Admin.
- Demo role switcher in the dashboard navbar.
- Role-based dashboard homepages and sidebar navigation.
- Customer QR menu with floating demo navigation and role switching.
- Orders: filters, search, pagination, cards, details drawer, timeline, live tracking, and Kanban.
- Kitchen: dashboard, timers, priority cards, workflow, realtime updates, and analytics.
- Tables: visual floor, draggable tables, zoom, states, and table details.
- Reservations: calendar, timeline, availability, and booking flow.
- Menu: management, categories, variants, QR menu preview, and food customization.
- Billing: POS cart, taxes, discounts, coupons, cash/card/UPI, split payments, invoice, and receipts.
- Inventory: stock, alerts, categories, suppliers, usage, waste, forecast, and restock alerts.
- CRM: customer profiles, visit history, loyalty, and coupons.
- Staff: roles, attendance, permissions, and schedules.
- Reports: revenue, orders, customers, inventory, staff charts, filters, and export placeholder.
- Settings: restaurant profile, taxes, notifications, theme, printers, and payments.

## Important Demo Notes

This project is currently a frontend SaaS showcase. The following are intentionally mocked:

- Authentication
- Authorization and permissions
- Payments
- PDF export
- Printer integrations
- Realtime updates
- Database persistence
- API calls

Demo state is stored in `localStorage`. Data resets when the browser storage is cleared.

## Getting Started Locally

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 3. Build for Production

```bash
npm run build
```

### 4. Start Production Build Locally

```bash
npm run start
```

## Available Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run lint
```

Runs ESLint.

```bash
npm run build
```

Builds the production app.

```bash
npm run start
```

Starts the production server after `npm run build`.

## Demo Login

Visit:

```text
/login
```

Choose a demo role with one click, then sign in with the demo fields.

Default credentials:

```text
Email: owner@eozka.test
Password: dineos123
```

Any valid email and a password with at least 6 characters will work.

## Demo Roles

| Role | Experience |
| --- | --- |
| Super Admin | Platform analytics, restaurants, subscriptions, support, users |
| Restaurant Owner | Full restaurant management dashboard |
| Manager | Operations-focused dashboard |
| Waiter | Tables, orders, customer requests, tips |
| Kitchen Staff | Kitchen queue, preparing, ready, timers |
| Cashier | Billing, payments, refunds, invoices |
| Customer | QR menu experience |

The dashboard top navbar includes a role switcher for quick testing in local and deployed demo builds. Remove or hide it before shipping a real production tenant.

## Useful Routes

### Public Pages

- `/` - SaaS landing page
- `/pricing` - Pricing page
- `/about` - About page
- `/contact` - Contact page
- `/maintenance` - Maintenance page
- `/qr-menu` - Customer-facing QR menu

### Auth Pages

- `/login`
- `/register`
- `/forgot-password`
- `/reset-password`

### Dashboard Pages

- `/dashboard`
- `/dashboard/orders`
- `/dashboard/kitchen`
- `/dashboard/tables`
- `/dashboard/reservations`
- `/dashboard/menu`
- `/dashboard/inventory`
- `/dashboard/billing`
- `/dashboard/customers`
- `/dashboard/staff`
- `/dashboard/reports`
- `/dashboard/settings`

### Role-Specific Showcase Routes

- `/dashboard/restaurants`
- `/dashboard/subscriptions`
- `/dashboard/analytics`
- `/dashboard/support`
- `/dashboard/kitchen-queue`
- `/dashboard/completed-orders`
- `/dashboard/payments`
- `/dashboard/invoices`

## Project Structure

```text
src/
  app/
    (auth)/              Auth routes
    (dashboard)/         Dashboard layout and app routes
    about/               Public about page
    contact/             Public contact page
    pricing/             Public pricing page
    qr-menu/             Customer QR menu
    maintenance/         Maintenance page
    globals.css          Global styles and Tailwind theme
    layout.tsx           Root layout and metadata
    page.tsx             Landing page

  components/
    auth/                Auth UI
    billing/             POS and payments
    customers/           CRM
    dashboard/           Dashboard views
    inventory/           Inventory views
    kitchen/             Kitchen views
    layout/              Sidebar, header, dashboard shell
    marketing/           Public SaaS site components
    menu/                Menu management and QR preview
    orders/              Orders management
    providers/           Theme, auth, toast providers
    reports/             Reports dashboard
    reservations/        Reservation flow
    settings/            Settings pages
    shared/              Charts, timeline, status chips, data table
    staff/               Staff management
    tables/              Floor plan and table management
    ui/                  Reusable shadcn-style primitives

  lib/
    mock/                Demo data and services
    roles.ts             Role config, labels, nav, home routes
    utils.ts             Shared utilities
```

## Mock Data

Primary demo data lives in:

```text
src/lib/mock/data.ts
```

Mock service helpers live in:

```text
src/lib/mock/services.ts
```

Role configuration lives in:

```text
src/lib/roles.ts
```

## Deploying to Vercel

### Prerequisites

- A GitHub, GitLab, or Bitbucket repository containing this project.
- A Vercel account.
- Node.js version compatible with the project dependencies.

### 1. Push the Project to Git

From the project directory:

```bash
git add .
git commit -m "Prepare Eozka DineOS showcase"
git push
```

### 2. Import Project in Vercel

1. Go to `https://vercel.com`.
2. Click `Add New`.
3. Choose `Project`.
4. Import the repository that contains `dineos`.

### 3. Configure Project Root

If your repository root is:

```text
Eozka/Restaurant/dineos
```

Set Vercel's Root Directory to:

```text
dineos
```

If the repository itself starts at the `dineos` folder, leave Root Directory as the default.

### 4. Framework Preset

Vercel should auto-detect:

```text
Next.js
```

If not, select `Next.js` manually.

### 5. Build Settings

Use these settings:

```text
Install Command: npm install
Build Command: npm run build
Output Directory: .next
Development Command: npm run dev
```

Usually, Vercel fills these automatically for Next.js.

### 6. Environment Variables

No environment variables are required for the current frontend-only demo.

Future production integrations may need variables such as:

```text
DATABASE_URL
NEXTAUTH_SECRET
NEXTAUTH_URL
STRIPE_SECRET_KEY
RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
SMTP_HOST
```

Do not add fake production secrets for the current showcase.

### 7. Deploy

Click:

```text
Deploy
```

Vercel will run:

```bash
npm install
npm run build
```

When deployment finishes, Vercel provides a live URL.

### 8. Verify the Deployment

Open the deployed URL and check:

- `/` landing page loads.
- `/login` demo login works.
- Role switching works.
- `/dashboard` loads.
- `/qr-menu` loads.
- Public pages load: `/pricing`, `/about`, `/contact`.

### 9. Add a Custom Domain

In Vercel:

1. Open the project.
2. Go to `Settings`.
3. Go to `Domains`.
4. Add your domain, for example:

```text
dineos.eozka.com
```

5. Follow Vercel's DNS instructions.

### 10. Update Metadata URL

The app currently sets metadata in:

```text
src/app/layout.tsx
```

If your production domain is different, update:

```ts
metadataBase: new URL("https://dineos.eozka.com")
```

Also update any Open Graph URLs if needed.

## Vercel Deployment Checklist

Before deploying:

- Run `npm run lint`.
- Run `npm run build`.
- Confirm no TypeScript errors.
- Confirm public pages load.
- Confirm dashboard pages load.
- Confirm QR menu has exit navigation.
- Confirm no real secrets are committed.
- Confirm `metadataBase` matches the production domain.

## Production Upgrade Roadmap

To convert this showcase into a real SaaS product:

1. Add real authentication and role-based authorization.
2. Add database models for restaurants, users, orders, tables, menus, inventory, customers, and staff.
3. Replace mock services with API routes or server actions.
4. Add payment provider integration.
5. Add receipt/PDF generation.
6. Add realtime order updates with WebSockets or server-sent events.
7. Add printer integrations.
8. Add multi-tenant restaurant isolation.
9. Add audit logs and admin controls.
10. Add automated tests.

## Quality Checks

Run before handoff:

```bash
npm run lint
npm run build
```

Both should pass.

## License

Private showcase project for Eozka DineOS.
