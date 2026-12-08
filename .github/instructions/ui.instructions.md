---
applyTo: "app/**/*.{ts,tsx,css},components/**/*.{ts,tsx,css}"
---

# UI implementation instructions

## Stack and component source

- Build all UI for this Next.js App Router project with shadcn/ui components from `components/ui`.
- Use existing shadcn components before adding or creating anything. Do not create a custom component for UI that an shadcn component or block can provide.
- Create custom components only when composition or behavior is genuinely not available through shadcn; keep them small and reusable. Prefer composing existing shadcn primitives.
- Use the `@/` import alias. shadcn UI components live at `@/components/ui`; shared utilities use `@/lib/utils`.
- This project uses Next.js App Router with React Server Components, Tailwind CSS v4, the `base-nova` style, and Base UI primitives (`base`). Use Base UI APIs, not Radix APIs.
- Use Lucide React icons. Import the project's icon library components directly rather than passing icon names as strings.

## shadcn workflow

Before selecting or implementing UI primitives:

1. Run `npx shadcn@latest info --json` to refresh project configuration if it may have changed.
2. Inspect `components/ui` and use installed components first.
3. Run `npx shadcn@latest search @shadcn -q "<need>" -t ui` to check the configured registry.
4. Before adding or modifying a component, run `npx shadcn@latest docs <component>` and fetch the linked documentation and examples.
5. Add components with `npx shadcn@latest add <component>` using the project's package runner.
6. Read every added or modified component and verify imports, composition, and Base UI APIs.

Do not hand-write shadcn primitive implementations or fetch raw component source directly from GitHub. Do not add a community registry item unless the user specifies it.

## Next.js and client boundaries

- Server components are the default. Add `"use client"` only to files that use state, event handlers, hooks, or browser APIs.
- Keep client boundaries as small as practical and pass Server Component children or data into them when appropriate.
- Follow the current Next.js App Router conventions for the installed Next.js version.

## Component composition

- Use shadcn variants and sizes before custom styling.
- Base UI composition uses `render`, not Radix `asChild`.
- Set `nativeButton={false}` when a Base UI `Button` or trigger renders a non-button element such as a link.
- Keep items inside their groups: `SelectItem` under `SelectGroup`, menu items under their menu groups, and similar grouped primitives.
- Dialog, Sheet, Drawer, and confirmation dialogs must include an accessible title.
- Use full `Card` composition (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`) instead of dumping content directly into a custom wrapper.
- Use `TabsTrigger` inside `TabsList`.
- Use `AvatarFallback` with every `Avatar`.
- Use shadcn `Empty`, `Alert`, `Badge`, `Separator`, `Skeleton`, `Spinner`, `Progress`, and toast primitives for their matching UI needs.
- Use `FieldGroup` and `Field` for form layout. Use `FieldSet` and `FieldLegend` for related option groups.
- Use shadcn `ToggleGroup` for 2-5 option sets rather than manually styled buttons.
- Validate fields with `data-invalid` on `Field` and `aria-invalid` on the control.
- For Base UI `Select`, provide an `items` array and use a `value: null` item for the placeholder. Read the current component docs before using other Base UI differences such as `multiple`, object values, or positioning props.

## Styling and theme

- Use Tailwind semantic utility classes and shadcn theme tokens such as `bg-background`, `text-foreground`, `text-muted-foreground`, `border-border`, and `bg-primary`.
- Do not introduce raw palette classes such as `bg-blue-500` or manual `dark:` color overrides when semantic tokens exist.
- Use `className` for layout and component composition, not to restyle component colors or typography.
- Use `cn()` for conditional classes.
- Use `flex` with `gap-*` for layout. Never use `space-x-*` or `space-y-*`.
- Use `size-*` for equal width and height, and `truncate` for truncated text.
- Do not add manual `z-index` to Dialog, Sheet, Drawer, Popover, Tooltip, Menu, or other overlay primitives.
- Keep custom CSS in `app/globals.css`, and only when Tailwind or shadcn theme tokens cannot express the requirement. Preserve Tailwind v4 `@theme inline` and theme variable conventions.

## Accessibility and behavior

- Preserve accessible names, keyboard operation, focus states, labels, descriptions, and validation semantics from shadcn primitives.
- Do not replace semantic buttons or links with clickable `div` or `span` elements.
- Loading actions should compose `Spinner`, `disabled`, and the appropriate shadcn button state; there is no `isPending` or `isLoading` prop on this project's `Button`.
- Use built-in shadcn behavior for overlays, menus, scrolling, tables, pagination, command palettes, and data display rather than recreating it with custom markup.

## Verification

- After UI changes, run the smallest relevant check, such as `npm run lint` or `npm run build`.
- Verify responsive layout, keyboard interaction, focus, dark mode, validation states, loading states, and empty states where applicable.
