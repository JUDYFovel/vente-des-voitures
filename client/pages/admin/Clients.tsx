import { useEffect, useState } from "react";
import { Client } from "@shared/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  Search,
  Users,
  Mail,
  Phone,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  UserCheck,
  ShoppingCart,
  Euro,
} from "lucide-react";

export default function Clients() {
  // Static client data
  const allClients: Client[] = [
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

  const [loading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("registrationDate");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);

  const clientsPerPage = 10;

  // Filter and sort clients based on current state
  let filteredClients = [...allClients];

  // Apply search filter
  if (searchTerm) {
    const searchTermLower = searchTerm.toLowerCase();
    filteredClients = filteredClients.filter(
      (client) =>
        client.firstName.toLowerCase().includes(searchTermLower) ||
        client.lastName.toLowerCase().includes(searchTermLower) ||
        client.email.toLowerCase().includes(searchTermLower),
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

  // Apply pagination
  const totalClients = filteredClients.length;
  const startIndex = (currentPage - 1) * clientsPerPage;
  const endIndex = startIndex + clientsPerPage;
  const clients = filteredClients.slice(startIndex, endIndex);

  // Reset to first page when search/sort changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortBy, sortOrder]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(totalClients / clientsPerPage);

  // Calculate stats
  const activeClients = clients.filter(
    (client) => client.totalPurchases > 0,
  ).length;
  const totalRevenue = clients.reduce(
    (sum, client) => sum + client.totalSpent,
    0,
  );
  const avgSpending = clients.length > 0 ? totalRevenue / clients.length : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Gestion des Clients</h1>
            <p className="text-muted-foreground">
              Gérez votre base de clients et suivez leurs achats
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Clients
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalClients}</div>
              <p className="text-xs text-muted-foreground">Clients inscrits</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Clients Actifs
              </CardTitle>
              <UserCheck className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeClients}</div>
              <p className="text-xs text-muted-foreground">
                Avec au moins un achat
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">CA Total</CardTitle>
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

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Panier Moyen
              </CardTitle>
              <ShoppingCart className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(avgSpending)}
              </div>
              <p className="text-xs text-muted-foreground">Dépense moyenne</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Filtres et Recherche</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select
                value={`${sortBy}-${sortOrder}`}
                onValueChange={(value) => {
                  const [field, order] = value.split("-");
                  setSortBy(field);
                  setSortOrder(order);
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Trier par..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="registrationDate-desc">
                    Date d'inscription (récent)
                  </SelectItem>
                  <SelectItem value="registrationDate-asc">
                    Date d'inscription (ancien)
                  </SelectItem>
                  <SelectItem value="lastName-asc">Nom (A-Z)</SelectItem>
                  <SelectItem value="lastName-desc">Nom (Z-A)</SelectItem>
                  <SelectItem value="totalSpent-desc">
                    Dépenses (élevées)
                  </SelectItem>
                  <SelectItem value="totalSpent-asc">
                    Dépenses (faibles)
                  </SelectItem>
                  <SelectItem value="totalPurchases-desc">
                    Achats (nombreux)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Clients Table */}
        <Card>
          <CardHeader>
            <CardTitle>Liste des Clients ({totalClients})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : clients.length > 0 ? (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => handleSort("lastName")}
                        >
                          <div className="flex items-center space-x-1">
                            <span>Client</span>
                            <ArrowUpDown className="h-4 w-4" />
                          </div>
                        </TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => handleSort("registrationDate")}
                        >
                          <div className="flex items-center space-x-1">
                            <span>Inscription</span>
                            <ArrowUpDown className="h-4 w-4" />
                          </div>
                        </TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => handleSort("totalPurchases")}
                        >
                          <div className="flex items-center space-x-1">
                            <span>Achats</span>
                            <ArrowUpDown className="h-4 w-4" />
                          </div>
                        </TableHead>
                        <TableHead
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => handleSort("totalSpent")}
                        >
                          <div className="flex items-center space-x-1">
                            <span>Total Dépensé</span>
                            <ArrowUpDown className="h-4 w-4" />
                          </div>
                        </TableHead>
                        <TableHead>Dernière Connexion</TableHead>
                        <TableHead>Statut</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {clients.map((client) => (
                        <TableRow key={client.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">
                                {client.firstName} {client.lastName}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                ID: {client.id}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <div className="flex items-center space-x-2 text-sm">
                                <Mail className="h-3 w-3" />
                                <span>{client.email}</span>
                              </div>
                              {client.phone && (
                                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                                  <Phone className="h-3 w-3" />
                                  <span>{client.phone}</span>
                                </div>
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>{formatDate(client.registrationDate)}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {client.totalPurchases} achat
                              {client.totalPurchases > 1 ? "s" : ""}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">
                            {formatCurrency(client.totalSpent)}
                          </TableCell>
                          <TableCell>
                            {client.lastLoginDate ? (
                              <span className="text-sm">
                                {formatDate(client.lastLoginDate)}
                              </span>
                            ) : (
                              <span className="text-sm text-muted-foreground">
                                Jamais connecté
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            {client.totalPurchases > 0 ? (
                              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                                Actif
                              </Badge>
                            ) : (
                              <Badge variant="secondary">Nouveau</Badge>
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
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">
                  Aucun client trouvé
                </h3>
                <p className="text-muted-foreground">
                  Aucun client ne correspond aux critères de recherche.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
