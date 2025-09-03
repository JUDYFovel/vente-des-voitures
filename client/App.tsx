import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/use-auth";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CarDetail from "./pages/CarDetail";
import Cars from "./pages/Cars";
import Financing from "./pages/Financing";
import FinancingCalculator from "./pages/FinancingCalculator";
import Contact from "./pages/Contact";
import Compare from "./pages/Compare";
import Favorites from "./pages/Favorites";
import Auth from "./pages/Auth";
import AdminDashboard from "./pages/admin/Dashboard";
import CarManagement from "./pages/admin/CarManagement";
import AdminClients from "./pages/admin/Clients";
import AdminPurchases from "./pages/admin/Purchases";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/voitures" element={<Cars />} />
            <Route path="/voiture/:id" element={<CarDetail />} />
            <Route path="/financement" element={<Financing />} />
            <Route path="/calculateur" element={<FinancingCalculator />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/favoris" element={<Favorites />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/cars" element={<CarManagement />} />
            <Route path="/admin/clients" element={<AdminClients />} />
            <Route path="/admin/purchases" element={<AdminPurchases />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
