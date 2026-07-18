"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Droplet, Zap, Utensils, Award, CheckCircle2 } from "lucide-react";
import { useState } from "react";

const initialChallenges = [
  { id: 1, title: "Use a reusable bottle", points: 10, category: "Waste", icon: Droplet, completed: false },
  { id: 2, title: "Eat one vegetarian meal", points: 15, category: "Food", icon: Utensils, completed: false },
  { id: 3, title: "Turn off standby appliances", points: 20, category: "Energy", icon: Zap, completed: false },
];

export default function ChallengesPage() {
  const [challenges, setChallenges] = useState(initialChallenges);
  const [xp, setXp] = useState(450);
  const xpNeeded = 500;

  const toggleChallenge = (id: number, points: number) => {
    setChallenges(challenges.map(c => {
      if (c.id === id) {
        if (!c.completed) setXp(prev => prev + points);
        else setXp(prev => prev - points);
        return { ...c, completed: !c.completed };
      }
      return c;
    }));
  };

  const progress = (xp / xpNeeded) * 100;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Eco Challenges</h1>
          <p className="text-muted-foreground">Complete daily tasks to earn XP and level up.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-muted-foreground mb-1">{xp} / {xpNeeded} XP to Level 6</p>
          <div className="w-48 bg-primary/20 rounded-full h-2.5">
            <div className="bg-primary h-2.5 rounded-full transition-all duration-500" style={{ width: `${Math.min(progress, 100)}%` }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="glass-card border-none bg-gradient-to-br from-primary/10 to-transparent">
          <CardHeader className="pb-2">
            <CardTitle className="text-xl">Level 5</CardTitle>
            <CardDescription>Current Rank</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-3 rounded-2xl">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <span className="font-bold text-lg text-foreground">Green Explorer</span>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 glass-card border-none">
          <CardHeader>
            <CardTitle>Daily Challenges</CardTitle>
            <CardDescription>Resets in 14h 22m</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {challenges.map((challenge) => {
              const Icon = challenge.icon;
              return (
                <div 
                  key={challenge.id} 
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    challenge.completed 
                      ? "bg-primary/5 border-primary/20 opacity-70" 
                      : "bg-background/50 border-border hover:border-primary/50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${challenge.completed ? "bg-primary/20" : "bg-muted"}`}>
                      <Icon className={`w-5 h-5 ${challenge.completed ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div>
                      <h4 className={`font-semibold ${challenge.completed ? "line-through text-muted-foreground" : ""}`}>
                        {challenge.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">+{challenge.points} XP</p>
                    </div>
                  </div>
                  <Button 
                    variant={challenge.completed ? "outline" : "default"}
                    onClick={() => toggleChallenge(challenge.id, challenge.points)}
                    className={challenge.completed ? "text-primary border-primary hover:bg-primary/10" : "bg-primary"}
                  >
                    {challenge.completed ? (
                      <><CheckCircle2 className="w-4 h-4 mr-2" /> Done</>
                    ) : "Complete"}
                  </Button>
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-12">
        <h3 className="text-xl font-bold mb-6">Upcoming Badges</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="glass-card border-none text-center opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all cursor-not-allowed">
              <CardContent className="pt-6">
                <Award className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <h4 className="font-semibold text-sm">Mystery Badge</h4>
                <p className="text-xs text-muted-foreground mt-1">Unlock at Lvl {i*5 + 5}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
