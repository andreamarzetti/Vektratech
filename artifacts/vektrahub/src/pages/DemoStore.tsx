import { useState } from "react";
import { useRoute, Link } from "wouter";
import {
  MessageCircle, Search, ShoppingCart, ArrowLeft, Clock,
  Star, Truck, Tag, Zap, Check, X, Send, Bot
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

/* ─── Demo data ─────────────────────────────────────────── */
const DEMOS = {
  restaurante: {
    name: "Sabores del Barrio",
    tagline: "Comida casera con amor • Delivery y retiro",
    emoji: "🍔",
    accentColor: "#F59E0B",
    accentBg: "#F59E0B15",
    phone: "5491187654321",
    banner: "🔥 Promo del día: 2 hamburguesas + bebida = $3.500 · Entrega en 30-40 min",
    deliveryTime: "30-40 min",
    categories: ["Todo", "Hamburguesas", "Pizzas", "Empanadas", "Bebidas", "Postres"],
    products: [
      { id: 1, name: "Hamburguesa Completa", category: "Hamburguesas", price: 2800, description: "Doble medallón, queso cheddar, lechuga, tomate, cebolla caramelizada y salsa especial.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop", badge: "⭐ Más pedida", extra: "🕐 Entrega: 30 min" },
      { id: 2, name: "Hamburguesa BBQ", category: "Hamburguesas", price: 3200, description: "Medallón angus, panceta crocante, cebolla al whisky y salsa BBQ ahumada.", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300&h=200&fit=crop", badge: "🔥 Popular", extra: "🕐 Entrega: 35 min" },
      { id: 3, name: "Pizza Muzzarella", category: "Pizzas", price: 3500, description: "Masa artesanal, salsa de tomate y abundante mozzarella. Grande 8 porciones.", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=200&fit=crop", badge: "🍕 Clásica", extra: "🕐 Entrega: 40 min" },
      { id: 4, name: "Pizza Napolitana", category: "Pizzas", price: 3800, description: "Salsa de tomate, mozzarella, rodajas de tomate fresco, ajo y albahaca.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=200&fit=crop", extra: "🕐 Entrega: 40 min" },
      { id: 5, name: "Empanadas de Carne x6", category: "Empanadas", price: 1800, description: "Empanadas jugosas de carne cortada a cuchillo con huevo duro, aceitunas y morrón.", image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=300&h=200&fit=crop", badge: "🏆 Especial", extra: "🕐 Entrega: 25 min" },
      { id: 6, name: "Empanadas de Jamón y Queso x6", category: "Empanadas", price: 1600, description: "Masa crocante, jamón cocido y queso cremoso derretido.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop", extra: "🕐 Entrega: 25 min" },
      { id: 7, name: "Coca Cola 500ml", category: "Bebidas", price: 800, description: "Coca Cola fría, directo de la heladera.", image: "https://images.unsplash.com/photo-1581098365948-6a5a912b7a49?w=300&h=200&fit=crop", extra: "🧊 Bien fría" },
      { id: 8, name: "Agua Mineral 500ml", category: "Bebidas", price: 500, description: "Agua mineral sin gas.", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=200&fit=crop", extra: "💧 Sin gas" },
      { id: 9, name: "Flan Casero", category: "Postres", price: 900, description: "Flan de vainilla con dulce de leche y crema chantilly. Porción generosa.", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300&h=200&fit=crop", badge: "🍮 Casero" },
      { id: 10, name: "Combo Familiar", category: "Hamburguesas", price: 6800, description: "2 Hamburguesas Completas + 1 Pizza Muzzarella + 2 Coca Colas. ¡Ideal para compartir!", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop", badge: "🎉 Combo Promo" },
    ],
  },
  ropa: {
    name: "Urban Style",
    tagline: "Moda urbana y streetwear • Talles S al XXL",
    emoji: "👕",
    accentColor: "#EC4899",
    accentBg: "#EC489915",
    phone: "5491198765432",
    banner: "✨ Nuevo ingreso: Camperas Denim de temporada · Envío gratis en compras +$10.000",
    deliveryTime: null,
    categories: ["Todo", "Remeras", "Buzos", "Pantalones", "Camperas", "Accesorios"],
    products: [
      { id: 1, name: "Remera Oversize Básica", category: "Remeras", price: 4500, description: "100% algodón premium. Corte oversized relajado. Lavado a máquina.", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300&h=200&fit=crop", badge: "🔥 Más vendida", extra: "Talles: S M L XL XXL · Blanco, Negro, Gris" },
      { id: 2, name: "Remera Estampada Graphic", category: "Remeras", price: 5200, description: "Estampado exclusivo Urban Style. Algodón pesado 220g.", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop", extra: "Talles: S M L XL · Negro, Blanco" },
      { id: 3, name: "Buzo Canguro Fleece", category: "Buzos", price: 9800, description: "Interior de felpa suave. Bolsillo canguro y capucha ajustable.", image: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=300&h=200&fit=crop", badge: "⭐ Premium", extra: "Talles: S M L XL XXL · Negro, Gris, Verde oliva" },
      { id: 4, name: "Buzo Oversized sin Capucha", category: "Buzos", price: 8500, description: "Estilo minimalista con bordado en pecho. Fit oversized europeo.", image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=300&h=200&fit=crop", extra: "Talles: S M L XL · Beige, Negro, Blanco" },
      { id: 5, name: "Jean Slim Fit", category: "Pantalones", price: 12500, description: "Denim elastizado de alta calidad. Corte slim, confort total.", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=200&fit=crop", badge: "💎 Clásico", extra: "Talles: 28 a 36 · Azul, Negro, Gris" },
      { id: 6, name: "Jogger Cargo", category: "Pantalones", price: 10800, description: "Pantalón cargo con múltiples bolsillos. Cintura ajustable. Muy cómodo.", image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=300&h=200&fit=crop", extra: "Talles: S M L XL · Caqui, Negro, Gris" },
      { id: 7, name: "Campera Denim Clásica", category: "Camperas", price: 22000, description: "Denim stonewash. Corte recto clásico. Botones metálicos dorados.", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=200&fit=crop", badge: "✨ Nueva temporada", extra: "Talles: S M L XL · Azul claro, Azul oscuro" },
      { id: 8, name: "Campera Rompevientos", category: "Camperas", price: 18500, description: "Impermeable y cortaviento. Ideal para el día a día.", image: "https://images.unsplash.com/photo-1548126032-079a0fb0099d?w=300&h=200&fit=crop", extra: "Talles: S M L XL XXL · Negro, Verde, Bordo" },
      { id: 9, name: "Gorra Snapback Urbana", category: "Accesorios", price: 3500, description: "Gorra con cierre snapback ajustable. Bordado frontal.", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&h=200&fit=crop", extra: "Talle único · Negro, Blanco, Rojo" },
      { id: 10, name: "Riñonera Urbana", category: "Accesorios", price: 6200, description: "Poliéster resistente al agua. Múltiples compartimentos.", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop", extra: "Negro, Gris, Verde" },
    ],
  },
  dietetica: {
    name: "Vida Natural",
    tagline: "Nutrición natural y consciente • Envíos a todo el país",
    emoji: "🌿",
    accentColor: "#22C55E",
    accentBg: "#22C55E15",
    phone: "5491165432109",
    banner: "🌱 Envío gratis en compras +$8.000 · Nuevos: Proteínas veganas y semillas orgánicas",
    deliveryTime: null,
    categories: ["Todo", "Frutos secos", "Suplementos", "Cereales", "Snacks", "Tés"],
    products: [
      { id: 1, name: "Almendras Sin Sal 500g", category: "Frutos secos", price: 3200, description: "Almendras seleccionadas, tostadas naturalmente. Sin sal agregada. Ricas en vitamina E y magnesio.", image: "https://images.unsplash.com/photo-1574184864703-3487b13f0edd?w=300&h=200&fit=crop", badge: "💚 Orgánico", extra: "✅ Sin TACC · 500g / 1kg disponible" },
      { id: 2, name: "Mix de Frutos Secos 400g", category: "Frutos secos", price: 3800, description: "Almendras, nueces, castañas y pasas de uva. Ideal para el snack del día.", image: "https://images.unsplash.com/photo-1446112489a-7e8c6bf4218b?w=300&h=200&fit=crop", badge: "⭐ Favorito", extra: "✅ Sin TACC · Sin azúcar agregada" },
      { id: 3, name: "Granola Artesanal 500g", category: "Cereales", price: 2400, description: "Avena, miel de abeja, almendras, arándanos y coco rallado. Tostada al horno.", image: "https://images.unsplash.com/photo-1517093785522-b2a5279f7e6e?w=300&h=200&fit=crop", extra: "Endulzada con miel pura" },
      { id: 4, name: "Avena Integral 1kg", category: "Cereales", price: 1600, description: "Avena en hojuelas integrales. Alta en fibra y proteínas. Apta celíacos.", image: "https://images.unsplash.com/photo-1614961233913-a5113a4a3a57?w=300&h=200&fit=crop", extra: "✅ Sin TACC · Apta veganos" },
      { id: 5, name: "Proteína Whey Vainilla 1kg", category: "Suplementos", price: 18500, description: "25g de proteína por porción. Bajo en grasa. Ideal post-entrenamiento.", image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=200&fit=crop", badge: "💪 Alto rendimiento", extra: "33 porciones · Sabor: Vainilla, Chocolate" },
      { id: 6, name: "Colágeno Hidrolizado 300g", category: "Suplementos", price: 7800, description: "Colágeno marino hidrolizado. Mejora la piel, articulaciones y huesos.", image: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=200&fit=crop", extra: "Sin sabor · Disuelve en agua fácilmente" },
      { id: 7, name: "Barras de Cereal x8", category: "Snacks", price: 2100, description: "Avena, miel y frutos secos. Sin conservantes ni colorantes artificiales.", image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=300&h=200&fit=crop", badge: "🎯 Sin conservantes", extra: "8 unidades individuales" },
      { id: 8, name: "Chips de Kale 80g", category: "Snacks", price: 1800, description: "Kale deshidratado con aceite de oliva y sal marina. Crocante y saludable.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop", extra: "✅ Vegano · Sin gluten" },
      { id: 9, name: "Té Verde Matcha 100g", category: "Tés", price: 3500, description: "Matcha ceremonial japonés de alta calidad. Antioxidante y energizante natural.", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=300&h=200&fit=crop", badge: "🍵 Ceremonial", extra: "Origen: Japón · Grado ceremonial" },
      { id: 10, name: "Té de Hierbas Mix 20 saquitos", category: "Tés", price: 1200, description: "Mezcla de manzanilla, menta, jengibre y canela. Relajante y digestivo.", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=200&fit=crop", extra: "20 saquitos biodegradables" },
    ],
  },
  ferreteria: {
    name: "FerreMax",
    tagline: "Herramientas y materiales de construcción • Stock permanente",
    emoji: "🔧",
    accentColor: "#6366F1",
    accentBg: "#6366F115",
    phone: "5491176543210",
    banner: "🏗️ Stock repuesto de pinturas y herramientas eléctricas · Envíos en el día zona sur",
    deliveryTime: null,
    categories: ["Todo", "Herramientas", "Electricidad", "Pintura", "Jardín", "Construcción"],
    products: [
      { id: 1, name: "Taladro Percutor 700W", category: "Herramientas", price: 38500, description: "Potencia 700W, velocidad variable, reversible. Maletín incluido. Marca: Bosch.", image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&h=200&fit=crop", badge: "⭐ Más vendido", extra: "Marca: Bosch · Garantía 1 año · EN STOCK" },
      { id: 2, name: "Amoladora Angular 115mm", category: "Herramientas", price: 32000, description: "Motor 750W, disco de corte incluido. Protector de disco ajustable.", image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=300&h=200&fit=crop", extra: "Marca: DeWalt · EN STOCK" },
      { id: 3, name: "Martillo Carpintero 500g", category: "Herramientas", price: 4200, description: "Cabeza de acero forjado, mango de fibra de vidrio. Antideslizante.", image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=300&h=200&fit=crop", extra: "Marca: Stanley · EN STOCK" },
      { id: 4, name: "Llave Francesa 12\"", category: "Herramientas", price: 6800, description: "Cromo vanadio. Capacidad máxima 34mm. Mandíbula ajustable.", image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=300&h=200&fit=crop", badge: "💎 Profesional", extra: "Marca: Bahco · EN STOCK" },
      { id: 5, name: "Destornilladores Juego x6", category: "Herramientas", price: 3500, description: "Set de 6: Phillips y planos en varios tamaños. Mango bimateria.", image: "https://images.unsplash.com/photo-1531177071211-ed1b7579e786?w=300&h=200&fit=crop", extra: "Marca: Bahco · EN STOCK" },
      { id: 6, name: "Cable Unipolar 2.5mm 100m", category: "Electricidad", price: 15800, description: "Cable de cobre 2,5mm² color verde/amarillo. Norma IRAM. Rollo 100m.", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop", extra: "Norma IRAM · CONSULTAR STOCK" },
      { id: 7, name: "Tablero Eléctrico 12 Circuitos", category: "Electricidad", price: 42000, description: "Caja metálica con bornera, DF 2x60A principal, 12 salidas.", image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&h=200&fit=crop", badge: "🏗️ Profesional", extra: "EN STOCK · Instalación disponible" },
      { id: 8, name: "Pintura Látex Interior 20L", category: "Pintura", price: 28000, description: "Látex acrílico blanco lavable para interior. Alto rendimiento 10m²/L.", image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=300&h=200&fit=crop", extra: "Marca: Tersuave · Color a elección · EN STOCK" },
      { id: 9, name: "Manguera de Jardín 30m", category: "Jardín", price: 9500, description: "Manguera reforzada tricapa 3/4\". Resistente a rayos UV. Con accesorios.", image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop", extra: "30 metros · Accesorios incluidos · EN STOCK" },
      { id: 10, name: "Bolsa de Cemento 50kg", category: "Construcción", price: 5800, description: "Cemento Portland normal. Resistencia a 28 días: 350kg/cm².", image: "https://images.unsplash.com/photo-1590845947698-8924d7409b56?w=300&h=200&fit=crop", extra: "Marca: Loma Negra · CONSULTAR STOCK" },
    ],
  },
  kiosco: {
    name: "Kiosco Express",
    tagline: "Tu kiosco de barrio • Pedidos por WhatsApp · Delivery express",
    emoji: "🏪",
    accentColor: "#38BDF8",
    accentBg: "#38BDF815",
    phone: "5491143219876",
    banner: "⚡ Delivery en 15 min en radio de 10 cuadras · Promo: 2 Coca + papas = $2.200",
    deliveryTime: "10-15 min",
    categories: ["Todo", "Gaseosas", "Snacks", "Golosinas", "Helados", "Cigarrillos"],
    products: [
      { id: 1, name: "Coca Cola 500ml", category: "Gaseosas", price: 850, description: "Coca Cola clásica bien fría.", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300&h=200&fit=crop", badge: "❄️ Bien fría", extra: "⚡ Delivery: 15 min" },
      { id: 2, name: "Sprite 500ml", category: "Gaseosas", price: 750, description: "Sprite limón/lima, bien fría.", image: "https://images.unsplash.com/photo-1564429238817-393bd4286b2d?w=300&h=200&fit=crop", extra: "⚡ Delivery: 15 min" },
      { id: 3, name: "Agua Mineral 500ml", category: "Gaseosas", price: 500, description: "Agua mineral sin gas, bien fría.", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300&h=200&fit=crop", extra: "💧 Sin gas" },
      { id: 4, name: "Papas Lays Classic 120g", category: "Snacks", price: 980, description: "Las clásicas Lays sal. Crocantes y deliciosas.", image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=200&fit=crop", badge: "🔥 Top ventas", extra: "120g · También en sabores" },
      { id: 5, name: "Doritos Nacho Cheese 115g", category: "Snacks", price: 1050, description: "Triángulos de maíz sabor nacho cheese.", image: "https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=300&h=200&fit=crop", extra: "115g · Bien picante" },
      { id: 6, name: "Maní Salado 200g", category: "Snacks", price: 750, description: "Maní con sal y cáscara. Picoteo ideal.", image: "https://images.unsplash.com/photo-1536816579748-4ecb3f03d72a?w=300&h=200&fit=crop", extra: "200g · Con cáscara" },
      { id: 7, name: "Alfajor Jorgito", category: "Golosinas", price: 450, description: "El clásico alfajor Jorgito de chocolate. Relleno de dulce de leche.", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=200&fit=crop", badge: "🤎 El clásico", extra: "Chocolate · Dulce de leche" },
      { id: 8, name: "Chocolates Cabsha x3", category: "Golosinas", price: 680, description: "Tres bombones de chocolate con relleno de maní.", image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=300&h=200&fit=crop", extra: "3 unidades" },
      { id: 9, name: "Helado Frigor Vasito", category: "Helados", price: 780, description: "Vasito individual de crema americana. Varios sabores.", image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=300&h=200&fit=crop", badge: "🍦 Helado del día", extra: "Sabores: Vainilla, Chocolate, Frutilla" },
      { id: 10, name: "Combo 2 Coca + Papas", category: "Gaseosas", price: 2200, description: "2 Coca Cola 500ml + 1 Papas Lays Classic. El combo perfecto.", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=200&fit=crop", badge: "🎉 Promo Combo", extra: "⚡ Delivery: 15 min" },
    ],
  },
} as const;

type DemoId = keyof typeof DEMOS;

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

/* ─── Chat ───────────────────────────────────────────────── */
function ChatWidget({ demo }: { demo: typeof DEMOS[DemoId] }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", text: `¡Hola! Soy el asistente de ${demo.name}. ¿En qué puedo ayudarte?` },
  ]);

  const fakeReply = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes("precio") || lower.includes("cuanto") || lower.includes("cuesta")) {
      return `Los precios van desde ${fmt(demo.products[demo.products.length - 1].price)} hasta ${fmt(Math.max(...demo.products.map(p => p.price)))}. ¿Querés ver el catálogo completo?`;
    }
    if (lower.includes("envío") || lower.includes("entrega") || lower.includes("delivery")) {
      return demo.deliveryTime
        ? `El tiempo estimado de entrega es ${demo.deliveryTime}. Hacemos delivery y retiro en el local. ¿Querés hacer un pedido?`
        : `Hacemos envíos a domicilio. Contactanos por WhatsApp para coordinar. ¿Querés más info?`;
    }
    if (lower.includes("horario") || lower.includes("abierto")) {
      return "Estamos abiertos de lunes a sábado de 9hs a 21hs. ¡Los esperamos!";
    }
    if (lower.includes("pago") || lower.includes("cobro") || lower.includes("transferencia")) {
      return "Aceptamos efectivo, transferencia bancaria y MercadoPago. ¿Te interesa hacer un pedido?";
    }
    return `Te comunico con el equipo de ${demo.name} para más información. ¿Preferís que te contactemos por WhatsApp?`;
  };

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "bot", text: fakeReply(text) }]);
    }, 600);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-30 w-14 h-14 rounded-full flex items-center justify-center shadow-lg text-white transition-transform hover:scale-110"
        style={{ background: demo.accentColor }}
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {open && (
        <div className="fixed bottom-24 right-4 z-40 w-80 rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 text-white" style={{ background: demo.accentColor }}>
            <Bot className="w-5 h-5" />
            <div className="flex-1">
              <p className="text-sm font-semibold">Asistente {demo.name}</p>
              <p className="text-xs opacity-80">En línea ahora</p>
            </div>
            <button onClick={() => setOpen(false)}><X className="w-4 h-4" /></button>
          </div>
          <div className="h-56 overflow-y-auto p-3 space-y-2">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-xl px-3 py-2 text-xs leading-relaxed ${m.role === "user" ? "text-white" : "bg-muted text-foreground"}`}
                  style={m.role === "user" ? { background: demo.accentColor } : {}}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 p-3 border-t border-border">
            <Input
              placeholder="Escribí tu consulta..."
              className="text-xs"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
            />
            <Button size="icon" className="shrink-0 w-8 h-8" onClick={() => send(input)} style={{ background: demo.accentColor, border: "none" }}>
              <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

/* ─── Main page ──────────────────────────────────────────── */
export default function DemoStore() {
  const [, params] = useRoute("/catalog-demo/:id");
  const demoId = (params?.id ?? "restaurante") as DemoId;
  const demo = DEMOS[demoId] ?? DEMOS.restaurante;

  const [activeCategory, setActiveCategory] = useState("Todo");
  const [search, setSearch] = useState("");

  const filtered = demo.products.filter((p) => {
    const matchCat = activeCategory === "Todo" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const whatsappUrl = `https://wa.me/${demo.phone}?text=Hola!%20Quiero%20hacer%20un%20pedido%20en%20${encodeURIComponent(demo.name)}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Banner */}
      <div className="text-white text-xs text-center py-2.5 px-4 font-medium" style={{ background: demo.accentColor }}>
        {demo.banner}
      </div>

      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl" style={{ background: demo.accentBg, border: `1px solid ${demo.accentColor}30` }}>
              {demo.emoji}
            </div>
            <div>
              <h1 className="font-bold text-base">{demo.name}</h1>
              <p className="text-xs text-muted-foreground">{demo.tagline}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {demo.deliveryTime && (
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground bg-card border border-border rounded-full px-3 py-1.5">
                <Clock className="w-3 h-3" style={{ color: demo.accentColor }} />
                {demo.deliveryTime}
              </div>
            )}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="sm" className="gap-1.5 text-white" style={{ background: "#25D366", border: "none" }}>
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-5">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={`Buscar en ${demo.name}...`}
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {demo.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all border ${
                activeCategory === cat
                  ? "text-white border-transparent"
                  : "text-muted-foreground border-border bg-card hover:border-opacity-50"
              }`}
              style={activeCategory === cat ? { background: demo.accentColor, borderColor: demo.accentColor } : {}}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <div key={product.id} className="rounded-xl border border-border bg-card overflow-hidden hover:border-opacity-50 transition-all group" style={{ "--hover-border": demo.accentColor } as React.CSSProperties}>
              <div className="relative">
                <img src={product.image} alt={product.name} className="w-full h-44 object-cover" onError={(e) => { (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop`; }} />
                {"badge" in product && product.badge && (
                  <span className="absolute top-2 left-2 text-white text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: demo.accentColor }}>
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="p-4 space-y-2">
                <div>
                  <h3 className="font-semibold text-sm">{product.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{product.description}</p>
                </div>
                {"extra" in product && product.extra && (
                  <p className="text-xs font-medium" style={{ color: demo.accentColor }}>{product.extra}</p>
                )}
                <div className="flex items-center justify-between pt-1">
                  <span className="text-lg font-bold" style={{ color: demo.accentColor }}>{fmt(product.price)}</span>
                  <a
                    href={`https://wa.me/${demo.phone}?text=Hola!%20Quiero%20pedir%20${encodeURIComponent(product.name)}%20-%20${fmt(product.price)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" className="gap-1.5 text-white" style={{ background: demo.accentColor, border: "none" }}>
                      <ShoppingCart className="w-3.5 h-3.5" /> Pedir
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-sm">No se encontraron productos</p>
          </div>
        )}

        {/* CTA */}
        <div className="rounded-xl border border-border bg-card p-6 text-center space-y-3 mt-4">
          <p className="text-sm font-semibold">¿Te gustaría tener una tienda como esta?</p>
          <p className="text-xs text-muted-foreground">Creá tu catálogo online con VektraHub en minutos.</p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <Link href="/register">
              <Button size="sm" className="gap-1.5 vt-gradient-bg border-0 vt-glow">
                <Zap className="w-3.5 h-3.5" /> Crear mi tienda gratis
              </Button>
            </Link>
            <Link href="/">
              <Button size="sm" variant="outline" className="gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5" /> Ver planes
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <ChatWidget demo={demo} />
    </div>
  );
}
