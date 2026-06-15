import { Router } from "express";

const router = Router();

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    description: "Ideal para empezar a vender online",
    priceId: "price_starter",
    amount: 2500000,
    currency: "ars",
    interval: "month",
    features: [
      "Catálogo digital con enlace propio",
      "Gestión básica de pedidos",
      "WhatsApp integrado",
      "Asistente de chat básico",
      "Soporte básico por email",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Para negocios que quieren crecer",
    priceId: "price_pro",
    amount: 4995000,
    currency: "ars",
    interval: "month",
    features: [
      "Todo lo del plan Starter",
      "IA integrada 24/7",
      "Gestión avanzada de clientes",
      "Estadísticas y analíticas",
      "Soporte prioritario",
      "Productos ilimitados",
      "Sin comisiones",
    ],
  },
];

router.get("/", (_req, res) => {
  res.json(PLANS);
});

export default router;
