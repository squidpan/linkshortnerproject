---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# Data fetching instructions

- Fetch application data only in Next.js Server Components. Do not fetch application data from Client Components, browser effects, client-side data libraries, Route Handlers, or Server Actions.
- Put all database query helpers in the project-root `/data` directory. Server Components must call these helpers to read data; do not put database access in other modules.
- Keep Drizzle ORM queries and raw SQL inside `/data` helpers. Server Components must not import or use Drizzle, the database client, or raw SQL directly.
- Make each helper a focused, typed function that wraps the relevant Drizzle database query. Reuse the existing database client from `@/db`; do not create a separate client.
- Keep `/data` helpers server-only and do not import them into Client Components. Use `import "server-only"` in helper modules.
- Call the helper from the Server Component that needs the data, and pass only the minimal, serializable data needed by any Client Component.
- Perform authentication and authorization checks at the appropriate server-side resource boundary before returning protected data. Do not treat a helper call as authorization by itself.
- Keep reads separate from mutations. Use the existing Server Action instructions for mutations; do not use Server Actions as a data-fetching mechanism.
