---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Data mutation instructions

- Perform all application data mutations through Next.js Server Actions. Do not mutate data from Route Handlers, Client Components, or other code paths.
- Invoke Server Actions from Client Components. Do not invoke mutation actions directly from Server Components.
- Give each Server Action a strict, explicit TypeScript argument type. Do not accept `FormData`; use a typed object with the fields the action needs.
- Validate every value passed to a Server Action with a Zod schema before using it. Keep the action's TypeScript argument type consistent with the validated input.
- Keep Server Actions focused on request-level concerns such as input validation, authorization, and coordinating the mutation. Do not run raw SQL or import/use Drizzle ORM in a Server Action.
- Put database helpers in the `/data` directory. Helpers should wrap Drizzle ORM database queries; Server Actions must call these helpers for database access rather than querying the database directly.
