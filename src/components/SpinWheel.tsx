import React, { useState, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Coins, Trophy } from "lucide-react";

interface SpinWheelProps {
  onComplete: (reward: number) => void;
}

const REWARDS = [
  { value: 50, color: "#22c55e", label: "50" },
  { value: 5, color: "#ef4444", label: "5" },
  { value: 20, color: "#3b82f6", label: "20" },
  { value: 15, color: "#a855f7", label: "15" },
  { value: 30, color: "#06b6d4", label: "30" },
  { value: 10, color: "#ec4899", label: "10" },
  { value: 25, color: "#f97316", label: "25" },
  { value: 100, color: "#eab308", label: "100" },
];

export default function SpinWheel({ onComplete }: SpinWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [winner, setWinner] = useState<number | null>(null);
  const controls = useAnimation();
  const pointerControls = useAnimation();
  const rotationRef = useRef(0);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#FFD700", "#FFFFFF", "#FF0000"]
    });
  };

  const spin = async () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWinner(null);

    const extraSpins = 10 + Math.floor(Math.random() * 5);
    const randomDegree = Math.floor(Math.random() * 360);
    const totalRotation = rotationRef.current + extraSpins * 360 + randomDegree;
    rotationRef.current = totalRotation;

    // Pointer vibration
    const tickInterval = setInterval(() => {
      pointerControls.start({
        rotate: [-15, 15, 0],
        transition: { duration: 0.1 }
      });
    }, 100);

    await controls.start({
      rotate: totalRotation,
      transition: { duration: 5, ease: [0.1, 0, 0.1, 1] },
    });

    clearInterval(tickInterval);

    const finalDegree = totalRotation % 360;
    const segmentSize = 360 / REWARDS.length;
    // The pointer is at the top (0 deg). 
    // We need to find which segment is at the top.
    // If rotation is 0, segment 0 is at the top.
    // If rotation is 45, segment 7 is at the top.
    const winningIndex = Math.floor((360 - (finalDegree % 360)) / segmentSize) % REWARDS.length;
    const reward = REWARDS[winningIndex].value;

    setWinner(reward);
    triggerConfetti();
    
    setTimeout(() => {
      onComplete(reward);
      setIsSpinning(false);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center gap-12 py-4">
      <div className="relative w-72 h-72">
        {/* Outer Decorative Rim with Lights */}
        <div className="absolute inset-[-20px] rounded-full border-[12px] border-[#FFD700] shadow-[0_10px_40px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(0,0,0,0.3)] z-0 bg-gradient-to-b from-[#FFD700] via-[#B8860B] to-[#FFD700]">
          {[...Array(16)].map((_, i) => (
            <div
              key={`led-${i}`}
              className={`absolute w-3 h-3 rounded-full bg-white shadow-[0_0_10px_#fff] ${isSpinning ? 'animate-pulse' : ''}`}
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 22.5}deg) translate(140px, -50%)`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>

        {/* Top Pointer */}
        <motion.div 
          animate={pointerControls}
          className="absolute -top-8 left-1/2 -translate-x-1/2 z-40 w-10 h-12"
        >
          <div className="w-full h-full bg-red-600 rounded-b-full border-2 border-white shadow-xl relative">
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/50" />
            <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[15px] border-b-red-600" />
          </div>
        </motion.div>

        {/* SVG Wheel - Much more precise than CSS clip-path */}
        <motion.div
          animate={controls}
          className="w-full h-full rounded-full border-4 border-[#442200] shadow-2xl relative z-10 overflow-hidden"
          style={{ transformOrigin: "center" }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            {REWARDS.map((reward, i) => {
              const startAngle = (i * 360) / REWARDS.length;
              const endAngle = ((i + 1) * 360) / REWARDS.length;
              const x1 = 50 + 50 * Math.cos((Math.PI * startAngle) / 180);
              const y1 = 50 + 50 * Math.sin((Math.PI * startAngle) / 180);
              const x2 = 50 + 50 * Math.cos((Math.PI * endAngle) / 180);
              const y2 = 50 + 50 * Math.sin((Math.PI * endAngle) / 180);
              const pathData = `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
              
              return (
                <path
                  key={`path-${i}`}
                  d={pathData}
                  fill={reward.color}
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="0.5"
                />
              );
            })}
          </svg>

          {/* Labels Layer */}
          <div className="absolute inset-0 pointer-events-none">
            {REWARDS.map((reward, i) => {
              const angle = (i * 360) / REWARDS.length + 360 / (REWARDS.length * 2);
              return (
                <div
                  key={`label-${i}`}
                  className="absolute inset-0 flex items-start justify-center"
                  style={{ transform: `rotate(${angle}deg)` }}
                >
                  <div className="mt-8 flex flex-col items-center gap-1">
                    <span className="text-xl font-black text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] italic">
                      {reward.label}
                    </span>
                    <Coins className="w-4 h-4 text-gold drop-shadow-md" />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Center Hub */}
        <div className="absolute inset-0 m-auto w-24 h-24 rounded-full bg-gradient-to-b from-[#FFD700] to-[#B8860B] z-30 shadow-[0_0_30px_rgba(255,215,0,0.6),inset_0_4px_10px_rgba(255,255,255,0.5)] border-4 border-white flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-red-700 italic tracking-tighter">SPIN</span>
          <div className="w-8 h-1.5 bg-red-700 rounded-full mt-0.5" />
          <div className="absolute -top-2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px] border-b-white" />
        </div>
      </div>

      {/* Action Button */}
      <div className="w-full max-w-xs space-y-6">
        <button
          onClick={spin}
          disabled={isSpinning}
          className={`w-full py-4 rounded-full font-black text-xl uppercase tracking-widest transition-all relative overflow-hidden group border-b-4 border-gold-dark ${
            isSpinning 
              ? "bg-white/10 text-white/20 cursor-not-allowed" 
              : "gold-gradient text-black shadow-[0_10px_30px_rgba(255,215,0,0.4)] active:scale-95 hover:brightness-110"
          }`}
        >
          <span className="relative z-10">{isSpinning ? "Spinning..." : "Tap to Spin"}</span>
          {!isSpinning && (
            <div className="absolute inset-0 bg-white/40 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-[-20deg]" />
          )}
        </button>

        <AnimatePresence>
          {winner !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-center"
            >
              <div className="inline-block bg-gold/20 backdrop-blur-md px-8 py-3 rounded-full border border-gold/30">
                <h4 className="text-gold font-display font-black text-2xl uppercase tracking-widest flex items-center gap-3">
                  <Trophy className="w-6 h-6" />
                  WON {winner} COINS!
                  <Trophy className="w-6 h-6" />
                </h4>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
