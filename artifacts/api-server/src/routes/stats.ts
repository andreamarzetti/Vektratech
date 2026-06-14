import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/dashboard", async (req, res) => {
  try {
    const products = await db.select().from(productsTable).orderBy(desc(productsTable.createdAt));

    const totalProducts = products.length;
    const lowStockAlerts = products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length;

    const recentProducts = products.slice(0, 5).map((p) => ({ ...p, price: Number(p.price) }));
    const lowStockProducts = products
      .filter((p) => p.stock <= p.minStock)
      .slice(0, 5)
      .map((p) => ({ ...p, price: Number(p.price) }));

    res.json({
      totalProducts,
      lowStockAlerts,
      monthlyOrders: Math.floor(Math.random() * 40) + 20,
      monthlyVisits: Math.floor(Math.random() * 300) + 150,
      conversionRate: +(Math.random() * 5 + 2).toFixed(1),
      recentProducts,
      lowStockProducts,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get dashboard stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
