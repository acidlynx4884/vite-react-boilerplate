# src/pages

Route-level entry components — one file per route, thin by design.
Pages compose features and layout components; they do not own business logic.

Feature-specific components, hooks, and state live in `src/features/<feature-name>/`.

Example:

```
src/pages/
  Home.tsx         ← /
  UserProfile.tsx  ← /users/:id

src/features/
  user-profile/
    components/
    hooks/
    queries.ts
    mutations.ts
```
