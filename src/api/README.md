# src/services

Raw API functions (fetch/axios calls) live here, grouped by domain.

Each file exports plain async functions — no hooks, no React dependencies.
TanStack Query hooks that wrap these functions belong in the feature's `queries.ts` / `mutations.ts`.

Example:

```
src/services/
  users.ts       ← getUser(id), createUser(data), deleteUser(id)
  products.ts    ← getProducts(), getProduct(id)
```
