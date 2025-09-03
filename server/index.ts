import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  getCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  getDashboardStats,
} from "./routes/cars";
import {
  getClients,
  getPurchases,
  getEnhancedStats,
  getChartData,
} from "./routes/clients";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    res.json({ message: "Hello from Express server v2!" });
  });

  app.get("/api/demo", handleDemo);

  // Car routes
  app.get("/api/cars", getCars);
  app.get("/api/cars/:id", getCarById);
  app.post("/api/cars", createCar);
  app.put("/api/cars/:id", updateCar);
  app.delete("/api/cars/:id", deleteCar);

  // Admin routes
  app.get("/api/admin/stats", getDashboardStats);
  app.get("/api/admin/enhanced-stats", getEnhancedStats);
  app.get("/api/admin/chart-data", getChartData);

  // Client management routes
  app.get("/api/admin/clients", getClients);
  app.get("/api/admin/purchases", getPurchases);

  return app;
}
