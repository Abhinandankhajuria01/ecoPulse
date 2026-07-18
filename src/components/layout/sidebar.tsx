"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquare, 
  Trophy, 
  UploadCloud, 
  Users, 
  Settings,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/components/user-provider";

export const sidebarLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Activity Logger", href: "/dashboard/logger", icon: Activity },
  { name: "AI Coach", href: "/dashboard/coach", icon: MessageSquare },
  { name: "Future Simulator", href: "/dashboard/simulator", icon: Activity },
  { name: "Challenges", href: "/dashboard/challenges", icon: Trophy },
  { name: "Upload Center", href: "/dashboard/upload", icon: UploadCloud },
  { name: "Community", href: "/dashboard/community", icon: Users },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { name, level, title, streak } = useUser();
  const streakProgress = streak === 0 ? 0 : streak % 7 === 0 ? 100 : (streak % 7) * (100 / 7);

  return (
    <aside className="w-64 hidden lg:flex flex-col border-r border-border/40 glass h-[calc(100vh-4rem)] sticky top-16">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="font-bold text-primary text-lg">{name.substring(0, 2).toUpperCase()}</span>
          </div>
          <div>
            <p className="font-semibold text-sm">{name}&apos;s Profile</p>
            <p className="text-xs text-muted-foreground">Level {level} • {title}</p>
          </div>
        </div>

        <nav className="space-y-1">
          {sidebarLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="mt-auto p-6 border-t border-border/40">
        <div className="glass-card rounded-2xl p-4 bg-gradient-to-b from-primary/5 to-secondary/5">
          <h4 className="font-semibold text-sm mb-1">Daily Streak</h4>
          <div className="flex items-end gap-2">
            <span className="text-3xl font-bold text-primary">{streak}</span>
            <span className="text-sm text-muted-foreground mb-1">{streak === 1 ? 'day' : 'days'}</span>
          </div>
          <div className="mt-3 w-full bg-primary/20 rounded-full h-1.5">
            <div 
              className="bg-primary h-1.5 rounded-full transition-all duration-1000" 
              style={{ width: `${streakProgress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </aside>
  );
}
