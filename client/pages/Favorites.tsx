import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Car, CarResponse } from "@shared/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import CarCard from "@/components/CarCard";
import { useFavorites } from "@/hooks/use-favorites";
import { Heart, ArrowLeft, Trash2 } from "lucide-react";

export default function Favorites() {
  const { favorites, clearFavorites } = useFavorites();
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (favorites.length > 0) {
      fetchFavoriteCars();
    } else {
      setLoading(false);
    }
  }, [favorites]);

  const fetchFavoriteCars = async () => {
    try {
      setLoading(true);
      const carPromises = favorites.map(async (id) => {
        try {
          const response = await fetch(`/api/cars/${id}`);
          if (response.ok) {
            const data = (await response.json()) as CarResponse;
            return data.car;
          }
        } catch (error) {
          console.error(`Error fetching car ${id}:`, error);
        }
        return null;
      });

      const fetchedCars = await Promise.all(carPromises);
      setCars(fetchedCars.filter((car): car is Car => car !== null));
    } catch (error) {
      console.error("Error fetching favorite cars:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <Button variant="ghost" asChild className="mb-4">
              <Link to="/" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Retour à l'accueil</span>
              </Link>
            </Button>
            <h1 className="text-3xl font-bold flex items-center space-x-2">
              <Heart className="h-8 w-8 text-red-500" />
              <span>Mes Favoris</span>
              {cars.length > 0 && (
                <span className="text-muted-foreground ml-2">
                  ({cars.length} véhicule{cars.length > 1 ? "s" : ""})
                </span>
              )}
            </h1>
          </div>
          {cars.length > 0 && (
            <Button
              variant="outline"
              onClick={clearFavorites}
              className="flex items-center space-x-2"
            >
              <Trash2 className="h-4 w-4" />
              <span>Vider les favoris</span>
            </Button>
          )}
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {cars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="text-center space-x-4">
              <Button asChild>
                <Link to="/compare?cars=${cars.map(c => c.id).join(',')}">
                  Comparer tous les favoris
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/voitures">Continuer mes recherches</Link>
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h2 className="text-2xl font-semibold mb-4">
                Aucun favori pour le moment
              </h2>
              <p className="text-muted-foreground mb-6">
                Ajoutez des véhicules à vos favoris en cliquant sur le cœur lors
                de votre navigation.
              </p>
              <Button asChild>
                <Link to="/voitures">Découvrir nos véhicules</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
