# Leonardo Sousa - Financial Consulting Website

## Overview

This is a professional single-page website for Leonardo Sousa, a financial consultant specializing in personalized financial consulting for entrepreneurs, professionals, and high-net-worth investors. The site focuses on lead generation through scheduling appointments and downloadable materials, with a premium visual design targeting high-end clients.

The application is a full-stack TypeScript project using React for the frontend and Express for the backend, with PostgreSQL for data persistence. It captures leads through multiple funnels: appointment scheduling, materials download, newsletter subscription, financial diagnostico, investor profile quiz, and calculator simulations.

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

The frontend is a multi-page application with the following routes:
- `/` - Main landing page with hero, Método V.I.D.A., 5 Áreas services, testimonials, FAQ sections
- `/materiais` - Materials library with 7 downloadable resources
- `/newsletter` - Newsletter subscription page
- `/diagnostico` - 15-question financial health diagnostic wizard with scoring
- `/quiz-perfil` - 10-question investor profile quiz with allocation recommendations
- `/calculadora` - Financial calculators (Investment, Retirement, CDI vs Strategic)

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Validation**: Zod schemas (generated via drizzle-zod)
- **API Pattern**: RESTful endpoints under `/api/` prefix

The server handles:
- Lead capture for scheduling (`POST /api/leads/scheduling`)
- Lead capture for materials (`POST /api/leads/materials`)
- Lead capture for newsletter (`POST /api/leads/newsletter`)
- Lead capture for calculator simulations (`POST /api/leads/calculator`)
- Lead capture for diagnostico (`POST /api/leads/diagnostico`)
- Lead capture for quiz (`POST /api/leads/quiz`)
- Static file serving in production
- Vite dev server integration in development

### Data Storage
- **Database**: PostgreSQL (provisioned via Replit)
- **Schema Location**: `shared/schema.ts`
- **Tables**:
  - `users` - Basic user authentication (id, username, password)
  - `scheduling_leads` - Appointment requests (name, email, phone, patrimony, objective)
  - `material_leads` - Material download requests (name, email, materialId, materialTitle)
  - `newsletter_leads` - Newsletter subscriptions (name, email)
  - `calculator_leads` - Calculator simulations (name, email, calculatorType, simulationData as JSONB)
  - `diagnostico_leads` - Financial diagnostic results (name, email, phone, answers as JSONB, scores by area, classification)
  - `quiz_leads` - Investor profile results (name, email, answers as JSONB, scoreTotal, profile)

### Build System
- Development: `npm run dev` starts Express with Vite middleware
- Production: `npm run build` creates bundled output in `dist/`
- Database: `npm run db:push` syncs schema to database using Drizzle Kit

## External Dependencies

### Core Services
- **PostgreSQL Database**: Required via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migrations and schema management

### Third-Party Integrations
- **Resend Email**: Transactional emails for lead notifications
  - Sends email to leonardo@leonardodesousa.com.br when leads are captured
  - Templates: Scheduling lead notification, Material download notification
  - API key managed via Replit Connectors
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

## Performance Optimizations

### Lighthouse Baseline (Fase 2 - Jan 2026)
Para rodar auditoria Lighthouse:
1. Abra Chrome DevTools (F12)
2. Vá para aba "Lighthouse"
3. Selecione "Mobile" e categorias: Performance, Accessibility, Best Practices, SEO
4. Clique "Analyze page load"

Métricas-alvo após otimizações:
- Performance: 80+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 95+

### Image Optimization (Fase 2 - Jan 2026)
- Images compressed using Sharp with mozjpeg
- foto-leo: 664KB → 64KB (90% reduction)
- foto-leo-dubai: 308KB → 44KB (86% reduction)
- road CTA: 402KB → 158KB (61% reduction)
- Total image payload reduced from ~1.4MB to ~266KB

### Font Loading
- Preload for Google Fonts (Plus Jakarta Sans, Inter)
- DNS prefetch for analytics domains

## LGPD Compliance

