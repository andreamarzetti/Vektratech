import { useState, useEffect } from "react";
import {
  Shield, Users, Eye, EyeOff, CheckCircle2, XCircle,
  Zap, RefreshCw, Calendar, CreditCard, LogOut, Lock
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

/* ─── Types ──────────────────────────────────────────────── */
type Plan = "starter" | "pro";
type Status = "activo" | "suspendido";

interface Client {
  id: number;
  name: string;
  email: string;
  business: string;
  plan: Plan;
  expiresAt: string;
  status: Status;
  registeredAt: string;
  phone: string;
}

/* ─── Initial mock clients ───────────────────────────────── */
const INITIAL_CLIENTS: Client[] = [
  { id: 1, name: "Valentina Gómez", email: "valentina@stylestore.ar", business: "StyleStore", plan: "pro", expiresAt: "2025-07-15", status: "activo", registeredAt: "2025-01-15", phone: "11-4567-8901" },
  { id: 2, name: "Lucas Fernández", email: "lucas@ferremas.com", business: "FerreMax", plan: "starter", expiresAt: "2025-07-01", status: "activo", registeredAt: "2025-02-03", phone: "11-2345-6789" },
  { id: 3, name: "Daniela Ruiz", email: "daniela@saboresdelbarrio.ar", business: "Sabores del Barrio", plan: "pro", expiresAt: "2025-06-20", status: "suspendido", registeredAt: "2025-01-28", phone: "11-8765-4321" },
  { id: 4, name: "Martín López", email: "martin@urbanstyle.com", business: "Urban Style", plan: "pro", expiresAt: "2025-07-30", status: "activo", registeredAt: "2025-03-10", phone: "11-9988-7766" },
  { id: 5, name: "Sofía Martínez", email: "sofia@vidanatural.ar", business: "Vida Natural", plan: "starter", expiresAt: "2025-07-10", status: "activo", registeredAt: "2025-02-20", phone: "11-3344-5566" },
  { id: 6, name: "Agustín Torres", email: "agustin@kioscoexpress.ar", business: "Kiosco Express", plan: "starter", expiresAt: "2025-06-28", status: "suspendido", registeredAt: "2025-04-01", phone: "11-7788-9900" },
  { id: 7, name: "Carolina Vega", email: "caro@distribuidoravega.com", business: "Distribuidora Vega", plan: "pro", expiresAt: "2025-08-01", status: "activo", registeredAt: "2025-03-22", phone: "11-5544-3322" },
];

const ADMIN_PASSWORD = "vektra2025";
const STORAGE_KEY = "vt_admin_clients";
const AUTH_KEY = "vt_admin_auth";

const fmt = (d: string) => new Date(d).toLocaleDateString("es-AR", { day: "2-digit", month: "2-digit", year: "numeric" });

const isExpired = (dateStr: string) => new Date(dateStr) < new Date();

/* ─── Component ──────────────────────────────────────────── */
export default function AdminPanel() {
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem(AUTH_KEY) === "1");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [pwError, setPwError] = useState(false);

  const [clients, setClients] = useState<Client[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : INITIAL_CLIENTS;
    } catch {
      return INITIAL_CLIENTS;
    }
  });

  const [filter, setFilter] = useState<"todos" | Status>("todos");
  const [confirmToggle, setConfirmToggle] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
    // Sync suspension state for dashboard demo
    const demoClient = clients.find((c) => c.id === 1);
    if (demoClient) {
      localStorage.setItem("vt_demo_suspended", demoClient.status === "suspendido" ? "1" : "0");
    }
  }, [clients]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, "1");
      setAuthenticated(true);
      setPwError(false);
    } else {
      setPwError(true);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthenticated(false);
    setPassword("");
  };

  const toggleStatus = (id: number) => {
    setClients((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, status: c.status === "activo" ? "suspendido" : "activo" } : c
      )
    );
    setConfirmToggle(null);
  };

  /* ── Login screen ── */
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-sm space-y-6">
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl vt-gradient-bg flex items-center justify-center mx-auto mb-4 vt-glow">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-xl font-bold">Panel Administrador</h1>
            <p className="text-sm text-muted-foreground mt-1">Acceso exclusivo Vektra Tech</p>
          </div>

          <Card>
            <CardContent className="pt-6">
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-sm font-medium block mb-1.5">Contraseña</label>
                  <div className="relative">
                    <Input
                      type={showPw ? "text" : "password"}
                      placeholder="Ingresá la contraseña"
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setPwError(false); }}
                      className={pwError ? "border-destructive" : ""}
                      autoFocus
                    />
                    <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                      {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {pwError && <p className="text-xs text-destructive mt-1">Contraseña incorrecta</p>}
                </div>
                <Button type="submit" className="w-full vt-gradient-bg border-0 vt-glow gap-2">
                  <Lock className="w-4 h-4" /> Ingresar
                </Button>
              </form>
            </CardContent>
          </Card>

          <p className="text-xs text-center text-muted-foreground">
            Solo personal autorizado de Vektra Tech
          </p>
        </div>
      </div>
    );
  }

  const filtered = clients.filter((c) => filter === "todos" || c.status === filter);
  const activeCount = clients.filter((c) => c.status === "activo").length;
  const suspendedCount = clients.filter((c) => c.status === "suspendido").length;
  const expiredCount = clients.filter((c) => isExpired(c.expiresAt)).length;

  /* ── Admin dashboard ── */
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 sticky top-0 z-20 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg vt-gradient-bg flex items-center justify-center vt-glow">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-bold text-sm">Panel Admin</span>
              <span className="text-xs text-muted-foreground ml-2">Vektra Tech</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-1.5 text-muted-foreground">
            <LogOut className="w-3.5 h-3.5" /> Salir
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Total clientes", value: clients.length, icon: Users, color: "text-primary" },
            { label: "Activos", value: activeCount, icon: CheckCircle2, color: "text-green-400" },
            { label: "Suspendidos", value: suspendedCount, icon: XCircle, color: "text-destructive" },
            { label: "Vencidos", value: expiredCount, icon: Calendar, color: "text-orange-400" },
          ].map((k) => {
            const Icon = k.icon;
            return (
              <Card key={k.label}>
                <CardContent className="pt-4 pb-4">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs text-muted-foreground">{k.label}</p>
                    <Icon className={`w-4 h-4 ${k.color}`} />
                  </div>
                  <p className={`text-2xl font-bold ${k.color}`}>{k.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* MP future notice */}
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 flex items-start gap-3">
          <Zap className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-primary">Estructura preparada para Mercado Pago</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              El campo <code className="bg-muted px-1 rounded text-xs">expiresAt</code> y el estado <code className="bg-muted px-1 rounded text-xs">status</code> están diseñados para integrarse con webhooks de MercadoPago. Cuando el pago se confirme, el estado pasa a <strong>ACTIVO</strong> automáticamente. Cuando vence, pasa a <strong>SUSPENDIDO</strong>. Los datos nunca se borran.
            </p>
          </div>
        </div>

        {/* Filters + table */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Clientes registrados</h2>
            <div className="flex gap-1.5">
              {(["todos", "activo", "suspendido"] as const).map((f) => (
                <Button key={f} size="sm" variant={filter === f ? "default" : "outline"} onClick={() => setFilter(f)} className="capitalize text-xs">
                  {f === "todos" ? "Todos" : f === "activo" ? "Activos" : "Suspendidos"}
                </Button>
              ))}
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      {["Cliente", "Negocio", "Plan", "Vencimiento", "Estado", "Acción"].map((h) => (
                        <th key={h} className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((client) => {
                      const expired = isExpired(client.expiresAt);
                      return (
                        <tr key={client.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                          <td className="px-4 py-3">
                            <p className="font-medium">{client.name}</p>
                            <p className="text-xs text-muted-foreground">{client.email}</p>
                          </td>
                          <td className="px-4 py-3 text-sm text-muted-foreground">{client.business}</td>
                          <td className="px-4 py-3">
                            <Badge variant="outline" className={client.plan === "pro" ? "text-primary border-primary/30 bg-primary/10" : ""}>
                              <CreditCard className="w-3 h-3 mr-1" />
                              {client.plan === "pro" ? "Pro" : "Starter"}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-sm ${expired ? "text-orange-400 font-medium" : "text-muted-foreground"}`}>
                              {fmt(client.expiresAt)}
                              {expired && <span className="ml-1 text-xs">(vencido)</span>}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {client.status === "activo" ? (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-400 bg-green-400/10 border border-green-400/30 px-2.5 py-0.5 rounded-full">
                                <CheckCircle2 className="w-3 h-3" /> ACTIVO
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-destructive bg-destructive/10 border border-destructive/30 px-2.5 py-0.5 rounded-full">
                                <XCircle className="w-3 h-3" /> SUSPENDIDO
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            {confirmToggle === client.id ? (
                              <div className="flex items-center gap-1.5">
                                <Button size="sm" variant="destructive" className="h-7 px-2 text-xs" onClick={() => toggleStatus(client.id)}>
                                  Confirmar
                                </Button>
                                <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => setConfirmToggle(null)}>
                                  Cancelar
                                </Button>
                              </div>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                className={`h-7 px-2.5 text-xs gap-1 ${client.status === "activo" ? "hover:text-destructive hover:border-destructive/50" : "hover:text-green-400 hover:border-green-400/50"}`}
                                onClick={() => setConfirmToggle(client.id)}
                              >
                                {client.status === "activo" ? (
                                  <><XCircle className="w-3 h-3" /> Suspender</>
                                ) : (
                                  <><RefreshCw className="w-3 h-3" /> Reactivar</>
                                )}
                              </Button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Demo note */}
        <div className="rounded-xl border border-border bg-card/40 p-4 text-xs text-muted-foreground space-y-1">
          <p className="font-medium text-foreground">Nota sobre los datos</p>
          <p>Los datos de clientes nunca se eliminan. Al suspender una cuenta, el acceso a la plataforma se bloquea pero toda la información (productos, pedidos, clientes) permanece almacenada. Al reactivar, el negocio retoma desde donde lo dejó.</p>
          <p className="mt-2">Para ver la pantalla de suspensión en el panel de control, suspendé la cuenta <strong>StyleStore (ID 1)</strong> y luego entrá al <a href="/dashboard" className="text-primary underline">dashboard</a>.</p>
        </div>
      </div>
    </div>
  );
}
