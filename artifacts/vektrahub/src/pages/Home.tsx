import { Link } from "wouter";
import { useState } from "react";
import {
  Zap, Package, MessageCircle, BarChart3, Users, ShoppingBag,
  Star, ChevronDown, ArrowRight, Check, Globe, Headphones,
  RefreshCw, TrendingUp, AlertCircle, Clock, CreditCard,
  X, Bot, Building2, Utensils, ShoppingCart, Wrench,
  Wheat, Truck, Lightbulb
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/* ─── Constants ─────────────────────────────────────────── */

const PROBLEMS = [
  { icon: MessageCircle, title: "Pedidos perdidos en WhatsApp", desc: "Los mensajes se pierden en el chat y las ventas se escapan." },
  { icon: Package, title: "Catálogos desactualizados", desc: "Fotos viejas, precios que cambian y clientes confundidos." },
  { icon: Clock, title: "Respuestas lentas a clientes", desc: "No podés estar disponible las 24 horas respondiendo consultas." },
  { icon: Users, title: "Sin seguimiento de clientes", desc: "No sabés quién compró antes ni qué le interesa a cada uno." },
  { icon: CreditCard, title: "Dificultad para cobrar", desc: "Múltiples métodos de pago sin centralizar complican la gestión." },
  { icon: TrendingUp, title: "Pérdida de ventas", desc: "Sin proceso claro, muchos interesados no terminan comprando." },
];

const FEATURES = [
  {
    icon: Package,
    color: "#2563EB",
    title: "Catálogo Digital",
    items: ["Productos organizados por categorías", "Fotos de alta calidad", "Búsqueda rápida", "Actualización en tiempo real"],
  },
  {
    icon: Users,
    color: "#38BDF8",
    title: "Gestión de Clientes",
    items: ["Historial de compras", "Datos de contacto", "Seguimiento comercial", "Notas por cliente"],
  },
  {
    icon: ShoppingBag,
    color: "#22C55E",
    title: "Pedidos",
    items: ["Gestión de pedidos online", "Estados de entrega", "Control de ventas", "Historial completo"],
  },
  {
    icon: Bot,
    color: "#A855F7",
    title: "IA Integrada",
    items: ["Responde preguntas frecuentes", "Recomienda productos", "Ayuda a cerrar ventas", "Disponible 24/7"],
  },
];

const PAYMENT_METHODS = [
  { name: "Mercado Pago", desc: "Con o sin tarjeta, en cuotas", active: true },
  { name: "Transferencia", desc: "CBU / CVU / Alias", active: true },
  { name: "Efectivo", desc: "Contra entrega", active: true },
  { name: "Pago al retirar", desc: "En el local", active: true },
];

const USE_CASES = [
  { icon: Utensils, label: "Restaurantes" },
  { icon: ShoppingCart, label: "Kioscos" },
  { icon: Package, label: "Tiendas de ropa" },
  { icon: Wrench, label: "Ferreterías" },
  { icon: Wheat, label: "Dietéticas" },
  { icon: Truck, label: "Distribuidoras" },
  { icon: Lightbulb, label: "Emprendedores" },
];

const WHY_US = [
  { icon: Zap, title: "Implementación rápida", desc: "Estás vendiendo en menos de 24 horas." },
  { icon: Headphones, title: "Soporte personalizado", desc: "Un humano real te ayuda cuando lo necesitás." },
  { icon: RefreshCw, title: "Actualizaciones constantes", desc: "Mejoras continuas sin costo adicional." },
  { icon: MessageCircle, title: "Integración con WhatsApp", desc: "Donde ya están tus clientes." },
  { icon: TrendingUp, title: "Escalable", desc: "Crece con tu negocio sin cambiar de plataforma." },
  { icon: Globe, title: "Tecnología moderna", desc: "IA, analytics y automatización incluidos." },
];

const TESTIMONIALS = [
  { name: "Valentina M.", business: "Ropa deportiva, Córdoba", text: "Antes mandaba fotos por WhatsApp una por una. Ahora comparto el link y mis clientas eligen solas. Increíble." },
  { name: "Lucas P.", business: "Electrónica, Rosario", text: "El asistente de IA responde preguntas cuando yo estoy trabajando. Mis clientes quedan conformes igual." },
  { name: "Daniela R.", business: "Cosmética artesanal, CABA", text: "Pude armar el catálogo en una tarde. Mis ventas crecieron porque la gente puede ver todo el stock disponible." },
];

const FAQS = [
  { q: "¿Necesito saber programar?", a: "No, para nada. Todo se hace desde el panel de control, sin código ni conocimientos técnicos." },
  { q: "¿Puedo empezar gratis?", a: "Sí, tenés 14 días de prueba gratis con todas las funciones. Sin tarjeta de crédito." },
  { q: "¿Cómo cobro mis pedidos?", a: "Los pedidos llegan directo a tu WhatsApp y vos coordinás el pago como ya lo hacés hoy: transferencia, MercadoPago o efectivo." },
  { q: "¿Qué pasa si cancelo?", a: "Tu cuenta e información permanecen almacenadas. Podés reactivar en cualquier momento y retomar donde lo dejaste." },
  { q: "¿Puedo usar mi propio dominio?", a: "En el plan Pro próximamente dispondrás de dominio propio. Por ahora, tu catálogo tiene una URL única de Vektra Tech." },
];

/* ─── Small components ───────────────────────────────────── */

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        className="w-full flex items-center justify-between py-4 text-left text-sm font-medium gap-3 hover:text-primary transition-colors"
        onClick={() => setOpen((o) => !o)}
      >
        {q}
        <ChevronDown className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="text-sm text-muted-foreground pb-4 leading-relaxed">{a}</p>}
    </div>
  );
}

