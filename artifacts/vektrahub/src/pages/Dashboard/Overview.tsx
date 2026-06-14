import { useGetDashboardStats, getGetDashboardStatsQueryKey } from "@workspace/api-client-react";
import { Package, AlertTriangle, ShoppingBag, TrendingUp, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

function StatCard({
  title,
  value,
  icon: Icon,
  description,
  variant = "default",
}: {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description?: string;
  variant?: "default" | "warning";
}) {
  return (
    <Card data-testid={`card-stat-${title.toLowerCase().replace(/\s/g, "-")}`}>
      <CardContent className="pt-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
            <p className={`text-2xl font-bold mt-1 ${variant === "warning" ? "text-orange-500" : ""}`}>{value}</p>
            {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
          </div>
          <div className={`p-2 rounded-md ${variant === "warning" ? "bg-orange-50 text-orange-500" : "bg-primary/10 text-primary"}`}>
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Panel de control</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Resumen de tu negocio</p>
      </div>

      {/* Stats grid */}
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
            <StatCard title="Pedidos / mes" value={stats.monthlyOrders} icon={ShoppingBag} description="Este mes" />
            <StatCard
              title="Visitas / mes"
              value={stats.monthlyVisits}
              icon={Eye}
              description={`${stats.conversionRate}% conversión`}
            />
          </>
        ) : null}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Recent products */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">Últimos productos agregados</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            {isLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
              </div>
            ) : (
              <div className="space-y-2">
                {stats?.recentProducts?.map((p) => (
                  <div key={p.id} className="flex items-center justify-between py-1.5" data-testid={`row-recent-product-${p.id}`}>
                    <div className="flex items-center gap-2 min-w-0">
                      {p.image ? (
                        <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover shrink-0" />
                      ) : (
                        <div className="w-8 h-8 rounded bg-muted flex items-center justify-center shrink-0">
                          <Package className="w-3.5 h-3.5 text-muted-foreground" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.category}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold shrink-0 ml-2">{fmt(p.price)}</span>
                  </div>
                ))}
                {!stats?.recentProducts?.length && (
                  <p className="text-sm text-muted-foreground text-center py-4">No hay productos aún</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Low stock */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold">Stock bajo</CardTitle>
              {stats && stats.lowStockAlerts > 0 && (
                <Badge variant="destructive" className="text-xs">{stats.lowStockAlerts} alertas</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            {isLoading ? (
              <div className="space-y-2">
                {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
              </div>
            ) : (
              <div className="space-y-2">
                {stats?.lowStockProducts?.map((p) => (
                  <div key={p.id} className="flex items-center justify-between py-1.5" data-testid={`row-lowstock-${p.id}`}>
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.category}</p>
                    </div>
                    <Badge
                      variant={p.stock === 0 ? "destructive" : "outline"}
                      className="shrink-0 ml-2 text-xs"
                    >
                      {p.stock === 0 ? "Sin stock" : `${p.stock} u.`}
                    </Badge>
                  </div>
                ))}
                {!stats?.lowStockProducts?.length && (
                  <p className="text-sm text-muted-foreground text-center py-4">Todo el stock está bien</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-3">
        <Link href="/dashboard/products">
          <Button size="sm" data-testid="button-go-products">Gestionar productos</Button>
        </Link>
        <Link href="/catalog-demo">
          <Button size="sm" variant="outline" data-testid="button-view-catalog">Ver catálogo</Button>
        </Link>
      </div>
    </div>
  );
}
