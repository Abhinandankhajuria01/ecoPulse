"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calculator, Trees, Route, Zap } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { simulateFutureScenario } from "@/app/actions/gemini";

export default function SimulatorPage() {
  const [scenario, setScenario] = useState("");
  const [isSimulating, setIsSimulating] = useState(false);
  const [result, setResult] = useState<null | {
    savings: number;
    trees: number;
    km: number;
    kwh: number;
  }>(null);

  const handleSimulate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scenario.trim() || isSimulating) return;

    setIsSimulating(true);
    try {
      const data = await simulateFutureScenario(scenario);
      setResult(data);
    } catch {
      alert("Unable to compute simulation metrics right now. Please verify your connection and try again.");
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Future Simulator</h1>
        <p className="text-muted-foreground">Test hypothetical scenarios to see your potential impact.</p>
      </div>

      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-primary" />
            What if...?
          </CardTitle>
          <CardDescription>
            Enter a lifestyle change like &quot;What if I cycle to work 3 days a week?&quot; to estimate your annual savings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSimulate} className="flex flex-col md:flex-row gap-3">
            <Input
              placeholder="e.g., What if I go vegan for a year?"
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="h-14 text-lg flex-1 bg-background/50 border-primary/20 focus-visible:ring-primary"
              disabled={isSimulating}
            />
            <Button 
              type="submit" 
              className="h-14 px-8 rounded-xl bg-primary hover:bg-primary/90"
              disabled={isSimulating || !scenario.trim()}
            >
              {isSimulating ? (
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                "Simulate Impact"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in zoom-in-95 duration-500">
          <Card className="glass-card border-none col-span-1 md:col-span-2 lg:col-span-4 bg-gradient-to-r from-primary/20 to-secondary/20">
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground font-medium mb-2 uppercase tracking-wider">Estimated Annual Savings</p>
              <div className="text-5xl md:text-7xl font-black text-foreground drop-shadow-sm flex justify-center items-end gap-2">
                <AnimatedCounter value={result.savings} decimals={1} />
                <span className="text-2xl text-muted-foreground pb-2">kg CO₂</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
                <Trees className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold mb-1">
                <AnimatedCounter value={result.trees} />
              </div>
              <p className="text-sm text-muted-foreground">Trees Planted Equivalent</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 rounded-2xl bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                <Route className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-3xl font-bold mb-1">
                <AnimatedCounter value={result.km} /> km
              </div>
              <p className="text-sm text-muted-foreground">Car Travel Avoided</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-none lg:col-span-2">
            <CardContent className="p-6 text-center flex flex-col items-center justify-center h-full">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-amber-500" />
              </div>
              <div className="text-3xl font-bold mb-1">
                <AnimatedCounter value={result.kwh} /> kWh
              </div>
              <p className="text-sm text-muted-foreground">Electricity Saved</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