### Cookie Consent
- Banner appears on first visit
- Analytics only loaded after explicit consent
- "Gerenciar Cookies" link in footer to reset consent

### Legal Pages
- `/privacidade` - Política de Privacidade
- `/termos` - Termos de Uso

## SEO Configuration

### Meta Tags
- Open Graph and Twitter Cards configured
- Schema.org (FinancialService + Person)
- sitemap.xml and robots.txt

### Google Search Console Setup (Manual)
1. Acesse https://search.google.com/search-console
2. Adicione a propriedade com URL: https://leonardosousa.replit.app/
3. Verifique via tag HTML ou arquivo de verificação
4. Submeta o sitemap: https://leonardosousa.replit.app/sitemap.xml

## Phase 5 - V.I.D.A. Methodology Implementation (Feb 2026)

### Método V.I.D.A. Section
The home page now features the proprietary V.I.D.A. methodology with 4 phases:
1. **Visão** - Diagnóstico inicial da situação financeira
2. **Investimentos** - Reuniões de análise estratégica
3. **Diagnóstico** - Plano de ação personalizado
4. **Acompanhamento** - 12 reuniões/ano de acompanhamento

### 5 Áreas da Vida Financeira
Services section reformulated to cover 5 essential areas:
1. **Liquidez** - Reserva de emergência
2. **Proteção** - Seguros estratégicos
3. **Investimentos** - Portfólios personalizados
4. **Aposentadoria** - Independência financeira (PGBL, VGBL)
5. **Sucessão** - Planejamento sucessório

### New Lead Capture Funnels
- `/newsletter` - Newsletter "Visão de Mercado" subscription
- `/diagnostico` - 15-question wizard with 5-area scoring (0-100 scale)
- `/quiz-perfil` - 10-question investor profile with allocation recommendations
- `/materiais` - Library with 7 downloadable materials (modal capture system)
- `/calculadora` - 3 calculators with email capture for PDF reports:
  - Investment Simulator
  - Retirement Planner
  - CDI vs Strategic Allocation Comparison

### FAQ Additions
2 new FAQ questions:
- "O que é o Método V.I.D.A.?"
- "Com que frequência terei acompanhamento?"

### Navigation Updates
- Header: Início, Sobre, Método V.I.D.A., Serviços, Calculadora
- Header buttons: Materiais Gratuitos, Diagnóstico Gratuito, Agendar Reunião
- Footer: Navegação, Ferramentas (Diagnóstico, Quiz, Calculadora, Newsletter), Legal
- Mobile menu updated with same structure

## Phase 4 - Content Expansion (Jan 2026)

### New Pages Added
- `/sobre` - Dedicated About page with full biography, timeline, and values
- `/servicos` - Complete services page with detailed descriptions for all 6 services
- `/calculadora` - Interactive financial calculators (Investment Simulator + Retirement Planner)
- `/blog` - Blog structure with 12 SEO-ready article placeholders

### Navigation Updates
- Header navigation now links to dedicated pages instead of anchor sections
- All new pages include consistent footer, WhatsApp button, and CTA sections

## Phase 3 - Conversion Optimization (Jan 2026)

### Animations
- Framer Motion scroll animations on all sections
- Staggered animations for service cards and testimonials
- fadeInUp, fadeInLeft, fadeInRight variants

### Analytics & Tracking
- **Microsoft Clarity**: Set `VITE_CLARITY_ID` env var with your Clarity project ID
  - Get ID at https://clarity.microsoft.com
- **reCAPTCHA v3**: Set `VITE_RECAPTCHA_SITE_KEY` env var
  - Create at https://www.google.com/recaptcha/admin (choose v3)
  - Also need `RECAPTCHA_SECRET_KEY` for backend verification

### Required Environment Variables (Phase 3)
```
VITE_CLARITY_ID=your-clarity-id
VITE_RECAPTCHA_SITE_KEY=your-recaptcha-site-key
RECAPTCHA_SECRET_KEY=your-recaptcha-secret-key
```