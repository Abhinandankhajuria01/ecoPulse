"use client";

import Link from "next/link";
import { Leaf, Menu, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/components/user-provider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { sidebarLinks } from "./sidebar";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function Navbar() {
  const { name } = useUser();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-border/40">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" />}>
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[400px]">
              <SheetHeader className="mb-6">
                <SheetTitle className="flex items-center gap-2 text-left">
                  <div className="bg-primary/20 p-1.5 rounded-xl">
                    <Leaf className="h-5 w-5 text-primary" />
                  </div>
                  EcoPulse
                </SheetTitle>
              </SheetHeader>
              <div className="flex items-center gap-3 mb-8 bg-muted/50 p-4 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-bold text-primary text-lg">{name.substring(0, 2).toUpperCase()}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">{name}&apos;s Profile</p>
                  <p className="text-xs text-muted-foreground">Mobile Access</p>
                </div>
              </div>
              <nav className="flex flex-col gap-2">
                {sidebarLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors",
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
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex items-center gap-2 ml-2 lg:ml-0">
            <div className="bg-primary/20 p-1.5 rounded-xl">
              <Leaf className="h-6 w-6 text-primary" />
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">EcoPulse</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground" aria-label="Notifications">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-destructive rounded-full" />
          </Button>
          
          <div className="hidden sm:flex items-center gap-2 text-sm font-medium bg-muted/50 px-4 py-2 rounded-full">
            <User className="h-4 w-4 text-primary" />
            Hi, {name}
          </div>
          
          <Link href="/dashboard">
            <Button className="rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground">
              Dashboard
            </Button>
          </Link>
        </div>
      </nav>
    </header>
  );
}
