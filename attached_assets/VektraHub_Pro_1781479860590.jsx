import { useState, useMemo, useEffect, useRef } from "react";
import {
  LayoutGrid, Package, ShoppingBag, BarChart3, Settings, LogOut,
  Plus, Pencil, Trash2, Search, AlertTriangle, Eye, ArrowRight,
  Check, X, Sparkles, MessageCircle, Globe, Bell, Store,
  ChevronDown, Bot, Send, ShieldCheck, Zap, QrCode, Tag,
  TrendingUp, Users, ArrowUpRight, MoreHorizontal, Filter,
  ChevronRight, Menu, Star, Clock, Layers
} from "lucide-react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────
const T = {
  // Brand
  blue:    "#1A56DB",
  blueMid: "#2563EB",
  blueLight:"#DBEAFE",
  mint:    "#00C896",
  mintDark:"#007A5C",
  // Neutrals
  ink:     "#0B1120",
  ink80:   "#1E2A40",
  ink60:   "#3A4A65",
  ink40:   "#6B7A99",
  ink20:   "#A8B4CC",
  ink10:   "#E4E9F2",
  ink5:    "#F5F7FB",
  white:   "#FFFFFF",
  // Status
  warn:    "#D97706",
  warnBg:  "#FEF3C7",
  success: "#059669",
  successBg:"#D1FAE5",
  danger:  "#DC2626",
  dangerBg:"#FEE2E2",
};

const F = {
  display: "'Sora', 'Outfit', sans-serif",
  body:    "'Inter', system-ui, sans-serif",
  mono:    "'JetBrains Mono', monospace",
};

// ─── DATA ─────────────────────────────────────────────────────────
const seedProducts = [
  { id:1, name:"Mix de frutos secos premium 500g", price:6500, stock:24, minStock:6, sku:"FRS-001", category:"Frutos secos", status:"activo", image:"https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=400&q=80" },
  { id:2, name:"Almendras tostadas 1kg", price:11800, stock:4, minStock:5, sku:"FRS-014", category:"Frutos secos", status:"activo", image:"https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400&q=80" },
  { id:3, name:"Granola artesanal sin TACC 400g", price:4200, stock:15, minStock:5, sku:"GRA-022", category:"Desayuno", status:"activo", image:"https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=400&q=80" },
  { id:4, name:"Aceite de coco orgánico 250ml", price:7900, stock:0, minStock:3, sku:"ACE-005", category:"Aceites", status:"inactivo", image:"https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80" },
  { id:5, name:"Barritas de cereal x6 sin azúcar", price:3300, stock:18, minStock:8, sku:"BAR-009", category:"Snacks", status:"activo", image:"https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80" },
  { id:6, name:"Té verde orgánico x20 saquitos", price:2800, stock:3, minStock:4, sku:"TEV-031", category:"Infusiones", status:"activo", image:"https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?w=400&q=80" },
  { id:7, name:"Pasas de uva sin semilla 1kg", price:5400, stock:9, minStock:4, sku:"FRS-040", category:"Frutos secos", status:"activo", image:"https://images.unsplash.com/photo-1596591868231-05e882694133?w=400&q=80" },
  { id:8, name:"Cacao amargo orgánico 200g", price:4900, stock:11, minStock:4, sku:"CAC-018", category:"Aceites", status:"activo", image:"https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80" },
];

const business = {
  name:"El Poroto Loco",
  logo:"PL",
  description:"Productos naturales y dietética online 🌱 Mayorista y minorista",
  whatsapp:"5491123456789",
  instagram:"@elporotoloco",
  address:"Mayorista · Envíos a todo el país",
  slug:"el-poroto-loco",
};

const currency = (n) =>
  new Intl.NumberFormat("es-AR", { style:"currency", currency:"ARS", maximumFractionDigits:0 }).format(n);

// ─── GLOBAL STYLES ─────────────────────────────────────────────────
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: ${F.body}; color: ${T.ink}; background: ${T.white}; -webkit-font-smoothing: antialiased; }
  button { font-family: ${F.body}; }
  input, textarea, select { font-family: ${F.body}; }
  
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse-ring {
    0%   { transform: scale(1); opacity: .6; }
    100% { transform: scale(1.55); opacity: 0; }
  }
  @keyframes shimmer {
    0%   { background-position: -400px 0; }
    100% { background-position: 400px 0; }
  }
  .anim-fadeup { animation: fadeUp .45s ease both; }
  .anim-fadeup-d1 { animation: fadeUp .45s .08s ease both; }
  .anim-fadeup-d2 { animation: fadeUp .45s .16s ease both; }
  .anim-fadeup-d3 { animation: fadeUp .45s .24s ease both; }

  /* scrollbar */
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${T.ink10}; border-radius: 99px; }
`;

function GlobalStyles() {
  return <style dangerouslySetInnerHTML={{ __html: globalStyles }} />;
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────
function Logo({ size = 28, dark = false }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10 }}>
      <div style={{
        width:size, height:size, borderRadius:size*0.28,
        background:"linear-gradient(135deg, #1A56DB 0%, #00C896 100%)",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:F.display, fontWeight:800, color:"white",
        fontSize:size*0.48, letterSpacing:"-0.02em",
        boxShadow:"0 2px 8px rgba(26,86,219,.35)"
      }}>V</div>
      <span style={{
        fontFamily:F.display, fontWeight:700, fontSize:size*0.6,
        color: dark ? T.white : T.ink,
        letterSpacing:"-0.03em",
      }}>
        Vektra<span style={{ color: T.blue }}>Hub</span>
      </span>
    </div>
  );
}

const Btn = {
  primary: {
    display:"inline-flex", alignItems:"center", gap:8,
    background:`linear-gradient(135deg, ${T.blue}, #1D4FBA)`,
    color:T.white, border:"none", cursor:"pointer",
    fontFamily:F.body, fontWeight:600, fontSize:14,
    padding:"11px 20px", borderRadius:10,
    boxShadow:"0 1px 3px rgba(26,86,219,.25), 0 4px 14px rgba(26,86,219,.18)",
    transition:"all .15s",
    letterSpacing:"-0.01em",
  },
  ghost: {
    display:"inline-flex", alignItems:"center", gap:8,
    background:"transparent", border:"1.5px solid "+T.ink10, cursor:"pointer",
    fontFamily:F.body, fontWeight:600, fontSize:14,
    color:T.ink60, padding:"10px 20px", borderRadius:10,
    transition:"all .15s",
    letterSpacing:"-0.01em",
  },
  mint: {
    display:"inline-flex", alignItems:"center", gap:8,
    background:T.mint, border:"none", cursor:"pointer",
    fontFamily:F.body, fontWeight:700, fontSize:13,
    color:T.mintDark, padding:"10px 18px", borderRadius:10,
    boxShadow:"0 2px 8px rgba(0,200,150,.25)",
    transition:"all .15s",
  },
  danger: {
    display:"inline-flex", alignItems:"center", gap:6,
    background:T.dangerBg, border:"1px solid #FECACA", cursor:"pointer",
    fontFamily:F.body, fontWeight:600, fontSize:13,
    color:T.danger, padding:"7px 12px", borderRadius:8,
  },
};

const Input = {
  base: {
    padding:"11px 14px", borderRadius:10,
    border:"1.5px solid "+T.ink10, fontSize:14,
    fontFamily:F.body, outline:"none",
    width:"100%", boxSizing:"border-box",
    background:T.white, color:T.ink,
    transition:"border-color .15s",
  },
};

function Field({ label, ...props }) {
  return (
    <label style={{ display:"flex", flexDirection:"column", gap:6, fontSize:13, fontWeight:600, color:T.ink60, letterSpacing:"-.01em" }}>
      {label}
      <input {...props} style={{ ...Input.base, ...props.style }} />
    </label>
  );
}

function Badge({ children, color = T.blue, bg = T.blueLight }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:5,
      background:bg, color, fontSize:12, fontWeight:700,
      padding:"4px 10px", borderRadius:99, letterSpacing:"-.01em",
    }}>{children}</span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background:T.white, border:`1px solid ${T.ink10}`,
      borderRadius:16, overflow:"hidden", ...style,
    }}>{children}</div>
  );
}

