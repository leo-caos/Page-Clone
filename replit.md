# Leonardo Sousa - Financial Consulting Website

## Overview

This is a professional single-page website for Leonardo Sousa, a financial consultant specializing in personalized financial consulting for entrepreneurs, professionals, and high-net-worth investors. The site focuses on lead generation through scheduling appointments and downloadable materials, with a premium visual design targeting high-end clients.

The application is a full-stack TypeScript project using React for the frontend and Express for the backend, with PostgreSQL for data persistence. It captures leads through two main funnels: appointment scheduling and free materials download.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with shadcn/ui component library (New York style)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Build Tool**: Vite with custom plugins for Replit deployment

The frontend is a single-page application with two main routes:
- `/` - Main landing page with hero, services, testimonials, FAQ sections
- `/materiais` - Lead magnet page for free materials download

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Validation**: Zod schemas (generated via drizzle-zod)
- **API Pattern**: RESTful endpoints under `/api/` prefix

The server handles:
- Lead capture for scheduling (`POST /api/leads/scheduling`)
- Lead capture for materials (`POST /api/leads/materials`)
- Static file serving in production
- Vite dev server integration in development

### Data Storage
- **Database**: PostgreSQL (provisioned via Replit)
- **Schema Location**: `shared/schema.ts`
- **Tables**:
  - `users` - Basic user authentication (id, username, password)
  - `scheduling_leads` - Appointment requests (name, email, phone, patrimony, objective)
  - `material_leads` - Material download requests (name, email)

### Build System
- Development: `npm run dev` starts Express with Vite middleware
- Production: `npm run build` creates bundled output in `dist/`
- Database: `npm run db:push` syncs schema to database using Drizzle Kit

## External Dependencies

### Core Services
- **PostgreSQL Database**: Required via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations and schema management

### Third-Party Integrations
- **WhatsApp**: Floating contact button linking to `wa.me/5511989505174`
- **Google Analytics 4**: Event tracking for lead conversions (gtag)
- **Meta Pixel**: Facebook conversion tracking (fbq)
- **LinkedIn/Instagram**: Social links in structured data

### UI Component Libraries
- **Radix UI**: Headless component primitives (dialogs, accordions, selects, etc.)
- **shadcn/ui**: Pre-styled components using Radix primitives
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel functionality

### Development Tools
- **Replit Plugins**: Cartographer, dev banner, runtime error overlay
- **PostCSS/Autoprefixer**: CSS processing