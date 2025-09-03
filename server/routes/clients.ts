import { RequestHandler } from "express";
import {
  Client,
  Purchase,
  PurchaseWithDetails,
  DashboardStats,
  ChartData,
} from "@shared/api";

// Mock data store (in a real app, this would be a database)
let clients: Client[] = [
  {
    id: "1",
    email: "jean.dupont@email.com",
    firstName: "Jean",
    lastName: "Dupont",
    phone: "06 12 34 56 78",
    registrationDate: "2024-01-10T09:00:00Z",
    totalPurchases: 2,
    totalSpent: 93000,
    lastLoginDate: "2024-01-20T14:30:00Z",
  },
  {
    id: "2",
    email: "marie.martin@email.com",
    firstName: "Marie",
    lastName: "Martin",
    phone: "06 98 76 54 32",
    registrationDate: "2024-01-15T11:00:00Z",
    totalPurchases: 1,
    totalSpent: 38000,
    lastLoginDate: "2024-01-19T16:45:00Z",
  },
  {
    id: "3",
    email: "pierre.bernard@email.com",
    firstName: "Pierre",
    lastName: "Bernard",
    phone: "06 11 22 33 44",
    registrationDate: "2024-01-18T13:15:00Z",
    totalPurchases: 1,
    totalSpent: 52000,
    lastLoginDate: "2024-01-18T13:20:00Z",
  },
  {
    id: "4",
    email: "sophie.durand@email.com",
    firstName: "Sophie",
    lastName: "Durand",
    registrationDate: "2024-01-20T10:30:00Z",
    totalPurchases: 0,
    totalSpent: 0,
    lastLoginDate: "2024-01-21T09:15:00Z",
  },
  {
    id: "5",
    email: "michel.petit@email.com",
    firstName: "Michel",
    lastName: "Petit",
    phone: "06 55 66 77 88",
    registrationDate: "2024-01-12T15:45:00Z",
    totalPurchases: 1,
    totalSpent: 28000,
    lastLoginDate: "2024-01-22T11:30:00Z",
  },
];

let purchases: Purchase[] = [
  {
    id: "1",
    clientId: "1",
    carId: "1",
    purchaseDate: "2024-01-15T14:00:00Z",
    price: 45000,
    status: "Livré",
    paymentMethod: "Crédit",
    deliveryDate: "2024-01-20T10:00:00Z",
    notes: "Livraison effectuée avec succès",
  },
  {
    id: "2",
    clientId: "2",
    carId: "2",
    purchaseDate: "2024-01-16T11:30:00Z",
    price: 38000,
    status: "Livré",
    paymentMethod: "Comptant",
    deliveryDate: "2024-01-18T14:00:00Z",
  },
  {
    id: "3",
    clientId: "3",
    carId: "3",
    purchaseDate: "2024-01-17T16:45:00Z",
    price: 52000,
    status: "Confirmé",
    paymentMethod: "Leasing",
    deliveryDate: "2024-01-25T09:00:00Z",
    notes: "En attente de livraison",
  },
  {
    id: "4",
    clientId: "1",
    carId: "4",
    purchaseDate: "2024-01-19T13:20:00Z",
    price: 48000,
    status: "En cours",
    paymentMethod: "Crédit",
    notes: "Dossier de financement en cours de validation",
  },
  {
    id: "5",
    clientId: "5",
    carId: "5",
    purchaseDate: "2024-01-21T12:00:00Z",
    price: 28000,
    status: "Confirmé",
    paymentMethod: "Comptant",
    deliveryDate: "2024-01-24T15:00:00Z",
  },
];

// Get all clients
export const getClients: RequestHandler = (req, res) => {
  const {
    search,
    sortBy = "registrationDate",
    sortOrder = "desc",
    page = "1",
    limit = "10",
  } = req.query;

  let filteredClients = [...clients];

  // Apply search filter
  if (search) {
    const searchTerm = (search as string).toLowerCase();
    filteredClients = filteredClients.filter(
      (client) =>
        client.firstName.toLowerCase().includes(searchTerm) ||
        client.lastName.toLowerCase().includes(searchTerm) ||
        client.email.toLowerCase().includes(searchTerm),
    );
  }

  // Apply sorting
  filteredClients.sort((a, b) => {
    const aValue = a[sortBy as keyof Client];
    const bValue = b[sortBy as keyof Client];

    if (sortOrder === "desc") {
      return bValue > aValue ? 1 : -1;
    } else {
      return aValue > bValue ? 1 : -1;
    }
  });

  // Pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginatedClients = filteredClients.slice(startIndex, endIndex);

  res.json({
    clients: paginatedClients,
    total: filteredClients.length,
    page: pageNum,
    limit: limitNum,
  });
};

