# VektraHub Pro

SaaS platform para que pequeños negocios en Latinoamérica creen catálogos online profesionales con pedidos por WhatsApp y asistente de IA.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — corre el API server (port dinámico, ver workflow)
- `pnpm --filter @workspace/vektrahub run dev` — corre el frontend React (port 21099)
- `pnpm run typecheck` — typecheck completo de todos los packages
- `pnpm run build` — typecheck + build de todos los packages
- `pnpm --filter @workspace/api-spec run codegen` — regenera hooks y Zod schemas desde el spec OpenAPI
- `pnpm --filter @workspace/db run push` — migra schema de DB (dev only)
- `pnpm --filter @workspace/scripts run seed` — semilla productos demo en la DB
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5 + pino logging
- DB: PostgreSQL + Drizzle ORM
- Frontend: React + Vite + shadcn/ui + Tailwind CSS + wouter + TanStack Query
- Validación: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (desde OpenAPI spec)
- Build: esbuild (CJS bundle)
- Charts: Recharts
- Animaciones: Framer Motion

## Where things live

- `lib/api-spec/openapi.yaml` — contrato OpenAPI (source of truth)
- `lib/api-client-react/src/generated/` — hooks y schemas generados (NO editar)
- `lib/db/src/schema/products.ts` — schema de Drizzle para productos
- `artifacts/api-server/src/routes/` — rutas Express (products, chat, plans, checkout, stats)
- `artifacts/vektrahub/src/pages/` — páginas del frontend
- `artifacts/vektrahub/src/pages/Dashboard/` — pages del panel de control
- `scripts/src/seed.ts` — seed de productos demo

## Architecture decisions

- **Contract-first**: OpenAPI spec → codegen → hooks tipados. Nunca fetch manual en el frontend.
- **AI chat sin OpenAI**: El asistente es un sistema de reglas sofisticado en `routes/chat.ts`. Entiende consultas de precios, stock, envíos y pagos en español. Se puede migrar a OpenAI cuando el usuario tenga la clave.
- **Sin Stripe**: El usuario rechazó la integración. Los planes se muestran con precios en ARS y medios de pago manuales (MercadoPago, transferencia, WhatsApp).
- **Wouter v3 routing**: Para rutas del dashboard usar el patrón `/dashboard/:rest*` + `/dashboard` como fallback para que el routing exacto funcione.
- **Demo data**: "StyleStore" — tienda de accesorios de moda y joyería. 8 productos con imágenes de Unsplash.

## Product

- **Landing page** (`/`) — Hero, features, cómo funciona, testimonios, precios, FAQ, CTA
- **Catálogo público** (`/catalog-demo`) — Grid de productos con filtros por categoría, botón WhatsApp, chat widget IA
- **Login/Register** (`/login`, `/register`)
- **Dashboard** (`/dashboard`) — Overview con stats en tiempo real desde la DB
- **Gestión de productos** (`/dashboard/products`) — CRUD completo con tabla, búsqueda, modal de edición
- **Vista previa del catálogo** (`/dashboard/catalog`) — iframe del catálogo público
- **Estadísticas** (`/dashboard/stats`) — KPIs + bar chart de productos por categoría
- **Configuración** (`/dashboard/settings`) — Datos del negocio
- **Planes** (`/dashboard/plans`) — Planes Starter ($2.990/mes) y Pro ($6.990/mes) con métodos de pago

## User preferences

- Usuario habla español (Argentina)
- Precios en ARS (pesos argentinos)
- Sin Stripe (user rechazó integración)
- Sin OpenAI API key (user no la tiene — mantener chat rule-based)
- Demo data: NO usar "El Poroto Loco"

## Gotchas

- Wouter v3: `/dashboard/*` no matchea `/dashboard` exacto. Usar `/dashboard/:rest*` + `/dashboard` como dos rutas separadas.
- Wouter v3: NO usar `<Link><a>` (genera anchors anidados). Pasar className directamente al `<Link>`.
- DB numeric columns: Drizzle retorna `string` para `numeric` — usar `Number(p.price)` al devolver desde el API.
- Al correr el seed, verifica primero si hay productos: si ya hay, no inserta duplicados.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
