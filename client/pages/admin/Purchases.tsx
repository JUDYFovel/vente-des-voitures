import { useEffect, useState } from "react";
import { PurchaseWithDetails } from "@shared/api";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import {
  ShoppingCart,
  Calendar,
  User,
  Car,
  CreditCard,
  Truck,
  ChevronLeft,
  ChevronRight,
  Euro,
  Package,
} from "lucide-react";

export default function Purchases() {
  // Static purchase data with details
  const allPurchases: PurchaseWithDetails[] = [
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
      client: {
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
      car: {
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
        description: "BMW Série 3 en excellent état",
        images: [
          "https://images.pexels.com/photos/70912/pexels-photo-70912.jpeg",
        ],
        isAvailable: false,
        location: "Paris",
        features: ["GPS", "Climatisation"],
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-01-15T10:00:00Z",
      },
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
      client: {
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
      car: {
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
        description: "Mercedes Classe A hybride",
        images: [
          "https://images.pexels.com/photos/193999/pexels-photo-193999.jpeg",
        ],
        isAvailable: false,
        location: "Lyon",
        features: ["GPS", "Climatisation"],
        createdAt: "2024-01-16T10:00:00Z",
        updatedAt: "2024-01-16T10:00:00Z",
      },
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
      client: {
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
      car: {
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
        description: "Audi Q5 SUV premium",
        images: [
          "https://images.pexels.com/photos/17264100/pexels-photo-17264100.jpeg",
        ],
        isAvailable: false,
        location: "Marseille",
        features: ["GPS", "Climatisation"],
        createdAt: "2024-01-17T10:00:00Z",
        updatedAt: "2024-01-17T10:00:00Z",
      },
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
      client: {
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
      car: {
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
        description: "Tesla Model 3 électrique",
        images: [
          "https://images.pexels.com/photos/12554294/pexels-photo-12554294.jpeg",
        ],
        isAvailable: false,
        location: "Nice",
        features: ["Autopilot", "Supercharger"],
        createdAt: "2024-01-18T10:00:00Z",
        updatedAt: "2024-01-18T10:00:00Z",
      },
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
      client: {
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
      car: {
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
        description: "Peugeot 3008 fiable",
        images: [
          "https://images.pexels.com/photos/20667627/pexels-photo-20667627.jpeg",
        ],
        isAvailable: false,
        location: "Toulouse",
        features: ["GPS", "Climatisation"],
        createdAt: "2024-01-19T10:00:00Z",
        updatedAt: "2024-01-19T10:00:00Z",
      },
    },
  ];

  const [loading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const purchasesPerPage = 10;

  // Filter purchases based on status
  let filteredPurchases = [...allPurchases];
  if (statusFilter && statusFilter !== "all") {
    filteredPurchases = filteredPurchases.filter(
      (purchase) => purchase.status === statusFilter,
    );
  }

  // Apply pagination
  const totalPurchases = filteredPurchases.length;
  const startIndex = (currentPage - 1) * purchasesPerPage;
  const endIndex = startIndex + purchasesPerPage;
  const purchases = filteredPurchases.slice(startIndex, endIndex);

  // Reset to first page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "En cours":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Confirmé":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Livré":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Annulé":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case "Comptant":
        return <Euro className="h-4 w-4" />;
      case "Crédit":
        return <CreditCard className="h-4 w-4" />;
      case "Leasing":
        return <Package className="h-4 w-4" />;
      default:
        return <CreditCard className="h-4 w-4" />;
    }
  };

  const totalPages = Math.ceil(totalPurchases / purchasesPerPage);

  // Calculate stats
  const totalRevenue = purchases.reduce(
    (sum, purchase) => sum + purchase.price,
    0,
  );
  const confirmedPurchases = purchases.filter(
    (p) => p.status === "Confirmé" || p.status === "Livré",
  ).length;
  const pendingPurchases = purchases.filter(
    (p) => p.status === "En cours",
  ).length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Gestion des Achats</h1>
            <p className="text-muted-foreground">
              Suivez et gérez toutes les ventes de véhicules
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Achats
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalPurchases}</div>
              <p className="text-xs text-muted-foreground">Toutes périodes</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Confirmés</CardTitle>
              <Package className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{confirmedPurchases}</div>
              <p className="text-xs text-muted-foreground">
                Confirmés ou livrés
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">En cours</CardTitle>
              <Calendar className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingPurchases}</div>
              <p className="text-xs text-muted-foreground">
                En attente de traitement
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CA Période</CardTitle>
              <Euro className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(totalRevenue)}
              </div>
              <p className="text-xs text-muted-foreground">
                Chiffre d'affaires
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filtres</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Filtrer par statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="En cours">En cours</SelectItem>
                  <SelectItem value="Confirmé">Confirmé</SelectItem>
                  <SelectItem value="Livré">Livré</SelectItem>
                  <SelectItem value="Annulé">Annulé</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Purchases Table */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des Achats ({totalPurchases})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : purchases.length > 0 ? (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID Achat</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Véhicule</TableHead>
                        <TableHead>Date d'achat</TableHead>
                        <TableHead>Prix</TableHead>
                        <TableHead>Paiement</TableHead>
                        <TableHead>Statut</TableHead>
                        <TableHead>Livraison</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {purchases.map((purchase) => (
                        <TableRow key={purchase.id}>
                          <TableCell>
                            <div className="font-medium">#{purchase.id}</div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">
                                {purchase.client.firstName}{" "}
                                {purchase.client.lastName}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {purchase.client.email}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium">
                                {purchase.car.brand} {purchase.car.model}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                {purchase.car.year} • {purchase.car.fuelType}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>{formatDate(purchase.purchaseDate)}</span>
                            </div>
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(purchase.price)}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {getPaymentMethodIcon(purchase.paymentMethod)}
                              <span>{purchase.paymentMethod}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(purchase.status)}>
                              {purchase.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {purchase.deliveryDate ? (
                              <div className="flex items-center space-x-2">
                                <Truck className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">
                                  {formatDate(purchase.deliveryDate)}
                                </span>
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground">
                                Non planifiée
                              </span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2 mt-6">
                    <Button
                      variant="outline"
                      onClick={() =>
                        setCurrentPage(Math.max(1, currentPage - 1))
                      }
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Précédent
                    </Button>

                    <div className="flex space-x-1">
                      {[...Array(Math.min(5, totalPages))].map((_, i) => {
                        const pageNum =
                          Math.max(
                            1,
                            Math.min(totalPages - 4, currentPage - 2),
                          ) + i;
                        if (pageNum > totalPages) return null;

                        return (
                          <Button
                            key={pageNum}
                            variant={
                              currentPage === pageNum ? "default" : "outline"
                            }
                            size="sm"
                            onClick={() => setCurrentPage(pageNum)}
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                    </div>

                    <Button
                      variant="outline"
                      onClick={() =>
                        setCurrentPage(Math.min(totalPages, currentPage + 1))
                      }
                      disabled={currentPage === totalPages}
                    >
                      Suivant
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Aucun achat trouvé
                </h3>
                <p className="text-muted-foreground">
                  Aucun achat ne correspond aux critères de filtrage.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
