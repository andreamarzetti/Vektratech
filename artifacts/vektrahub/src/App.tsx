import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CatalogDemo from "./pages/CatalogDemo";
import DemoStore from "./pages/DemoStore";
import AdminPanel from "./pages/AdminPanel";

// Dashboard Pages
import DashboardLayout from "./pages/Dashboard/Layout";
import DashboardOverview from "./pages/Dashboard/Overview";
import DashboardProducts from "./pages/Dashboard/Products";
import DashboardOrders from "./pages/Dashboard/Orders";
import DashboardClients from "./pages/Dashboard/Clients";
import DashboardCatalog from "./pages/Dashboard/CatalogPreview";
import DashboardStats from "./pages/Dashboard/Stats";
import DashboardSettings from "./pages/Dashboard/Settings";
import DashboardPlans from "./pages/Dashboard/Plans";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function DashboardRoutes() {
  return (
    <DashboardLayout>
      <Switch>
        <Route path="/dashboard" component={DashboardOverview} />
        <Route path="/dashboard/products" component={DashboardProducts} />
        <Route path="/dashboard/orders" component={DashboardOrders} />
        <Route path="/dashboard/clients" component={DashboardClients} />
        <Route path="/dashboard/catalog" component={DashboardCatalog} />
        <Route path="/dashboard/stats" component={DashboardStats} />
        <Route path="/dashboard/settings" component={DashboardSettings} />
        <Route path="/dashboard/plans" component={DashboardPlans} />
        <Route component={NotFound} />
      </Switch>
    </DashboardLayout>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/catalog-demo/:id" component={DemoStore} />
      <Route path="/catalog-demo" component={CatalogDemo} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/dashboard/:rest*" component={DashboardRoutes} />
      <Route path="/dashboard" component={DashboardRoutes} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
