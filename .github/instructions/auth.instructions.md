---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Authentication instructions

- Clerk is the only authentication and session provider in this app. Use the existing `@clerk/nextjs` integration; do not add another auth provider or implement custom credentials, sessions, cookies, or token verification.
- Before generating or changing any Clerk-related code, use the `clerk-nextjs-patterns` skill at `.agents/skills/clerk-nextjs-patterns/SKILL.md`. Follow its current guidance and references for the installed Clerk and Next.js versions rather than relying on remembered or outdated APIs.
- Keep Clerk setup consistent with the existing app: `ClerkProvider` in `app/layout.tsx` and bare `clerkMiddleware()` in `proxy.js`. Do not move authorization decisions into the proxy or add a competing middleware setup.
- Protect each page, Route Handler, and Server Function that requires authentication or authorization using the Clerk patterns from the skill. Decide which resources require sign-in based on product requirements; do not assume every route must be private.
- Use Clerk's server APIs in Server Components and server-side code, and Clerk's client hooks/components in Client Components. Keep authentication checks and authorization checks explicit at the resource boundary.
- Use Clerk's user ID as the authenticated identity when associating app data with a user. Do not create a separate local identity or auth state; app-specific profile data may live in the app database without replacing Clerk as the source of identity.
