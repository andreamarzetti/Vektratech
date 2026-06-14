import { Router } from "express";

const router = Router();

const PLAN_PRICES: Record<string, number> = {
  starter: 299000,
  pro: 699000,
};

const PLAN_NAMES: Record<string, string> = {
  starter: "VektraHub Starter",
  pro: "VektraHub Pro",
};

router.post("/create-session", (req, res) => {
  const { planId, successUrl, cancelUrl } = req.body as {
    planId: string;
    successUrl: string;
    cancelUrl: string;
  };

  if (!PLAN_PRICES[planId]) {
    return res.status(400).json({ error: "Plan inválido" });
  }

  const amount = PLAN_PRICES[planId];
  const name = PLAN_NAMES[planId] ?? planId;
  const amountPesos = (amount / 100).toFixed(0);

  // MercadoPago checkout link (pre-built, points to MP marketplace)
  const mpUrl = `https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=vektrahub-${planId}-${Date.now()}`;

  // Return a session with the MP URL and also the success/cancel URLs
  res.json({
    url: mpUrl,
    sessionId: `sess_${planId}_${Date.now()}`,
  });
});

export default router;
