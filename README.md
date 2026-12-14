# Come Back X Value List

Come Back X is an unofficial Pet Simulator X catalog for 28 Huge pets and their Normal, Golden, and Rainbow variants. It provides name search, variant filters, and alphabetical sorting without publishing unverified values or demand ratings.

## Run locally

Install dependencies with `pnpm install`, then run `pnpm dev` and open the local address Vite prints. The site uses React, TypeScript, TanStack Start, Vite, Tailwind CSS, and Lucide icons. It deploys on Netlify and does not require API credentials.

## Update the catalog

Edit `overrides` in `src/lib/pets.ts` by exact pet name and variant. Each variant can have its own `value`, `demand`, and `image` entries. Omitted values remain `???`; omitted demand remains `N/A`.

To add a verified icon, save it as `public/img/pets/<pet-slug>-<variant>.webp` and register the pet in `verifiedIcons` under that variant. You can also set a specific `image` path in `overrides`. Missing or failed images show a labeled placeholder. The supplied icons are the original game artwork as cataloged on the Pet Simulator Wiki's Pet Simulator X pages; entries without confirmed PSX artwork intentionally use placeholders. Pet Simulator X artwork belongs to its respective rights holders.
