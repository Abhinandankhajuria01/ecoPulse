"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressRing } from "@/components/ui/progress-ring";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Trophy, Zap } from "lucide-react";
import { useUser } from "@/components/user-provider";
import { WeeklyTrendChart } from "@/components/dashboard/weekly-trend-chart";
import { CategoryBreakdownChart } from "@/components/dashboard/category-breakdown-chart";

export default function DashboardPage() {
  const { name, level, title, logs, streak, xp } = useUser();
  
  const today = new Date().toISOString().split('T')[0];
  const currentEmissions = logs
    .filter(log => log.date === today)
    .reduce((sum, log) => sum + Number(log.amount), 0);
    
  const targetEmissions = 10;
  const progressPercentage = Math.min((currentEmissions / targetEmissions) * 100, 100);

  const categorySums = logs.reduce((acc, log) => {
    acc[log.category] = (acc[log.category] || 0) + Number(log.amount);
    return acc;
  }, {} as Record<string, number>);

  const totalEmissions = Object.values(categorySums).reduce((a, b) => a + b, 0);

  const colors = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)", "var(--color-chart-5)"];
  const categoryData = totalEmissions === 0 
    ? [{ name: "No Data", value: 100, color: "var(--muted)" }] 
    : Object.entries(categorySums)
        .filter(([, value]) => value > 0)
        .map(([catName, value], index) => ({
          name: catName,
          value: Math.round((value / totalEmissions) * 100),
          color: colors[index % colors.length]
        }));

  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const weeklyData = Array.from({ length: 7 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const dayName = days[d.getDay()];
    const dayEmissions = logs
      .filter(log => log.date === dateStr)
      .reduce((sum, log) => sum + Number(log.amount), 0);
    return { name: dayName, emissions: dayEmissions };
  });

  const topCategory = Object.entries(categorySums).sort((a, b) => b[1] - a[1])[0]?.[0];
  const insightText = topCategory 
    ? `${topCategory} is your highest emission category. Consider evaluating eco-friendly alternatives for your next ${topCategory.toLowerCase()} activity.`
    : "Log your initial activity to activate automated advisory insights and baseline metrics.";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {name}</h1>
          <p className="text-muted-foreground">Here is your sustainability overview for today.</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full font-medium">
          <Trophy className="w-5 h-5" />
          <span>Level {level}: {title}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 glass-card border-none">
          <CardHeader>
            <CardTitle>Daily Carbon Score</CardTitle>
            <CardDescription>Your emissions for today</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center pb-8">
            <ProgressRing
              progress={100 - progressPercentage}
              size={220}
              strokeWidth={16}
              text={<AnimatedCounter value={currentEmissions} decimals={1} suffix=" kg" />}
              subtext="CO₂ Equivalent"
              className="text-primary"
            />
          </CardContent>
        </Card>

        <Card className="md:col-span-2 glass-card border-none">
          <CardHeader>
            <CardTitle>Weekly Trend</CardTitle>
            <CardDescription>Your carbon footprint over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent className="h-[250px]">
            <WeeklyTrendChart data={weeklyData} />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle>Emissions Breakdown</CardTitle>
            <CardDescription>Where your emissions are coming from</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between h-[250px]">
            <CategoryBreakdownChart data={categoryData} />
            <div className="w-1/2 flex flex-col gap-3 pr-4">
              {categoryData.map((category, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                    <span className="font-medium text-foreground">{category.name}</span>
                  </div>
                  <span className="text-muted-foreground">{category.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="glass-card border-none bg-gradient-to-br from-primary/10 to-secondary/10">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 p-3 rounded-2xl">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">AI Insight</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {insightText}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg mb-1 text-foreground">Today&apos;s Streak</h3>
                  <p className="text-muted-foreground">Keep it up! You&apos;re on a roll.</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-primary">{streak} {streak === 1 ? 'Day' : 'Days'}</div>
                  <div className="text-sm text-secondary font-medium">+{xp} XP Earned</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
