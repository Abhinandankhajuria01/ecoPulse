"use client";

import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Bell, Moon, Sun, Monitor, Check } from "lucide-react";
import { useUser } from "@/components/user-provider";
import { useState } from "react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { name, setName } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(name);

  const handleSaveName = () => {
    if (tempName.trim()) {
      setName(tempName.trim());
    }
    setIsEditing(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and app settings.</p>
      </div>

      <div className="grid gap-6">
        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Profile Settings
            </CardTitle>
            <CardDescription>Update your personal information and profile visibility.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
              <div className="flex-1 mr-4">
                <p className="font-medium text-foreground">Display Name</p>
                {isEditing ? (
                  <Input 
                    value={tempName} 
                    onChange={(e) => setTempName(e.target.value)}
                    className="mt-2"
                    autoFocus
                  />
                ) : (
                  <p className="text-sm text-muted-foreground">{name}</p>
                )}
              </div>
              {isEditing ? (
                <Button onClick={handleSaveName} size="sm" className="bg-primary hover:bg-primary/90">
                  <Check className="w-4 h-4 mr-2" /> Save
                </Button>
              ) : (
                <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">Edit</Button>
              )}
            </div>
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
              <div>
                <p className="font-medium text-foreground">Email Address</p>
                <p className="text-sm text-muted-foreground">alex@example.com</p>
              </div>
              <Button variant="outline" size="sm" disabled>Edit</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Moon className="w-5 h-5 text-primary" />
              Appearance
            </CardTitle>
            <CardDescription>Customize how EcoPulse looks on your device.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button 
                variant={theme === "light" ? "default" : "outline"} 
                className={`flex-1 h-24 flex-col gap-2 ${theme === "light" ? "bg-primary hover:bg-primary/90" : ""}`}
                onClick={() => setTheme("light")}
              >
                <Sun className="w-6 h-6" />
                Light
              </Button>
              <Button 
                variant={theme === "dark" ? "default" : "outline"} 
                className={`flex-1 h-24 flex-col gap-2 ${theme === "dark" ? "bg-primary hover:bg-primary/90" : ""}`}
                onClick={() => setTheme("dark")}
              >
                <Moon className="w-6 h-6" />
                Dark
              </Button>
              <Button 
                variant={theme === "system" ? "default" : "outline"} 
                className={`flex-1 h-24 flex-col gap-2 ${theme === "system" ? "bg-primary hover:bg-primary/90" : ""}`}
                onClick={() => setTheme("system")}
              >
                <Monitor className="w-6 h-6" />
                System
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              Notifications
            </CardTitle>
            <CardDescription>Choose what alerts you want to receive.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-border">
              <div>
                <p className="font-medium text-foreground">Daily Reminders</p>
                <p className="text-sm text-muted-foreground">Get reminded to log your activities.</p>
              </div>
              <Button variant="outline" size="sm" className="bg-primary/10 text-primary border-primary/20">Enabled</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
