import React, { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

interface OTPScreenProps {
  onVerify: () => void;
  onBack: () => void;
}

export default function OTPScreen({ onVerify, onBack }: OTPScreenProps) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const isComplete = otp.every((digit) => digit !== "");

  return (
    <div className="min-h-screen flex flex-col p-6 bg-[#0A0A0A]">
      <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 mb-8">
        <ArrowLeft className="w-5 h-5" />
      </button>

      <div className="flex-1 flex flex-col items-center justify-center max-w-sm mx-auto w-full">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl font-display font-bold mb-2">Verify OTP</h2>
          <p className="text-white/50 text-sm">We've sent a 6-digit code to your mobile number</p>
        </motion.div>

        <div className="flex gap-2 mb-12">
          {otp.map((digit, i) => (
            <input
              key={`otp-${i}`}
              id={`otp-${i}`}
              type="tel"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              className="w-12 h-14 bg-white/5 border border-white/10 rounded-xl text-center text-xl font-bold focus:outline-none focus:border-gold/50 transition-colors"
            />
          ))}
        </div>

        <button
          onClick={onVerify}
          disabled={!isComplete}
          className={`w-full py-4 rounded-xl font-bold transition-all ${
            isComplete ? "gold-gradient text-black shadow-lg shadow-gold/20 active:scale-95" : "bg-white/10 text-white/30 cursor-not-allowed"
          }`}
        >
          Verify & Continue
        </button>

        <p className="mt-8 text-sm text-white/40">
          Didn't receive code? <button className="text-gold font-semibold">Resend</button>
        </p>
      </div>
    </div>
  );
}
