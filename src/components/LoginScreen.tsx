import React, { useState } from "react";
import { Rocket } from "lucide-react";
import { motion } from "motion/react";

interface LoginScreenProps {
  onLogin: (name: string, mobile: string) => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && mobile.length === 10) {
      onLogin(name, mobile);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#0A0A0A]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-12 flex flex-col items-center"
      >
        <div className="w-20 h-20 gold-gradient rounded-2xl flex items-center justify-center shadow-lg shadow-gold/20 mb-4">
          <Rocket className="text-black w-10 h-10" />
        </div>
        <h1 className="text-3xl font-display font-bold gold-text-gradient">CashRocket Pro</h1>
        <p className="text-white/50 text-sm mt-2">Your journey to rewards starts here</p>
      </motion.div>

      <motion.form
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4"
      >
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-white/40 ml-1">Full Name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-gold/50 transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-white/40 ml-1">Mobile Number</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40">+91</span>
            <input
              type="tel"
              required
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              placeholder="00000 00000"
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-14 pr-4 py-3 focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full gold-gradient text-black font-bold py-4 rounded-xl shadow-lg shadow-gold/20 active:scale-95 transition-transform mt-6"
        >
          Get Started
        </button>
      </motion.form>
    </div>
  );
}
