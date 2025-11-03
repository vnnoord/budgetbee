# BudgetBee AI Development Guide

## Project Overview
BudgetBee is a Next.js application focused on budget management with Supabase as the backend. The project uses TypeScript and follows the Next.js 13+ App Router pattern.

## Key Technologies
- Next.js 16.0.1 with App Router
- Supabase for authentication and data storage
- TypeScript for type safety
- TailwindCSS for styling
- React 19.2.0

## Project Structure
- `/src/app/` - Main application code using Next.js App Router
- `/src/app/login/` - Authentication pages and components
- `/src/app/supabaseClient.ts` - Supabase client configuration

## Development Workflow
1. Environment Setup:
   - Ensure `.env.local` exists with Supabase credentials:
     ```
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```

2. Development Commands:
   ```bash
   npm install    # Install dependencies
   npm run dev    # Start development server
   npm run build  # Create production build
   npm run lint   # Run ESLint
   ```

## Key Patterns and Conventions
1. Authentication:
   - Supabase auth is initialized in `supabaseClient.ts`
   - Login/signup flows are implemented in `src/app/login/page.tsx`
   - Use the `supabase` client instance for all auth operations

2. Component Patterns:
   - Use "use client" directive for client-side components
   - Keep authentication logic in dedicated auth components
   - Follow TypeScript strict mode conventions

3. State Management:
   - Use React's built-in hooks for local state
   - Leverage Supabase real-time subscriptions for data sync

## Important Notes
- Always use TypeScript for new code
- Ensure proper error handling in Supabase operations
- Follow Next.js App Router conventions for routing and layouts
- Use environment variables for sensitive configuration

## Common Tasks
1. Adding New Pages:
   - Create new directories under `/src/app/` following Next.js 13+ conventions
   - Export default page component from `page.tsx`

2. Database Operations:
   - Import `supabase` from `supabaseClient.ts`
   - Use typed queries with Supabase client

3. Authentication:
   - Use `supabase.auth` methods for user management
   - Handle auth state with appropriate error messages