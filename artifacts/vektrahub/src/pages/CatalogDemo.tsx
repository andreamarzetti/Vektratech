import { useState, useRef, useEffect } from "react";
import {
  useListProducts,
  getListProductsQueryKey,
  useSendChatMessage,
} from "@workspace/api-client-react";
import { MessageCircle, X, Send, ShoppingCart, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

const WHATSAPP_NUMBER = "5491112345678";

type ChatMsg = {
  role: "user" | "assistant";
  text: string;
  suggestWhatsApp?: boolean;
};

const QUICK_REPLIES = ["Ver precios", "Stock disponible", "Cómo pagar", "Hacen envíos?"];

function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: "assistant", text: "Hola! Soy el asistente de StyleStore. Puedo ayudarte con precios, stock y consultas sobre nuestros productos." },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatMutation = useSendChatMessage();

  useEffect(() => {
    if (open) messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMsg = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    chatMutation.mutate(
      { data: { message: text, businessContext: "StyleStore — accesorios de moda y joyería artesanal" } },
      {
        onSuccess: (data) => {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", text: data.reply, suggestWhatsApp: data.suggestWhatsApp },
          ]);
        },
        onError: () => {
          setMessages((prev) => [
            ...prev,
            { role: "assistant", text: "Lo siento, hubo un problema. Contactanos directamente por WhatsApp." },
          ]);
        },
      }
    );
  };

  const openWhatsApp = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola! Vi el catálogo y me gustaría consultar sobre sus productos.`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
      {open && (
        <div className="w-80 bg-background border border-border rounded-xl shadow-lg flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-primary text-primary-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-sm font-semibold">Asistente StyleStore</span>
            </div>
            <button onClick={() => setOpen(false)} className="opacity-80 hover:opacity-100 transition-opacity">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 space-y-3" style={{ maxHeight: 300 }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-muted text-foreground rounded-bl-sm"
                  }`}
                >
                  {m.text.split("\n").map((line, j) => (
                    <span key={j}>
                      {line.replace(/\*\*(.*?)\*\*/g, "$1")}
                      {j < m.text.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                  {m.suggestWhatsApp && (
                    <button
                      onClick={openWhatsApp}
                      className="mt-2 flex items-center gap-1.5 text-xs font-medium text-green-600 hover:text-green-700"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Consultar por WhatsApp
                    </button>
                  )}
                </div>
              </div>
            ))}
            {chatMutation.isPending && (
              <div className="flex justify-start">
                <div className="bg-muted rounded-xl rounded-bl-sm px-3 py-2">
                  <div className="flex gap-1 items-center h-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-bounce" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick replies */}
          {messages.length <= 1 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {QUICK_REPLIES.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="text-xs px-2.5 py-1 rounded-full border border-border hover:bg-muted transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-border p-2 flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Escribí tu consulta..."
              className="h-8 text-sm"
              data-testid="input-chat-message"
            />
            <Button
              size="icon"
              className="h-8 w-8 shrink-0"
              onClick={() => send(input)}
              disabled={!input.trim() || chatMutation.isPending}
              data-testid="button-send-chat"
            >
              <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
        data-testid="button-toggle-chat"
      >
        {open ? <ChevronDown className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
      </button>
    </div>
  );
}

export default function CatalogDemo() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { data: products = [], isLoading } = useListProducts(
    { status: "activo" },
    { query: { queryKey: getListProductsQueryKey({ status: "activo" }) } }
  );

  const categories = [...new Set(products.map((p) => p.category))];
  const filtered = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  const handleOrder = (productName: string) => {
    const msg = encodeURIComponent(`Hola! Me interesa el producto: ${productName}. ¿Está disponible?`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Store header */}
      <header className="border-b border-border sticky top-0 bg-background/80 backdrop-blur-md z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-semibold text-base">StyleStore</h1>
            <p className="text-xs text-muted-foreground">Accesorios de moda y joyería artesanal</p>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank")}
            data-testid="button-contact-whatsapp"
          >
            <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
            WhatsApp
          </Button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        {/* Category filters */}
        {categories.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory(null)}
              data-testid="filter-all"
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                !selectedCategory
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:bg-muted"
              }`}
            >
              Todos
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                data-testid={`filter-${cat.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border hover:bg-muted"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {/* Products grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="aspect-square rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium">No hay productos disponibles</p>
            <p className="text-sm text-muted-foreground mt-1">Volvé pronto o consultanos por WhatsApp</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((p) => (
              <div
                key={p.id}
                className="group rounded-xl border border-border overflow-hidden hover:shadow-md transition-shadow bg-card"
                data-testid={`card-product-${p.id}`}
              >
                <div className="aspect-square overflow-hidden bg-muted relative">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ShoppingCart className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                  {p.stock === 0 && (
                    <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
                      <Badge variant="secondary" className="text-xs">Sin stock</Badge>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <p className="font-medium text-sm leading-snug line-clamp-2">{p.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{p.category}</p>
                  <p className="font-bold text-sm mt-2">{fmt(p.price)}</p>
                  {p.stock > 0 && (
                    <Button
                      size="sm"
                      className="w-full mt-2 h-7 text-xs"
                      onClick={() => handleOrder(p.name)}
                      data-testid={`button-order-${p.id}`}
                    >
                      Pedir por WhatsApp
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ChatWidget />
    </div>
  );
}
