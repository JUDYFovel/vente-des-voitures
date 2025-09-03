import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { CreditCard, Calculator, FileText } from "lucide-react";

export default function Financing() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Solutions de Financement</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Nous vous accompagnons dans le financement de votre véhicule avec
            des solutions adaptées à votre budget.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="text-center">
            <CardHeader>
              <CreditCard className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Crédit Auto</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Financement jusqu'à 100% du véhicule avec des taux avantageux.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <Calculator className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Simulation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Calculez vos mensualités en ligne en quelques clics.
              </p>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
              <CardTitle>Dossier Rapide</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Constitution et traitement rapide de votre dossier.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <p className="text-muted-foreground mb-6">
            Page détaillée en cours de développement.
          </p>
          <div className="space-x-4">
            <Button asChild>
              <Link to="/contact">Nous Contacter</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/">Retour à l'accueil</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
