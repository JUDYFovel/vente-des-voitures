import { useEffect, useState } from "react";
import { Car, CarsResponse } from "@shared/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import CarCard from "@/components/CarCard";
import {
  Search,
  Filter,
  SlidersHorizontal,
  ArrowUpDown,
  Car as CarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function Cars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalCars, setTotalCars] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedFuelType, setSelectedFuelType] = useState("");
  const [selectedTransmission, setSelectedTransmission] = useState("");
  const [selectedBodyType, setSelectedBodyType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minYear, setMinYear] = useState("");
  const [maxYear, setMaxYear] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const carsPerPage = 12;
  const brands = ["BMW", "Mercedes", "Audi", "Tesla", "Peugeot"];
  const fuelTypes = ["Essence", "Diesel", "Électrique", "Hybride"];
  const transmissions = ["Manuelle", "Automatique"];
  const bodyTypes = [
    "Berline",
    "SUV",
    "Coupé",
    "Break",
    "Cabriolet",
    "Citadine",
  ];

  useEffect(() => {
    fetchCars();
  }, [currentPage]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCurrentPage(1);
      fetchCars();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [
    searchTerm,
    selectedBrand,
    selectedFuelType,
    selectedTransmission,
    selectedBodyType,
    minPrice,
    maxPrice,
    minYear,
    maxYear,
    maxMileage,
    sortBy,
  ]);

  const fetchCars = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();

      if (searchTerm) params.append("brand", searchTerm);
      if (selectedBrand && selectedBrand !== "all")
        params.append("brand", selectedBrand);
      if (selectedFuelType && selectedFuelType !== "all")
        params.append("fuelType", selectedFuelType);
      if (selectedTransmission && selectedTransmission !== "all")
        params.append("transmission", selectedTransmission);
      if (selectedBodyType && selectedBodyType !== "all")
        params.append("bodyType", selectedBodyType);
      if (minPrice) params.append("minPrice", minPrice);
      if (maxPrice) params.append("maxPrice", maxPrice);
      if (minYear) params.append("minYear", minYear);
      if (maxYear) params.append("maxYear", maxYear);
      if (maxMileage) params.append("maxMileage", maxMileage);

      params.append("page", currentPage.toString());
      params.append("limit", carsPerPage.toString());

      const response = await fetch(`/api/cars?${params}`);
      const data = (await response.json()) as CarsResponse;

      // Apply client-side sorting since backend doesn't support it yet
      let sortedCars = [...data.cars];
      switch (sortBy) {
        case "price-low":
          sortedCars.sort((a, b) => a.price - b.price);
          break;
        case "price-high":
          sortedCars.sort((a, b) => b.price - a.price);
          break;
        case "year-new":
          sortedCars.sort((a, b) => b.year - a.year);
          break;
        case "year-old":
          sortedCars.sort((a, b) => a.year - b.year);
          break;
        case "mileage-low":
          sortedCars.sort((a, b) => a.mileage - b.mileage);
          break;
        case "newest":
        default:
          sortedCars.sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          );
          break;
      }

      setCars(sortedCars);
      setTotalCars(data.total);
    } catch (error) {
      console.error("Error fetching cars:", error);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedBrand("");
    setSelectedFuelType("");
    setSelectedTransmission("");
    setSelectedBodyType("");
    setMinPrice("");
    setMaxPrice("");
    setMinYear("");
    setMaxYear("");
    setMaxMileage("");
    setSortBy("newest");
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(totalCars / carsPerPage);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="py-12 px-4 bg-gradient-to-r from-primary/10 via-primary/5 to-background">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Tous Nos Véhicules</h1>
            <p className="text-muted-foreground text-lg">
              Découvrez notre gamme complète de véhicules d'occasion de qualité
            </p>
          </div>

          {/* Quick Search */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Rechercher par marque, modèle..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 text-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-80">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <Filter className="h-5 w-5" />
                    <span>Filtres</span>
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4" />
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent
                className={`space-y-6 ${showFilters || "hidden lg:block"}`}
              >
                {/* Brand Filter */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Marque
                  </label>
                  <Select
                    value={selectedBrand}
                    onValueChange={setSelectedBrand}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes les marques" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les marques</SelectItem>
                      {brands.map((brand) => (
                        <SelectItem key={brand} value={brand}>
                          {brand}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Prix</label>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="number"
                      placeholder="Min (€)"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                    />
                    <Input
                      type="number"
                      placeholder="Max (€)"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                    />
                  </div>
                </div>

                {/* Year Range */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Année
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={minYear}
                      onChange={(e) => setMinYear(e.target.value)}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={maxYear}
                      onChange={(e) => setMaxYear(e.target.value)}
                    />
                  </div>
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Carburant
                  </label>
                  <Select
                    value={selectedFuelType}
                    onValueChange={setSelectedFuelType}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Tous types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous types</SelectItem>
                      {fuelTypes.map((fuel) => (
                        <SelectItem key={fuel} value={fuel}>
                          {fuel}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Transmission */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Transmission
                  </label>
                  <Select
                    value={selectedTransmission}
                    onValueChange={setSelectedTransmission}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      {transmissions.map((trans) => (
                        <SelectItem key={trans} value={trans}>
                          {trans}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Body Type */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Carrosserie
                  </label>
                  <Select
                    value={selectedBodyType}
                    onValueChange={setSelectedBodyType}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Toutes" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes</SelectItem>
                      {bodyTypes.map((body) => (
                        <SelectItem key={body} value={body}>
                          {body}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Mileage */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Kilométrage max
                  </label>
                  <Input
                    type="number"
                    placeholder="km"
                    value={maxMileage}
                    onChange={(e) => setMaxMileage(e.target.value)}
                  />
                </div>

                <Separator />

                <Button
                  variant="outline"
                  onClick={clearFilters}
                  className="w-full"
                >
                  Effacer les filtres
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <Badge variant="secondary">
                  {totalCars} véhicule{totalCars !== 1 ? "s" : ""} trouvé
                  {totalCars !== 1 ? "s" : ""}
                </Badge>
                {(searchTerm ||
                  selectedBrand ||
                  selectedFuelType ||
                  minPrice ||
                  maxPrice) && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Effacer les filtres
                  </Button>
                )}
              </div>

              {/* Sort */}
              <div className="flex items-center space-x-2">
                <ArrowUpDown className="h-4 w-4" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Plus récents</SelectItem>
                    <SelectItem value="price-low">Prix croissant</SelectItem>
                    <SelectItem value="price-high">Prix décroissant</SelectItem>
                    <SelectItem value="year-new">Année décroissante</SelectItem>
                    <SelectItem value="year-old">Année croissante</SelectItem>
                    <SelectItem value="mileage-low">Km croissant</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Cars Grid */}
            {loading ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(carsPerPage)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <div className="h-48 bg-muted"></div>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="h-4 bg-muted rounded w-3/4"></div>
                        <div className="h-4 bg-muted rounded w-1/2"></div>
                        <div className="h-4 bg-muted rounded w-2/3"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : cars.length > 0 ? (
              <>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                  {cars.map((car) => (
                    <CarCard key={car.id} car={car} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2">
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
              <div className="text-center py-12">
                <CarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">
                  Aucun véhicule trouvé
                </h3>
                <p className="text-muted-foreground mb-4">
                  Essayez d'ajuster vos critères de recherche.
                </p>
                <Button onClick={clearFilters}>Effacer tous les filtres</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
