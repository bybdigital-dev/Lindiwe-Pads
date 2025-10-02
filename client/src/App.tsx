import { Router as WouterRouter, Switch, Route } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import WhatsAppButton from "@/components/WhatsAppButton";
import Home from "@/pages/Home";
import About from "@/pages/About";
import BrandStory from "@/pages/BrandStory";
import Team from "@/pages/Team";
import Products from "@/pages/Products";
import Gallery from "@/pages/Gallery";
import BuyToDonate from "@/pages/BuyToDonate";
import Reseller from "@/pages/Reseller";
import ScrollToTop from "@/components/ScrollToTop";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

function Routes() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/brand-story" component={BrandStory} />
      <Route path="/team" component={Team} />
      <Route path="/products" component={Products} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/buy-to-donate" component={BuyToDonate} />
      <Route path="/reseller" component={Reseller} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <WouterRouter hook={useHashLocation}>
          <ScrollToTop />
          
          
          <Routes />
          
          </WouterRouter>
        <WhatsAppButton />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
