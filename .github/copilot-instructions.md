# Copilot Instructions for Unsigned Connect Pro

## Project Overview
Unsigned Connect Pro is a Next.js application targeting independent music artists, providing AI-powered video generation, music distribution, live streaming tools, and industry resources.

## Architecture & File Structure

### Dual Architecture Pattern
This project contains **two separate applications**:
- **Modern Next.js App Router** (active): Uses `app/` directory with server components, API routes, and modern React patterns
- **Legacy React SPA** (deprecated): Located in `public/` directory - contains complete duplicate components marked as deprecated

**Critical Rule**: Always work in the main project root, NOT the `/public` directory. Components in `/components`, `/lib`, and `/app` are the active codebase.

### Key Directories
- `app/` - Next.js App Router pages and API routes
- `components/` - React components (shadcn/ui based)
- `lib/` - Utilities, database, and service integrations
- `prisma/` - Database schema and migrations (SQLite dev, PostgreSQL prod)

## Technology Stack & Patterns

### Import Paths
Use `@/` alias for all imports:
```tsx
import { getSession } from "@/lib/auth"
import { Button } from "@/components/ui/button"
```

### Authentication Flow
- Supabase-based auth via `@/lib/auth`
- `getSession()` returns user session or null
- Protected routes redirect to `/` if no session
- Dashboard redirects authenticated users from marketing pages

### Database Pattern
- Prisma ORM with SQLite for development
- Models: `AiVideo` (AI generation tracking), extensible for music/artist data
- Access via `@/lib/prisma` - always use server-side only

### API Design
- RESTful API routes in `app/api/`
- Zod validation with custom schemas from `@/lib/z`
- AI services organized by provider: `lib/ai/veo.ts` (video generation)
- Mock mode fallbacks when API keys unavailable

### UI Components
- shadcn/ui component library
- Tailwind CSS with dark theme as default
- Card-based layouts with consistent spacing
- Loading states with skeleton components

## Development Workflows

### Running the Application
```bash
npm install
npm run dev  # Starts Next.js dev server
```

### Environment Setup
- `GEMINI_API_KEY` required in `.env.local` for AI features
- `VEO_API_KEY` for video generation (falls back to mock mode)
- Supabase credentials for authentication

### Database Operations
```bash
npx prisma db push    # Apply schema changes
npx prisma generate   # Update Prisma client
```

## Feature-Specific Patterns

### AI Video Generation
- POST to `/api/ai/video` with prompt and optional trackId
- Async job pattern with status tracking in database
- Mock mode returns placeholder data when API unavailable

### Page Organization
- Marketing pages use parallel routes: `app/(marketing)/`
- Protected features require session checks
- Shared components in `components/ui/` and `components/shared/`

### State Management
- Server components for data fetching
- Client components only when interactivity required
- Suspense boundaries for loading states

## Integration Points

### External Services
- **Supabase**: Authentication and user management
- **Google Gemini**: AI text generation (placeholder for Veo video)
- **Stripe**: Payment processing (API routes ready)
- **Prisma**: Database ORM with type safety

### Cross-Component Communication
- Server actions for form handling
- API routes for client-side data mutations
- Shared utilities in `lib/utils.ts`

## Project-Specific Conventions

1. **Deprecation Pattern**: Never modify files marked as "DEPRECATED" - they're legacy code
2. **Mock-First AI**: AI services gracefully degrade to mock responses
3. **Type Safety**: Zod schemas for all API inputs, Prisma for database types
4. **Component Naming**: Feature-specific subdirectories (`video-studio/`, `directory/`)
5. **Session Handling**: Always check authentication in server components, not client