import { useState } from "react";
import {
  useListProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  getListProductsQueryKey,
  getGetProductStatsQueryKey,
  getGetDashboardStatsQueryKey,
  type Product,
  type ProductInput,
  type ProductUpdate,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Search, Pencil, Trash2, Package, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const productSchema = z.object({
  name: z.string().min(1, "Requerido"),
  price: z.coerce.number().min(0, "Debe ser positivo"),
  stock: z.coerce.number().int().min(0),
  minStock: z.coerce.number().int().min(0),
  sku: z.string().min(1, "Requerido"),
  category: z.string().min(1, "Requerido"),
  status: z.enum(["activo", "inactivo"]),
  image: z.string().optional(),
  description: z.string().optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

const fmt = (n: number) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

const CATEGORIES = ["Accesorios", "Bolsos", "Joyería", "Ropa", "Calzado", "Tecnología", "Hogar", "Otro"];

function ProductForm({
  defaultValues,
  onSubmit,
  isPending,
}: {
  defaultValues?: Partial<ProductFormData>;
  onSubmit: (data: ProductFormData) => void;
  isPending: boolean;
}) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      status: "activo",
      stock: 0,
      minStock: 5,
      ...defaultValues,
    },
  });

  const status = watch("status");
  const category = watch("category");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2 space-y-1.5">
          <Label>Nombre del producto</Label>
          <Input placeholder="Cartera de cuero" data-testid="input-product-name" {...register("name")} />
          {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Precio (ARS)</Label>
          <Input type="number" step="0.01" placeholder="0" data-testid="input-product-price" {...register("price")} />
          {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>SKU</Label>
          <Input placeholder="CART-001" data-testid="input-product-sku" {...register("sku")} />
          {errors.sku && <p className="text-xs text-destructive">{errors.sku.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Stock actual</Label>
          <Input type="number" data-testid="input-product-stock" {...register("stock")} />
        </div>

        <div className="space-y-1.5">
          <Label>Stock mínimo</Label>
          <Input type="number" data-testid="input-product-min-stock" {...register("minStock")} />
        </div>

        <div className="space-y-1.5">
          <Label>Categoría</Label>
          <Select value={category} onValueChange={(v) => setValue("category", v)}>
            <SelectTrigger data-testid="select-product-category">
              <SelectValue placeholder="Seleccioná..." />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label>Estado</Label>
          <Select value={status} onValueChange={(v) => setValue("status", v as "activo" | "inactivo")}>
            <SelectTrigger data-testid="select-product-status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="activo">Activo</SelectItem>
              <SelectItem value="inactivo">Inactivo</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="col-span-2 space-y-1.5">
          <Label>URL de imagen</Label>
          <Input placeholder="https://..." data-testid="input-product-image" {...register("image")} />
        </div>

        <div className="col-span-2 space-y-1.5">
          <Label>Descripción</Label>
          <Textarea rows={2} placeholder="Descripción opcional..." data-testid="input-product-description" {...register("description")} />
        </div>
      </div>

      <DialogFooter>
        <Button type="submit" disabled={isPending} data-testid="button-save-product">
          {isPending ? "Guardando..." : "Guardar producto"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export default function DashboardProducts() {
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: products = [], isLoading } = useListProducts(undefined, {
    query: { queryKey: getListProductsQueryKey() },
  });

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetProductStatsQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetDashboardStatsQueryKey() });
  };

  const createMutation = useCreateProduct({
    mutation: {
      onSuccess: () => { invalidate(); setDialogOpen(false); toast({ title: "Producto creado" }); },
      onError: () => toast({ title: "Error al crear", variant: "destructive" }),
    },
  });

  const updateMutation = useUpdateProduct({
    mutation: {
      onSuccess: () => { invalidate(); setDialogOpen(false); setEditProduct(null); toast({ title: "Producto actualizado" }); },
      onError: () => toast({ title: "Error al actualizar", variant: "destructive" }),
    },
  });

  const deleteMutation = useDeleteProduct({
    mutation: {
      onSuccess: () => { invalidate(); setDeleteId(null); toast({ title: "Producto eliminado" }); },
      onError: () => toast({ title: "Error al eliminar", variant: "destructive" }),
    },
  });

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = (data: ProductFormData) => {
    createMutation.mutate({ data: data as ProductInput });
  };

  const handleUpdate = (data: ProductFormData) => {
    if (!editProduct) return;
    updateMutation.mutate({ id: editProduct.id, data: data as ProductUpdate });
  };

  const openEdit = (p: Product) => { setEditProduct(p); setDialogOpen(true); };
  const openCreate = () => { setEditProduct(null); setDialogOpen(true); };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Productos</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Gestioná tu catálogo</p>
        </div>
        <Button size="sm" onClick={openCreate} data-testid="button-add-product">
          <Plus className="w-4 h-4 mr-1.5" /> Agregar
        </Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          className="pl-9"
          placeholder="Buscar por nombre, categoría o SKU..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          data-testid="input-search-products"
        />
      </div>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 w-full rounded-md" />)}
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent className="py-16 flex flex-col items-center text-center">
            <Package className="w-10 h-10 text-muted-foreground mb-3" />
            <p className="font-medium">
              {search ? "Sin resultados" : "No hay productos todavía"}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {search ? "Probá con otro término de búsqueda" : "Agregá tu primer producto para empezar"}
            </p>
            {!search && (
              <Button size="sm" className="mt-4" onClick={openCreate} data-testid="button-add-first-product">
                <Plus className="w-4 h-4 mr-1.5" /> Agregar producto
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-md border border-border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground">Producto</th>
                <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">Categoría</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">Precio</th>
                <th className="text-center px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">Stock</th>
                <th className="text-center px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">Estado</th>
                <th className="text-right px-4 py-3 font-medium text-muted-foreground">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((p) => {
                const isLow = p.stock <= p.minStock && p.stock > 0;
                const isOut = p.stock === 0;
                return (
                  <tr key={p.id} className="hover:bg-muted/30 transition-colors" data-testid={`row-product-${p.id}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {p.image ? (
                          <img src={p.image} alt={p.name} className="w-9 h-9 rounded object-cover shrink-0 hidden sm:block" />
                        ) : (
                          <div className="w-9 h-9 rounded bg-muted flex items-center justify-center shrink-0 hidden sm:flex">
                            <Package className="w-4 h-4 text-muted-foreground" />
                          </div>
                        )}
                        <div>
                          <p className="font-medium leading-tight">{p.name}</p>
                          <p className="text-xs text-muted-foreground">{p.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{p.category}</td>
                    <td className="px-4 py-3 text-right font-semibold">{fmt(p.price)}</td>
                    <td className="px-4 py-3 text-center hidden md:table-cell">
                      <span className={`inline-flex items-center gap-1 ${isOut ? "text-destructive" : isLow ? "text-orange-500" : ""}`}>
                        {(isLow || isOut) && <AlertTriangle className="w-3 h-3" />}
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center hidden lg:table-cell">
                      <Badge variant={p.status === "activo" ? "default" : "secondary"} className="text-xs">
                        {p.status === "activo" ? "Activo" : "Inactivo"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => openEdit(p)} data-testid={`button-edit-product-${p.id}`}>
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" onClick={() => setDeleteId(p.id)} data-testid={`button-delete-product-${p.id}`}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Add/Edit dialog */}
      <Dialog open={dialogOpen} onOpenChange={(o) => { setDialogOpen(o); if (!o) setEditProduct(null); }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editProduct ? "Editar producto" : "Nuevo producto"}</DialogTitle>
          </DialogHeader>
          <ProductForm
            defaultValues={editProduct ? {
              name: editProduct.name,
              price: editProduct.price,
              stock: editProduct.stock,
              minStock: editProduct.minStock,
              sku: editProduct.sku,
              category: editProduct.category,
              status: editProduct.status as "activo" | "inactivo",
              image: editProduct.image ?? undefined,
              description: editProduct.description ?? undefined,
            } : undefined}
            onSubmit={editProduct ? handleUpdate : handleCreate}
            isPending={createMutation.isPending || updateMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <AlertDialog open={deleteId !== null} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar producto</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer. ¿Seguro que querés eliminar este producto?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId !== null && deleteMutation.mutate({ id: deleteId })}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-testid="button-confirm-delete"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
