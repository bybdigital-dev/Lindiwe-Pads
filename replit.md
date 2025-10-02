# Lindiwe Sanitary Pads - Website Project

## Overview

This is a mission-driven e-commerce website for Lindiwe Sanitary Pads (LSP), a 100% female-owned South African company revolutionizing menstrual health while empowering women through employment. The website showcases the company's products, brand story, team, and provides pathways for customers to purchase products and apply to become resellers.

The application is built as a full-stack web application with a React frontend and Express backend, featuring form submissions for contact inquiries and reseller applications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- **React 18** with TypeScript for the UI layer
- **Vite** as the build tool and development server
- **Wouter** for client-side routing (lightweight alternative to React Router)
- **TanStack Query (React Query)** for server state management and API calls

**UI Component Strategy:**
- **shadcn/ui** component library built on Radix UI primitives
- Custom theme system using CSS variables for color tokens
- Tailwind CSS for styling with a custom design system following brand guidelines
- Poppins font family for typography (modern, friendly, professional aesthetic)

**Design System:**
- Brand color palette: Pink primary (340 82% 52%) as the empowering accent color, with white/light gray as dominant backgrounds
- Spacing follows Tailwind's 4px-based system
- Responsive layout with mobile-first approach
- Component examples provided in `client/src/components/examples/` for reference

**Page Structure:**
- Home: Hero section with CTAs, feature cards, stats
- About: Company mission and employment stats
- Brand Story: Journey from village to global vision
- Team: Founder profile with achievements
- Products: Product catalog with order CTAs
- Gallery: Image grid with lightbox functionality
- Buy to Donate: Corporate partnership program for CSI initiatives
- Reseller: Application form and benefits
- Contact: Contact form and company information

### Backend Architecture

**Server Framework:**
- **Express.js** with TypeScript running on Node.js
- ES modules (type: "module") for modern JavaScript
- Development server uses `tsx` for TypeScript execution

**API Design:**
- RESTful endpoints under `/api` prefix
- Form submission endpoints:
  - `POST /api/contact` - Submit contact inquiries
  - `POST /api/reseller` - Submit reseller applications
- Request/response validation using Zod schemas
- JSON-based API communication
- No public GET endpoints to protect user privacy and PII

**Data Layer:**
- **Drizzle ORM** configured for PostgreSQL (NeonDB serverless)
- Schema definition in `shared/schema.ts` with two main tables:
  - `contact_inquiries`: name, email, phone, message, timestamps
  - `reseller_applications`: name, email, phone, location, message, timestamps
- In-memory storage fallback (`MemStorage` class) for development without database
- Schema validation with `drizzle-zod` for type-safe forms

**Development Setup:**
- Vite middleware integration for HMR in development
- Static file serving in production from `dist/public`
- Custom logging middleware for API requests
- Error handling middleware with status code management

### State Management

- **TanStack Query** for server state (API calls, caching, refetching)
- React local state (useState) for form inputs
- Toast notifications for user feedback on form submissions
- No global client state management needed (forms are independent)

### Build & Deployment

**Build Process:**
- Frontend: Vite builds React app to `dist/public`
- Backend: esbuild bundles Express server to `dist/index.js`
- TypeScript compilation check via `tsc --noEmit`

**Development Workflow:**
- `npm run dev` - Start development server with HMR
- `npm run build` - Build both frontend and backend for production
- `npm start` - Run production server
- `npm run db:push` - Push database schema changes

## External Dependencies

### Database & ORM
- **NeonDB Serverless PostgreSQL** - Cloud database (configured via `DATABASE_URL` environment variable)
- **Drizzle ORM** - Type-safe database client and query builder
- **Drizzle Kit** - Schema migration and management tool
- **Drizzle Zod** - Schema to Zod validation converter

### UI & Component Libraries
- **Radix UI** - Headless component primitives (accordion, dialog, dropdown, etc.)
- **shadcn/ui** - Pre-styled components built on Radix UI
- **Lucide React** - Icon library
- **React Icons** - Social media icons (FaFacebook, FaInstagram, etc.)
- **Embla Carousel** - Carousel/slider functionality

### Form Handling
- **React Hook Form** - Form state management
- **@hookform/resolvers** - Validation resolver integration
- **Zod** - Schema validation library

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **class-variance-authority** - Variant-based component styling
- **clsx** & **tailwind-merge** - Conditional className utilities

### Development Tools
- **@replit/vite-plugin-runtime-error-modal** - Error overlay for development
- **@replit/vite-plugin-cartographer** - Replit-specific development features
- **@replit/vite-plugin-dev-banner** - Development environment indicator

### Session Management
- **connect-pg-simple** - PostgreSQL session store for Express (configured but may not be actively used for current features)

### Assets
- Static images stored in `attached_assets/generated_images/` directory
- Imported via Vite's asset handling with `@assets` alias

### Third-Party Integrations
- **WhatsApp** - Click-to-chat button linking to +27793834112
- Social media links (Facebook, Instagram, LinkedIn, Twitter/X) configured in footer