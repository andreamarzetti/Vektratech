---
name: Wouter v3 routing quirks
description: Dos bugs comunes con wouter v3 en este proyecto — wildcard routing y links anidados.
---

**Rule 1 — Wildcard no matchea exacto:**
`<Route path="/dashboard/*">` NO matchea `/dashboard` (sin trailing slash). Para que funcione el exact match Y los sub-routes, usar DOS rutas:
```tsx
<Route path="/dashboard/:rest*" component={DashboardRoutes} />
<Route path="/dashboard" component={DashboardRoutes} />
```
El orden importa — el wildcard primero para que `/dashboard/products` no caiga al exact.

**Rule 2 — No anidar `<Link><a>`:**
En wouter v3, `<Link>` ya renderiza un `<a>`. Envolver con otro `<a>` genera warning de hidratación y HTML inválido. Pasar `className` y otros props directamente al `<Link>`:
```tsx
// MAL:
<Link href="/x"><a className="...">texto</a></Link>
// BIEN:
<Link href="/x" className="...">texto</Link>
```

**Why:** Wouter v3 cambió el API de Link — ya no necesita un hijo `<a>` explícito.

**How to apply:** Cada vez que se creen NavLinks, links de footer, o cualquier anchor dentro de un `<Link>`.
