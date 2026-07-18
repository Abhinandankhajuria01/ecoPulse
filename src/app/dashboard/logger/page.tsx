"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Activity, Info } from "lucide-react";
import { parseLogActivity } from "@/app/actions/gemini";
import { useUser } from "@/components/user-provider";

export default function ActivityLoggerPage() {
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { logs, addLog } = useUser();

  const handleLog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    try {
      const parsedData = await parseLogActivity(input);
      
      addLog({
        text: input,
        category: parsedData.category,
        amount: parsedData.amount,
        unit: parsedData.unit,
      });
      setInput("");
    } catch {
      alert("Unable to analyze activity at this moment. Please verify your API configuration or try again shortly.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Activity Logger</h1>
        <p className="text-muted-foreground">Log your daily activities using natural language.</p>
      </div>

      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            New Activity
          </CardTitle>
          <CardDescription>
            Just type what you did naturally. Our AI will do the rest.
            For example: &quot;I drove 12km today&quot; or &quot;I ate a beef burger for lunch&quot;
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLog} className="flex gap-3">
            <Input
              placeholder="What did you do?"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="h-14 text-lg bg-background/50 border-primary/20 focus-visible:ring-primary"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              className="h-14 px-8 rounded-xl bg-primary hover:bg-primary/90"
              disabled={isLoading || !input.trim()}
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              ) : (
                <><Send className="w-5 h-5 mr-2" /> Log It</>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          Recent Logs
        </h3>
        
        {logs.length === 0 ? (
          <div className="text-center py-12 glass-card rounded-2xl border-dashed border-2 border-border">
            <Info className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
            <p className="text-muted-foreground font-medium">No activities logged yet today.</p>
            <p className="text-sm text-muted-foreground mt-1">Start typing above to log your first activity!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((log) => (
              <div key={log.id} className="glass-card p-4 rounded-xl flex items-center justify-between animate-in fade-in slide-in-from-top-2">
                <div>
                  <p className="font-medium text-foreground text-lg">&quot;{log.text}&quot;</p>
                  <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                    <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded-md font-medium">
                      {log.category}
                    </span>
                    <span>{log.timestamp}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-destructive">+{log.amount}</div>
                  <div className="text-xs font-medium text-muted-foreground uppercase">{log.unit}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

