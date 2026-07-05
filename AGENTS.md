# Project Notes

Nyay Sathi is a TanStack Start React application hosted on Netlify. The main user experience lives in `src/routes/index.tsx`, with global styles in `src/styles.css`.

## Architecture

- `src/routes/__root.tsx` defines the root document metadata and imports the global stylesheet.
- `src/routes/index.tsx` contains the full single-page app, including rights data, helpline data, complaint wizard configuration, and UI components.
- `src/styles.css` defines the custom warm visual system, responsive layout, print behavior, and component states.
- Starter product route files may remain from the scaffold, but the public app entry point is `/`.

## Conventions

- Prefer Lucide React icons for interface actions and category markers.
- Keep the app mobile-first and accessible, with visible focus states and stable grid dimensions.
- Keep legal content written as general awareness information, not personalized legal advice.
- Do not introduce persistent server-side data unless the feature explicitly needs it. For future persistent community posts or case notes, use Netlify Database and define schema in `db/schema.ts`.
- Do not run build or dev-server commands during agent validation; the Netlify pipeline handles that automatically.

## Non-Obvious Decisions

The community Q&A stores posts in browser localStorage because the provided Phase 1 experience is no-login and prototype-like. A future Phase 2 authenticated community or personal notes feature should use Netlify Identity and Netlify Database rather than localStorage.