// ─── LANDING ──────────────────────────────────────────────────────
function Landing({ go }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const benefits = [
    { icon:Bot, title:"Asistente de IA 24/7", text:"Responde precios, stock y recomienda productos automáticamente. Tus clientes siempre tienen a alguien disponible.", accent:T.blue, accentBg:T.blueLight },
    { icon:MessageCircle, title:"Pedidos directo a WhatsApp", text:"Tus clientes eligen el producto y el mensaje se arma solo, con nombre, precio y tu negocio. Cero fricción.", accent:T.mint, accentBg:"#D1FAF0" },
    { icon:Tag, title:"100% de tus ventas, para vos", text:"Pagás un plan mensual fijo. Sin porcentajes por pedido, sin sorpresas. Todo lo que vendés es tuyo.", accent:"#7C3AED", accentBg:"#EDE9FE" },
    { icon:AlertTriangle, title:"Nunca más sin stock", text:"Alertas automáticas cuando un producto está por agotarse. Reponés antes de perder la venta.", accent:T.warn, accentBg:T.warnBg },
  ];

  const steps = [
    { title:"Registrá tu negocio", text:"Nombre, logo, WhatsApp e Instagram. Menos de 2 minutos, sin tarjeta de crédito." },
    { title:"Subí tus productos", text:"Foto, precio, stock y categoría. Lo más complicado es elegir la foto." },
    { title:"Compartí tu link y vendé", text:"Tus clientes exploran, preguntan al asistente y te mandan el pedido directo por WhatsApp." },
  ];

  const faqs = [
    { q:"¿Necesito saber de tecnología?", a:"No. Si sabés subir una foto a Instagram, sabés usar Vektra Hub. Todo está pensado para manejarlo desde el celular." },
    { q:"¿Cómo funciona el asistente de IA?", a:"Está integrado en tu catálogo público. Responde preguntas de tus clientes sobre precios, stock y los guía cuando están listos para pedir." },
    { q:"¿Cómo llegan los pedidos?", a:"Cuando alguien toca \"Pedir por WhatsApp\", se abre WhatsApp con el mensaje ya armado. Vos solo confirmás." },
    { q:"¿Puedo cambiar de plan?", a:"Sí, cuando quieras, sin contratos ni compromisos. Subís, bajás o cancelás en un clic." },
    { q:"¿Mis datos están seguros?", a:"Cada negocio tiene su cuenta totalmente separada. Nadie más puede ver tus productos, pedidos ni estadísticas." },
  ];

  const plans = [
    {
      name:"Starter", price:"12.000", period:"/mes",
      features:["Hasta 50 productos","Catálogo online profesional","Pedidos por WhatsApp","Asistente de IA incluido","Alertas de stock"],
      cta:"Empezar gratis", featured:false,
    },
    {
      name:"Pro", price:"29.000", period:"/mes",
      features:["Productos ilimitados","IA avanzada con contexto","Estadísticas y reportes","Cupones y promociones","Soporte prioritario"],
      cta:"Probar 14 días gratis", featured:true,
    },
  ];

  return (
    <div style={{ fontFamily:F.body, color:T.ink, background:T.white }}>
      <GlobalStyles />

      {/* ── NAV ──────────────────────────────────────────────────── */}
      <nav style={{
        position:"sticky", top:0, zIndex:100,
        background: scrolled ? "rgba(255,255,255,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? `1px solid ${T.ink10}` : "1px solid transparent",
        transition:"all .25s",
      }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"18px 28px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <Logo />
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <button onClick={() => go("login")} style={Btn.ghost}>Iniciar sesión</button>
            <button onClick={() => go("register")} style={Btn.primary}>
              Probar gratis <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section style={{
        background:`linear-gradient(180deg, ${T.ink5} 0%, ${T.white} 100%)`,
        padding:"0 28px",
      }}>
        {/* Decorative grid bg */}
        <div style={{
          position:"relative", maxWidth:1100, margin:"0 auto",
          padding:"72px 0 64px",
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:56, alignItems:"center",
        }}>
          <div className="anim-fadeup">
            <Badge color={T.blue} bg={T.blueLight}>
              <Sparkles size={12} /> IA · WhatsApp · Sin comisiones
            </Badge>

            <h1 style={{
              fontFamily:F.display, fontSize:54, lineHeight:1.06,
              fontWeight:800, letterSpacing:"-0.04em",
              margin:"20px 0 22px", color:T.ink,
            }}>
              Tu catálogo.<br />
              <span style={{
                background:`linear-gradient(135deg, ${T.blue}, ${T.mint})`,
                WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              }}>Un asistente de IA.</span><br />
              Más ventas.
            </h1>

            <p style={{ fontSize:17, lineHeight:1.7, color:T.ink60, maxWidth:460, marginBottom:36 }}>
              Convertí tu negocio en una tienda profesional. El asistente responde precios y stock al instante. Los pedidos llegan ordenados a tu WhatsApp.
            </p>

            <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:40 }}>
              <button onClick={() => go("register")} style={{ ...Btn.primary, padding:"14px 26px", fontSize:15 }}>
                Crear mi catálogo gratis <ArrowRight size={16} />
              </button>
              <button onClick={() => go("catalog")} style={{ ...Btn.ghost, padding:"14px 26px", fontSize:15 }}>
                Ver demo
              </button>
            </div>

            <div style={{ display:"flex", gap:36 }}>
              {[["50+","negocios activos"],["12.000+","pedidos vía WhatsApp"],["4.9 ★","valoración"]].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily:F.display, fontSize:22, fontWeight:800, color:T.ink, letterSpacing:"-0.03em" }}>{num}</div>
                  <div style={{ fontSize:12.5, color:T.ink40, marginTop:2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Phone mockup */}
          <div className="anim-fadeup-d1" style={{ display:"flex", justifyContent:"center", position:"relative" }}>
            {/* Glow */}
            <div style={{
              position:"absolute", width:280, height:280, borderRadius:"50%",
              background:`radial-gradient(circle, rgba(26,86,219,.15) 0%, transparent 70%)`,
              top:"50%", left:"50%", transform:"translate(-50%,-50%)", zIndex:0,
            }} />
            <div style={{
              width:290, borderRadius:36,
              background:T.ink, padding:"16px 12px",
              boxShadow:`0 40px 80px -20px rgba(11,17,32,.5), 0 0 0 1px rgba(255,255,255,.06)`,
              position:"relative", zIndex:1,
            }}>
              {/* Notch */}
              <div style={{ width:90, height:6, background:"#1E2A40", borderRadius:99, margin:"0 auto 14px", opacity:.7 }} />
              <div style={{ background:T.ink5, borderRadius:24, overflow:"hidden" }}>
                <div style={{ background:`linear-gradient(135deg, ${T.blue}, #0EA5E9)`, padding:"20px 16px 28px", color:T.white }}>
                  <div style={{
                    width:42, height:42, borderRadius:12,
                    background:"rgba(255,255,255,.2)", display:"flex",
                    alignItems:"center", justifyContent:"center",
                    fontFamily:F.display, fontWeight:800, fontSize:16, marginBottom:8,
                  }}>{business.logo}</div>
                  <div style={{ fontFamily:F.display, fontWeight:700, fontSize:16 }}>{business.name}</div>
                  <div style={{ fontSize:11.5, opacity:.85, marginTop:2 }}>{business.description}</div>
                </div>
                <div style={{ padding:12, display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                  {seedProducts.slice(0,4).map((p) => (
                    <div key={p.id} style={{ background:T.white, borderRadius:12, overflow:"hidden", border:`1px solid ${T.ink10}` }}>
                      <img src={p.image} alt={p.name} style={{ width:"100%", height:68, objectFit:"cover", display:"block" }} />
                      <div style={{ padding:"8px 8px 10px" }}>
                        <div style={{ fontSize:10.5, fontWeight:600, marginBottom:4, lineHeight:1.2, color:T.ink }}>{p.name}</div>
                        <div style={{ fontSize:11.5, fontWeight:800, color:T.blue, marginBottom:6, fontFamily:F.display }}>{currency(p.price)}</div>
                        <div style={{ background:T.mint, color:T.mintDark, fontSize:9, fontWeight:700, borderRadius:6, padding:"4px 0", textAlign:"center", display:"flex", alignItems:"center", justifyContent:"center", gap:3 }}>
                          <MessageCircle size={9} /> Pedir
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating AI card */}
            <div style={{
              position:"absolute", bottom:-10, right:-40,
              background:T.white, borderRadius:16,
              border:`1px solid ${T.ink10}`, padding:"12px 14px", maxWidth:190,
              boxShadow:"0 16px 40px -8px rgba(11,17,32,.2)",
              zIndex:10,
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:6 }}>
                <div style={{ width:24, height:24, borderRadius:"50%", background:T.blueLight, display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <Bot size={13} color={T.blue} />
                </div>
                <span style={{ fontSize:11, fontWeight:700, color:T.ink60 }}>Asistente IA</span>
                <span style={{ marginLeft:"auto", width:7, height:7, borderRadius:"50%", background:T.mint, flexShrink:0, position:"relative" }}>
                  <span style={{ position:"absolute", inset:0, borderRadius:"50%", background:T.mint, animation:"pulse-ring 1.4s ease infinite" }} />
                </span>
              </div>
              <div style={{ fontSize:12, color:T.ink60, lineHeight:1.45 }}>
                "Sí, quedan 4 unidades de almendras 🙌 ¿Te ayudo a pedirlas?"
              </div>
            </div>

            {/* Orders chip */}
            <div style={{
              position:"absolute", top:16, left:-42,
              background:T.white, borderRadius:12,
              border:`1px solid ${T.ink10}`, padding:"10px 14px",
              boxShadow:"0 8px 24px -4px rgba(11,17,32,.15)",
              zIndex:10, display:"flex", alignItems:"center", gap:10,
            }}>
              <div style={{ width:32, height:32, borderRadius:10, background:T.successBg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <ShoppingBag size={15} color={T.success} />
              </div>
              <div>
                <div style={{ fontFamily:F.display, fontWeight:800, fontSize:16, lineHeight:1 }}>+47</div>
                <div style={{ fontSize:11, color:T.ink40 }}>pedidos este mes</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LOGOS / SOCIAL PROOF ──────────────────────────────────── */}
      <section style={{ borderTop:`1px solid ${T.ink10}`, padding:"28px 28px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", gap:24, flexWrap:"wrap" }}>
          <span style={{ fontSize:13, color:T.ink40, fontWeight:500, whiteSpace:"nowrap" }}>Usado por negocios como</span>
          {["La Herbívora 🌿","Dulce & Co 🍫","FitBox 💪","PetLove 🐾","VerdeMar 🌊"].map((n) => (
            <span key={n} style={{ fontSize:13.5, color:T.ink60, fontWeight:600, letterSpacing:"-.01em" }}>{n}</span>
          ))}
        </div>
      </section>

      {/* ── AI FEATURE HIGHLIGHT ──────────────────────────────────── */}
      <section style={{ padding:"80px 28px", background:T.ink }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:56, alignItems:"center" }}>
          <div>
            <Badge color={T.mint} bg="rgba(0,200,150,.15)">
              <Bot size={12} /> Novedad en IA
            </Badge>
            <h2 style={{ fontFamily:F.display, fontSize:38, fontWeight:800, letterSpacing:"-0.04em", color:T.white, margin:"16px 0 16px", lineHeight:1.1 }}>
              Un equipo de atención al cliente que nunca duerme
            </h2>
            <p style={{ fontSize:15.5, color:T.ink20, lineHeight:1.7, marginBottom:28 }}>
              El asistente conoce cada producto de tu catálogo. Responde preguntas, informa el stock real y cuando el cliente está listo, lo redirige a tu WhatsApp con el pedido ya armado.
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {[
                ["Responde al instante","Precios, stock y recomendaciones en segundos"],
                ["Habla como tu negocio","Personalizable con el tono de tu marca"],
                ["Cierra pedidos en WhatsApp","El mensaje llega con todos los datos"],
              ].map(([t, d]) => (
                <div key={t} style={{ display:"flex", gap:12, alignItems:"flex-start" }}>
                  <div style={{ width:22, height:22, borderRadius:"50%", background:"rgba(0,200,150,.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>
                    <Check size={13} color={T.mint} />
                  </div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:700, color:T.white }}>{t}</div>
                    <div style={{ fontSize:13, color:T.ink40, marginTop:2 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat demo */}
          <div style={{ background:"#141B2D", borderRadius:20, border:"1px solid rgba(255,255,255,.07)", overflow:"hidden" }}>
            <div style={{ padding:"14px 18px", borderBottom:"1px solid rgba(255,255,255,.07)", display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:30, height:30, borderRadius:"50%", background:`linear-gradient(135deg, ${T.blue}, ${T.mint})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <Bot size={16} color={T.white} />
              </div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:T.white }}>Asistente de {business.name}</div>
                <div style={{ fontSize:11, color:T.ink40, display:"flex", alignItems:"center", gap:5 }}>
                  <span style={{ width:6, height:6, borderRadius:"50%", background:T.mint, display:"inline-block" }} />
                  En línea
                </div>
              </div>
            </div>
            <div style={{ padding:18, display:"flex", flexDirection:"column", gap:10, fontSize:13.5 }}>
              {[
                { from:"user", text:"¿Tienen granola sin TACC?" },
                { from:"bot", text:"¡Sí! 🌾 Granola artesanal sin TACC 400g — $4.200. Tenemos 15 unidades en stock. ¿Te armo el pedido por WhatsApp?" },
                { from:"user", text:"Sí, dale!" },
                { from:"bot", text:"Perfecto 🙌 Tocá el botón del producto y te lleva directo a WhatsApp con todo ya armado." },
              ].map((m, i) => (
                <div key={i} style={{
                  alignSelf: m.from === "user" ? "flex-end" : "flex-start",
                  background: m.from === "user" ? T.blue : "rgba(255,255,255,.07)",
                  color: m.from === "user" ? T.white : T.ink20,
                  borderRadius: m.from === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                  padding:"10px 14px", maxWidth:"82%", lineHeight:1.5, fontSize:13.5,
                }}>{m.text}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS ─────────────────────────────────────────────── */}
      <section style={{ padding:"80px 28px", background:T.ink5 }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <h2 style={{ fontFamily:F.display, fontSize:38, fontWeight:800, letterSpacing:"-0.04em", marginBottom:12 }}>
              Todo lo que tu negocio necesita
            </h2>
            <p style={{ fontSize:16, color:T.ink60, maxWidth:520, margin:"0 auto" }}>
              Diseñado para emprendedores que quieren verse profesionales sin gastar horas en tecnología.
            </p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:20 }}>
            {benefits.map((b) => (
              <Card key={b.title} style={{ padding:28 }}>
                <div style={{ width:46, height:46, borderRadius:14, background:b.accentBg, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:18 }}>
                  <b.icon size={22} color={b.accent} />
                </div>
                <h3 style={{ fontFamily:F.display, fontSize:18, fontWeight:700, marginBottom:8, letterSpacing:"-0.02em" }}>{b.title}</h3>
                <p style={{ fontSize:14.5, color:T.ink60, lineHeight:1.65 }}>{b.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────── */}
      <section style={{ padding:"80px 28px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <h2 style={{ fontFamily:F.display, fontSize:38, fontWeight:800, letterSpacing:"-0.04em", marginBottom:12 }}>
              Arrancás en 3 pasos
            </h2>
            <p style={{ fontSize:16, color:T.ink60 }}>Sin setup técnico. Sin ayuda externa.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:40, position:"relative" }}>
            {/* Connector line */}
            <div style={{ position:"absolute", top:28, left:"17%", right:"17%", height:1, background:`linear-gradient(90deg, ${T.ink10}, ${T.blue}, ${T.ink10})`, opacity:.5 }} />
            {steps.map((s, i) => (
              <div key={s.title} style={{ textAlign:"center" }}>
                <div style={{
                  width:56, height:56, borderRadius:"50%",
                  background:`linear-gradient(135deg, ${T.blue}, ${T.mint})`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  margin:"0 auto 20px",
                  boxShadow:`0 4px 16px rgba(26,86,219,.3)`,
                }}>
                  <span style={{ fontFamily:F.display, fontWeight:800, fontSize:20, color:T.white }}>
                    {i + 1}
                  </span>
                </div>
                <h3 style={{ fontFamily:F.display, fontSize:18, fontWeight:700, marginBottom:10, letterSpacing:"-0.02em" }}>{s.title}</h3>
                <p style={{ fontSize:14.5, color:T.ink60, lineHeight:1.65 }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────── */}
      <section style={{ background:T.ink, padding:"80px 28px" }} id="planes">
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:52 }}>
            <h2 style={{ fontFamily:F.display, fontSize:38, fontWeight:800, letterSpacing:"-0.04em", color:T.white, marginBottom:12 }}>
              Planes sin letra chica
            </h2>
            <p style={{ fontSize:16, color:T.ink40 }}>Empezá gratis. Cambiá o cancelá cuando quieras.</p>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2, 1fr)", gap:20, maxWidth:680, margin:"0 auto" }}>
            {plans.map((p) => (
              <div key={p.name} style={{
                background: p.featured ? `linear-gradient(160deg, #162040, #0F1830)` : "#141B2D",
                border: p.featured ? `2px solid ${T.mint}` : `1px solid rgba(255,255,255,.08)`,
                borderRadius:24, padding:32, position:"relative",
                boxShadow: p.featured ? `0 0 40px rgba(0,200,150,.12)` : "none",
              }}>
                {p.featured && (
                  <div style={{
                    position:"absolute", top:-14, left:"50%", transform:"translateX(-50%)",
                    background:T.mint, color:T.mintDark,
                    fontSize:11.5, fontWeight:800, padding:"5px 16px", borderRadius:99,
                    letterSpacing:".02em", textTransform:"uppercase",
                  }}>Más elegido</div>
                )}
                <div style={{ fontFamily:F.display, fontSize:18, fontWeight:700, color:T.white, marginBottom:4 }}>{p.name}</div>
                <div style={{ display:"flex", alignItems:"baseline", gap:4, marginBottom:24 }}>
                  <span style={{ fontFamily:F.display, fontSize:40, fontWeight:800, color:T.white, letterSpacing:"-0.04em" }}>${p.price}</span>
                  <span style={{ color:T.ink40, fontSize:14 }}>{p.period}</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:28 }}>
                  {p.features.map((f) => (
                    <div key={f} style={{ display:"flex", alignItems:"center", gap:10, fontSize:14, color:T.ink20 }}>
                      <div style={{ width:20, height:20, borderRadius:"50%", background:"rgba(0,200,150,.15)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                        <Check size={12} color={T.mint} />
                      </div>
                      {f}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => go("register")}
                  style={{
                    width:"100%", padding:"13px 0", borderRadius:12, border:"none", cursor:"pointer",
                    fontFamily:F.body, fontWeight:700, fontSize:14.5, letterSpacing:"-.01em",
                    background: p.featured ? T.mint : "rgba(255,255,255,.08)",
                    color: p.featured ? T.mintDark : T.white,
                    transition:"all .15s",
                  }}>{p.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section style={{ padding:"80px 28px" }}>
        <div style={{ maxWidth:680, margin:"0 auto" }}>
          <h2 style={{ fontFamily:F.display, fontSize:34, fontWeight:800, textAlign:"center", marginBottom:44, letterSpacing:"-0.04em" }}>
            Preguntas frecuentes
          </h2>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {faqs.map((f, i) => (
              <div key={f.q} style={{ border:`1.5px solid ${openFaq === i ? T.blue : T.ink10}`, borderRadius:14, overflow:"hidden", transition:"border-color .2s" }}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{
                    width:"100%", textAlign:"left", padding:"18px 22px",
                    background:T.white, border:"none", cursor:"pointer",
                    display:"flex", justifyContent:"space-between", alignItems:"center",
                    fontFamily:F.body, fontSize:15, fontWeight:600, color:T.ink,
                    gap:12,
                  }}
                >
                  {f.q}
                  <ChevronDown size={18} color={T.ink40} style={{ transform: openFaq === i ? "rotate(180deg)" : "none", transition:"transform .2s", flexShrink:0 }} />
                </button>
                {openFaq === i && (
                  <div style={{ padding:"0 22px 18px", fontSize:14.5, color:T.ink60, lineHeight:1.65 }}>{f.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────────────────── */}
      <section style={{ padding:"80px 28px", background:T.ink5, textAlign:"center" }}>
        <div style={{ maxWidth:600, margin:"0 auto" }}>
          <h2 style={{ fontFamily:F.display, fontSize:36, fontWeight:800, letterSpacing:"-0.04em", marginBottom:16 }}>
            Tu catálogo profesional, listo en 5 minutos
          </h2>
          <p style={{ fontSize:16, color:T.ink60, marginBottom:32, lineHeight:1.6 }}>
            Sin tarjeta de crédito. Sin contratos. Solo tu negocio creciendo.
          </p>
          <button onClick={() => go("register")} style={{ ...Btn.primary, padding:"15px 32px", fontSize:16, boxShadow:"0 4px 20px rgba(26,86,219,.3)" }}>
            Crear mi catálogo gratis <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────── */}
      <footer style={{ borderTop:`1px solid ${T.ink10}`, padding:"32px 28px" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
          <Logo />
          <span style={{ fontSize:13, color:T.ink40 }}>© 2026 Vektra Hub. Todos los derechos reservados.</span>
          <div style={{ display:"flex", gap:20, fontSize:13, color:T.ink40 }}>
            <span style={{ cursor:"pointer" }}>Términos</span>
            <span style={{ cursor:"pointer" }}>Privacidad</span>
            <span style={{ cursor:"pointer" }}>Contacto</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────
function AuthScreen({ mode, go }) {
  const isLogin   = mode === "login";
  const isRecover = mode === "recover";

  return (
    <div style={{ minHeight:600, display:"flex", fontFamily:F.body, background:T.ink5 }}>
      <GlobalStyles />
      {/* Left panel */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", justifyContent:"center", padding:"48px 56px", maxWidth:480, background:T.white, boxShadow:"2px 0 24px rgba(11,17,32,.06)" }}>
        <div onClick={() => go("landing")} style={{ cursor:"pointer", marginBottom:40 }}>
          <Logo />
        </div>

        {isRecover ? (
          <>
            <h1 style={{ fontFamily:F.display, fontSize:28, fontWeight:800, letterSpacing:"-0.03em", marginBottom:6 }}>Recuperar contraseña</h1>
            <p style={{ color:T.ink60, fontSize:14.5, marginBottom:28, lineHeight:1.6 }}>Te enviamos un link para restablecerla.</p>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <Field label="Email" placeholder="tu@email.com" type="email" />
              <button style={{ ...Btn.primary, justifyContent:"center", padding:"13px 0", fontSize:15, width:"100%" }}>Enviar link</button>
            </div>
            <p style={{ marginTop:24, fontSize:14, textAlign:"center" }}>
              <span style={{ color:T.blue, cursor:"pointer", fontWeight:600 }} onClick={() => go("login")}>← Volver a iniciar sesión</span>
            </p>
          </>
        ) : (
          <>
            <h1 style={{ fontFamily:F.display, fontSize:28, fontWeight:800, letterSpacing:"-0.03em", marginBottom:6 }}>
              {isLogin ? "Bienvenido de nuevo" : "Creá tu cuenta gratis"}
            </h1>
            <p style={{ color:T.ink60, fontSize:14.5, marginBottom:28, lineHeight:1.6 }}>
              {isLogin ? "Ingresá a tu panel para gestionar tu catálogo." : "Empezá a vender online en menos de 5 minutos."}
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {!isLogin && <Field label="Nombre del negocio" placeholder="Ej: El Poroto Loco" />}
              <Field label="Email" placeholder="tu@email.com" type="email" />
              <Field label="Contraseña" placeholder="••••••••" type="password" />
              {isLogin && (
                <div style={{ textAlign:"right", fontSize:13 }}>
                  <span style={{ color:T.blue, cursor:"pointer", fontWeight:600 }} onClick={() => go("recover")}>¿Olvidaste tu contraseña?</span>
                </div>
              )}
              <button onClick={() => go("dashboard")} style={{ ...Btn.primary, justifyContent:"center", padding:"14px 0", fontSize:15, width:"100%", marginTop:4 }}>
                {isLogin ? "Iniciar sesión" : "Crear cuenta"}
              </button>
            </div>
            <div style={{ margin:"28px 0", display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ flex:1, height:1, background:T.ink10 }} />
              <span style={{ fontSize:13, color:T.ink40 }}>o</span>
              <div style={{ flex:1, height:1, background:T.ink10 }} />
            </div>
            <p style={{ fontSize:14, textAlign:"center", color:T.ink60 }}>
              {isLogin ? "¿No tenés cuenta? " : "¿Ya tenés cuenta? "}
              <span style={{ color:T.blue, cursor:"pointer", fontWeight:700 }} onClick={() => go(isLogin ? "register" : "login")}>
                {isLogin ? "Registrate gratis" : "Iniciá sesión"}
              </span>
            </p>
          </>
        )}
      </div>

      {/* Right panel */}
      <div style={{ flex:1, background:`linear-gradient(145deg, ${T.ink} 0%, #0B2040 100%)`, display:"flex", alignItems:"center", justifyContent:"center", padding:56, position:"relative", overflow:"hidden" }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute", width:400, height:400, borderRadius:"50%", background:`radial-gradient(circle, rgba(26,86,219,.2) 0%, transparent 70%)`, top:-100, right:-100 }} />
        <div style={{ position:"absolute", width:300, height:300, borderRadius:"50%", background:`radial-gradient(circle, rgba(0,200,150,.12) 0%, transparent 70%)`, bottom:-80, left:-60 }} />
        <div style={{ maxWidth:360, textAlign:"center", position:"relative", zIndex:1 }}>
          <div style={{ width:64, height:64, borderRadius:20, background:`linear-gradient(135deg, ${T.blue}, ${T.mint})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", boxShadow:"0 8px 24px rgba(26,86,219,.4)" }}>
            <Store size={30} color={T.white} />
          </div>
          <h2 style={{ fontFamily:F.display, fontSize:26, fontWeight:800, color:T.white, marginBottom:12, letterSpacing:"-0.03em" }}>
            Tu negocio, siempre listo para vender
          </h2>
          <p style={{ fontSize:15, color:T.ink40, lineHeight:1.7 }}>
            Catálogo profesional, pedidos por WhatsApp y control de stock. Todo en un solo lugar.
          </p>
          <div style={{ display:"flex", justifyContent:"center", gap:16, marginTop:32 }}>
            {[["50+","negocios"],["12k+","pedidos"],["4.9★","rating"]].map(([v,l]) => (
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:F.display, fontWeight:800, fontSize:20, color:T.white }}>{v}</div>
                <div style={{ fontSize:12, color:T.ink40 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD SHELL ──────────────────────────────────────────────
function DashboardShell({ active, setActive, go, children }) {
  const navItems = [
    { id:"dashboard", label:"Panel",         icon:LayoutGrid },
    { id:"products",  label:"Productos",     icon:Package },
    { id:"catalog",   label:"Mi catálogo",   icon:ShoppingBag },
    { id:"stats",     label:"Estadísticas",  icon:BarChart3 },
    { id:"settings",  label:"Configuración", icon:Settings },
  ];

  return (
    <div style={{ display:"flex", minHeight:640, fontFamily:F.body, background:T.ink5 }}>
      <GlobalStyles />
      {/* SIDEBAR */}
      <aside style={{
        width:220, background:T.ink, color:T.white,
        padding:"24px 14px", display:"flex", flexDirection:"column",
        boxShadow:"2px 0 20px rgba(0,0,0,.12)",
      }}>
        <div style={{ padding:"0 8px", marginBottom:36 }}>
          <Logo size={26} dark />
        </div>
        <nav style={{ display:"flex", flexDirection:"column", gap:3, flex:1 }}>
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActive(item.id)}
                style={{
                  display:"flex", alignItems:"center", gap:11,
                  padding:"10px 12px", borderRadius:10,
                  border:"none", cursor:"pointer",
                  fontFamily:F.body, fontSize:13.5, fontWeight:600,
                  textAlign:"left", letterSpacing:"-.01em",
                  background: isActive ? "rgba(26,86,219,.22)" : "transparent",
                  color: isActive ? "#93C5FD" : T.ink40,
                  transition:"all .12s",
                }}
              >
                <item.icon size={17} />
                {item.label}
                {isActive && <ChevronRight size={13} style={{ marginLeft:"auto", opacity:.5 }} />}
              </button>
            );
          })}
        </nav>

        {/* User chip */}
        <div style={{ borderTop:"1px solid rgba(255,255,255,.07)", paddingTop:16, marginBottom:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 12px", marginBottom:4 }}>
            <div style={{ width:32, height:32, borderRadius:10, background:`linear-gradient(135deg, ${T.blue}, ${T.mint})`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:F.display, fontWeight:800, fontSize:12, color:T.white }}>{business.logo}</div>
            <div style={{ flex:1, minWidth:0 }}>
              <div style={{ fontSize:13, fontWeight:700, color:T.white, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{business.name}</div>
              <div style={{ fontSize:11, color:T.ink40 }}>Plan Pro</div>
            </div>
          </div>
          <button onClick={() => go("landing")} style={{
            display:"flex", alignItems:"center", gap:10, padding:"9px 12px", borderRadius:10, border:"none",
            cursor:"pointer", background:"transparent", color:T.ink40, fontFamily:F.body, fontSize:13, fontWeight:600, width:"100%",
          }}>
            <LogOut size={15} /> Cerrar sesión
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Header */}
        <header style={{ background:T.white, borderBottom:`1px solid ${T.ink10}`, padding:"0 32px", height:60, display:"flex", justifyContent:"space-between", alignItems:"center", flexShrink:0 }}>
          <div>
            <span style={{ fontFamily:F.display, fontWeight:700, fontSize:17, letterSpacing:"-.02em" }}>{business.name}</span>
            <span style={{ fontSize:12, color:T.ink40, marginLeft:10 }}>vektrahub.com/tienda/{business.slug}</span>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            <button style={{ background:"none", border:"none", cursor:"pointer", display:"flex", padding:8, borderRadius:8, color:T.ink60 }}><Bell size={17} /></button>
            <div style={{ width:34, height:34, borderRadius:10, background:T.blueLight, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:F.display, fontWeight:800, color:T.blue, fontSize:13 }}>{business.logo}</div>
          </div>
        </header>
        <main style={{ padding:28, flex:1, overflow:"auto" }}>{children}</main>
      </div>
    </div>
  );
}

// ─── DASHBOARD PANEL ──────────────────────────────────────────────
function DashboardPanel({ products, setActive }) {
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.stock <= p.minStock);

  const stats = [
    { label:"Productos",       value:totalProducts, icon:Package,      color:T.blue,    bg:T.blueLight,   change:"+2 este mes" },
    { label:"Stock bajo",      value:lowStock.length, icon:AlertTriangle, color:T.warn,  bg:T.warnBg,      change:"Revisar" },
    { label:"Visitas (mes)",   value:"1.284",       icon:Eye,           color:"#7C3AED", bg:"#EDE9FE",     change:"+18% vs mes ant." },
    { label:"Pedidos (mes)",   value:"47",          icon:ShoppingBag,  color:T.success, bg:T.successBg,   change:"+5% vs mes ant." },
  ];

  const recent = [...products].slice(-4).reverse();

  return (
    <div className="anim-fadeup">
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontFamily:F.display, fontSize:24, fontWeight:800, letterSpacing:"-0.03em", marginBottom:4 }}>
          Hola, {business.name} 👋
        </h1>
        <p style={{ color:T.ink60, fontSize:14 }}>Así está tu negocio hoy.</p>
      </div>

      {/* Stats grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:14, marginBottom:24 }}>
        {stats.map((s) => (
          <Card key={s.label} style={{ padding:20 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
              <div style={{ width:38, height:38, borderRadius:10, background:s.bg, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <s.icon size={18} color={s.color} />
              </div>
              <span style={{ fontSize:11.5, color:T.ink40 }}>↑</span>
            </div>
            <div style={{ fontFamily:F.display, fontSize:26, fontWeight:800, letterSpacing:"-0.03em" }}>{s.value}</div>
            <div style={{ fontSize:12.5, color:T.ink40, marginTop:2 }}>{s.label}</div>
            <div style={{ fontSize:12, color:s.color, marginTop:6, fontWeight:600 }}>{s.change}</div>
          </Card>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr", gap:16 }}>
        {/* Recent products */}
        <Card>
          <div style={{ padding:"18px 22px", borderBottom:`1px solid ${T.ink10}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <h3 style={{ fontFamily:F.display, fontSize:15, fontWeight:700, letterSpacing:"-.02em" }}>Productos recientes</h3>
            <button onClick={() => setActive("products")} style={{ ...Btn.ghost, padding:"6px 12px", fontSize:12.5, gap:5 }}>
              Ver todos <ArrowRight size={12} />
            </button>
          </div>
          <div style={{ padding:"0 22px" }}>
            {recent.map((p, i) => (
              <div key={p.id} style={{
                display:"flex", alignItems:"center", gap:14,
                padding:"14px 0",
                borderBottom: i < recent.length-1 ? `1px solid ${T.ink10}` : "none",
              }}>
                <img src={p.image} alt={p.name} style={{ width:42, height:42, borderRadius:10, objectFit:"cover", flexShrink:0 }} />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, fontSize:13.5, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{p.name}</div>
                  <div style={{ fontSize:12, color:T.ink40, marginTop:2 }}>{p.category} · {p.sku}</div>
                </div>
                <div>
                  <div style={{ fontFamily:F.display, fontWeight:800, fontSize:14, color:T.ink, textAlign:"right" }}>{currency(p.price)}</div>
                  <div style={{ fontSize:11.5, color: p.stock <= p.minStock ? T.warn : T.ink40, textAlign:"right", marginTop:2, fontWeight: p.stock <= p.minStock ? 700 : 400 }}>
                    {p.stock} un.
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Low stock */}
        <Card>
          <div style={{ padding:"18px 22px", borderBottom:`1px solid ${T.ink10}` }}>
            <h3 style={{ fontFamily:F.display, fontSize:15, fontWeight:700, letterSpacing:"-.02em" }}>Alertas de stock</h3>
          </div>
          <div style={{ padding:"14px 18px", display:"flex", flexDirection:"column", gap:10 }}>
            {lowStock.length === 0 ? (
              <div style={{ textAlign:"center", padding:"24px 0", color:T.ink40 }}>
                <Check size={28} color={T.success} style={{ display:"block", margin:"0 auto 10px" }} />
                <div style={{ fontSize:14, fontWeight:600, color:T.success }}>Todo en orden</div>
                <div style={{ fontSize:12.5, marginTop:4 }}>Tu stock está bien abastecido 🎉</div>
              </div>
            ) : lowStock.map((p) => (
              <div key={p.id} style={{
                display:"flex", alignItems:"center", gap:10,
                background: p.stock === 0 ? T.dangerBg : T.warnBg,
                borderRadius:10, padding:"10px 12px",
                border: `1px solid ${p.stock === 0 ? "#FECACA" : "#FDE68A"}`,
              }}>
                <AlertTriangle size={15} color={ p.stock === 0 ? T.danger : T.warn } />
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:700, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{p.name}</div>
                  <div style={{ fontSize:11.5, color: p.stock === 0 ? T.danger : "#92400E", marginTop:2 }}>
                    {p.stock === 0 ? "Sin stock" : `Solo quedan ${p.stock} unidades`}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── PRODUCTS PANEL ───────────────────────────────────────────────
function ProductsPanel({ products, setProducts }) {
  const [search, setSearch]     = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing]   = useState(null);
  const emptyForm = { name:"", price:"", stock:"", minStock:"3", sku:"", category:"", status:"activo", image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" };
  const [form, setForm] = useState(emptyForm);

  const filtered = useMemo(
    () => products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase())),
    [products, search]
  );

  const openNew  = () => { setEditing(null); setForm(emptyForm); setShowForm(true); };
  const openEdit = (p) => { setEditing(p.id); setForm(p); setShowForm(true); };

  const handleSave = () => {
    if (editing) {
      setProducts(products.map((p) => p.id === editing ? { ...form, id:editing, price:Number(form.price), stock:Number(form.stock), minStock:Number(form.minStock) } : p));
    } else {
      setProducts([...products, { ...form, id:Date.now(), price:Number(form.price), stock:Number(form.stock), minStock:Number(form.minStock) }]);
    }
    setShowForm(false);
  };

  const handleDelete = (id) => setProducts(products.filter((p) => p.id !== id));

  return (
    <div className="anim-fadeup">
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
        <div>
          <h1 style={{ fontFamily:F.display, fontSize:24, fontWeight:800, letterSpacing:"-0.03em", marginBottom:3 }}>Productos</h1>
          <p style={{ color:T.ink60, fontSize:13.5 }}>{products.length} productos en tu catálogo</p>
        </div>
        <button onClick={openNew} style={{ ...Btn.primary, padding:"10px 18px" }}>
          <Plus size={16} /> Nuevo producto
        </button>
      </div>

      <div style={{ position:"relative", marginBottom:16, maxWidth:300 }}>
        <Search size={15} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:T.ink40, pointerEvents:"none" }} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar producto..."
          style={{ ...Input.base, paddingLeft:38 }}
        />
      </div>

      <Card>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13.5 }}>
          <thead>
            <tr style={{ background:T.ink5 }}>
              {["Producto","SKU","Categoría","Precio","Stock","Estado",""].map((h) => (
                <th key={h} style={{ padding:"11px 16px", textAlign:"left", fontSize:11.5, fontWeight:700, color:T.ink60, textTransform:"uppercase", letterSpacing:".06em", whiteSpace:"nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, idx) => (
              <tr key={p.id} style={{ borderTop:`1px solid ${T.ink10}`, background: idx % 2 === 0 ? T.white : T.ink5 }}>
                <td style={{ padding:"12px 16px" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:11 }}>
                    <img src={p.image} alt={p.name} style={{ width:38, height:38, borderRadius:9, objectFit:"cover", flexShrink:0 }} />
                    <span style={{ fontWeight:600, fontSize:13.5 }}>{p.name}</span>
                  </div>
                </td>
                <td style={{ padding:"12px 16px", color:T.ink40, fontFamily:"monospace", fontSize:12 }}>{p.sku}</td>
                <td style={{ padding:"12px 16px" }}>
                  <Badge color={T.ink60} bg={T.ink10}>{p.category}</Badge>
                </td>
                <td style={{ padding:"12px 16px", fontFamily:F.display, fontWeight:800, fontSize:14 }}>{currency(p.price)}</td>
                <td style={{ padding:"12px 16px" }}>
                  <span style={{
                    fontSize:13.5, fontWeight:700,
                    color: p.stock === 0 ? T.danger : p.stock <= p.minStock ? T.warn : T.success,
                  }}>
                    {p.stock}
                    {p.stock <= p.minStock && p.stock > 0 && " ⚠"}
                    {p.stock === 0 && " ✗"}
                  </span>
                </td>
                <td style={{ padding:"12px 16px" }}>
                  <Badge
                    color={ p.status === "activo" ? T.success : T.ink60 }
                    bg={ p.status === "activo" ? T.successBg : T.ink10 }
                  >
                    {p.status === "activo" ? "● Activo" : "○ Inactivo"}
                  </Badge>
                </td>
                <td style={{ padding:"12px 16px" }}>
                  <div style={{ display:"flex", gap:6 }}>
                    <button onClick={() => openEdit(p)} style={{
                      width:30, height:30, borderRadius:8, border:`1px solid ${T.ink10}`,
                      background:T.white, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:T.ink60,
                    }}><Pencil size={13} /></button>
                    <button onClick={() => handleDelete(p.id)} style={{
                      width:30, height:30, borderRadius:8, border:`1px solid #FECACA`,
                      background:T.dangerBg, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:T.danger,
                    }}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"40px 0", color:T.ink40 }}>
            <Search size={28} style={{ display:"block", margin:"0 auto 10px", opacity:.4 }} />
            <div style={{ fontSize:14, fontWeight:600 }}>No se encontraron productos</div>
          </div>
        )}
      </Card>

      {/* MODAL */}
      {showForm && (
        <div style={{ position:"fixed", inset:0, background:"rgba(11,17,32,.55)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:200, backdropFilter:"blur(4px)" }} onClick={() => setShowForm(false)}>
          <div onClick={(e) => e.stopPropagation()} style={{ background:T.white, borderRadius:20, padding:32, width:460, display:"flex", flexDirection:"column", gap:16, maxHeight:"90vh", overflow:"auto", boxShadow:"0 40px 80px rgba(11,17,32,.3)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <h3 style={{ fontFamily:F.display, fontSize:20, fontWeight:800, letterSpacing:"-0.03em" }}>{editing ? "Editar producto" : "Nuevo producto"}</h3>
              <button onClick={() => setShowForm(false)} style={{ background:"none", border:"none", cursor:"pointer", color:T.ink60, display:"flex" }}><X size={18} /></button>
            </div>
            <Field label="Nombre del producto" value={form.name} onChange={(e) => setForm({ ...form, name:e.target.value })} required placeholder="Ej: Granola artesanal 400g" />
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <Field label="Precio (ARS)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price:e.target.value })} required />
              <Field label="SKU" value={form.sku} onChange={(e) => setForm({ ...form, sku:e.target.value })} required />
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
              <Field label="Stock actual" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock:e.target.value })} required />
              <Field label="Stock mínimo" type="number" value={form.minStock} onChange={(e) => setForm({ ...form, minStock:e.target.value })} required />
            </div>
            <Field label="Categoría" value={form.category} onChange={(e) => setForm({ ...form, category:e.target.value })} required />
            <label style={{ display:"flex", flexDirection:"column", gap:6, fontSize:13, fontWeight:600, color:T.ink60 }}>
              Estado
              <select value={form.status} onChange={(e) => setForm({ ...form, status:e.target.value })} style={{ ...Input.base }}>
                <option value="activo">Activo</option>
                <option value="inactivo">Inactivo</option>
              </select>
            </label>
            <Field label="URL de imagen" value={form.image} onChange={(e) => setForm({ ...form, image:e.target.value })} />
            <button onClick={handleSave} style={{ ...Btn.primary, justifyContent:"center", padding:"13px 0", fontSize:15, width:"100%", marginTop:4 }}>
              {editing ? "Guardar cambios" : "Agregar producto"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── STATS PANEL ──────────────────────────────────────────────────
function StatsPanel({ products }) {
  const byCategory = useMemo(() => {
    const map = {};
    products.forEach((p) => { map[p.category] = (map[p.category] || 0) + 1; });
    return Object.entries(map).sort(([,a],[,b]) => b-a);
  }, [products]);
  const maxVal = Math.max(...byCategory.map(([,v]) => v), 1);

  const kpis = [
    { label:"Visitas esta semana",  value:"312", change:"+18%", up:true },
    { label:"Pedidos esta semana",  value:"9",   change:"+5%",  up:true },
    { label:"Conversión estimada",  value:"2.9%", change:"+0.4%", up:true },
    { label:"Ticket promedio",      value:currency(7600), change:"+$320", up:true },
  ];

  return (
    <div className="anim-fadeup">
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontFamily:F.display, fontSize:24, fontWeight:800, letterSpacing:"-0.03em", marginBottom:3 }}>Estadísticas</h1>
        <p style={{ color:T.ink60, fontSize:13.5 }}>Disponible en el plan Pro.</p>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:14, marginBottom:20 }}>
        {kpis.map((k) => (
          <Card key={k.label} style={{ padding:20 }}>
            <div style={{ fontSize:12.5, color:T.ink40, marginBottom:10 }}>{k.label}</div>
            <div style={{ fontFamily:F.display, fontSize:24, fontWeight:800, letterSpacing:"-0.03em" }}>{k.value}</div>
            <div style={{ fontSize:12, color:T.success, fontWeight:700, marginTop:6, display:"flex", alignItems:"center", gap:4 }}>
              <TrendingUp size={12} /> {k.change} vs. semana pasada
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div style={{ padding:"20px 24px", borderBottom:`1px solid ${T.ink10}` }}>
          <h3 style={{ fontFamily:F.display, fontSize:15, fontWeight:700 }}>Productos por categoría</h3>
        </div>
        <div style={{ padding:"20px 24px", display:"flex", flexDirection:"column", gap:16 }}>
          {byCategory.map(([cat, count]) => (
            <div key={cat}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13.5, marginBottom:8 }}>
                <span style={{ fontWeight:600 }}>{cat}</span>
                <span style={{ color:T.ink40, fontWeight:600 }}>{count} {count === 1 ? "producto" : "productos"}</span>
              </div>
              <div style={{ height:7, background:T.ink5, borderRadius:99, overflow:"hidden" }}>
                <div style={{
                  height:7, width:`${(count / maxVal) * 100}%`,
                  background:`linear-gradient(90deg, ${T.blue}, ${T.mint})`,
                  borderRadius:99, transition:"width .6s ease",
                }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// ─── SETTINGS PANEL ───────────────────────────────────────────────
function SettingsPanel() {
  return (
    <div className="anim-fadeup">
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontFamily:F.display, fontSize:24, fontWeight:800, letterSpacing:"-0.03em", marginBottom:3 }}>Configuración</h1>
        <p style={{ color:T.ink60, fontSize:13.5 }}>Información de tu negocio.</p>
      </div>
      <Card style={{ padding:28, maxWidth:500 }}>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <Field label="Nombre del negocio" defaultValue={business.name} />
          <Field label="Descripción" defaultValue={business.description} />
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <Field label="WhatsApp" defaultValue={business.whatsapp} />
            <Field label="Instagram" defaultValue={business.instagram} />
          </div>
          <Field label="Dirección (opcional)" defaultValue={business.address} />
          <div style={{ borderTop:`1px solid ${T.ink10}`, paddingTop:16, marginTop:4 }}>
            <button style={{ ...Btn.primary, justifyContent:"center", padding:"13px 0", width:"100%", fontSize:15 }}>
              <Check size={16} /> Guardar cambios
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// ─── PUBLIC CATALOG ───────────────────────────────────────────────
function PublicCatalog({ products, go, embedded }) {
  const active = products.filter((p) => p.status === "activo");
  const categories = ["Todos", ...new Set(active.map((p) => p.category))];
  const [cat, setCat] = useState("Todos");
  const filtered = cat === "Todos" ? active : active.filter((p) => p.category === cat);

  const handleOrder = (p) => {
    const msg = `Hola! Quiero pedir: ${p.name} - ${currency(p.price)} - ${business.name}`;
    window.open(`https://wa.me/${business.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div style={{ fontFamily:F.body, background:T.ink5, minHeight: embedded ? "auto" : 600 }}>
      <GlobalStyles />
      {!embedded && (
        <div style={{ background:T.white, borderBottom:`1px solid ${T.ink10}`, padding:"14px 24px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span onClick={() => go("landing")} style={{ cursor:"pointer" }}><Logo size={22} /></span>
          <span style={{ fontSize:12.5, color:T.ink40 }}>vektrahub.com/tienda/{business.slug}</span>
        </div>
      )}

      {/* Store header */}
      <div style={{ background:`linear-gradient(135deg, ${T.blue} 0%, #0EA5E9 100%)`, color:T.white, padding:"36px 24px" }}>
        <div style={{ maxWidth:840, margin:"0 auto", display:"flex", alignItems:"center", gap:20 }}>
          <div style={{ width:60, height:60, borderRadius:18, background:"rgba(255,255,255,.2)", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:F.display, fontWeight:800, fontSize:22 }}>{business.logo}</div>
          <div>
            <h1 style={{ fontFamily:F.display, fontSize:24, fontWeight:800, letterSpacing:"-0.03em" }}>{business.name}</h1>
            <p style={{ margin:"4px 0 0", fontSize:13.5, opacity:.9 }}>{business.description}</p>
            <div style={{ display:"flex", gap:16, marginTop:8, fontSize:12.5, opacity:.9 }}>
              <span>{business.instagram}</span>
              <span>·</span>
              <span>{business.address}</span>
            </div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:8, background:"rgba(255,255,255,.15)", padding:"8px 14px", borderRadius:99, fontSize:12.5, fontWeight:700 }}>
            <Bot size={14} /> Asistente IA disponible
          </div>
        </div>
      </div>

      <div style={{ maxWidth:840, margin:"0 auto", padding:"28px 24px" }}>
        {/* Category filter */}
        <div style={{ display:"flex", gap:8, marginBottom:24, flexWrap:"wrap" }}>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                padding:"7px 16px", borderRadius:99, border:"none", cursor:"pointer",
                fontFamily:F.body, fontSize:13, fontWeight:600,
                background: cat === c ? T.blue : T.white,
                color: cat === c ? T.white : T.ink60,
                border: cat === c ? "none" : `1px solid ${T.ink10}`,
                boxShadow: cat === c ? "0 2px 8px rgba(26,86,219,.25)" : "none",
                transition:"all .15s",
              }}
            >{c}</button>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:16 }}>
          {filtered.map((p) => (
            <div key={p.id} style={{
              background:T.white, border:`1px solid ${T.ink10}`,
              borderRadius:16, overflow:"hidden",
              transition:"transform .15s, box-shadow .15s",
            }}>
              <div style={{ position:"relative" }}>
                <img src={p.image} alt={p.name} style={{ width:"100%", height:140, objectFit:"cover", display:"block" }} />
                {p.stock <= p.minStock && p.stock > 0 && (
                  <div style={{ position:"absolute", top:8, right:8, background:T.warnBg, color:T.warn, fontSize:10.5, fontWeight:800, padding:"3px 8px", borderRadius:99, border:`1px solid #FDE68A` }}>
                    ¡Últimas unidades!
                  </div>
                )}
              </div>
              <div style={{ padding:16 }}>
                <div style={{ fontSize:13.5, fontWeight:600, marginBottom:8, lineHeight:1.35, color:T.ink }}>{p.name}</div>
                <div style={{ fontFamily:F.display, fontSize:18, fontWeight:800, color:T.blue, marginBottom:12, letterSpacing:"-0.02em" }}>{currency(p.price)}</div>
                <button onClick={() => handleOrder(p)} style={{ ...Btn.mint, width:"100%", justifyContent:"center", padding:"10px 0", fontSize:13 }}>
                  <MessageCircle size={14} /> Pedir por WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p style={{ textAlign:"center", color:T.ink40, padding:"48px 0", fontSize:14 }}>No hay productos en esta categoría.</p>
        )}
      </div>

      <AIChatWidget products={products} />
    </div>
  );
}

// ─── AI CHAT WIDGET ───────────────────────────────────────────────
function findProductsByQuery(products, query) {
  const q = query.toLowerCase();
  return products.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
}

function generateBotReply(userText, products) {
  const text = userText.toLowerCase();
  const active = products.filter((p) => p.status === "activo");

  if (/hola|buenas|buen dia|buenos/.test(text))
    return `¡Hola! 👋 Soy el asistente de ${business.name}. Preguntame precios, stock o pedime una recomendación. ¿Qué estás buscando?`;

  if (/stock|disponib|queda|hay/.test(text)) {
    const matches = findProductsByQuery(active, text.replace(/stock|disponib\w*|queda\w*|hay/g,"").trim());
    if (matches.length) return matches.map((p) => `${p.name}: ${p.stock > 0 ? `✅ ${p.stock} en stock` : "❌ sin stock"}`).join("\n");
    return "Decime el nombre del producto y te confirmo el stock al instante.";
  }

  if (/precio|cuesta|vale|cu[aá]nto/.test(text)) {
    const matches = findProductsByQuery(active, text.replace(/precio|cuesta|vale|cu[aá]nto/g,"").trim());
    if (matches.length) return matches.map((p) => `${p.name}: ${currency(p.price)}`).join("\n");
    return "Contame qué producto te interesa y te paso el precio actualizado.";
  }

  const categories = [...new Set(active.map((p) => p.category.toLowerCase()))];
  const catMatch = categories.find((c) => text.includes(c));
  if (catMatch) {
    const items = active.filter((p) => p.category.toLowerCase() === catMatch);
    return `Tenemos estas opciones en ${catMatch}:\n` + items.map((p) => `• ${p.name} — ${currency(p.price)}`).join("\n");
  }

  const direct = findProductsByQuery(active, text);
  if (direct.length) {
    return direct.map((p) =>
      `${p.name} — ${currency(p.price)}${p.stock <= p.minStock && p.stock > 0 ? " ⚡ ¡últimas unidades!" : ""}${p.stock === 0 ? " ❌ sin stock" : ""}`
    ).join("\n") + "\n\n¿Querés que te ayude a hacer el pedido por WhatsApp?";
  }

  if (/recomend|suger|qué me conviene|ayuda|elegir|opcion/.test(text)) {
    const sample = active.slice(0,3);
    return "Nuestros más pedidos:\n" + sample.map((p) => `• ${p.name} — ${currency(p.price)}`).join("\n") + "\n\n¿Qué estilo buscás? Te ayudo a elegir 😊";
  }

  if (/envio|delivery|entrega/.test(text))
    return `Hacemos envíos a todo el país. Para coordinar, hacé el pedido y te confirmamos los detalles por WhatsApp.`;

  if (/whatsapp|pedido|comprar|pedir/.test(text))
    return `Tocá "Pedir por WhatsApp" en el producto que quieras. Se abre WhatsApp con todo ya armado 🙌`;

  return `No estoy seguro de entender eso, pero puedo ayudarte con precios, stock o recomendaciones de ${business.name}. ¿Qué necesitás?`;
}

function AIChatWidget({ products }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from:"bot", text:`¡Hola! 👋 Soy el asistente de ${business.name}. Preguntame por precios, stock o pedime una recomendación.` },
  ]);
  const [input, setInput] = useState("");
  const msgEndRef = useRef(null);

  useEffect(() => {
    if (open) msgEndRef.current?.scrollIntoView({ behavior:"smooth" });
  }, [messages, open]);

  const send = (text) => {
    const value = text ?? input;
    if (!value.trim()) return;
    setMessages((m) => [...m, { from:"user", text:value }, { from:"bot", text:generateBotReply(value, products) }]);
    setInput("");
  };

  const quickReplies = ["¿Qué tienen?","Recomendame algo","¿Hacen envíos?"];

  return (
    <>
      {open && (
        <div style={{
          position:"fixed", bottom:88, right:24, width:330, maxHeight:460,
          background:T.white, borderRadius:20,
          boxShadow:"0 24px 64px -12px rgba(11,17,32,.3)",
          border:`1px solid ${T.ink10}`,
          display:"flex", flexDirection:"column", zIndex:200, overflow:"hidden",
        }}>
          {/* Header */}
          <div style={{ background:`linear-gradient(135deg, ${T.blue}, #0EA5E9)`, color:T.white, padding:"14px 18px", display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background:"rgba(255,255,255,.2)", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Bot size={18} />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:13.5 }}>Asistente de {business.name}</div>
              <div style={{ fontSize:11, opacity:.85, display:"flex", alignItems:"center", gap:5 }}>
                <span style={{ width:6, height:6, borderRadius:"50%", background:"#4ADE80", display:"inline-block" }} /> Responde al instante
              </div>
            </div>
            <button onClick={() => setOpen(false)} style={{ background:"none", border:"none", color:T.white, cursor:"pointer", display:"flex", opacity:.8 }}>
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div style={{ flex:1, overflow:"auto", padding:"14px 14px 8px", display:"flex", flexDirection:"column", gap:10, fontSize:13.5 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.from === "user" ? "flex-end" : "flex-start",
                background: m.from === "user" ? T.blue : T.ink5,
                color: m.from === "user" ? T.white : T.ink,
                borderRadius: m.from === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                padding:"10px 14px", maxWidth:"85%", whiteSpace:"pre-line", lineHeight:1.5,
              }}>{m.text}</div>
            ))}
            <div ref={msgEndRef} />
          </div>

          {/* Quick replies */}
          <div style={{ padding:"6px 10px", display:"flex", gap:6, flexWrap:"wrap", borderTop:`1px solid ${T.ink10}` }}>
            {quickReplies.map((q) => (
              <button key={q} onClick={() => send(q)} style={{
                fontSize:11.5, padding:"5px 11px", borderRadius:99,
                border:`1px solid ${T.ink10}`, background:T.white, cursor:"pointer", color:T.ink60,
              }}>{q}</button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding:10, borderTop:`1px solid ${T.ink10}`, display:"flex", gap:8 }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Escribí tu consulta..."
              style={{ ...Input.base, padding:"9px 13px", fontSize:13 }}
            />
            <button onClick={() => send()} style={{ ...Btn.primary, padding:"9px 13px", flexShrink:0 }}>
              <Send size={15} />
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position:"fixed", bottom:24, right:24, width:56, height:56, borderRadius:"50%",
          background:`linear-gradient(135deg, ${T.blue}, ${T.mint})`,
          border:"none", cursor:"pointer",
          display:"flex", alignItems:"center", justifyContent:"center", color:T.white,
          boxShadow:"0 8px 28px -4px rgba(26,86,219,.5)", zIndex:200,
          transition:"transform .15s",
        }}
        aria-label="Abrir asistente de IA"
      >
        {open ? <X size={22} /> : <Bot size={24} />}
      </button>
    </>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen]   = useState("landing");
  const [active, setActive]   = useState("dashboard");
  const [products, setProducts] = useState(seedProducts);

  if (screen === "landing") return <Landing go={setScreen} />;
  if (["login","register","recover"].includes(screen)) return <AuthScreen mode={screen} go={setScreen} />;
  if (screen === "catalog") return <PublicCatalog products={products} go={setScreen} />;

  if (screen === "dashboard") {
    return (
      <DashboardShell active={active} setActive={setActive} go={setScreen}>
        {active === "dashboard" && <DashboardPanel products={products} setActive={setActive} />}
        {active === "products"  && <ProductsPanel  products={products} setProducts={setProducts} />}
        {active === "catalog"   && <PublicCatalog  products={products} go={setScreen} embedded />}
        {active === "stats"     && <StatsPanel     products={products} />}
        {active === "settings"  && <SettingsPanel />}
      </DashboardShell>
    );
  }

  return null;
}
