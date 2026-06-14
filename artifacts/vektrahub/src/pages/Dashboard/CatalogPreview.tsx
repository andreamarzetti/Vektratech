import { Eye, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardCatalogPreview() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Vista previa del catálogo</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Así ve tu catálogo un cliente</p>
        </div>
        <Button variant="outline" size="sm" asChild data-testid="button-open-catalog">
          <a href="/catalog-demo" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
            Abrir en nueva pestaña
          </a>
        </Button>
      </div>
      <div className="rounded-lg border border-border overflow-hidden bg-muted" style={{ height: "calc(100vh - 200px)", minHeight: 500 }}>
        <iframe
          src="/catalog-demo"
          className="w-full h-full"
          title="Vista previa del catálogo"
          data-testid="iframe-catalog-preview"
        />
      </div>
    </div>
  );
}
