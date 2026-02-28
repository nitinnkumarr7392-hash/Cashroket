import React, { useState } from "react";
import { Coins, Gift, Play, RotateCw, Share2, TrendingUp, Wallet } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAppStore } from "../hooks/useAppStore";
import { formatCurrency } from "../lib/utils";
import SpinWheel from "./SpinWheel";

interface HomeScreenProps {
  store: ReturnType<typeof useAppStore>;
}

export default function HomeScreen({ store }: HomeScreenProps) {
  const [showAdLoader, setShowAdLoader] = useState(false);
  const [showSpinWheel, setShowSpinWheel] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDailyCheckIn = () => {
    const result = store.claimDailyCheckIn();
    showToast(result.message, result.success ? "success" : "error");
  };

  const handleWatchAd = () => {
    setShowAdLoader(true);
    setTimeout(() => {
      setShowAdLoader(false);
      const result = store.watchAd();
      showToast(result.message, result.success ? "success" : "error");
    }, 5000);
  };

  const handleSpinComplete = (reward: number) => {
    store.spinWheel(reward);
    showToast(`You won ${reward} coins!`);
    setShowSpinWheel(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-display font-bold">Hello, {store.user?.name.split(" ")[0]}!</h2>
          <p className="text-white/40 text-xs">Ready to blast off today?</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
          <TrendingUp className="text-gold w-5 h-5" />
        </div>
      </div>

      {/* Coin Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="gold-gradient p-6 rounded-3xl shadow-2xl shadow-gold/20 relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
          <RocketIcon className="w-24 h-24 text-black" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
            <Coins className="text-black w-4 h-4" />
            <span className="text-black/60 text-xs font-bold uppercase tracking-wider">Total Balance</span>
          </div>
          <div className="flex items-baseline gap-2">
            <motion.h3
              key={store.coins}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl font-display font-black text-black"
            >
              {store.coins.toLocaleString()}
            </motion.h3>
            <span className="text-black/60 text-sm font-bold">Coins</span>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <div className="bg-black/10 px-3 py-1 rounded-full">
              <span className="text-black font-bold text-sm">≈ {formatCurrency(store.coins / 100)}</span>
            </div>
            <button className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 active:scale-95 transition-transform">
              <Wallet className="w-3 h-3" /> Withdraw
            </button>
          </div>
        </div>
      </motion.div>

      {/* Action Grid */}
      <div className="grid grid-cols-2 gap-4">
        <ActionCard
          icon={Gift}
          title="Daily Check-in"
          desc="Claim 50-200 coins"
          onClick={handleDailyCheckIn}
          color="bg-emerald-500/10 text-emerald-500"
        />
        <ActionCard
          icon={Play}
          title="Watch Ads"
          desc="Earn 30 coins"
          onClick={handleWatchAd}
          color="bg-blue-500/10 text-blue-500"
        />
        <ActionCard
          icon={RotateCw}
          title="Spin Wheel"
          desc="Win up to 500"
          onClick={() => setShowSpinWheel(true)}
          color="bg-purple-500/10 text-purple-500"
        />
        <ActionCard
          icon={Share2}
          title="Referral"
          desc="Earn 500 coins"
          onClick={() => {}}
          color="bg-orange-500/10 text-orange-500"
        />
      </div>

      {/* Referral Info */}
      <div className="glass-card p-4 rounded-2xl flex items-center justify-between">
        <div>
          <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Your Referral Code</p>
          <p className="text-lg font-display font-bold text-gold">{store.user?.referralCode}</p>
        </div>
        <button className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center active:scale-90 transition-transform">
          <Share2 className="w-4 h-4 text-white/60" />
        </button>
      </div>

      {/* Modals & Loaders */}
      <AnimatePresence>
        {showAdLoader && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex flex-center items-center justify-center p-6"
          >
            <div className="text-center space-y-4">
              <div className="w-16 h-16 border-4 border-gold/20 border-t-gold rounded-full animate-spin mx-auto" />
              <h3 className="text-xl font-bold">Watching Ad...</h3>
              <p className="text-white/40 text-sm">Reward will be added in 5 seconds</p>
            </div>
          </motion.div>
        )}

        {showSpinWheel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <div className="w-full max-w-sm bg-[#111] border border-white/10 rounded-3xl p-8 relative">
              <button
                onClick={() => setShowSpinWheel(false)}
                className="absolute top-4 right-4 text-white/40 hover:text-white"
              >
                ✕
              </button>
              <h3 className="text-2xl font-display font-bold text-center mb-8">Lucky Spin</h3>
              <SpinWheel onComplete={handleSpinComplete} />
            </div>
          </motion.div>
        )}

        {toast && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className={`fixed bottom-28 left-6 right-6 p-4 rounded-xl text-center font-bold z-[101] shadow-xl ${
              toast.type === "success" ? "bg-emerald-500 text-white" : "bg-red-500 text-white"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionCard({ icon: Icon, title, desc, onClick, color }: any) {
  return (
    <button
      onClick={onClick}
      className="glass-card p-4 rounded-2xl text-left space-y-3 active:scale-95 transition-transform hover:border-white/20"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h4 className="text-sm font-bold">{title}</h4>
        <p className="text-[10px] text-white/40 font-medium">{desc}</p>
      </div>
    </button>
  );
}

function RocketIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-4 5-4" />
      <path d="M12 15v5s3.03-.55 5-2c2.2-1.62 4-5 4-5" />
    </svg>
  );
}
