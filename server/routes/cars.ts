import { RequestHandler } from "express";
import {
  Car,
  CreateCarRequest,
  CarsResponse,
  CarResponse,
  DeleteCarResponse,
  DashboardStats,
  CarFilters,
} from "@shared/api";

// Mock data store (in a real app, this would be a database)
let cars: Car[] = [
  {
    id: "1",
    brand: "BMW",
    model: "Série 3",
    year: 2022,
    price: 45000,
    mileage: 15000,
    fuelType: "Essence",
    transmission: "Automatique",
    bodyType: "Berline",
    color: "Bleu Métallisé",
    description:
      "BMW Série 3 en excellent état, entretien complet, toutes options.",
    images: [
      "https://images.pexels.com/photos/70912/pexels-photo-70912.jpeg",
      "https://images.pexels.com/photos/28380943/pexels-photo-28380943.jpeg",
      "https://images.pexels.com/photos/7144177/pexels-photo-7144177.jpeg",
    ],
    isAvailable: true,
    location: "Paris",
    features: [
      "GPS",
      "Climatisation",
      "Siège Chauffant",
      "Bluetooth",
      "Caméra de Recul",
    ],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "2",
    brand: "Mercedes",
    model: "Classe A",
    year: 2023,
    price: 38000,
    mileage: 8000,
    fuelType: "Hybride",
    transmission: "Automatique",
    bodyType: "Citadine",
    color: "Blanc Polaire",
    description: "Mercedes Classe A hybride, économique et moderne.",
    images: [
      "https://images.pexels.com/photos/193999/pexels-photo-193999.jpeg",
      "https://images.pexels.com/photos/28380943/pexels-photo-28380943.jpeg",
    ],
    isAvailable: true,
    location: "Lyon",
    features: [
      "GPS",
      "Climatisation",
      "Assistance Parking",
      "Régulateur de Vitesse",
    ],
    createdAt: "2024-01-16T10:00:00Z",
    updatedAt: "2024-01-16T10:00:00Z",
  },
  {
    id: "3",
    brand: "Audi",
    model: "Q5",
    year: 2021,
    price: 52000,
    mileage: 25000,
    fuelType: "Diesel",
    transmission: "Automatique",
    bodyType: "SUV",
    color: "Noir",
    description: "Audi Q5 SUV premium, spacieux et confortable.",
    images: [
      "https://images.pexels.com/photos/17264100/pexels-photo-17264100.jpeg",
      "https://images.pexels.com/photos/20667627/pexels-photo-20667627.jpeg",
      "https://images.pexels.com/photos/70912/pexels-photo-70912.jpeg",
      "https://images.pexels.com/photos/7144177/pexels-photo-7144177.jpeg",
    ],
    isAvailable: true,
    location: "Marseille",
    features: ["GPS", "Climatisation", "Sièges Cuir", "Toit Ouvrant", "4x4"],
    createdAt: "2024-01-17T10:00:00Z",
    updatedAt: "2024-01-17T10:00:00Z",
  },
  {
    id: "4",
    brand: "Tesla",
    model: "Model 3",
    year: 2023,
    price: 48000,
    mileage: 5000,
    fuelType: "Électrique",
    transmission: "Automatique",
    bodyType: "Berline",
    color: "Rouge",
    description: "Tesla Model 3 électrique, technologie de pointe.",
    images: [
      "https://images.pexels.com/photos/12554294/pexels-photo-12554294.jpeg",
      "https://images.pexels.com/photos/30925259/pexels-photo-30925259.jpeg",
    ],
    isAvailable: false,
    location: "Nice",
    features: ["Autopilot", "Supercharger", "Écran Tactile", "Mise à Jour OTA"],
    createdAt: "2024-01-18T10:00:00Z",
    updatedAt: "2024-01-18T10:00:00Z",
  },
  {
    id: "5",
    brand: "Peugeot",
    model: "3008",
    year: 2020,
    price: 28000,
    mileage: 35000,
    fuelType: "Diesel",
    transmission: "Manuelle",
    bodyType: "SUV",
    color: "Gris Métallisé",
    description: "Peugeot 3008 fiable et économique pour la famille.",
    images: [
      "https://images.pexels.com/photos/20667627/pexels-photo-20667627.jpeg",
      "https://images.pexels.com/photos/17264100/pexels-photo-17264100.jpeg",
      "https://images.pexels.com/photos/70912/pexels-photo-70912.jpeg",
    ],
    isAvailable: true,
    location: "Toulouse",
    features: [
      "GPS",
      "Climatisation",
      "Détecteur Angle Mort",
      "Régulateur de Vitesse",
    ],
    createdAt: "2024-01-19T10:00:00Z",
    updatedAt: "2024-01-19T10:00:00Z",
  },
];

