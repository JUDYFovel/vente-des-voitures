import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Car,
  Shield,
  Menu,
  X,
  Heart,
  GitCompare,
  Calculator,
  User,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useFavorites } from "@/hooks/use-favorites";
import { useAuth } from "@/hooks/use-auth";

export default function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { favorites } = useFavorites();
  const { user, isAuthenticated, logout } = useAuth();

  const isActive = (path: string) => location.pathname === path;
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80">
            <Car className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold text-foreground">
              AutoPremium
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {!isAdmin && (
              <>
                <Link
                  to="/"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/") ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  Accueil
                </Link>
                <Link
                  to="/voitures"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/voitures")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  Nos Véhicules
                </Link>
                <Link
                  to="/financement"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/financement")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  Financement
                </Link>
                <Link
                  to="/contact"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/contact")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  Contact
                </Link>
              </>
            )}

            {/* Client-only navigation items */}
            {!isAdmin && (
              <div className="flex items-center space-x-4">
                <Link
                  to="/calculateur"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary flex items-center space-x-1",
                    isActive("/calculateur")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  <Calculator className="h-4 w-4" />
                  <span>Calculateur</span>
                </Link>

                <Link
                  to="/favoris"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary flex items-center space-x-1 relative",
                    isActive("/favoris")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  <Heart className="h-4 w-4" />
                  <span>Favoris</span>
                  {favorites.length > 0 && (
                    <Badge variant="secondary" className="ml-1 text-xs">
                      {favorites.length}
                    </Badge>
                  )}
                </Link>
              </div>
            )}

            {isAdmin && (
              <>
                <Link
                  to="/admin"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/admin")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/cars"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/admin/cars")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  Véhicules
                </Link>
                <Link
                  to="/admin/clients"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/admin/clients")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  Clients
                </Link>
                <Link
                  to="/admin/purchases"
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary",
                    isActive("/admin/purchases")
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                >
                  Achats
                </Link>
              </>
            )}

            {/* User Authentication */}
            {!isAdmin && (
              <div className="flex items-center space-x-4">
                {isAuthenticated ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="sm">
                        <User className="h-4 w-4 mr-2" />
                        {user?.firstName || "Mon Compte"}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuItem asChild>
                        <Link to="/profile" className="flex items-center">
                          <User className="h-4 w-4 mr-2" />
                          Mon Profil
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/favoris" className="flex items-center">
                          <Heart className="h-4 w-4 mr-2" />
                          Mes Favoris
                          {favorites.length > 0 && (
                            <Badge variant="secondary" className="ml-auto">
                              {favorites.length}
                            </Badge>
                          )}
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={logout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Se déconnecter
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/auth" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Connexion</span>
                    </Link>
                  </Button>
                )}

                <Button variant="outline" size="sm" asChild>
                  <Link to="/admin" className="flex items-center space-x-2">
                    <Shield className="h-4 w-4" />
                    <span>Admin</span>
                  </Link>
                </Button>
              </div>
            )}

            {/* Return to Client View */}
            {isAdmin && (
              <Button variant="outline" size="sm" asChild>
                <Link to="/" className="flex items-center space-x-2">
                  <Car className="h-4 w-4" />
                  <span>Vue Client</span>
                </Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2">
            {!isAdmin && (
              <>
                <Link
                  to="/"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Accueil
                </Link>
                <Link
                  to="/voitures"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/voitures")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Nos Véhicules
                </Link>
                <Link
                  to="/financement"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/financement")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Financement
                </Link>
                <Link
                  to="/contact"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/contact")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
                <Link
                  to="/calculateur"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/calculateur")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center space-x-2">
                    <Calculator className="h-4 w-4" />
                    <span>Calculateur</span>
                  </div>
                </Link>
                <Link
                  to="/favoris"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/favoris")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Heart className="h-4 w-4" />
                      <span>Favoris</span>
                    </div>
                    {favorites.length > 0 && (
                      <Badge variant="secondary" className="text-xs">
                        {favorites.length}
                      </Badge>
                    )}
                  </div>
                </Link>

                <div className="pt-4 space-y-2">
                  {isAuthenticated ? (
                    <>
                      <div className="px-3 py-2 text-sm text-muted-foreground border-b">
                        Connecté en tant que {user?.firstName}
                      </div>
                      <Link
                        to="/profile"
                        className="block px-3 py-2 text-sm font-medium rounded-md transition-colors text-muted-foreground hover:text-primary hover:bg-accent"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4" />
                          <span>Mon Profil</span>
                        </div>
                      </Link>
                      <button
                        onClick={() => {
                          logout();
                          setMobileMenuOpen(false);
                        }}
                        className="w-full text-left px-3 py-2 text-sm font-medium rounded-md transition-colors text-muted-foreground hover:text-primary hover:bg-accent"
                      >
                        <div className="flex items-center space-x-2">
                          <LogOut className="h-4 w-4" />
                          <span>Se déconnecter</span>
                        </div>
                      </button>
                    </>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="w-full"
                    >
                      <Link
                        to="/auth"
                        className="flex items-center justify-center space-x-2"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <User className="h-4 w-4" />
                        <span>Connexion</span>
                      </Link>
                    </Button>
                  )}

                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="w-full"
                  >
                    <Link
                      to="/admin"
                      className="flex items-center justify-center space-x-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Shield className="h-4 w-4" />
                      <span>Admin</span>
                    </Link>
                  </Button>
                </div>
              </>
            )}

            {isAdmin && (
              <>
                <Link
                  to="/admin"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/admin")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/cars"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/admin/cars")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Véhicules
                </Link>
                <Link
                  to="/admin/clients"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/admin/clients")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Clients
                </Link>
                <Link
                  to="/admin/purchases"
                  className={cn(
                    "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive("/admin/purchases")
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-primary hover:bg-accent",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Achats
                </Link>
                <div className="pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="w-full"
                  >
                    <Link
                      to="/"
                      className="flex items-center justify-center space-x-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Car className="h-4 w-4" />
                      <span>Vue Client</span>
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
