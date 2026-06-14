import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db";
import { eq, sql, lte } from "drizzle-orm";
import { z } from "zod/v4";
import { logger } from "../lib/logger";

const router = Router();

router.get("/stats", async (req, res) => {
  try {
    const products = await db.select().from(productsTable);
    const totalProducts = products.length;
    const activeProducts = products.filter((p) => p.status === "activo").length;
    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= p.minStock).length;
    const outOfStockCount = products.filter((p) => p.stock === 0).length;
    const totalValue = products.reduce((sum, p) => sum + Number(p.price) * p.stock, 0);

    const categoryMap: Record<string, number> = {};
    for (const p of products) {
      categoryMap[p.category] = (categoryMap[p.category] ?? 0) + 1;
    }
    const byCategory = Object.entries(categoryMap).map(([category, count]) => ({ category, count }));

    res.json({ totalProducts, activeProducts, lowStockCount, outOfStockCount, totalValue, byCategory });
  } catch (err) {
    req.log.error({ err }, "Failed to get product stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const { category, status } = req.query as { category?: string; status?: string };
    let query = db.select().from(productsTable);
    const products = await query;
    let filtered = products;
    if (category) filtered = filtered.filter((p) => p.category === category);
    if (status) filtered = filtered.filter((p) => p.status === status);
    res.json(filtered);
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const body = req.body as {
      name: string;
      price: number;
      stock: number;
      minStock: number;
      sku: string;
      category: string;
      status: string;
      image?: string;
      description?: string;
    };
    const [product] = await db
      .insert(productsTable)
      .values({
        name: body.name,
        price: String(body.price),
        stock: body.stock,
        minStock: body.minStock,
        sku: body.sku,
        category: body.category,
        status: body.status,
        image: body.image ?? null,
        description: body.description ?? null,
      })
      .returning();
    res.status(201).json(toApiProduct(product));
  } catch (err) {
    req.log.error({ err }, "Failed to create product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params["id"]);
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) return res.status(404).json({ error: "Not found" });
    res.json(toApiProduct(product));
  } catch (err) {
    req.log.error({ err }, "Failed to get product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const id = Number(req.params["id"]);
    const body = req.body as {
      name?: string;
      price?: number;
      stock?: number;
      minStock?: number;
      sku?: string;
      category?: string;
      status?: string;
      image?: string;
      description?: string;
    };

    const updateData: Record<string, unknown> = {};
    if (body.name !== undefined) updateData["name"] = body.name;
    if (body.price !== undefined) updateData["price"] = String(body.price);
    if (body.stock !== undefined) updateData["stock"] = body.stock;
    if (body.minStock !== undefined) updateData["minStock"] = body.minStock;
    if (body.sku !== undefined) updateData["sku"] = body.sku;
    if (body.category !== undefined) updateData["category"] = body.category;
    if (body.status !== undefined) updateData["status"] = body.status;
    if (body.image !== undefined) updateData["image"] = body.image;
    if (body.description !== undefined) updateData["description"] = body.description;

    const [product] = await db
      .update(productsTable)
      .set(updateData)
      .where(eq(productsTable.id, id))
      .returning();

    if (!product) return res.status(404).json({ error: "Not found" });
    res.json(toApiProduct(product));
  } catch (err) {
    req.log.error({ err }, "Failed to update product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params["id"]);
    await db.delete(productsTable).where(eq(productsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete product");
    res.status(500).json({ error: "Internal server error" });
  }
});

function toApiProduct(p: typeof productsTable.$inferSelect) {
  return {
    ...p,
    price: Number(p.price),
  };
}

export default router;
