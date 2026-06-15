import { useGetDashboardStats, getGetDashboardStatsQueryKey } from "@workspace/api-client-react";
import { Package, AlertTriangle, ShoppingBag, TrendingUp, Eye, Users, Clock, CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

const MOCK_ORDERS_SUMMARY = [
  { status: "Pendientes", count: 2, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { status: "Confirmados", count: 1, color: "text-blue-400", bg: "bg-blue-400/10" },
  { status: "En preparación", count: 1, color: "text-orange-400", bg: "bg-orange-400/10" },
  { status: "Enviados", count: 1, color: "text-cyan-400", bg: "bg-cyan-400/10" },
];

const QUICK_ACTIONS = [
  { label: "Gestionar productos", href: "/dashboard/products", icon: Package },
  { label: "Ver pedidos", href: "/dashboard/orders", icon: ShoppingBag },
  { label: "Ver clientes", href: "/dashboard/clients", icon: Users },
  { label: "Mi catálogo", href: "/catalog-demo", icon: Eye, external: true },
];

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  variant = "default",
  highlight,
}: {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description?: string;
  variant?: "default" | "warning" | "success";
  highlight?: boolean;
}) {
  const iconClass =
    variant === "warning" ? "bg-orange-400/10 text-orange-400" :
    variant === "success" ? "bg-green-400/10 text-green-400" :
    "bg-primary/10 text-primary";
  const valueClass =
    variant === "warning" ? "text-orange-400" :
    variant === "success" ? "text-green-400" :
    highlight ? "vt-gradient-text" : "";

  return (
    <Card data-testid={`card-stat-${title.toLowerCase().replace(/\s/g, "-")}`} className={highlight ? "border-primary/30" : ""}>
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
            <p className={`text-2xl font-bold mt-1 ${valueClass}`}>{value}</p>
            {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
          </div>
          <div className={`p-2 rounded-md ${iconClass}`}>
            <Icon className="w-4 h-4" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function DashboardOverview() {
  const { data: stats, isLoading } = useGetDashboardStats({
    query: { queryKey: getGetDashboardStatsQueryKey() },
  });

  const totalMonthRevenue = 227000;
  const avgTicket = 37833;
  const activeClients = 6;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Panel de control</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Resumen de tu negocio · Junio 2025</p>
        </div>
        <Link href="/catalog-demo">
          <Button size="sm" variant="outline" className="gap-1.5">
            <Eye className="w-3.5 h-3.5" /> Ver catálogo
          </Button>
        </Link>
      </div>

      {/* Main KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-5">
                <Skeleton className="h-4 w-24 mb-2" />
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <StatCard
              title="Ventas del mes"
              value={fmt(totalMonthRevenue)}
              icon={TrendingUp}
              description="+12% vs mes anterior"
              variant="success"
              highlight
            />
            <StatCard
              title="Pedidos activos"
              value={stats?.monthlyOrders ?? 6}
              icon={ShoppingBag}
              description="Este mes"
            />
            <StatCard
              title="Clientes activos"
              value={activeClients}
              icon={Users}
              description="Con compras recientes"
            />
            <StatCard
              title="Ticket promedio"
              value={fmt(avgTicket)}
              icon={Zap}
              description="Por pedido"
            />
          </>
        )}
      </div>

      {/* Secondary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}><CardContent className="pt-5"><Skeleton className="h-4 w-24 mb-2" /><Skeleton className="h-8 w-16" /></CardContent></Card>
          ))
        ) : stats ? (
          <>
            <StatCard title="Productos" value={stats.totalProducts} icon={Package} description="En el catálogo" />
            <StatCard
              title="Stock bajo"
              value={stats.lowStockAlerts}
              icon={AlertTriangle}
              variant={stats.lowStockAlerts > 0 ? "warning" : "default"}
              description="Necesitan atención"
            />
            <StatCard title="Visitas / mes" value={stats.monthlyVisits} icon={Eye} description="Al catálogo" />
            <StatCard title="Conversión" value={`${stats.conversionRate}%`} icon={TrendingUp} description="Visitas → pedidos" />
          </>
        ) : null}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Orders by status */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Estado de pedidos</CardTitle>
              <Link href="/dashboard/orders">
                <Button variant="ghost" size="sm" className="gap-1 text-xs h-7 px-2">
                  Ver todos <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="pt-0 space-y-2">
            {MOCK_ORDERS_SUMMARY.map((o) => (
              <div key={o.status} className="flex items-center justify-between py-1.5">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${o.bg} border border-current`} style={{ color: o.color.replace("text-", "") }} />
                  <span className={`text-sm ${o.color}`}>{o.status}</span>
                </div>
                <Badge variant="outline" className={`${o.color} ${o.bg} border-0 text-xs`}>
                  {o.count}
                </Badge>
              </div>
            ))}
            <div className="pt-2 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Total activos</span>
              <span className="text-sm font-bold">5 pedidos</span>
            </div>
          </CardContent>
        </Card>

        {/* Recent products */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Últimos productos</CardTitle>
              <Link href="/dashboard/products">
                <Button variant="ghost" size="sm" className="gap-1 text-xs h-7 px-2">
                  Ver todos <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {isLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
              </div>
            ) : (
              <div className="space-y-2">
                {stats?.recentProducts?.slice(0, 5).map((p) => (
                  <div key={p.id} className="flex items-center justify-between py-1.5" data-testid={`row-recent-product-${p.id}`}>
                    <div className="flex items-center gap-2 min-w-0">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="w-7 h-7 rounded object-cover shrink-0" />
                      ) : (
                        <div className="w-7 h-7 rounded bg-muted flex items-center justify-center shrink-0">
                          <Package className="w-3 h-3 text-muted-foreground" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.category}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold shrink-0 ml-2 text-primary">{fmt(p.price)}</span>
                  </div>
                ))}
                {!stats?.recentProducts?.length && (
                  <p className="text-sm text-muted-foreground text-center py-4">No hay productos aún</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Low stock alert */}
      {stats && stats.lowStockAlerts > 0 && (
        <Card className="border-orange-400/30 bg-orange-400/5">
          <CardContent className="py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-orange-400 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-orange-400">Stock bajo en {stats.lowStockAlerts} productos</p>
                <p className="text-xs text-muted-foreground">
                  {stats.lowStockProducts?.map((p) => p.name).join(", ")}
                </p>
              </div>
            </div>
            <Link href="/dashboard/products">
              <Button size="sm" variant="outline" className="border-orange-400/30 text-orange-400 hover:bg-orange-400/10">
                Revisar
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Quick actions */}
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-3">Acciones rápidas</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return action.external ? (
              <a key={action.label} href={action.href} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="w-full gap-2 justify-start">
                  <Icon className="w-3.5 h-3.5" /> {action.label}
                </Button>
              </a>
            ) : (
              <Link key={action.label} href={action.href}>
                <Button variant="outline" size="sm" className="w-full gap-2 justify-start" data-testid={`button-quick-${action.label.toLowerCase().replace(/\s/g, "-")}`}>
                  <Icon className="w-3.5 h-3.5" /> {action.label}
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
