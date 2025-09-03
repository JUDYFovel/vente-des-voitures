/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Car model interface
 */
export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: "Essence" | "Diesel" | "Électrique" | "Hybride";
  transmission: "Manuelle" | "Automatique";
  bodyType: "Berline" | "SUV" | "Coupé" | "Break" | "Cabriolet" | "Citadine";
  color: string;
  description: string;
  images: string[];
  isAvailable: boolean;
  location: string;
  features: string[];
  createdAt: string;
  updatedAt: string;
}

/**
 * Car creation/update interface (without generated fields)
 */
export interface CreateCarRequest {
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: "Essence" | "Diesel" | "Électrique" | "Hybride";
  transmission: "Manuelle" | "Automatique";
  bodyType: "Berline" | "SUV" | "Coupé" | "Break" | "Cabriolet" | "Citadine";
  color: string;
  description: string;
  images: string[];
  location: string;
  features: string[];
}

/**
 * Car search/filter interface
 */
export interface CarFilters {
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  minYear?: number;
  maxYear?: number;
  fuelType?: string;
  transmission?: string;
  bodyType?: string;
  maxMileage?: number;
  location?: string;
}

/**
 * API response types
 */
export interface CarsResponse {
  cars: Car[];
  total: number;
  page: number;
  limit: number;
}

export interface CarResponse {
  car: Car;
}

export interface DeleteCarResponse {
  success: boolean;
  message: string;
}

/**
 * Client interface
 */
export interface Client {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  registrationDate: string;
  totalPurchases: number;
  totalSpent: number;
  lastLoginDate?: string;
}

/**
 * Purchase interface
 */
export interface Purchase {
  id: string;
  clientId: string;
  carId: string;
  purchaseDate: string;
  price: number;
  status: "En cours" | "Confirmé" | "Livré" | "Annulé";
  paymentMethod: "Comptant" | "Crédit" | "Leasing";
  deliveryDate?: string;
  notes?: string;
}

/**
 * Purchase with related data
 */
export interface PurchaseWithDetails extends Purchase {
  client: Client;
  car: Car;
}

/**
 * Admin dashboard stats
 */
export interface DashboardStats {
  totalCars: number;
  availableCars: number;
  soldCars: number;
  totalValue: number;
  recentSales: number;
  avgPrice: number;
  totalClients: number;
  totalPurchases: number;
  monthlyRevenue: number;
  salesGrowth: number;
}

/**
 * Chart data for analytics
 */
export interface ChartData {
  salesByMonth: {
    labels: string[];
    data: number[];
  };
  salesByBrand: {
    labels: string[];
    data: number[];
  };
  clientRegistrations: {
    labels: string[];
    data: number[];
  };
  revenueByMonth: {
    labels: string[];
    data: number[];
  };
}
