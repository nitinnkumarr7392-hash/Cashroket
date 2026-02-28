import React from "react";
import { LogOut, Mail, Phone, Settings, Shield, User, Wallet } from "lucide-react";
import { useAppStore } from "../hooks/useAppStore";
import { motion } from "motion/react";

interface ProfileScreenProps {
  store: ReturnType<typeof useAppStore>;
}

export default function ProfileScreen({ store }: ProfileScreenProps) {
  const menuItems = [
    { icon: Wallet, label: "Withdraw History", color: "text-gold" },
    { icon: Shield, label: "Privacy Policy", color: "text-blue-500" },
    { icon: Settings, label: "Settings", color: "text-white/40" },
  ];

  return (
    <div className="p-6 space-y-8">
      {/* Profile Header */}
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full gold-gradient p-1 shadow-2xl shadow-gold/20">
            <div className="w-full h-full rounded-full bg-[#0A0A0A] flex items-center justify-center">
              <User className="w-12 h-12 text-gold" />
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-emerald-500 border-4 border-[#0A0A0A] flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-display font-bold">{store.user?.name}</h2>
          <p className="text-white/40 text-sm flex items-center justify-center gap-2">
            <Phone className="w-3 h-3" /> +91 {store.user?.mobile}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 rounded-2xl text-center">
          <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Total Coins</p>
          <p className="text-xl font-display font-black text-gold">{store.coins.toLocaleString()}</p>
        </div>
        <div className="glass-card p-4 rounded-2xl text-center">
          <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Status</p>
          <p className="text-xl font-display font-black text-emerald-500">Active</p>
        </div>
      </div>

      {/* Menu */}
      <div className="space-y-3">
        {menuItems.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={`menu-${i}`}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="w-full glass-card p-4 rounded-2xl flex items-center justify-between active:scale-95 transition-transform"
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-bold text-sm">{item.label}</span>
              </div>
              <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                <span className="text-white/20">›</span>
              </div>
            </motion.button>
          );
        })}

        <motion.button
          onClick={store.logout}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full glass-card p-4 rounded-2xl flex items-center justify-between active:scale-95 transition-transform border-red-500/20"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-bold text-sm text-red-500">Logout Session</span>
          </div>
        </motion.button>
      </div>

      {/* Footer */}
      <div className="text-center pt-8">
        <p className="text-white/20 text-[10px] uppercase font-bold tracking-[0.2em]">CashRocket Pro v1.0.0</p>
        <p className="text-white/10 text-[8px] mt-1">Crafted for Premium Performance</p>
      </div>
    </div>
  );
}
