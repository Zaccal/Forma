# AGENTS.md

## General Rules

- Follow the existing project architecture, conventions, and naming patterns.
- Inspect the relevant code and nearby implementations before making changes.
- Keep implementations simple, reusable, type-safe, and maintainable.
- Avoid unnecessary abstractions, dependencies, and unrelated refactoring.
- Use the project's existing package manager and workspace scripts.

## React and Component Composition

- Prefer the React Compound Components pattern for complex components with multiple related parts or shared state.
- Use component composition and `children` instead of large components with many configuration props.
- Use React Context when compound components need shared state or actions. Avoid unnecessary prop drilling.
- Keep simple components simple; do not introduce context or compound components when ordinary props are sufficient.
- Keep related components together unless separating them improves reuse or readability.
- Follow existing component naming and export conventions.
- In Next.js, prefer Server Components by default and use `"use client"` only where client-side interactivity or hooks are required.

## UI Components

- Reuse existing UI components before creating new ones.
- Prefer the project's shared UI library (e.g. `@Forma/ui`) and shadcn/ui components.
- If a suitable shadcn/ui component is missing, install it using the project's configured shadcn CLI and workspace configuration instead of recreating it manually.
- Extend existing components using composition rather than duplicating their implementation.
- Follow the existing design system, accessibility conventions, styling utilities, and responsive patterns.
- Do not introduce another UI library without a clear need or explicit approval.

## Validation and Forms

- Always use Zod Mini (`zod/mini`) for new Zod schemas. Do not import the full `zod` API.
- Use Zod Mini-compatible APIs and check the installed version when unsure.
- Infer TypeScript types from schemas where appropriate; avoid duplicating schema and type definitions.
- Use React Hook Form for client-side forms that require validation, complex state, or dynamic fields.
- Use the compatible resolver from `@hookform/resolvers/zod` when integrating React Hook Form with Zod Mini.
- Reuse existing form and field components.
- For simple forms, prefer native form behavior or existing Next.js Server Actions when appropriate.
- Validate untrusted input on the server, even when client-side validation is already present.

## Folder Structure

- Follow the project's existing folder structure. Inspect it before creating or moving files.
- Place new files within the appropriate existing app, package, feature, or module.
- Keep feature-specific components, hooks, schemas, utilities, and actions within their feature.
- Place genuinely reusable UI components and utilities in the appropriate shared location.
- Respect workspace package boundaries and existing import aliases.
- Do not create alternative folder hierarchies, new top-level directories, or duplicate existing modules without a clear reason.
- Do not split a component into multiple files solely for the sake of separation.

## Code Quality

- Use TypeScript with precise types; avoid `any` and unsafe type assertions.
- Reuse existing types, schemas, utilities, and business logic.
- Handle relevant loading, empty, error, and success states.
- Preserve existing functionality and avoid unrelated changes.
- Run the relevant available type checks, linting, and tests after making changes.
- Report any checks that could not be run or any remaining issues.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## shadcn/ui

- Use the shadcn MCP server to discover and inspect components.
- Prefer existing components from @Forma/ui.
- Install missing shadcn components using:
  bunx shadcn@latest add <component> --cwd apps/web
- Preserve the existing base-lyra style and Tabler icons.
- Follow the existing compound component architecture.
- Do not overwrite customized UI components without approval.
