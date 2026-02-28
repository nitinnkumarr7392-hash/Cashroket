import { useState, useEffect, useCallback } from "react";
import { AppState, User, Withdrawal } from "../types";
import { generateReferralCode } from "../lib/utils";
import { isSameDay, parseISO } from "date-fns";

const STORAGE_KEY = "cashrocket_pro_state";

const initialState: AppState = {
  user: null,
  coins: 0,
  lastCheckIn: null,
  dailyAdsWatched: 0,
  lastAdWatchDate: null,
  withdrawals: [],
  hasUsedReferral: false,
};

export function useAppStore() {
  const [state, setState] = useState<AppState>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return initialState;
      }
    }
    return initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const login = useCallback((name: string, mobile: string) => {
    const newUser: User = {
      name,
      mobile,
      referralCode: generateReferralCode(),
      isLoggedIn: true,
    };
    setState((prev) => ({ ...prev, user: newUser }));
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, user: null }));
  }, []);

  const addCoins = useCallback((amount: number) => {
    setState((prev) => ({ ...prev, coins: prev.coins + amount }));
  }, []);

  const claimDailyCheckIn = useCallback(() => {
    const now = new Date();
    if (state.lastCheckIn && isSameDay(parseISO(state.lastCheckIn), now)) {
      return { success: false, message: "Already claimed today!" };
    }
    const reward = Math.floor(Math.random() * (200 - 50 + 1)) + 50;
    setState((prev) => ({
      ...prev,
      coins: prev.coins + reward,
      lastCheckIn: now.toISOString(),
    }));
    return { success: true, reward, message: `Claimed ${reward} coins!` };
  }, [state.lastCheckIn]);

  const watchAd = useCallback(() => {
    const now = new Date();
    let watchedToday = state.dailyAdsWatched;

    if (state.lastAdWatchDate && !isSameDay(parseISO(state.lastAdWatchDate), now)) {
      watchedToday = 0;
    }

    if (watchedToday >= 20) {
      return { success: false, message: "Daily limit reached (20/20)" };
    }

    setState((prev) => ({
      ...prev,
      coins: prev.coins + 30,
      dailyAdsWatched: watchedToday + 1,
      lastAdWatchDate: now.toISOString(),
    }));
    return { success: true, reward: 30, message: "Earned 30 coins!" };
  }, [state.dailyAdsWatched, state.lastAdWatchDate]);

  const spinWheel = useCallback((reward: number) => {
    setState((prev) => ({ ...prev, coins: prev.coins + reward }));
  }, []);

  const useReferral = useCallback((code: string) => {
    if (state.hasUsedReferral) {
      return { success: false, message: "Referral already used!" };
    }
    setState((prev) => ({
      ...prev,
      coins: prev.coins + 500,
      hasUsedReferral: true,
    }));
    return { success: true, reward: 500, message: "Referral bonus added!" };
  }, [state.hasUsedReferral]);

  const withdraw = useCallback((amount: number) => {
    const coinsNeeded = amount * 100;
    if (state.coins < coinsNeeded) {
      return { success: false, message: "Insufficient coins!" };
    }
    if (coinsNeeded < 1000) {
      return { success: false, message: "Minimum 1000 coins required!" };
    }

    const newWithdrawal: Withdrawal = {
      id: Math.random().toString(36).substr(2, 9),
      amount,
      coins: coinsNeeded,
      status: "Pending",
      date: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      coins: prev.coins - coinsNeeded,
      withdrawals: [newWithdrawal, ...prev.withdrawals],
    }));
    return { success: true, message: "Withdrawal request submitted!" };
  }, [state.coins]);

  return {
    ...state,
    login,
    logout,
    addCoins,
    claimDailyCheckIn,
    watchAd,
    spinWheel,
    useReferral,
    withdraw,
  };
}
