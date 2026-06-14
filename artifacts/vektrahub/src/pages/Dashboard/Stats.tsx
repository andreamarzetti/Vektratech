import {
  useGetProductStats,
  getGetProductStatsQueryKey,
  useGetDashboardStats,
  getGetDashboardStatsQueryKey,
} from "@workspace/api-client-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, Package, AlertTriangle, DollarSign } from "lucide-react";

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

const COLORS = ["#0050FF", "#0099FF", "#00C8FF", "#00E5CC", "#00FF99"];

export default function DashboardStats() {
  const { data: stats, isLoading: statsLoading } = useGetProductStats({
    query: { queryKey: getGetProductStatsQueryKey() },
  });
  const { data: dashboard, isLoading: dashLoading } = useGetDashboardStats({
    query: { queryKey: getGetDashboardStatsQueryKey() },
  });

  const isLoading = statsLoading || dashLoading;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold">Estadísticas</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Análisis de tu catálogo y negocio</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="pt-5">
                <Skeleton className="h-4 w-20 mb-2" />
                <Skeleton className="h-8 w-14" />
              </CardContent>
            </Card>
          ))
        ) : (
          <>
            <Card data-testid="card-total-products">
              <CardContent className="pt-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Productos</p>
                    <p className="text-2xl font-bold mt-1">{stats?.totalProducts ?? 0}</p>
                    <p className="text-xs text-muted-foreground mt-1">{stats?.activeProducts ?? 0} activos</p>
                  </div>
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <Package className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-total-value">
              <CardContent className="pt-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Valor del stock</p>
                    <p className="text-xl font-bold mt-1">{fmt(stats?.totalValue ?? 0)}</p>
                    <p className="text-xs text-muted-foreground mt-1">Total inventario</p>
                  </div>
                  <div className="p-2 rounded-md bg-green-50 text-green-600">
                    <DollarSign className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-low-stock">
              <CardContent className="pt-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Stock bajo</p>
                    <p className={`text-2xl font-bold mt-1 ${(stats?.lowStockCount ?? 0) > 0 ? "text-orange-500" : ""}`}>
                      {stats?.lowStockCount ?? 0}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{stats?.outOfStockCount ?? 0} sin stock</p>
                  </div>
                  <div className={`p-2 rounded-md ${(stats?.lowStockCount ?? 0) > 0 ? "bg-orange-50 text-orange-500" : "bg-primary/10 text-primary"}`}>
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card data-testid="card-conversion">
              <CardContent className="pt-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Conversión</p>
                    <p className="text-2xl font-bold mt-1">{dashboard?.conversionRate ?? 0}%</p>
                    <p className="text-xs text-muted-foreground mt-1">{dashboard?.monthlyVisits ?? 0} visitas / mes</p>
                  </div>
                  <div className="p-2 rounded-md bg-primary/10 text-primary">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Category chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Productos por categoría</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <Skeleton className="h-52 w-full" />
          ) : stats?.byCategory && stats.byCategory.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={stats.byCategory} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="category" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 6 }}
                  formatter={(value: number) => [`${value} productos`, "Cantidad"]}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {stats.byCategory.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-muted-foreground text-center py-10">
              No hay datos de categorías todavía
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
