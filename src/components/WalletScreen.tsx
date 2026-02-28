import React, { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Clock, Coins, History, IndianRupee, Wallet } from "lucide-react";
import { useAppStore } from "../hooks/useAppStore";
import { formatCurrency } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";
import { format, parseISO } from "date-fns";

interface WalletScreenProps {
  store: ReturnType<typeof useAppStore>;
}

export default function WalletScreen({ store }: WalletScreenProps) {
  const [amount, setAmount] = useState("");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleWithdraw = () => {
    const numAmount = parseInt(amount);
    if (!numAmount || isNaN(numAmount)) {
      showToast("Enter a valid amount", "error");
      return;
    }
    const result = store.withdraw(numAmount);
    showToast(result.message, result.success ? "success" : "error");
    if (result.success) setAmount("");
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-display font-bold">My Wallet</h2>

      {/* Balance Card */}
      <div className="bg-[#111] border border-white/10 p-6 rounded-3xl space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-1">Available Balance</p>
            <div className="flex items-baseline gap-2">
              <h3 className="text-3xl font-display font-black text-gold">{store.coins.toLocaleString()}</h3>
              <span className="text-white/40 text-xs font-bold uppercase">Coins</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center">
            <Wallet className="text-gold w-6 h-6" />
          </div>
        </div>
        <div className="h-px bg-white/5 w-full" />
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-white/40" />
            <span className="text-xl font-bold">{formatCurrency(store.coins / 100)}</span>
          </div>
          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-2 py-1 rounded-md">
            Verified
          </span>
        </div>
      </div>

      {/* Withdraw Form */}
      <div className="space-y-4">
        <h4 className="text-sm font-bold uppercase tracking-wider text-white/40 ml-1">Withdraw Funds</h4>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 font-bold">₹</span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount (Min ₹10)"
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-4 py-4 focus:outline-none focus:border-gold/50 transition-colors font-bold"
          />
        </div>
        <p className="text-[10px] text-white/30 px-1">
          * 1000 Coins = ₹10. Minimum withdrawal is ₹10 (1000 coins).
        </p>
        <button
          onClick={handleWithdraw}
          className="w-full gold-gradient text-black font-black py-4 rounded-2xl shadow-lg shadow-gold/20 active:scale-95 transition-transform"
        >
          Withdraw Now
        </button>
      </div>

      {/* History */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-white/40 ml-1">
          <History className="w-4 h-4" />
          <h4 className="text-xs font-bold uppercase tracking-wider">Withdrawal History</h4>
        </div>

        <div className="space-y-3">
          {store.withdrawals.length === 0 ? (
            <div className="text-center py-12 glass-card rounded-3xl border-dashed">
              <Clock className="w-8 h-8 text-white/10 mx-auto mb-2" />
              <p className="text-white/20 text-sm">No withdrawals yet</p>
            </div>
          ) : (
            store.withdrawals.map((w, i) => (
              <motion.div
                key={w.id}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-4 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm">Withdrawal Request</h5>
                    <p className="text-[10px] text-white/30">{format(parseISO(w.date), "MMM dd, yyyy • hh:mm a")}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gold">-{w.coins} C</p>
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${
                    w.status === "Pending" ? "text-orange-500" : "text-emerald-500"
                  }`}>
                    {w.status}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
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
