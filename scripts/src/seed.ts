import { db } from "@workspace/db";
import { productsTable } from "@workspace/db";

const DEMO_PRODUCTS = [
  {
    name: "Cartera de Cuero Italiana",
    price: "45000",
    stock: 12,
    minStock: 3,
    sku: "CART-001",
    category: "Bolsos",
    status: "activo",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop",
    description: "Cartera artesanal de cuero genuino italiano, con compartimentos interiores y cierre magnético.",
  },
  {
    name: "Lentes de Sol Wayfarer",
    price: "18500",
    stock: 25,
    minStock: 5,
    sku: "LENT-002",
    category: "Accesorios",
    status: "activo",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
    description: "Lentes de sol estilo Wayfarer con protección UV400. Disponibles en negro y marrón.",
  },
  {
    name: "Collar de Plata 925",
    price: "12000",
    stock: 8,
    minStock: 3,
    sku: "JOY-003",
    category: "Joyería",
    status: "activo",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
    description: "Collar delicado de plata 925 con dije de luna. Largo ajustable.",
  },
  {
    name: "Pañuelo de Seda Estampado",
    price: "9500",
    stock: 30,
    minStock: 8,
    sku: "PAÑO-004",
    category: "Accesorios",
    status: "activo",
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop",
    description: "Pañuelo de seda natural con estampado floral. Ideal como accesorio o para el cabello.",
  },
  {
    name: "Anillo de Oro 18k",
    price: "35000",
    stock: 4,
    minStock: 2,
    sku: "JOY-005",
    category: "Joyería",
    status: "activo",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
    description: "Anillo de oro sólido 18k con engaste de piedra natural. Tallas del 14 al 20.",
  },
  {
    name: "Bolso de Lona Premium",
    price: "28000",
    stock: 15,
    minStock: 4,
    sku: "BOLSO-006",
    category: "Bolsos",
    status: "activo",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    description: "Bolso de lona premium con detalles de cuero. Espacioso y resistente. Varios colores.",
  },
  {
    name: "Pulsera Artesanal Macramé",
    price: "4500",
    stock: 2,
    minStock: 5,
    sku: "JOY-007",
    category: "Joyería",
    status: "activo",
    image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&h=400&fit=crop",
    description: "Pulsera tejida en macramé con detalles de piedritas naturales y perlas.",
  },
  {
    name: "Mochila Minimalista",
    price: "32000",
    stock: 0,
    minStock: 3,
    sku: "BOLSO-008",
    category: "Bolsos",
    status: "activo",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop",
    description: "Mochila minimalista de cuero sintético. Ideal para el día a día. Compartimento para notebook.",
  },
];

async function seed() {
  console.log("Seeding demo products...");

  const existing = await db.select().from(productsTable);
  if (existing.length > 0) {
    console.log(`Already ${existing.length} products in DB. Skipping seed.`);
    process.exit(0);
  }

  await db.insert(productsTable).values(DEMO_PRODUCTS);
  console.log(`Seeded ${DEMO_PRODUCTS.length} products successfully.`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