/* ─── Main page ──────────────────────────────────────────── */

export default function Home() {
  const whatsappUrl = "https://wa.me/5491112345678?text=Hola!%20Quiero%20saber%20más%20sobre%20VektraHub.";

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">

      {/* ── Navbar ── */}
      <nav className="border-b border-border sticky top-0 z-30 bg-background/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg vt-gradient-bg flex items-center justify-center vt-glow">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-base">VektraHub</span>
              <span className="text-xs text-muted-foreground ml-1.5">by Vektra Tech</span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#funciones" className="hover:text-foreground transition-colors">Funciones</a>
            <a href="#planes" className="hover:text-foreground transition-colors">Planes</a>
            <a href="#contacto" className="hover:text-foreground transition-colors">Contacto</a>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm" data-testid="link-login">Ingresar</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="vt-gradient-bg border-0 vt-glow" data-testid="link-register">
                Empezar gratis
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 pt-20 pb-20 text-center">
          <Badge className="mb-6 gap-1.5 px-3 py-1 bg-primary/10 text-primary border-primary/20 text-xs font-medium">
            <Zap className="w-3 h-3" /> Plataforma SaaS para negocios argentinos
          </Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            Vendé más y organizá tu negocio con una tienda online{" "}
            <span className="vt-gradient-text">impulsada por IA.</span>
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground mt-6 max-w-2xl mx-auto leading-relaxed">
            Recibí pedidos, automatizá consultas, gestioná clientes y cobrá online desde una única plataforma.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
            <Link href="/register">
              <Button size="lg" className="vt-gradient-bg border-0 vt-glow gap-2 text-base px-6" data-testid="button-hero-cta">
                Solicitar Demo Gratuita <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="gap-2 text-base px-6 border-border hover:border-primary/50" data-testid="button-whatsapp-hero">
                <MessageCircle className="w-4 h-4 text-green-400" />
                Hablar por WhatsApp
              </Button>
            </a>
          </div>

          <p className="text-xs text-muted-foreground mt-4">14 días gratis · Sin tarjeta · Cancelás cuando quieras</p>

          {/* Mock dashboard preview */}
          <div className="mt-14 relative max-w-4xl mx-auto">
            <div className="rounded-xl border border-border bg-card overflow-hidden vt-glow" style={{ boxShadow: "0 0 60px rgba(37,99,235,0.15), 0 20px 60px rgba(0,0,0,0.5)" }}>
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-muted/30">
                <div className="w-2.5 h-2.5 rounded-full bg-destructive/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <div className="flex-1 mx-4 bg-background/50 rounded text-xs text-muted-foreground px-3 py-0.5 text-center">
                  vektrahub.ar/mi-tienda
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3 p-4">
                {[["8", "Productos"], ["41", "Pedidos"], ["222", "Visitas"], ["3.6%", "Conversión"]].map(([val, label]) => (
                  <div key={label} className="bg-background/40 rounded-lg p-3 text-center">
                    <p className="text-lg font-bold text-primary">{val}</p>
                    <p className="text-xs text-muted-foreground">{label}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 pb-4 grid grid-cols-2 gap-2">
                {[
                  ["Cartera de Cuero", "Bolsos", "$ 45.000"],
                  ["Lentes Wayfarer", "Accesorios", "$ 18.500"],
                  ["Collar de Plata", "Joyería", "$ 12.000"],
                  ["Anillo de Oro 18k", "Joyería", "$ 35.000"],
                ].map(([name, cat, price]) => (
                  <div key={name} className="flex items-center justify-between bg-background/30 rounded-lg px-3 py-2">
                    <div>
                      <p className="text-xs font-medium">{name}</p>
                      <p className="text-xs text-muted-foreground">{cat}</p>
                    </div>
                    <span className="text-xs font-bold text-primary">{price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <div className="border-y border-border bg-card/40">
        <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-3 divide-x divide-border text-center">
          {[["+500", "negocios activos"], ["+12k", "pedidos procesados"], ["5 min", "para publicar"]].map(([val, label]) => (
            <div key={label} className="px-4">
              <p className="text-2xl font-black vt-gradient-text">{val}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Problems ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <Badge className="mb-4 bg-destructive/10 text-destructive border-destructive/20 text-xs">Problemas que resolvemos</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold">¿Te suena familiar?</h2>
          <p className="text-muted-foreground mt-2 text-sm max-w-xl mx-auto">
            Estos son los problemas más comunes que tienen los negocios antes de usar VektraHub.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROBLEMS.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="flex gap-3 p-4 rounded-xl border border-border bg-card vt-card-hover">
                <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                  <X className="w-4 h-4 text-destructive" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{p.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="funciones" className="border-y border-border bg-card/20 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs">Funciones principales</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold">Todo lo que tu negocio necesita</h2>
            <p className="text-muted-foreground mt-2 text-sm">En una sola plataforma, sin complicaciones.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="p-5 rounded-xl border border-border bg-card vt-card-hover">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${f.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: f.color }} />
                  </div>
                  <h3 className="font-bold text-sm mb-3">{f.title}</h3>
                  <ul className="space-y-1.5">
                    {f.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Check className="w-3 h-3 text-green-400 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Payment Methods ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <Badge className="mb-4 bg-green-500/10 text-green-400 border-green-500/20 text-xs">Medios de pago</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold">Cobrá como quieras</h2>
          <p className="text-muted-foreground mt-2 text-sm">Integrados desde el primer día, sin configuración.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {PAYMENT_METHODS.map((m) => (
            <div key={m.name} className="p-4 rounded-xl border border-border bg-card text-center vt-card-hover">
              <div className="w-10 h-10 rounded-full vt-gradient-bg mx-auto flex items-center justify-center mb-2">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <p className="font-semibold text-sm">{m.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{m.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <p className="text-xs text-muted-foreground inline-flex items-center gap-1.5 bg-card border border-border rounded-full px-4 py-2">
            <Zap className="w-3 h-3 text-primary" />
            Próximamente: Stripe, MODO y más integraciones.
          </p>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="planes" className="border-y border-border bg-card/20 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs">Planes y precios</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold">Precios claros, sin sorpresas</h2>
            <p className="text-muted-foreground mt-2 text-sm">14 días de prueba gratis en cualquier plan.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Starter */}
            <div className="rounded-xl border border-border bg-card p-6 vt-card-hover" data-testid="card-pricing-starter">
              <div className="mb-1">
                <span className="font-bold text-lg">Starter</span>
              </div>
              <p className="text-xs text-muted-foreground mb-5">Ideal para empezar a vender online</p>
              <div className="mb-6">
                <span className="text-4xl font-black">$25.000</span>
                <span className="text-muted-foreground text-sm ml-1">/ mes</span>
              </div>
              <ul className="space-y-2.5 mb-6">
                {["Catálogo digital", "Gestión básica de pedidos", "WhatsApp integrado", "Soporte básico"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button className="w-full" variant="outline" data-testid="button-plan-starter">
                  Empezar gratis
                </Button>
              </Link>
            </div>

            {/* Pro */}
            <div
              className="rounded-xl border border-primary/40 bg-card p-6 relative vt-card-hover"
              style={{ boxShadow: "0 0 40px rgba(37,99,235,0.2)" }}
              data-testid="card-pricing-pro"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="vt-gradient-bg border-0 text-white text-xs px-3">Recomendado</Badge>
              </div>
              <div className="mb-1 flex items-center gap-2">
                <span className="font-bold text-lg">Pro</span>
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              </div>
              <p className="text-xs text-muted-foreground mb-5">Para negocios que quieren crecer</p>
              <div className="mb-6">
                <span className="text-4xl font-black vt-gradient-text">$49.950</span>
                <span className="text-muted-foreground text-sm ml-1">/ mes</span>
              </div>
              <ul className="space-y-2.5 mb-6">
                {["Todo lo del plan Starter", "IA integrada 24/7", "Gestión avanzada de clientes", "Estadísticas completas", "Sin comisiones", "Soporte prioritario"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-green-400 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/register">
                <Button className="w-full vt-gradient-bg border-0 vt-glow" data-testid="button-plan-pro">
                  Empezar con Pro
                </Button>
              </Link>
            </div>
          </div>

          {/* Subscription disclaimer */}
          <div className="mt-8 max-w-2xl mx-auto">
            <div className="rounded-xl border border-border bg-card/60 p-5 text-center">
              <AlertCircle className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-sm font-semibold mb-1">Sobre la suscripción</p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                La plataforma funciona mediante suscripción mensual. Si el servicio se suspende por falta de pago,
                la cuenta y la información permanecen almacenadas para su posterior reactivación.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Use Cases ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <Badge className="mb-4 bg-cyan-500/10 text-cyan-400 border-cyan-500/20 text-xs">Casos de uso</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold">Ideal para</h2>
          <p className="text-muted-foreground mt-2 text-sm">Funciona para cualquier negocio que venda productos.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {USE_CASES.map((u) => {
            const Icon = u.icon;
            return (
              <div
                key={u.label}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-border bg-card hover:border-primary/40 hover:bg-primary/5 transition-all cursor-default"
              >
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">{u.label}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Why us ── */}
      <section className="border-y border-border bg-card/20 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-10">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20 text-xs">Por qué elegirnos</Badge>
            <h2 className="text-2xl sm:text-3xl font-bold">¿Por qué elegir Vektra Tech?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_US.map((w) => {
              const Icon = w.icon;
              return (
                <div key={w.title} className="flex gap-3 p-4 rounded-xl border border-border bg-card vt-card-hover">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{w.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{w.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold">Lo que dicen nuestros usuarios</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="p-5 rounded-xl border border-border bg-card vt-card-hover">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground mb-4">"{t.text}"</p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.business}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="border-t border-border bg-card/20 py-16">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold">Preguntas frecuentes</h2>
          </div>
          {FAQS.map((faq) => (
            <FaqItem key={faq.q} {...faq} />
          ))}
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative overflow-hidden py-20 border-t border-border">
        <div className="absolute inset-0 vt-gradient-bg opacity-10 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">
            Empezá hoy, <span className="vt-gradient-text">gratis</span>
          </h2>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            Tu catálogo profesional en 5 minutos. Sin compromisos. Sin tarjeta.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/register">
              <Button size="lg" className="vt-gradient-bg border-0 vt-glow gap-2" data-testid="button-final-cta">
                Solicitar Demo Gratuita <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="gap-2 border-border hover:border-green-500/50">
                <MessageCircle className="w-4 h-4 text-green-400" />
                Hablar por WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer id="contacto" className="border-t border-border bg-card/30 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg vt-gradient-bg flex items-center justify-center">
                  <Zap className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <span className="font-bold text-sm">VektraHub</span>
                  <span className="text-xs text-muted-foreground ml-1">by Vektra Tech</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                La plataforma para pequeños negocios que quieren vender más con tecnología real.
              </p>
            </div>
            <div>
              <p className="font-semibold text-sm mb-3">Contacto</p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>
                  <Globe className="w-3 h-3 inline mr-1.5 text-primary" />
                  <a href="https://vektra-tech.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    vektra-tech.com
                  </a>
                </p>
                <p>
                  <MessageCircle className="w-3 h-3 inline mr-1.5 text-green-400" />
                  <a href="https://instagram.com/vektra_tech" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    @vektra_tech
                  </a>
                </p>
                <p>
                  <Zap className="w-3 h-3 inline mr-1.5 text-primary" />
                  <a href="mailto:contacto@vektra-tech.com" className="hover:text-primary transition-colors">
                    contacto@vektra-tech.com
                  </a>
                </p>
              </div>
            </div>
            <div>
              <p className="font-semibold text-sm mb-3">Plataforma</p>
              <div className="space-y-2 text-xs text-muted-foreground">
                <Link href="/register" className="block hover:text-primary transition-colors">Crear cuenta gratis</Link>
                <Link href="/login" className="block hover:text-primary transition-colors">Ingresar al panel</Link>
                <Link href="/catalog-demo" className="block hover:text-primary transition-colors">Ver demo</Link>
              </div>
            </div>
          </div>
          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">© 2025 Vektra Tech. Todos los derechos reservados.</p>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Términos</a>
              <a href="#" className="hover:text-foreground transition-colors">Privacidad</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