// Get all cars with optional filtering
export const getCars: RequestHandler = (req, res) => {
  const {
    brand,
    minPrice,
    maxPrice,
    minYear,
    maxYear,
    fuelType,
    transmission,
    bodyType,
    maxMileage,
    location,
    page = "1",
    limit = "10",
  } = req.query;

  let filteredCars = [...cars];

  // Apply filters
  if (brand) {
    filteredCars = filteredCars.filter((car) =>
      car.brand.toLowerCase().includes((brand as string).toLowerCase()),
    );
  }

  if (minPrice) {
    filteredCars = filteredCars.filter(
      (car) => car.price >= parseInt(minPrice as string),
    );
  }

  if (maxPrice) {
    filteredCars = filteredCars.filter(
      (car) => car.price <= parseInt(maxPrice as string),
    );
  }

  if (minYear) {
    filteredCars = filteredCars.filter(
      (car) => car.year >= parseInt(minYear as string),
    );
  }

  if (maxYear) {
    filteredCars = filteredCars.filter(
      (car) => car.year <= parseInt(maxYear as string),
    );
  }

  if (fuelType) {
    filteredCars = filteredCars.filter((car) => car.fuelType === fuelType);
  }

  if (transmission) {
    filteredCars = filteredCars.filter(
      (car) => car.transmission === transmission,
    );
  }

  if (bodyType) {
    filteredCars = filteredCars.filter((car) => car.bodyType === bodyType);
  }

  if (maxMileage) {
    filteredCars = filteredCars.filter(
      (car) => car.mileage <= parseInt(maxMileage as string),
    );
  }

  if (location) {
    filteredCars = filteredCars.filter((car) =>
      car.location.toLowerCase().includes((location as string).toLowerCase()),
    );
  }

  // Pagination
  const pageNum = parseInt(page as string);
  const limitNum = parseInt(limit as string);
  const startIndex = (pageNum - 1) * limitNum;
  const endIndex = startIndex + limitNum;
  const paginatedCars = filteredCars.slice(startIndex, endIndex);

  const response: CarsResponse = {
    cars: paginatedCars,
    total: filteredCars.length,
    page: pageNum,
    limit: limitNum,
  };

  res.json(response);
};

// Get single car by ID
export const getCarById: RequestHandler = (req, res) => {
  const { id } = req.params;
  const car = cars.find((c) => c.id === id);

  if (!car) {
    return res.status(404).json({ error: "Voiture non trouvée" });
  }

  const response: CarResponse = { car };
  res.json(response);
};

// Create new car (admin only)
export const createCar: RequestHandler = (req, res) => {
  const carData: CreateCarRequest = req.body;

  const newCar: Car = {
    id: (cars.length + 1).toString(),
    ...carData,
    isAvailable: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  cars.push(newCar);

  const response: CarResponse = { car: newCar };
  res.status(201).json(response);
};

// Update car (admin only)
export const updateCar: RequestHandler = (req, res) => {
  const { id } = req.params;
  const updates: Partial<CreateCarRequest> = req.body;

  const carIndex = cars.findIndex((c) => c.id === id);
  if (carIndex === -1) {
    return res.status(404).json({ error: "Voiture non trouvée" });
  }

  cars[carIndex] = {
    ...cars[carIndex],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  const response: CarResponse = { car: cars[carIndex] };
  res.json(response);
};

// Delete car (admin only)
export const deleteCar: RequestHandler = (req, res) => {
  const { id } = req.params;
  const carIndex = cars.findIndex((c) => c.id === id);

  if (carIndex === -1) {
    return res.status(404).json({ error: "Voiture non trouvée" });
  }

  cars.splice(carIndex, 1);

  const response: DeleteCarResponse = {
    success: true,
    message: "Voiture supprimée avec succès",
  };

  res.json(response);
};

// Get dashboard statistics (admin only)
export const getDashboardStats: RequestHandler = (req, res) => {
  const totalCars = cars.length;
  const availableCars = cars.filter((car) => car.isAvailable).length;
  const soldCars = cars.filter((car) => !car.isAvailable).length;
  const totalValue = cars.reduce((sum, car) => sum + car.price, 0);
  const avgPrice = totalCars > 0 ? totalValue / totalCars : 0;

  const stats: DashboardStats = {
    totalCars,
    availableCars,
    soldCars,
    totalValue,
    recentSales: soldCars, // Simplified for demo
    avgPrice: Math.round(avgPrice),
  };

  res.json(stats);
};