// Get all purchases with client and car details
export const getPurchases: RequestHandler = (req, res) => {
  const { status, page = "1", limit = "10" } = req.query;

  let filteredPurchases = [...purchases];

  // Apply status filter
  if (status && status !== "all") {
    filteredPurchases = filteredPurchases.filter(
      (purchase) => purchase.status === status,
    );
  }

  // Add client and car details (mock car data lookup)
  const purchasesWithDetails: PurchaseWithDetails[] = filteredPurchases.map(
    (purchase) => {
      const client = clients.find((c) => c.id === purchase.clientId);
      // Mock car data - in real app would fetch from cars API
      const mockCar = {
        id: purchase.carId,
        brand: "BMW",
        model: "Série 3",
        year: 2022,
        price: purchase.price,
        mileage: 15000,
        fuelType: "Essence" as const,
        transmission: "Automatique" as const,
        bodyType: "Berline" as const,
        color: "Bleu Métallisé",
        description: "Mock car description",
        images: [
          "https://images.pexels.com/photos/70912/pexels-photo-70912.jpeg",
        ],
        isAvailable: false,
        location: "Paris",
        features: ["GPS", "Climatisation"],
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-15T10:00:00Z",
      };

      return {
        ...purchase,
        client: client!,
        car: mockCar,
      };
    },
  );

  // Pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginatedPurchases = purchasesWithDetails.slice(startIndex, endIndex);

  res.json({
    purchases: paginatedPurchases,
    total: filteredPurchases.length,
    page: pageNum,
    limit: limitNum,
  });
};

// Get dashboard stats with clients and purchases data
export const getEnhancedStats: RequestHandler = (req, res) => {
  const totalClients = clients.length;
  const totalPurchases = purchases.length;
  const totalRevenue = purchases.reduce(
    (sum, purchase) => sum + purchase.price,
    0,
  );
  const avgPrice = totalPurchases > 0 ? totalRevenue / totalPurchases : 0;

  // Calculate monthly revenue (last 6 months)
  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const monthlyRevenue = purchases
    .filter((p) => new Date(p.purchaseDate) >= sixMonthsAgo)
    .reduce((sum, purchase) => sum + purchase.price, 0);

  // Calculate sales growth (mock data)
  const salesGrowth = 15.5; // +15.5% growth

  const stats: DashboardStats = {
    totalCars: 5, // Mock value
    availableCars: 3, // Mock value
    soldCars: purchases.filter((p) => p.status === "Livré").length,
    totalValue: totalRevenue,
    recentSales: purchases.filter((p) => p.status === "Livré").length,
    avgPrice: Math.round(avgPrice),
    totalClients,
    totalPurchases,
    monthlyRevenue,
    salesGrowth,
  };

  res.json(stats);
};

// Get chart data for analytics
export const getChartData: RequestHandler = (req, res) => {
  // Sales by month (last 6 months)
  const months = [
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
    "Janvier",
  ];
  const salesByMonth = [2, 3, 4, 2, 1, 5];

  // Sales by brand
  const brandCounts = purchases.reduce(
    (acc, purchase) => {
      // Mock brand assignment based on car ID
      const brands = ["BMW", "Mercedes", "Audi", "Tesla", "Peugeot"];
      const brand = brands[parseInt(purchase.carId) - 1] || "Autre";
      acc[brand] = (acc[brand] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  // Client registrations by month
  const clientRegistrations = [5, 8, 12, 7, 4, 10];

  // Revenue by month (in thousands)
  const revenueByMonth = [90, 135, 180, 95, 48, 160];

  const chartData: ChartData = {
    salesByMonth: {
      labels: months,
      data: salesByMonth,
    },
    salesByBrand: {
      labels: Object.keys(brandCounts),
      data: Object.values(brandCounts),
    },
    clientRegistrations: {
      labels: months,
      data: clientRegistrations,
    },
    revenueByMonth: {
      labels: months,
      data: revenueByMonth,
    },
  };

  res.json(chartData);
};
