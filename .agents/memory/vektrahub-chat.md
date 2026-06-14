---
name: VektraHub AI chat — rule-based sin OpenAI
description: El asistente de chat usa reglas propias, no OpenAI. Cómo migrar cuando el usuario tenga la clave.
---

**Situación actual:** El usuario no tiene clave de OpenAI y rechazó la integración de Replit AI (plan gratuito). El endpoint `POST /api/chat` implementa un sistema de reglas sofisticado en `artifacts/api-server/src/routes/chat.ts` que:
- Entiende consultas en español sobre precios, stock, pagos, envíos
- Busca productos por nombre/categoría en la DB en tiempo real
- Sugiere WhatsApp cuando es apropiado

**Migración a OpenAI (cuando el usuario tenga clave):**
1. Agregar `OPENAI_API_KEY` como secret
2. En `chat.ts`, reemplazar `generateReply()` por una llamada a GPT-4o-mini con el contexto de productos como system prompt
3. No cambiar el contrato del endpoint — mismo input/output

**Why:** El usuario dijo "Y pero nose eso. De donde saco eso" cuando se le pidió la clave de OpenAI — no tiene cuenta en OpenAI.
