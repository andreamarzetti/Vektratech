import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Clock, CheckCircle2, ChefHat, Truck, PackageCheck,
  XCircle, Search, Eye, MessageCircle, Filter
} from "lucide-react";

type OrderStatus = "pendiente" | "confirmado" | "preparacion" | "enviado" | "entregado" | "cancelado";

interface Order {
  id: string;
  customer: string;
  phone: string;
  items: string;
  total: number;
  status: OrderStatus;
  date: string;
  address?: string;
}

const MOCK_ORDERS: Order[] = [
  { id: "PED-001", customer: "Valentina Gómez", phone: "11-4567-8901", items: "Cartera de Cuero x1, Pañuelo Seda x2", total: 63000, status: "pendiente", date: "15/06/2025 10:30", address: "Av. Corrientes 1234, CABA" },
  { id: "PED-002", customer: "Lucas Fernández", phone: "11-2345-6789", items: "Anillo de Oro 18k x1", total: 35000, status: "confirmado", date: "15/06/2025 09:15", address: "San Martín 567, Palermo" },
  { id: "PED-003", customer: "Daniela Ruiz", phone: "11-8765-4321", items: "Collar de Plata 925 x1, Pulsera Macramé x1", total: 16500, status: "preparacion", date: "14/06/2025 18:20", address: "Florida 890, Recoleta" },
  { id: "PED-004", customer: "Martín López", phone: "11-9988-7766", items: "Lentes Wayfarer x1, Mochila Minimalista x1", total: 50500, status: "enviado", date: "14/06/2025 14:00", address: "Rivadavia 2345, Caballito" },
  { id: "PED-005", customer: "Sofía Martínez", phone: "11-3344-5566", items: "Bolso de Lona Premium x1", total: 28000, status: "entregado", date: "13/06/2025 11:00", address: "Lavalle 456, Microcentro" },
  { id: "PED-006", customer: "Agustín Torres", phone: "11-7788-9900", items: "Cartera de Cuero x2", total: 90000, status: "entregado", date: "13/06/2025 09:30", address: "Libertador 1000, Núñez" },
  { id: "PED-007", customer: "Camila Díaz", phone: "11-5566-7788", items: "Pañuelo Seda x1", total: 9500, status: "cancelado", date: "12/06/2025 17:45" },
  { id: "PED-008", customer: "Federico Peña", phone: "11-4433-2211", items: "Collar de Plata 925 x2", total: 24000, status: "pendiente", date: "15/06/2025 12:00", address: "Thames 789, Villa Crespo" },
];

