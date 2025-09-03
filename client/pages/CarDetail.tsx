import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Car, CarResponse } from "@shared/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import { useAuth } from "@/hooks/use-auth";
import {
  Calendar,
  Gauge,
  Fuel,
  Settings,
  MapPin,
  CheckCircle,
  ArrowLeft,
  Phone,
  Mail,
  Share2,
  ShoppingCart,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function CarDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [car, setCar] = useState<Car | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    if (id) {
      fetchCar(id);
    }
  }, [id]);

  const fetchCar = async (carId: string) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/cars/${carId}`);
      if (!response.ok) {
        throw new Error("Voiture non trouvée");
      }
      const data = (await response.json()) as CarResponse;
      setCar(data.car);
    } catch (error) {
      setError("Erreur lors du chargement des détails de la voiture");
      console.error("Error fetching car:", error);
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

  const getFuelTypeColor = (fuelType: string) => {
    switch (fuelType) {
      case "Électrique":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Hybride":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Diesel":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Essence":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const handlePurchase = () => {
    if (!isAuthenticated) {
      // Redirect to auth page with return URL
      navigate(
        `/auth?redirect=${encodeURIComponent(window.location.pathname)}`,
      );
      return;
    }

    // If authenticated, proceed with purchase flow
    // In a real app, this would redirect to a purchase/checkout page
    alert(`Redirection vers la page d'achat pour ${car?.brand} ${car?.model}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-64 bg-muted rounded"></div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="h-6 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-20 bg-muted rounded"></div>
              </div>
              <div className="space-y-4">
                <div className="h-6 bg-muted rounded w-1/2"></div>
                <div className="h-32 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !car) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Voiture non trouvée</h1>
          <p className="text-muted-foreground mb-6">
            {error || "Cette voiture n'existe pas ou a été supprimée."}
          </p>
          <Button asChild>
            <Link to="/">Retour à l'accueil</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Retour aux véhicules</span>
          </Link>
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={car.images[selectedImageIndex]}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-96 object-cover rounded-lg"
              />
              <div className="absolute top-4 left-4">
                <Badge
                  className={cn(
                    "font-medium",
                    car.isAvailable
                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
                      : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
                  )}
                >
                  {car.isAvailable ? "Disponible" : "Vendu"}
                </Badge>
              </div>
            </div>

            {/* Thumbnail Images */}
            {car.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {car.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={cn(
                      "flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 transition-colors",
                      selectedImageIndex === index
                        ? "border-primary"
                        : "border-transparent",
                    )}
                  >
                    <img
                      src={image}
                      alt={`Vue ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Car Details */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-3xl font-bold">
                  {car.brand} {car.model}
                </h1>
                <Badge className={getFuelTypeColor(car.fuelType)}>
                  {car.fuelType}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-primary">
                {formatPrice(car.price)}
              </p>
            </div>

            {/* Key Specs */}
            <Card>
              <CardHeader>
                <CardTitle>Caractéristiques Principales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Année</p>
                      <p className="font-medium">{car.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Gauge className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Kilométrage
                      </p>
                      <p className="font-medium">
                        {formatMileage(car.mileage)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Settings className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Transmission
                      </p>
                      <p className="font-medium">{car.transmission}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Localisation
                      </p>
                      <p className="font-medium">{car.location}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {car.description}
                </p>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>Équipements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {car.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Actions */}
            <div className="space-y-4">
              <Separator />

              {/* Purchase Button - Only for available cars */}
              {car.isAvailable && (
                <Button
                  size="lg"
                  className="w-full text-lg"
                  onClick={handlePurchase}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {isAuthenticated
                    ? "Acheter ce véhicule"
                    : "Se connecter pour acheter"}
                </Button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Button size="lg" variant="outline" className="w-full">
                  <Phone className="h-5 w-5 mr-2" />
                  Appeler
                </Button>
                <Button size="lg" variant="outline" className="w-full">
                  <Mail className="h-5 w-5 mr-2" />
                  Envoyer un Message
                </Button>
              </div>
              <Button variant="ghost" className="w-full">
                <Share2 className="h-4 w-4 mr-2" />
                Partager cette annonce
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Informations Supplémentaires</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  Type de carrosserie:
                </span>
                <span className="font-medium">{car.bodyType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Couleur:</span>
                <span className="font-medium">{car.color}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ajoutée le:</span>
                <span className="font-medium">
                  {new Date(car.createdAt).toLocaleDateString("fr-FR")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Mise à jour:</span>
                <span className="font-medium">
                  {new Date(car.updatedAt).toLocaleDateString("fr-FR")}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Financement</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Nous proposons plusieurs options de financement pour faciliter
                votre achat.
              </p>
              <Button variant="outline" asChild className="w-full">
                <Link to="/financement">
                  Découvrir nos Solutions de Financement
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
