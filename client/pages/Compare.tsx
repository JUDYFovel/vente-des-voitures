import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Car, CarResponse } from "@shared/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import {
  Calendar,
  Gauge,
  Fuel,
  Settings,
  MapPin,
  ArrowLeft,
  CheckCircle,
  X,
  Plus,
} from "lucide-react";

export default function Compare() {
  const [searchParams] = useSearchParams();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carIds = searchParams.get("cars")?.split(",") || [];
    if (carIds.length > 0) {
      fetchCars(carIds);
    } else {
      setLoading(false);
    }
  }, [searchParams]);

  const fetchCars = async (carIds: string[]) => {
    try {
      setLoading(true);
      const carPromises = carIds.map(async (id) => {
        const response = await fetch(`/api/cars/${id}`);
        if (response.ok) {
          const data = (await response.json()) as CarResponse;
          return data.car;
        }
        return null;
      });

      const fetchedCars = await Promise.all(carPromises);
      setCars(fetchedCars.filter((car): car is Car => car !== null));
    } catch (error) {
      console.error("Error fetching cars for comparison:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(price);
  };

  const formatMileage = (mileage: number) => {
    return new Intl.NumberFormat("fr-FR").format(mileage) + " km";
  };

  const comparisonRows = [
    { label: "Prix", key: "price", formatter: formatPrice },
    { label: "Année", key: "year" },
    { label: "Kilométrage", key: "mileage", formatter: formatMileage },
    { label: "Carburant", key: "fuelType" },
    { label: "Transmission", key: "transmission" },
    { label: "Carrosserie", key: "bodyType" },
    { label: "Couleur", key: "color" },
    { label: "Localisation", key: "location" },
  ];

  const removeCar = (carId: string) => {
    const currentIds = searchParams.get("cars")?.split(",") || [];
    const newIds = currentIds.filter((id) => id !== carId);
    const newUrl = newIds.length > 0 ? `?cars=${newIds.join(",")}` : "";
    window.history.replaceState({}, "", `/compare${newUrl}`);
    setCars(cars.filter((car) => car.id !== carId));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-96 bg-muted rounded"></div>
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
        <div className="flex items-center justify-between mb-8">
          <div>
            <Button variant="ghost" asChild className="mb-4">
              <Link to="/voitures" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Retour aux véhicules</span>
              </Link>
            </Button>
            <h1 className="text-3xl font-bold">
              Comparaison de Véhicules
              {cars.length > 0 && (
                <span className="text-muted-foreground ml-2">
                  ({cars.length} véhicule{cars.length > 1 ? "s" : ""})
                </span>
              )}
            </h1>
          </div>
        </div>

        {cars.length === 0 ? (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Plus className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-4">
                Aucun véhicule à comparer
              </h2>
              <p className="text-muted-foreground mb-6">
                Sélectionnez des véhicules depuis la liste pour les comparer
                côte à côte.
              </p>
              <Button asChild>
                <Link to="/voitures">Parcourir les Véhicules</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Car Images and Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars.map((car) => (
                <Card key={car.id} className="overflow-hidden">
                  <div className="relative">
                    <img
                      src={car.images[0]}
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-48 object-cover"
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      className="absolute top-2 right-2"
                      onClick={() => removeCar(car.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                    <div className="absolute top-2 left-2">
                      <Badge
                        variant={car.isAvailable ? "default" : "secondary"}
                      >
                        {car.isAvailable ? "Disponible" : "Vendu"}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="text-center">
                    <CardTitle className="text-lg">
                      {car.brand} {car.model}
                    </CardTitle>
                    <p className="text-2xl font-bold text-primary">
                      {formatPrice(car.price)}
                    </p>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button asChild className="w-full">
                      <Link to={`/voiture/${car.id}`}>Voir Détails</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Comparison Table */}
            <Card>
              <CardHeader>
                <CardTitle>Comparaison Détaillée</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr>
                        <th className="text-left py-3 px-4 font-medium">
                          Caractéristique
                        </th>
                        {cars.map((car) => (
                          <th
                            key={car.id}
                            className="text-left py-3 px-4 font-medium"
                          >
                            {car.brand} {car.model}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonRows.map((row, index) => (
                        <tr
                          key={row.key}
                          className={index % 2 === 0 ? "bg-muted/50" : ""}
                        >
                          <td className="py-3 px-4 font-medium">{row.label}</td>
                          {cars.map((car) => {
                            const value = car[row.key as keyof Car];
                            const displayValue = row.formatter
                              ? row.formatter(value as number)
                              : value;
                            return (
                              <td key={car.id} className="py-3 px-4">
                                {displayValue}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Features Comparison */}
            <Card>
              <CardHeader>
                <CardTitle>Équipements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Get all unique features */}
                  {Array.from(new Set(cars.flatMap((car) => car.features))).map(
                    (feature) => (
                      <div
                        key={feature}
                        className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center py-2 border-b"
                      >
                        <div className="font-medium">{feature}</div>
                        {cars.map((car) => (
                          <div key={car.id} className="text-center">
                            {car.features.includes(feature) ? (
                              <CheckCircle className="h-5 w-5 text-green-500 mx-auto" />
                            ) : (
                              <X className="h-5 w-5 text-red-500 mx-auto" />
                            )}
                          </div>
                        ))}
                      </div>
                    ),
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <Button asChild variant="outline">
                <Link to="/voitures">Ajouter d'Autres Véhicules</Link>
              </Button>
              <Button asChild>
                <Link to="/contact">Nous Contacter</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