const STATUS_CONFIG: Record<OrderStatus, { label: string; icon: React.ElementType; color: string; bg: string; border: string }> = {
  pendiente:    { label: "Pendiente",      icon: Clock,         color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/30" },
  confirmado:   { label: "Confirmado",     icon: CheckCircle2,  color: "text-blue-400",   bg: "bg-blue-400/10",   border: "border-blue-400/30" },
  preparacion:  { label: "En preparación", icon: ChefHat,       color: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/30" },
  enviado:      { label: "Enviado",        icon: Truck,         color: "text-cyan-400",   bg: "bg-cyan-400/10",   border: "border-cyan-400/30" },
  entregado:    { label: "Entregado",      icon: PackageCheck,  color: "text-green-400",  bg: "bg-green-400/10",  border: "border-green-400/30" },
  cancelado:    { label: "Cancelado",      icon: XCircle,       color: "text-red-400",    bg: "bg-red-400/10",    border: "border-red-400/30" },
};

const STATUS_ORDER: OrderStatus[] = ["pendiente", "confirmado", "preparacion", "enviado", "entregado", "cancelado"];

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

function StatusBadge({ status }: { status: OrderStatus }) {
  const cfg = STATUS_CONFIG[status];
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${cfg.color} ${cfg.bg} ${cfg.border}`}>
      <Icon className="w-3 h-3" />
      {cfg.label}
    </span>
  );
}

export default function DashboardOrders() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<OrderStatus | "todos">("todos");
  const [selected, setSelected] = useState<Order | null>(null);

  const counts = STATUS_ORDER.reduce<Record<string, number>>((acc, s) => {
    acc[s] = MOCK_ORDERS.filter((o) => o.status === s).length;
    return acc;
  }, {});

  const filtered = MOCK_ORDERS.filter((o) => {
    const matchStatus = activeFilter === "todos" || o.status === activeFilter;
    const matchSearch =
      o.customer.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const whatsappUrl = (order: Order) =>
    `https://wa.me/${order.phone.replace(/\D/g, "")}?text=Hola%20${encodeURIComponent(order.customer)}%2C%20te%20contactamos%20por%20tu%20pedido%20${order.id}.`;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold">Pedidos</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Gestioná y seguí todos los pedidos de tu negocio</p>
      </div>

      {/* Status counters */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {STATUS_ORDER.map((s) => {
          const cfg = STATUS_CONFIG[s];
          const Icon = cfg.icon;
          const isActive = activeFilter === s;
          return (
            <button
              key={s}
              onClick={() => setActiveFilter(isActive ? "todos" : s)}
              className={`p-3 rounded-xl border text-left transition-all ${
                isActive ? `${cfg.bg} ${cfg.border}` : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <Icon className={`w-4 h-4 mb-1.5 ${cfg.color}`} />
              <p className="text-lg font-bold">{counts[s]}</p>
              <p className="text-xs text-muted-foreground leading-tight">{cfg.label}</p>
            </button>
          );
        })}
      </div>

      {/* Search + filter bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por cliente o N° de pedido..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {activeFilter !== "todos" && (
          <Button variant="outline" size="sm" onClick={() => setActiveFilter("todos")} className="gap-1.5">
            <Filter className="w-3 h-3" /> Limpiar
          </Button>
        )}
      </div>

      {/* Orders table */}
      <Card>
        <CardContent className="p-0">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">No se encontraron pedidos</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Pedido</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Cliente</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">Productos</th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Total</th>
                    <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Estado</th>
                    <th className="text-right px-4 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((order) => (
                    <tr key={order.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div>
                          <span className="font-medium text-primary">{order.id}</span>
                          <p className="text-xs text-muted-foreground">{order.date}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium">{order.customer}</p>
                          <p className="text-xs text-muted-foreground">{order.phone}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <p className="text-xs text-muted-foreground max-w-[200px] truncate">{order.items}</p>
                      </td>
                      <td className="px-4 py-3 text-right font-semibold">{fmt(order.total)}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-7 h-7"
                            title="Ver detalle"
                            onClick={() => setSelected(order)}
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                          <a href={whatsappUrl(order)} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost" size="icon" className="w-7 h-7 text-green-400" title="Contactar por WhatsApp">
                              <MessageCircle className="w-3.5 h-3.5" />
                            </Button>
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)} />
          <Card className="relative z-10 w-full max-w-md">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between">
                <span className="text-base">Pedido {selected.id}</span>
                <StatusBadge status={selected.status} />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Cliente</span>
                  <span className="font-medium">{selected.customer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Teléfono</span>
                  <span>{selected.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Fecha</span>
                  <span>{selected.date}</span>
                </div>
                {selected.address && (
                  <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground shrink-0">Dirección</span>
                    <span className="text-right">{selected.address}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-border">
                  <p className="text-muted-foreground mb-1">Productos</p>
                  <p className="text-xs leading-relaxed">{selected.items}</p>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-primary">{fmt(selected.total)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <a href={whatsappUrl(selected)} target="_blank" rel="noopener noreferrer" className="flex-1">
                  <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 border-0">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </Button>
                </a>
                <Button variant="outline" className="flex-1" onClick={() => setSelected(null)}>
                  Cerrar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
