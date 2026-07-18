"use client";

import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Medal, Crown } from "lucide-react";
import { useUser } from "@/components/user-provider";

const dummyUsers = [
  { name: "Sarah Jenkins", xp: 12450, level: "Planet Guardian", avatar: "SJ", isUser: false },
  { name: "David Chen", xp: 11200, level: "Planet Guardian", avatar: "DC", isUser: false },
  { name: "Emma Wilson", xp: 9800, level: "Eco Warrior", avatar: "EW", isUser: false },
  { name: "Michael Chang", xp: 7200, level: "Green Explorer", avatar: "MC", isUser: false },
  { name: "Sophia Martinez", xp: 6800, level: "Green Explorer", avatar: "SM", isUser: false },
  { name: "James Taylor", xp: 5100, level: "Beginner", avatar: "JT", isUser: false },
];

export default function CommunityPage() {
  const { name, xp, title } = useUser();

  const { leaderboardData, userRank, nextUser } = useMemo(() => {
    const allUsers = [
      ...dummyUsers,
      { 
        name: `${name} (You)`, 
        xp: xp, 
        level: title, 
        avatar: name.substring(0, 2).toUpperCase(), 
        isUser: true 
      }
    ];

    allUsers.sort((a, b) => b.xp - a.xp);

    const ranked = allUsers.map((user, index) => ({
      ...user,
      rank: index + 1
    }));

    const uRankIndex = ranked.findIndex(u => u.isUser);
    const uRank = ranked[uRankIndex].rank;
    const nUser = uRankIndex > 0 ? ranked[uRankIndex - 1] : null;

    return { leaderboardData: ranked, userRank: uRank, nextUser: nUser };
  }, [name, xp, title]);

  const totalUsers = leaderboardData.length;
  const percentile = Math.max(1, Math.round((userRank / totalUsers) * 100));
  
  const xpAway = nextUser ? nextUser.xp - xp : 0;
  const progressPercent = nextUser ? Math.max(0, Math.min(100, 100 - (xpAway / nextUser.xp) * 100)) : 100;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Community Leaderboard</h1>
        <p className="text-muted-foreground">See how you stack up against friends and the global community.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle>Global Rankings</CardTitle>
              <CardDescription>Top eco-warriors this month</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboardData.map((user) => (
                  <div 
                    key={user.rank} 
                    className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                      user.isUser ? "bg-primary/10 border-primary/20 border" : "hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 font-bold text-center text-muted-foreground flex items-center justify-center">
                        {user.rank === 1 ? <Crown className="w-6 h-6 text-yellow-500" /> : 
                         user.rank === 2 ? <Medal className="w-6 h-6 text-gray-400" /> : 
                         user.rank === 3 ? <Medal className="w-6 h-6 text-amber-700" /> : 
                         `#${user.rank}`}
                      </div>
                      <Avatar className="h-10 w-10 border border-border">
                        <AvatarFallback className={user.isUser ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}>
                          {user.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className={`font-semibold ${user.isUser ? "text-primary" : ""}`}>{user.name}</p>
                        <p className="text-xs text-muted-foreground">{user.level}</p>
                      </div>
                    </div>
                    <div className="font-bold font-mono text-lg">
                      {user.xp.toLocaleString()} <span className="text-xs text-muted-foreground">XP</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="glass-card border-none bg-gradient-to-br from-secondary/10 to-transparent">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-background rounded-full flex items-center justify-center mb-4 shadow-sm border border-border">
                  <Trophy className="w-10 h-10 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-1">Your Standing</h3>
                <p className="text-muted-foreground mb-4">Top {percentile}% globally</p>
                
                <div className="w-full space-y-2">
                  {nextUser ? (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Next Rank: {nextUser.name.split(' ')[0]}</span>
                        <span className="font-medium text-secondary">{xpAway.toLocaleString()} XP away</span>
                      </div>
                      <div className="w-full bg-secondary/20 rounded-full h-2">
                        <div className="bg-secondary h-2 rounded-full transition-all duration-1000" style={{ width: `${progressPercent}%` }}></div>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <span className="font-bold text-primary">You are #1!</span>
                      <div className="w-full bg-secondary/20 rounded-full h-2">
                        <div className="bg-secondary h-2 rounded-full w-full"></div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
