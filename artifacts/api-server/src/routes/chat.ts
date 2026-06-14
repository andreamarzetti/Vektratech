import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { message, businessContext } = req.body as {
      message: string;
      businessContext?: string;
    };

    const products = await db.select().from(productsTable).where(
      // only active products
      undefined
    );
    const activeProducts = products.filter((p) => p.status === "activo");

    const reply = await generateReply(message, activeProducts, businessContext);
    res.json(reply);
  } catch (err) {
    req.log.error({ err }, "Chat error");
    res.status(500).json({ error: "Error interno" });
  }
});

type Product = {
  id: number;
  name: string;
  price: string;
  stock: number;
  category: string;
  description: string | null;
};

async function generateReply(
  message: string,
  products: Product[],
  businessContext?: string
): Promise<{ reply: string; suggestWhatsApp: boolean }> {
  const msg = message.toLowerCase().trim();

  // Greetings
  if (/^(hola|holi|buenas|buen dia|buenas tardes|buenas noches|hey|hi|hello|ey|saludos)/i.test(msg)) {
    return {
      reply: `Hola! Bienvenido/a. Soy el asistente virtual de ${businessContext ?? "la tienda"}. Puedo ayudarte a buscar productos, consultar precios y disponibilidad. ¿En qué te puedo ayudar hoy?`,
      suggestWhatsApp: false,
    };
  }

  // Price queries
  if (/precio|cuanto cuesta|cuánto cuesta|cuanto sale|cuánto sale|valor|costo/i.test(msg)) {
    const found = findProductInMessage(msg, products);
    if (found) {
      const price = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(Number(found.price));
      return {
        reply: `El precio de **${found.name}** es ${price}. ${found.stock > 0 ? `Hay ${found.stock} unidades disponibles.` : "Por el momento no tenemos stock."}`,
        suggestWhatsApp: found.stock > 0,
      };
    }
    const priceList = products.slice(0, 5).map((p) => {
      const price = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(Number(p.price));
      return `• ${p.name}: ${price}`;
    }).join("\n");
    return {
      reply: `Tenemos los siguientes productos disponibles:\n\n${priceList}\n\n¿Te interesa alguno en particular?`,
      suggestWhatsApp: false,
    };
  }

  // Stock / availability queries
  if (/stock|disponible|hay|tienen|tenes|tenés|queda|quedan/i.test(msg)) {
    const found = findProductInMessage(msg, products);
    if (found) {
      if (found.stock === 0) {
        return {
          reply: `Lamentablemente **${found.name}** está sin stock en este momento. Podés dejarnos tu consulta por WhatsApp y te avisamos cuando llegue.`,
          suggestWhatsApp: true,
        };
      }
      return {
        reply: `Sí, tenemos **${found.name}** disponible. Hay ${found.stock} unidades en stock.`,
        suggestWhatsApp: true,
      };
    }
    const inStock = products.filter((p) => p.stock > 0);
    if (inStock.length === 0) {
      return { reply: "En este momento no tenemos productos en stock. Consultanos por WhatsApp para más información.", suggestWhatsApp: true };
    }
    return {
      reply: `Tenemos ${inStock.length} productos disponibles. ¿Qué tipo de producto estás buscando?`,
      suggestWhatsApp: false,
    };
  }

  // Payment queries
  if (/pago|pagar|tarjeta|efectivo|transferencia|mercadopago|mp|cuotas|forma de pago|medios de pago/i.test(msg)) {
    return {
      reply: `Aceptamos las siguientes formas de pago:\n\n• Transferencia bancaria / CVU\n• MercadoPago (con o sin cuotas)\n• Efectivo (retiro en local)\n\n¿Querés que te pasemos los datos por WhatsApp para coordinar?`,
      suggestWhatsApp: true,
    };
  }

  // Shipping / delivery queries
  if (/envio|envío|entrega|despacho|mando|mandas|mandás|flete|domicilio|llega|llegan/i.test(msg)) {
    return {
      reply: `Sí, hacemos envíos a todo el país! Los tiempos de entrega son:\n\n• CABA y GBA: 24-48 hs\n• Interior: 3-5 días hábiles (correo o transporte)\n\nEl costo de envío varía según la zona. Consultanos por WhatsApp para un presupuesto exacto.`,
      suggestWhatsApp: true,
    };
  }

  // Product search by name or category
  if (/busco|buscar|quiero|necesito|tienen algo|mostrame|muéstrame|ver productos/i.test(msg)) {
    const found = findProductInMessage(msg, products);
    if (found) {
      const price = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(Number(found.price));
      return {
        reply: `Encontré este producto: **${found.name}** — ${price}. ${found.description ?? ""} ${found.stock > 0 ? `Hay ${found.stock} unidades disponibles.` : "Sin stock por el momento."}`,
        suggestWhatsApp: found.stock > 0,
      };
    }
    // Try category match
    const category = findCategoryInMessage(msg, products);
    if (category) {
      const catProducts = products.filter((p) => p.category.toLowerCase() === category.toLowerCase()).slice(0, 4);
      const list = catProducts.map((p) => {
        const price = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(Number(p.price));
        return `• ${p.name}: ${price}`;
      }).join("\n");
      return {
        reply: `Estos son nuestros productos de ${category}:\n\n${list}\n\n¿Alguno te interesa?`,
        suggestWhatsApp: false,
      };
    }
  }

  // Thank you
  if (/gracias|muchas gracias|thanks|ty/i.test(msg)) {
    return {
      reply: "De nada! Si necesitás algo más no dudes en preguntar. Estamos para ayudarte.",
      suggestWhatsApp: false,
    };
  }

  // Goodbye
  if (/chau|bye|adios|adiós|hasta luego|nos vemos/i.test(msg)) {
    return {
      reply: "Hasta luego! Fue un placer ayudarte. Volvé cuando quieras.",
      suggestWhatsApp: false,
    };
  }

  // Show all products
  if (/todos|todo|catalogo|catálogo|lista|listado|ver todo/i.test(msg)) {
    if (products.length === 0) {
      return { reply: "Todavía no hay productos cargados en el catálogo. Consultanos por WhatsApp.", suggestWhatsApp: true };
    }
    const list = products.slice(0, 6).map((p) => {
      const price = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(Number(p.price));
      return `• ${p.name} (${p.category}): ${price}`;
    }).join("\n");
    const more = products.length > 6 ? `\n\n... y ${products.length - 6} productos más.` : "";
    return {
      reply: `Nuestros productos disponibles:\n\n${list}${more}\n\n¿Te interesa alguno?`,
      suggestWhatsApp: false,
    };
  }

  // Default: try to find a product mentioned anyway
  const found = findProductInMessage(msg, products);
  if (found) {
    const price = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(Number(found.price));
    return {
      reply: `Sobre **${found.name}**: precio ${price}, stock ${found.stock} unidades. ${found.description ?? ""} ¿Querés más info o lo pedimos por WhatsApp?`,
      suggestWhatsApp: found.stock > 0,
    };
  }

  // Fallback
  return {
    reply: "No estoy seguro de cómo ayudarte con eso. Podés consultar nuestros productos disponibles o contactarnos directo por WhatsApp para atención personalizada.",
    suggestWhatsApp: true,
  };
}

function findProductInMessage(msg: string, products: Product[]): Product | null {
  for (const p of products) {
    const name = p.name.toLowerCase();
    const words = name.split(" ");
    if (words.some((w) => w.length > 3 && msg.includes(w))) return p;
    if (msg.includes(name)) return p;
  }
  return null;
}

function findCategoryInMessage(msg: string, products: Product[]): string | null {
  const categories = [...new Set(products.map((p) => p.category))];
  for (const cat of categories) {
    if (msg.includes(cat.toLowerCase())) return cat;
  }
  return null;
}

export default router;
