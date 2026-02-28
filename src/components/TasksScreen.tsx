import React, { useState } from "react";
import { CheckCircle2, Circle, ExternalLink, Flame, Trophy, Zap } from "lucide-react";
import { useAppStore } from "../hooks/useAppStore";
import { motion } from "motion/react";

interface TasksScreenProps {
  store: ReturnType<typeof useAppStore>;
}

const TASKS = [
  { id: 1, title: "Install App A", reward: 500, type: "Install", icon: Zap },
  { id: 2, title: "Follow on Instagram", reward: 100, type: "Social", icon: Flame },
  { id: 3, title: "Join Telegram Channel", reward: 150, type: "Social", icon: Trophy },
  { id: 4, title: "Watch Video Ad", reward: 50, type: "Video", icon: Zap },
  { id: 5, title: "Complete Survey", reward: 300, type: "Survey", icon: Flame },
  { id: 6, title: "Invite 1 Friend", reward: 1000, type: "Referral", icon: Trophy },
];

export default function TasksScreen({ store }: TasksScreenProps) {
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);

  const handleComplete = (taskId: number, reward: number) => {
    if (completedTasks.includes(taskId)) return;
    setCompletedTasks([...completedTasks, taskId]);
    store.addCoins(reward);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-display font-bold">Daily Tasks</h2>
        <div className="bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
          <span className="text-gold text-xs font-bold uppercase tracking-widest">
            {completedTasks.length}/{TASKS.length} Done
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {TASKS.map((task, i) => {
          const isCompleted = completedTasks.includes(task.id);
          const Icon = task.icon;
          return (
            <motion.div
              key={task.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className={`glass-card p-4 rounded-2xl flex items-center justify-between border-l-4 ${
                isCompleted ? "border-l-emerald-500 opacity-60" : "border-l-gold"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isCompleted ? "bg-emerald-500/10 text-emerald-500" : "bg-gold/10 text-gold"}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{task.title}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/30">{task.type}</span>
                    <span className="text-gold text-xs font-bold">+{task.reward} Coins</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleComplete(task.id, task.reward)}
                disabled={isCompleted}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  isCompleted ? "bg-emerald-500/20 text-emerald-500" : "bg-white/5 hover:bg-white/10 text-white/60"
                }`}
              >
                {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <ExternalLink className="w-4 h-4" />}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
