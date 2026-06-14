import { Link } from "wouter";
import { useState } from "react";
import {
  Zap, Package, MessageCircle, BarChart3, ShieldCheck,
  Smartphone, Star, ChevronDown, ArrowRight, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const FEATURES = [
  {
    icon: Package,
    title: "Catálogo profesional",
    desc: "Cargá tus productos con fotos, precios y descripción. Tu catálogo queda listo en minutos.",
  },
  {
    icon: MessageCircle,
    title: "Pedidos por WhatsApp",
    desc: "Cada producto tiene un botón directo a tu WhatsApp. Los clientes te consultan con un click.",
  },
  {
    icon: Zap,
    title: "Asistente de IA",
    desc: "Un chat inteligente que responde preguntas de tus clientes sobre precios, stock y envíos.",
  },
  {
    icon: BarChart3,
    title: "Estadísticas en tiempo real",
    desc: "Sabé cuántas visitas recibís, qué productos miran más y cuándo actualizar el stock.",
  },
  {
    icon: Smartphone,
    title: "100% mobile-first",
    desc: "Tu catálogo se ve perfecto en el celular. La mayoría de tus clientes compran desde ahí.",
  },
  {
    icon: ShieldCheck,
    title: "Sin comisiones",
    desc: "Pagás solo la suscripción mensual. Cada pedido que cerrás es 100% tuyo.",
  },
];

const STEPS = [
  { num: "01", title: "Creá tu cuenta", desc: "Registrate gratis en menos de 2 minutos. No necesitás tarjeta." },
  { num: "02", title: "Cargá tus productos", desc: "Agregá fotos, precios y descripción de cada producto fácilmente." },
  { num: "03", title: "Compartí tu catálogo", desc: "Compartí el link en Instagram, WhatsApp o donde quieras." },
];

const TESTIMONIALS = [
  {
    name: "Valentina M.",
    business: "Ropa deportiva",
    text: "Antes mandaba fotos por WhatsApp una por una. Ahora comparto el link y mis clientas eligen solas. Increíble.",
  },
  {
    name: "Lucas P.",
    business: "Electrónica y accesorios",
    text: "El asistente de IA responde preguntas cuando yo estoy trabajando. Mis clientes quedan conformes igual.",
  },
  {
    name: "Daniela R.",
    business: "Cosmética artesanal",
    text: "Pude armar el catálogo en una tarde. Mis ventas crecieron porque la gente puede ver todo el stock disponible.",
  },
];

const FAQS = [
  { q: "¿Necesito saber programar?", a: "No, para nada. Todo se hace desde el panel de control, sin código ni conocimientos técnicos." },
  { q: "¿Puedo empezar gratis?", a: "Sí, tenés 14 días de prueba gratis con todas las funciones. Sin tarjeta de crédito." },
  { q: "¿Cómo cobro mis pedidos?", a: "Los pedidos llegan directo a tu WhatsApp y vos coordinás el pago como ya lo hacés hoy: transferencia, MercadoPago o efectivo." },
  { q: "¿Puedo usar mi propio dominio?", a: "En el plan Pro próximamente dispondrás de dominio propio. Por ahora, tu catálogo tiene una URL única de VektraHub." },
  { q: "¿Puedo cancelar cuando quiera?", a: "Sí, podés cancelar en cualquier momento sin costo ni penalidad." },
];

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: "$ 2.990",
    period: "/ mes",
    desc: "Para empezar a vender online",
    features: ["Hasta 20 productos", "Catálogo con link propio", "Botón de WhatsApp", "Chat básico", "Soporte por email"],
    cta: "Empezar gratis",
    highlight: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$ 6.990",
    period: "/ mes",
    desc: "Para negocios que quieren crecer",
    features: ["Productos ilimitados", "Catálogo personalizado con tu marca", "Asistente de IA avanzado", "Estadísticas completas", "Sin comisiones", "Soporte prioritario"],
    cta: "Empezar con Pro",
    highlight: true,
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-border">
      <button
        className="w-full flex items-center justify-between py-4 text-left text-sm font-medium gap-3"
        onClick={() => setOpen((o) => !o)}
        data-testid={`faq-${q.slice(0, 20).replace(/[^a-z]/gi, "-").toLowerCase()}`}
      >
        {q}
        <ChevronDown className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="text-sm text-muted-foreground pb-4 leading-relaxed">{a}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="border-b border-border sticky top-0 bg-background/90 backdrop-blur-md z-20">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-semibold">VektraHub</span>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button variant="ghost" size="sm" data-testid="link-login">Ingresar</Button>
            </Link>
            <Link href="/register">
              <Button size="sm" data-testid="link-register">Empezar gratis</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-4 pt-20 pb-16 text-center">
        <Badge variant="secondary" className="mb-5 text-xs font-medium">
          Hecho para negocios argentinos
        </Badge>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
          Tu catálogo online<br />
          <span className="text-primary">en 5 minutos</span>
        </h1>
        <p className="text-lg text-muted-foreground mt-5 max-w-xl mx-auto leading-relaxed">
          Dejá de mandar fotos por WhatsApp una por una. Creá un catálogo profesional que tus clientes pueden ver y comprar solos.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Link href="/register">
            <Button size="lg" className="gap-2" data-testid="button-hero-cta">
              Crear catálogo gratis <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/catalog-demo">
            <Button size="lg" variant="outline" data-testid="button-see-demo">
              Ver demo
            </Button>
          </Link>
        </div>
        <p className="text-xs text-muted-foreground mt-4">14 días gratis · Sin tarjeta · Cancelás cuando quieras</p>
      </section>

      {/* Stats bar */}
      <div className="bg-muted/40 border-y border-border">
        <div className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-3 divide-x divide-border text-center">
          {[["+500", "negocios activos"], ["+12k", "pedidos procesados"], ["5 min", "para publicar"]].map(([val, label]) => (
            <div key={label} className="px-4">
              <p className="text-2xl font-bold">{val}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold">Todo lo que tu negocio necesita</h2>
          <p className="text-muted-foreground mt-2 text-sm">Herramientas pensadas para vendedores reales</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="p-5 rounded-xl border border-border hover:border-primary/40 transition-colors group">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-muted/40 border-y border-border py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold">Cómo funciona</h2>
            <p className="text-muted-foreground mt-2 text-sm">Tres pasos y ya estás vendiendo</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <div key={s.num} className="text-center">
                <div className="text-4xl font-black text-primary/20 mb-3">{s.num}</div>
                <h3 className="font-semibold text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold">Lo que dicen nuestros usuarios</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="p-5 rounded-xl border border-border">
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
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

      {/* Pricing */}
      <section className="bg-muted/40 border-y border-border py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold">Precios claros, sin sorpresas</h2>
            <p className="text-muted-foreground mt-2 text-sm">Los dos primeros meses salen igual de entrada</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto">
            {PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`rounded-xl border p-6 ${plan.highlight ? "border-primary shadow-md bg-background" : "border-border bg-background"}`}
                data-testid={`card-pricing-${plan.id}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-base">{plan.name}</span>
                  {plan.highlight && <Badge className="text-xs">Popular</Badge>}
                </div>
                <p className="text-xs text-muted-foreground mb-4">{plan.desc}</p>
                <div className="mb-5">
                  <span className="text-3xl font-black">{plan.price}</span>
                  <span className="text-sm text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="w-3.5 h-3.5 text-green-500 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/register">
                  <Button className="w-full" variant={plan.highlight ? "default" : "outline"} data-testid={`button-plan-${plan.id}`}>
                    {plan.cta}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-4 py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Preguntas frecuentes</h2>
        </div>
        <div>
          {FAQS.map((faq) => (
            <FaqItem key={faq.q} {...faq} />
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Empezá hoy, gratis</h2>
          <p className="text-primary-foreground/80 text-sm mb-6">
            Tu catálogo profesional en 5 minutos. Sin compromisos.
          </p>
          <Link href="/register">
            <Button
              size="lg"
              variant="secondary"
              className="gap-2"
              data-testid="button-final-cta"
            >
              Crear mi catálogo gratis <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-sm">VektraHub</span>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 VektraHub. Todos los derechos reservados.</p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Términos</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacidad</a>
            <a href="#" className="hover:text-foreground transition-colors">Contacto</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
