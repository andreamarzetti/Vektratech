import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search, MessageCircle, Eye, User, Phone, Mail,
  ShoppingBag, Calendar, StickyNote, Users, TrendingUp, Star
} from "lucide-react";

interface Client {
  id: number;
  name: string;
  phone: string;
  email: string;
  orders: number;
  totalSpent: number;
  lastPurchase: string;
  notes: string;
  tag: "nuevo" | "frecuente" | "vip";
}

const MOCK_CLIENTS: Client[] = [
  { id: 1, name: "Valentina Gómez", phone: "11-4567-8901", email: "valentina.g@gmail.com", orders: 5, totalSpent: 182000, lastPurchase: "15/06/2025", notes: "Prefiere accesorios de joyería. Cumpleaños en noviembre.", tag: "vip" },
  { id: 2, name: "Lucas Fernández", phone: "11-2345-6789", email: "lucas.f@outlook.com", orders: 3, totalSpent: 98500, lastPurchase: "15/06/2025", notes: "Compra principalmente bolsos y carteras.", tag: "frecuente" },
  { id: 3, name: "Daniela Ruiz", phone: "11-8765-4321", email: "daniela.ruiz@gmail.com", orders: 2, totalSpent: 41000, lastPurchase: "14/06/2025", notes: "Primera compra en marzo 2025. Le gustaron los collares.", tag: "frecuente" },
  { id: 4, name: "Martín López", phone: "11-9988-7766", email: "martin.lopez@hotmail.com", orders: 1, totalSpent: 50500, lastPurchase: "14/06/2025", notes: "Cliente nuevo. Compró para regalo.", tag: "nuevo" },
  { id: 5, name: "Sofía Martínez", phone: "11-3344-5566", email: "sofia.m@gmail.com", orders: 8, totalSpent: 315000, lastPurchase: "13/06/2025", notes: "VIP - compra cada quincena. Avisarle cuando lleguen novedades.", tag: "vip" },
  { id: 6, name: "Agustín Torres", phone: "11-7788-9900", email: "agustin.t@gmail.com", orders: 4, totalSpent: 156000, lastPurchase: "13/06/2025", notes: "Revendedor informal. Compra al por mayor.", tag: "frecuente" },
];

const TAG_CONFIG = {
  nuevo:     { label: "Nuevo",     color: "text-blue-400",  bg: "bg-blue-400/10",  border: "border-blue-400/30" },
  frecuente: { label: "Frecuente", color: "text-cyan-400",  bg: "bg-cyan-400/10",  border: "border-cyan-400/30" },
  vip:       { label: "VIP",       color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/30" },
};

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

function TagBadge({ tag }: { tag: Client["tag"] }) {
  const cfg = TAG_CONFIG[tag];
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ${cfg.color} ${cfg.bg} ${cfg.border}`}>
      {tag === "vip" && <Star className="w-2.5 h-2.5" />}
      {cfg.label}
    </span>
  );
}

export default function DashboardClients() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Client | null>(null);
  const [filter, setFilter] = useState<Client["tag"] | "todos">("todos");

  const filtered = MOCK_CLIENTS.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    const matchTag = filter === "todos" || c.tag === filter;
    return matchSearch && matchTag;
  });

  const totalSpentAll = MOCK_CLIENTS.reduce((acc, c) => acc + c.totalSpent, 0);
  const avgTicket = Math.round(totalSpentAll / MOCK_CLIENTS.reduce((acc, c) => acc + c.orders, 0));
  const vipCount = MOCK_CLIENTS.filter((c) => c.tag === "vip").length;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold">Clientes</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Gestioná tu base de clientes y su historial</p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total clientes", value: MOCK_CLIENTS.length, icon: Users, color: "text-primary" },
          { label: "Clientes VIP", value: vipCount, icon: Star, color: "text-yellow-400" },
          { label: "Facturación total", value: fmt(totalSpentAll), icon: TrendingUp, color: "text-green-400" },
          { label: "Ticket promedio", value: fmt(avgTicket), icon: ShoppingBag, color: "text-cyan-400" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="pt-4 pb-4">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs text-muted-foreground">{kpi.label}</p>
                  <Icon className={`w-3.5 h-3.5 ${kpi.color}`} />
                </div>
                <p className={`text-xl font-bold ${kpi.color}`}>{kpi.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Search + tag filter */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nombre, email o teléfono..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-1.5">
          {(["todos", "nuevo", "frecuente", "vip"] as const).map((t) => (
            <Button
              key={t}
              size="sm"
              variant={filter === t ? "default" : "outline"}
              onClick={() => setFilter(t)}
              className="capitalize"
            >
              {t === "todos" ? "Todos" : TAG_CONFIG[t].label}
            </Button>
          ))}
        </div>
      </div>

      {/* Client cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.length === 0 ? (
          <div className="col-span-3 text-center py-12 text-sm text-muted-foreground">No se encontraron clientes</div>
        ) : (
          filtered.map((client) => (
            <Card key={client.id} className="hover:border-primary/30 transition-all">
              <CardContent className="pt-5 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{client.name}</p>
                      <TagBadge tag={client.tag} />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 shrink-0" /> {client.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3 h-3 shrink-0" /> {client.email}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-center border-t border-border">
                  <div>
                    <p className="text-sm font-bold text-primary">{client.orders}</p>
                    <p className="text-xs text-muted-foreground">pedidos</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-400">{fmt(client.totalSpent).replace("$", "$")}</p>
                    <p className="text-xs text-muted-foreground">total</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold">{client.lastPurchase}</p>
                    <p className="text-xs text-muted-foreground">última compra</p>
                  </div>
                </div>

                {client.notes && (
                  <div className="flex items-start gap-2 bg-muted/40 rounded-lg px-3 py-2">
                    <StickyNote className="w-3 h-3 text-muted-foreground shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">{client.notes}</p>
                  </div>
                )}

                <div className="flex gap-2">
                  <a
                    href={`https://wa.me/${client.phone.replace(/\D/g, "")}?text=Hola%20${encodeURIComponent(client.name)}%2C%20te%20contactamos%20desde%20VektraHub.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button variant="outline" size="sm" className="w-full gap-1.5 text-green-400 border-green-400/30 hover:bg-green-400/10">
                      <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                    </Button>
                  </a>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5"
                    onClick={() => setSelected(client)}
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)} />
          <Card className="relative z-10 w-full max-w-sm">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-border">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-bold">{selected.name}</p>
                  <TagBadge tag={selected.tag} />
                </div>
              </div>
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{selected.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{selected.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                  <span>{selected.orders} pedidos — {fmt(selected.totalSpent)} total</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Última compra: {selected.lastPurchase}</span>
                </div>
                {selected.notes && (
                  <div className="flex items-start gap-2 bg-muted/40 rounded-lg p-3">
                    <StickyNote className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                    <p className="text-sm text-muted-foreground leading-relaxed">{selected.notes}</p>
                  </div>
                )}
              </div>
              <div className="flex gap-2 pt-2">
                <a
                  href={`https://wa.me/${selected.phone.replace(/\D/g, "")}?text=Hola%20${encodeURIComponent(selected.name)}!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 border-0">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </Button>
                </a>
                <Button variant="outline" className="flex-1" onClick={() => setSelected(null)}>Cerrar</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
