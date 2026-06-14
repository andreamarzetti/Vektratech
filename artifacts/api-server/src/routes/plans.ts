import { Router } from "express";

const router = Router();

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    description: "Ideal para empezar a vender online",
    priceId: "price_starter",
    amount: 299000,
    currency: "ars",
    interval: "month",
    features: [
      "Hasta 20 productos",
      "Catálogo público con enlace propio",
      "Botón de WhatsApp integrado",
      "Asistente de chat básico",
      "Soporte por email",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "Para negocios que quieren crecer",
    priceId: "price_pro",
    amount: 699000,
    currency: "ars",
    interval: "month",
    features: [
      "Productos ilimitados",
      "Catálogo personalizable con tu marca",
      "Asistente de IA avanzado",
      "Estadísticas y analíticas",
      "Dominio propio (próximamente)",
      "Soporte prioritario",
      "Sin comisiones",
    ],
  },
];

router.get("/", (_req, res) => {
  res.json(PLANS);
});

export default router;
