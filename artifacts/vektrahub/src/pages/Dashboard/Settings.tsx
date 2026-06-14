import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Save, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const schema = z.object({
  businessName: z.string().min(2, "Mínimo 2 caracteres"),
  description: z.string().max(300, "Máximo 300 caracteres").optional(),
  whatsapp: z.string().min(8, "Teléfono inválido"),
  instagram: z.string().optional(),
  address: z.string().optional(),
  email: z.string().email("Email inválido").optional().or(z.literal("")),
});

type FormData = z.infer<typeof schema>;

const defaultValues: FormData = {
  businessName: "StyleStore",
  description: "Accesorios de moda y joyería artesanal. Enviamos a todo el país.",
  whatsapp: "+54 9 11 1234-5678",
  instagram: "@stylestore.ar",
  address: "Buenos Aires, Argentina",
  email: "hola@stylestore.com",
};

export default function DashboardSettings() {
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema), defaultValues });

  const onSubmit = async (_data: FormData) => {
    await new Promise((r) => setTimeout(r, 500));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold">Configuración</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Personalizá la información de tu negocio</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold">Información del negocio</CardTitle>
            <CardDescription className="text-xs">Estos datos aparecen en tu catálogo público</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="businessName">Nombre del negocio</Label>
              <Input id="businessName" data-testid="input-business-name" {...register("businessName")} />
              {errors.businessName && <p className="text-xs text-destructive">{errors.businessName.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                rows={3}
                placeholder="Contá de qué se trata tu negocio..."
                data-testid="input-description"
                {...register("description")}
              />
              {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold">Contacto</CardTitle>
            <CardDescription className="text-xs">Cómo te contactan tus clientes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="whatsapp">WhatsApp</Label>
              <Input id="whatsapp" type="tel" placeholder="+54 9 11 1234-5678" data-testid="input-whatsapp" {...register("whatsapp")} />
              {errors.whatsapp && <p className="text-xs text-destructive">{errors.whatsapp.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="instagram">Instagram</Label>
              <Input id="instagram" placeholder="@tutienda" data-testid="input-instagram" {...register("instagram")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email de contacto</Label>
              <Input id="email" type="email" placeholder="hola@tutienda.com" data-testid="input-email" {...register("email")} />
              {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="address">Dirección / Zona</Label>
              <Input id="address" placeholder="Buenos Aires, Argentina" data-testid="input-address" {...register("address")} />
            </div>
          </CardContent>
        </Card>

        <Button type="submit" disabled={isSubmitting || saved} data-testid="button-save-settings">
          {saved ? (
            <><Check className="w-4 h-4 mr-2" /> Guardado</>
          ) : (
            <><Save className="w-4 h-4 mr-2" /> {isSubmitting ? "Guardando..." : "Guardar cambios"}</>
          )}
        </Button>
      </form>
    </div>
  );
}
