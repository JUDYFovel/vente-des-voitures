import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Car } from "@shared/api";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/use-favorites";
import { useAuth } from "@/hooks/use-auth";
import {
  Fuel,
  Gauge,
  Calendar,
  MapPin,
  Settings,
  Eye,
  Edit,
  Trash2,
  Heart,
  GitCompare,
  ShoppingCart,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CarCardProps {
  car: Car;
  showActions?: boolean;
  onEdit?: (car: Car) => void;
  onDelete?: (carId: string) => void;
  showClientActions?: boolean;
}

export default function CarCard({
  car,
  showActions = false,
  onEdit,
  onDelete,
  showClientActions = true,
}: CarCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { isAuthenticated } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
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

  const addToCompare = () => {
    const currentCars = searchParams.get("cars")?.split(",") || [];
    if (!currentCars.includes(car.id) && currentCars.length < 3) {
      const newCars = [...currentCars, car.id];
      window.open(`/compare?cars=${newCars.join(",")}`, "_blank");
    }
  };

  const canAddToCompare = () => {
    const currentCars = searchParams.get("cars")?.split(",") || [];
    return !currentCars.includes(car.id) && currentCars.length < 3;
  };

  const handlePurchase = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate(`/auth?redirect=${encodeURIComponent(`/voiture/${car.id}`)}`);
      return;
    }

    // If authenticated, proceed with purchase flow
    alert(`Redirection vers la page d'achat pour ${car.brand} ${car.model}`);
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative">
        <img
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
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
        <div className="absolute top-3 right-3 flex space-x-2">
          <Badge className={getFuelTypeColor(car.fuelType)}>
            {car.fuelType}
          </Badge>
          {showClientActions && (
            <>
              <Button
                variant="secondary"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={(e) => {
                  e.preventDefault();
                  toggleFavorite(car.id);
                }}
              >
                <Heart
                  className={cn(
                    "h-4 w-4",
                    isFavorite(car.id)
                      ? "fill-red-500 text-red-500"
                      : "text-muted-foreground",
                  )}
                />
              </Button>
              {canAddToCompare() && (
                <Button
                  variant="secondary"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={(e) => {
                    e.preventDefault();
                    addToCompare();
                  }}
                >
                  <GitCompare className="h-4 w-4" />
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">
              {car.brand} {car.model}
            </h3>
            <p className="text-xl font-bold text-primary">
              {formatPrice(car.price)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4" />
              <span>{car.year}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Gauge className="h-4 w-4" />
              <span>{formatMileage(car.mileage)}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>{car.transmission}</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>{car.location}</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {car.description}
          </p>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <div className="flex gap-2 w-full">
          {!showActions && (
            <Button asChild className="flex-1">
              <Link
                to={`/voiture/${car.id}`}
                className="flex items-center justify-center space-x-2"
              >
                <Eye className="h-4 w-4" />
                <span>Voir Détails</span>
              </Link>
            </Button>
          )}

          {showActions && (
            <>
              <Button asChild variant="outline" className="flex-1">
                <Link
                  to={`/voiture/${car.id}`}
                  className="flex items-center justify-center space-x-2"
                >
                  <Eye className="h-4 w-4" />
                  <span>Voir</span>
                </Link>
              </Button>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => onEdit?.(car)}
              >
                <Edit className="h-4 w-4 mr-2" />
                Modifier
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete?.(car.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
