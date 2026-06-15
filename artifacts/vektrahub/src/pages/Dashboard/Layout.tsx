import { Link, useLocation } from "wouter";
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  BarChart3,
  Settings,
  CreditCard,
  Eye,
  Menu,
  X,
  Zap,
  LogOut,
  ShoppingBag,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/dashboard", label: "Inicio", icon: LayoutDashboard },
  { href: "/dashboard/products", label: "Productos", icon: Package },
  { href: "/dashboard/orders", label: "Pedidos", icon: ShoppingBag },
  { href: "/dashboard/clients", label: "Clientes", icon: Users },
  { href: "/dashboard/catalog", label: "Mi Catálogo", icon: Eye },
  { href: "/dashboard/stats", label: "Estadísticas", icon: BarChart3 },
  { href: "/dashboard/plans", label: "Planes", icon: CreditCard },
  { href: "/dashboard/settings", label: "Configuración", icon: Settings },
];

function NavLink({ href, label, icon: Icon, onClick }: { href: string; label: string; icon: React.ElementType; onClick?: () => void }) {
  const [location] = useLocation();
  const isActive = location === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      data-testid={`nav-${label.toLowerCase()}`}
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
        isActive
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-accent"
      )}
    >
      <Icon className="w-4 h-4 shrink-0" />
      {label}
    </Link>
  );
}

function Sidebar({ onClose }: { onClose?: () => void }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 px-4 py-5 border-b border-border">
        <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
          <Zap className="w-4 h-4 text-white" />
        </div>
        <span className="font-semibold text-base tracking-tight">VektraHub</span>
        {onClose && (
          <button onClick={onClose} className="ml-auto text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink key={item.href} {...item} onClick={onClose} />
        ))}
      </nav>
      <div className="px-3 py-4 border-t border-border">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Salir
        </Link>
      </div>
    </div>
  );
}

function SuspendedScreen() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center mx-auto">
          <X className="w-10 h-10 text-destructive" />
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">Cuenta suspendida</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Tu suscripción fue suspendida por falta de pago. Todos tus datos están guardados de forma segura.
            Reactivá tu cuenta para volver a usar la plataforma.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5 text-left space-y-3 text-sm">
          <div className="flex items-center gap-2 text-green-400">
            <div className="w-4 h-4 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center">
              <span className="text-xs">✓</span>
            </div>
            Tus productos están guardados
          </div>
          <div className="flex items-center gap-2 text-green-400">
            <div className="w-4 h-4 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center">
              <span className="text-xs">✓</span>
            </div>
            Tus clientes están guardados
          </div>
          <div className="flex items-center gap-2 text-green-400">
            <div className="w-4 h-4 rounded-full bg-green-400/10 border border-green-400/30 flex items-center justify-center">
              <span className="text-xs">✓</span>
            </div>
            Tu historial de pedidos está guardado
          </div>
        </div>
        <div className="space-y-2">
          <a
            href="https://wa.me/5491112345678?text=Hola!%20Quiero%20reactivar%20mi%20cuenta%20VektraHub."
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full vt-gradient-bg border-0 vt-glow gap-2">
              <Zap className="w-4 h-4" /> Reactivar mi cuenta
            </Button>
          </a>
          <Link href="/">
            <Button variant="outline" className="w-full gap-2">
              <LogOut className="w-4 h-4" /> Volver al inicio
            </Button>
          </Link>
        </div>
        <p className="text-xs text-muted-foreground">
          ¿Preguntas? Escribinos a{" "}
          <a href="mailto:contacto@vektra-tech.com" className="text-primary hover:underline">
            contacto@vektra-tech.com
          </a>
        </p>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isSuspended = localStorage.getItem("vt_demo_suspended") === "1";

  if (isSuspended) return <SuspendedScreen />;

  return (
    <div className="min-h-screen bg-background flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-56 lg:w-60 border-r border-border flex-col shrink-0">
        <Sidebar />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative z-50 w-60 h-full bg-background border-r border-border">
            <Sidebar onClose={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <header className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-border">
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)} data-testid="button-menu-mobile">
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-sm">VektraHub</span>
          </div>
        </header>
        <main className="flex-1 p-4 md:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
