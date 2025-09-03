import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DashboardStats, ChartData } from "@shared/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import {
  SalesChart,
  BrandChart,
  RevenueChart,
  ClientRegistrationsChart,
} from "@/components/admin/Charts";
import {
  Car,
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Plus,
  BarChart3,
  Users,
  Settings,
  UserCheck,
  Euro,
  TrendingDown,
} from "lucide-react";

export default function AdminDashboard() {
  // Static data instead of API calls
  const stats: DashboardStats = {
    totalCars: 6,
    availableCars: 3,
    soldCars: 2,
    totalValue: 211000,
    recentSales: 2,
    avgPrice: 42200,
    totalClients: 5,
    totalPurchases: 5,
    monthlyRevenue: 160000,
    salesGrowth: 15.5,
  };

  const chartData: ChartData = {
    salesByMonth: {
      labels: [
        "Août",
        "Septembre",
        "Octobre",
        "Novembre",
        "Décembre",
        "Janvier",
      ],
      data: [2, 3, 4, 2, 1, 5],
    },
    salesByBrand: {
      labels: ["BMW", "Mercedes", "Audi", "Tesla", "Peugeot"],
      data: [1, 1, 1, 1, 1],
    },
    clientRegistrations: {
      labels: [
        "Août",
        "Septembre",
        "Octobre",
        "Novembre",
        "Décembre",
        "Janvier",
      ],
      data: [5, 8, 12, 7, 4, 10],
    },
    revenueByMonth: {
      labels: [
        "Août",
        "Septembre",
        "Octobre",
        "Novembre",
        "Décembre",
        "Janvier",
      ],
      data: [90, 135, 180, 95, 48, 160],
    },
  };

  const [loading] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price);
  };

  const StatCard = ({
    title,
    value,
    icon: Icon,
    trend,
    color = "text-primary",
  }: {
    title: string;
    value: string | number;
    icon: any;
    trend?: string;
    color?: string;
  }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={`h-4 w-4 ${color}`} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && <p className="text-xs text-muted-foreground">{trend}</p>}
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Tableau de Bord Admin</h1>
            <p className="text-muted-foreground">
              Gérez votre inventaire et suivez vos performances
            </p>
          </div>
          <Button asChild>
            <Link to="/admin/cars" className="flex items-center space-x-2">
              <Plus className="h-4 w-4" />
              <span>Ajouter un Véhicule</span>
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Véhicules"
            value={stats.totalCars}
            icon={Car}
            trend="+2 ce mois"
          />
          <StatCard
            title="Véhicules Vendus"
            value={stats.soldCars}
            icon={TrendingUp}
            trend={`+${stats.salesGrowth}% par rapport au mois dernier`}
            color="text-blue-600"
          />
          <StatCard
            title="Total Clients"
            value={stats.totalClients}
            icon={Users}
            trend={`${stats.totalPurchases} achats totaux`}
            color="text-green-600"
          />
          <StatCard
            title="CA Mensuel"
            value={formatPrice(stats.monthlyRevenue)}
            icon={Euro}
            trend={`Panier moyen: ${formatPrice(stats.avgPrice)}`}
            color="text-orange-600"
          />
        </div>

        {/* Charts Section */}
        <div className="space-y-8 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <SalesChart chartData={chartData} />
            <BrandChart chartData={chartData} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueChart chartData={chartData} />
            <ClientRegistrationsChart chartData={chartData} />
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <Link to="/admin/cars">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Car className="h-5 w-5 text-primary" />
                  <span>Véhicules</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Gérer l'inventaire de véhicules.
                </p>
                <Badge variant="secondary" className="mt-2">
                  {stats.totalCars} véhicules
                </Badge>
              </CardContent>
            </Link>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <Link to="/admin/clients">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Clients</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Gérer la base de clients.
                </p>
                <Badge variant="secondary" className="mt-2">
                  {stats.totalClients} clients
                </Badge>
              </CardContent>
            </Link>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <Link to="/admin/purchases">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-primary" />
                  <span>Achats</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Suivre les ventes et achats.
                </p>
                <Badge variant="secondary" className="mt-2">
                  {stats.totalPurchases} achats
                </Badge>
              </CardContent>
            </Link>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <Link to="/admin/analytics">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span>Analytics</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Statistiques détaillées.
                </p>
                <Badge variant="secondary" className="mt-2">
                  +{stats.salesGrowth}% croissance
                </Badge>
              </CardContent>
            </Link>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Activité Récente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-muted-foreground">Il y a 2 heures</span>
                <span>Nouveau véhicule ajouté: BMW Série 3 2022</span>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-muted-foreground">Il y a 4 heures</span>
                <span>Véhicule vendu: Tesla Model 3 2023</span>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="text-muted-foreground">Hier</span>
                <span>Prix mis à jour: Audi Q5 2021</span>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-muted-foreground">Il y a 2 jours</span>
                <span>Nouvelle demande de contact pour Mercedes Classe A</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
