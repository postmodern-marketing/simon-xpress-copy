import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import MenuChesters from "./pages/MenuChesters";
import MenuSimons from "./pages/MenuSimons";
import MenuSimonBrothersBagels from "./pages/MenuSimonBrothersBagels";
import Contact from "./pages/Contact";
import LocationDetail from "./pages/LocationDetail";
import OrderOnline from "./pages/OrderOnline";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/order-online" element={<OrderOnline />} />
          <Route path="/chesters-chicken-menu-farmington-hills" element={<MenuChesters />} />
          <Route path="/simons-bistro-menu-farmington-hills" element={<MenuSimons />} />
          <Route path="/simon-brothers-bagels-menu-farmington-hills" element={<MenuSimonBrothersBagels />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/locations/:locationId" element={<LocationDetail />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
