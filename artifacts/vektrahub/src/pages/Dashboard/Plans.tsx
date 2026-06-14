import { useListPlans, getListPlansQueryKey, useCreateCheckoutSession } from "@workspace/api-client-react";
import { Check, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const fmt = (cents: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(cents / 100);

export default function DashboardPlans() {
  const { data: plans = [], isLoading } = useListPlans({ query: { queryKey: getListPlansQueryKey() } });
  const checkoutMutation = useCreateCheckoutSession();
  const { toast } = useToast();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleCheckout = async (planId: string) => {
    setLoadingPlan(planId);
    checkoutMutation.mutate(
      {
        data: {
          planId,
          successUrl: `${window.location.origin}/dashboard?plan=${planId}&success=1`,
          cancelUrl: `${window.location.origin}/dashboard/plans`,
        },
      },
      {
        onSuccess: (data) => {
          setLoadingPlan(null);
          toast({
            title: "Redirigiendo a MercadoPago...",
            description: "Serás redirigido al checkout en instantes.",
          });
          setTimeout(() => window.open(data.url, "_blank"), 800);
        },
        onError: () => {
          setLoadingPlan(null);
          toast({ title: "Error al iniciar el pago", variant: "destructive" });
        },
      }
    );
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-xl font-semibold">Planes y precios</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Elegí el plan que mejor se adapta a tu negocio</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {isLoading
          ? Array.from({ length: 2 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="pt-6 space-y-3">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-10 w-32" />
                  <div className="space-y-2 pt-2">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Skeleton key={j} className="h-4 w-full" />
                    ))}
                  </div>
                  <Skeleton className="h-10 w-full mt-4" />
                </CardContent>
              </Card>
            ))
          : plans.map((plan) => {
              const isPro = plan.id === "pro";
              return (
                <Card
                  key={plan.id}
                  className={isPro ? "border-primary shadow-md" : ""}
                  data-testid={`card-plan-${plan.id}`}
                >
                  <CardHeader className="pb-4 pt-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-base">{plan.name}</span>
                          {isPro && (
                            <Badge className="text-xs gap-1">
                              <Star className="w-3 h-3" /> Recomendado
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5">{plan.description}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <span className="text-3xl font-bold">{fmt(plan.amount)}</span>
                      <span className="text-muted-foreground text-sm ml-1">/ mes</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-2">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <Button
                      className="w-full"
                      variant={isPro ? "default" : "outline"}
                      disabled={loadingPlan === plan.id}
                      onClick={() => handleCheckout(plan.id)}
                      data-testid={`button-checkout-${plan.id}`}
                    >
                      {loadingPlan === plan.id ? "Procesando..." : `Contratar ${plan.name}`}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
      </div>

      {/* Payment methods */}
      <Card>
        <CardContent className="py-5">
          <p className="text-sm font-semibold mb-3">Medios de pago disponibles</p>
          <div className="grid sm:grid-cols-3 gap-3">
            <div className="rounded-md border border-border p-3">
              <div className="font-medium text-sm mb-1 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5 text-primary" />
                MercadoPago
              </div>
              <p className="text-xs text-muted-foreground">Con o sin tarjeta, en cuotas</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <div className="font-medium text-sm mb-1">Transferencia / CVU</div>
              <p className="text-xs text-muted-foreground">Alias: vektrahub.ar</p>
            </div>
            <div className="rounded-md border border-border p-3">
              <div className="font-medium text-sm mb-1">WhatsApp</div>
              <p className="text-xs text-muted-foreground">Coordinamos el pago directo</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <div className="text-xs text-muted-foreground space-y-1">
        <p>Precios en pesos argentinos (ARS). Los precios pueden variar sin previo aviso.</p>
        <p>Podés cancelar tu suscripción en cualquier momento desde configuración.</p>
      </div>
    </div>
  );
}
