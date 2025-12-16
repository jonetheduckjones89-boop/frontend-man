import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Onboarding from "@/pages/Onboarding";
import ThankYou from "@/pages/ThankYou";
import Product from "@/pages/Product";
import UseCases from "@/pages/UseCases";
import Features from "@/pages/Features";
import Docs from "@/pages/Docs";
import IntegrationsPublic from "@/pages/IntegrationsPublic";

function Router() {
  return (
    <Switch>
      {/* Public Pages */}
      <Route path="/" component={Home} />
      <Route path="/product" component={Product} />
      <Route path="/use-cases" component={UseCases} />
      <Route path="/features" component={Features} />
      <Route path="/docs" component={Docs} />
      <Route path="/integrations" component={IntegrationsPublic} />
      <Route path="/onboarding" component={Onboarding} />
      <Route path="/thank-you" component={ThankYou} />

      {/* Global Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
