import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import {
  Calculator,
  TrendingUp,
  DollarSign,
  Calendar,
  ArrowLeft,
  Info,
} from "lucide-react";

export default function FinancingCalculator() {
  const [vehiclePrice, setVehiclePrice] = useState(30000);
  const [downPayment, setDownPayment] = useState(6000);
  const [loanTerm, setLoanTerm] = useState(60);
  const [interestRate, setInterestRate] = useState(4.5);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    calculateLoan();
  }, [vehiclePrice, downPayment, loanTerm, interestRate]);

  const calculateLoan = () => {
    const principal = vehiclePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm;

    if (principal <= 0 || monthlyRate <= 0 || numPayments <= 0) {
      setMonthlyPayment(0);
      setTotalInterest(0);
      setTotalAmount(0);
      return;
    }

    const monthlyPaymentCalc =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);

    const totalAmountCalc = monthlyPaymentCalc * numPayments;
    const totalInterestCalc = totalAmountCalc - principal;

    setMonthlyPayment(monthlyPaymentCalc);
    setTotalInterest(totalInterestCalc);
    setTotalAmount(totalAmountCalc + downPayment);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "EUR",
    }).format(amount);
  };

  const downPaymentPercentage = ((downPayment / vehiclePrice) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" asChild className="mb-6">
          <Link to="/financement" className="flex items-center space-x-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Retour au financement</span>
          </Link>
        </Button>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">
            Calculateur de Financement
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Simulez votre crédit automobile et découvrez vos mensualités
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calculator className="h-5 w-5" />
                <span>Paramètres du Financement</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Vehicle Price */}
              <div className="space-y-2">
                <Label htmlFor="vehiclePrice">Prix du Véhicule</Label>
                <Input
                  id="vehiclePrice"
                  type="number"
                  value={vehiclePrice}
                  onChange={(e) => setVehiclePrice(Number(e.target.value))}
                  min="1000"
                  max="200000"
                />
                <Slider
                  value={[vehiclePrice]}
                  onValueChange={(value) => setVehiclePrice(value[0])}
                  min={5000}
                  max={100000}
                  step={1000}
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground">
                  {formatCurrency(vehiclePrice)}
                </p>
              </div>

              {/* Down Payment */}
              <div className="space-y-2">
                <Label htmlFor="downPayment">
                  Apport Personnel ({downPaymentPercentage}%)
                </Label>
                <Input
                  id="downPayment"
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  min="0"
                  max={vehiclePrice}
                />
                <Slider
                  value={[downPayment]}
                  onValueChange={(value) => setDownPayment(value[0])}
                  min={0}
                  max={vehiclePrice}
                  step={500}
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground">
                  {formatCurrency(downPayment)}
                </p>
              </div>

              {/* Loan Term */}
              <div className="space-y-2">
                <Label htmlFor="loanTerm">
                  Durée du Prêt ({Math.round(loanTerm / 12)} an
                  {loanTerm > 12 ? "s" : ""})
                </Label>
                <Input
                  id="loanTerm"
                  type="number"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  min="12"
                  max="84"
                />
                <Slider
                  value={[loanTerm]}
                  onValueChange={(value) => setLoanTerm(value[0])}
                  min={12}
                  max={84}
                  step={6}
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground">{loanTerm} mois</p>
              </div>

              {/* Interest Rate */}
              <div className="space-y-2">
                <Label htmlFor="interestRate">Taux d'Intérêt Annuel</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  min="0.1"
                  max="15"
                />
                <Slider
                  value={[interestRate]}
                  onValueChange={(value) => setInterestRate(value[0])}
                  min={1}
                  max={12}
                  step={0.1}
                  className="mt-2"
                />
                <p className="text-sm text-muted-foreground">
                  {interestRate.toFixed(1)}% par an
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {/* Monthly Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span>Mensualité</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <p className="text-4xl font-bold text-primary mb-2">
                    {formatCurrency(monthlyPayment)}
                  </p>
                  <p className="text-muted-foreground">par mois</p>
                </div>
              </CardContent>
            </Card>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center space-x-2">
                    <DollarSign className="h-4 w-4" />
                    <span>Montant Financé</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold">
                    {formatCurrency(vehiclePrice - downPayment)}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4" />
                    <span>Intérêts Totaux</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-orange-600">
                    {formatCurrency(totalInterest)}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Total Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>Récapitulatif du Financement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Prix du véhicule:</span>
                    <span className="font-semibold">
                      {formatCurrency(vehiclePrice)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Apport personnel:</span>
                    <span className="font-semibold">
                      -{formatCurrency(downPayment)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Montant financé:</span>
                    <span className="font-semibold">
                      {formatCurrency(vehiclePrice - downPayment)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Intérêts totaux:</span>
                    <span className="font-semibold text-orange-600">
                      +{formatCurrency(totalInterest)}
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Coût total:</span>
                    <span className="font-bold">
                      {formatCurrency(totalAmount)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Info Card */}
            <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950 dark:border-blue-800">
              <CardContent className="pt-6">
                <div className="flex space-x-3">
                  <Info className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">
                      Simulation indicative
                    </p>
                    <p className="text-blue-700 dark:text-blue-200">
                      Cette simulation est donnée à titre indicatif. Les
                      conditions réelles peuvent varier selon votre profil et
                      l'organisme prêteur.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-4">
              <Button asChild className="w-full" size="lg">
                <Link to="/contact">Demander un Financement</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/voitures">Parcourir les Véhicules</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
