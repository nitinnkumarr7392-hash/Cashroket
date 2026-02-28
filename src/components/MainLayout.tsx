import React from "react";
import { Home, ListTodo, Wallet, User } from "lucide-react";
import { Screen } from "../types";
import { cn } from "../lib/utils";

interface MainLayoutProps {
  children: React.ReactNode;
  currentScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export default function MainLayout({ children, currentScreen, onScreenChange }: MainLayoutProps) {
  const navItems = [
    { id: "Home", icon: Home, label: "Home" },
    { id: "Tasks", icon: ListTodo, label: "Tasks" },
    { id: "Wallet", icon: Wallet, label: "Wallet" },
    { id: "Profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] pb-24">
      <main className="max-w-md mx-auto min-h-screen relative">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 px-6 py-4 z-50">
        <div className="max-w-md mx-auto flex justify-between items-center">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id as Screen)}
                className={cn(
                  "flex flex-col items-center gap-1 transition-all duration-300 relative",
                  isActive ? "text-gold scale-110" : "text-white/40 hover:text-white/60"
                )}
              >
                {isActive && (
                  <span className="absolute -top-2 w-1 h-1 rounded-full bg-gold shadow-[0_0_8px_#FFD700]" />
                )}
                <Icon className="w-6 h-6" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
