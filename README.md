# BLACK CREST | Ultra-Premium Luxury Fashion eCommerce

BLACK CREST is a production-grade, full-stack eCommerce platform designed for high-net-worth individuals. Inspired by the minimalist elegance and precision engineering of Mercedes-Benz, the platform delivers a cinematic dark aesthetic with refined interactions and functional excellence.

## 💎 Features

- **Next.js 14 (App Router)** with TypeScript for robust full-stack architecture.
- **Cinematic Dark UI**: Deep black (#0a0a0a) and silver (#e8e8e8) theme with 40%+ whitespace.
- **Framer Motion Animations**: Smooth page transitions, staggered element reveals, and premium hover effects.
- **Prisma + PostgreSQL**: Robust database management with role-based access control (RBAC).
- **NextAuth.js**: Secure JWT-based authentication for users and administrators.
- **Stripe Integration**: Professional checkout flow with secure payment processing.
- **Advanced Shop**: Multi-criteria filtering (category, collection, price) and sophisticated grid layouts.
- **Admin Panel**: Real-time analytics, inventory management, and order tracking.
- **Transactional Emails**: Branded HTML confirmations via Nodemailer.
- **Luxury Design System**: Montserrat & Inter typography, silver shimmer animations, and glassmorphic panels.

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React 18, TailwindCSS, Framer Motion, Lucide React, shadcn/ui.
- **Backend**: Next.js API Routes, Prisma ORM, PostgreSQL.
- **Auth**: NextAuth.js, bcryptjs.
- **Payment**: Stripe API.
- **Email**: Nodemailer.
- **Deployment**: Vercel ready.

## 🛠️ Setup Instructions

1. **Clone the repository.**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment**:
   Duplicate `.env.example` to `.env` and provide the following:
   - `DATABASE_URL`: Your PostgreSQL connection string.
   - `NEXTAUTH_SECRET`: A secure random string.
   - `STRIPE_SECRET_KEY`: Your Stripe secret key.
   - `EMAIL_SERVER_*`: SMTP settings for Nodemailer.

4. **Initialize Database**:
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```
5. **Run Development Server**:
   ```bash
   npm run dev
   ```

## 📐 Architecture

- `src/app`: App Router pages and layouts.
- `src/components`: UI components with Framer Motion logic.
- `src/context`: Cart and Global state management.
- `src/lib`: Shared utilities, Prisma client, and API wrappers.
- `prisma`: Database schema and seeding scripts.
- `public`: Optimized luxury assets and imagery.

## 🔗 Deployment

Optimized for **Vercel**. Connect your GitHub repository, configure env variables, and trigger the build. Ensure your database is accessible (e.g., Supabase, Neon).

---

© 2026 BLACK CREST. ENGINEERED FOR EXCELLENCE.
