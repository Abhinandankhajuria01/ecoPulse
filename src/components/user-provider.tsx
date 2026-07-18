"use client";

import { createContext, useContext, useState, useEffect, useMemo } from "react";

export interface Log {
  id: number;
  text: string;
  category: string;
  amount: number;
  unit: string;
  timestamp: string;
  date: string;
}

interface UserContextType {
  name: string;
  setName: (name: string) => void;
  level: number;
  xp: number;
  title: string;
  logs: Log[];
  streak: number;
  addLog: (log: Omit<Log, "id" | "timestamp" | "date">) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState("Alex");
  const [logs, setLogs] = useState<Log[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedName = localStorage.getItem("ecoPulse_name");
    if (savedName) setName(savedName);

    const savedLogs = localStorage.getItem("ecoPulse_logs");
    if (savedLogs) {
      try {
        setLogs(JSON.parse(savedLogs));
      } catch {
        // Fallback for corrupted storage data
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("ecoPulse_name", name);
      localStorage.setItem("ecoPulse_logs", JSON.stringify(logs));
    }
  }, [name, logs, isLoaded]);

  const addLog = (logData: Omit<Log, "id" | "timestamp" | "date">) => {
    const now = new Date();
    const newLog: Log = {
      ...logData,
      id: Date.now(),
      timestamp: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: now.toISOString().split('T')[0],
    };
    
    setLogs(prev => [newLog, ...prev]);
  };

  const xp = logs.length * 15;
  const level = Math.floor(xp / 100) + 1;
  const titles = ["Seedling", "Sprout", "Green Explorer", "Eco Warrior", "Planet Guardian", "Sustainability Guru"];
  const title = titles[Math.min(level - 1, titles.length - 1)];

  const streak = useMemo(() => {
    if (logs.length === 0) return 0;
    
    const uniqueDates = Array.from(new Set(logs.map(l => l.date))).sort((a, b) => b.localeCompare(a));
    let currentStreak = 0;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < uniqueDates.length; i++) {
      const logDate = new Date(uniqueDates[i]);
      logDate.setHours(0, 0, 0, 0);
      const diffDays = Math.round((today.getTime() - logDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (diffDays === currentStreak || (currentStreak === 0 && diffDays === 1)) {
         currentStreak++;
      } else {
         break;
      }
    }
    return currentStreak;
  }, [logs]);

  return (
    <UserContext.Provider value={{ name, setName, level, xp, title, logs, streak, addLog }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
