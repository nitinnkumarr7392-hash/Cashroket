export interface User {
  name: string;
  mobile: string;
  referralCode: string;
  isLoggedIn: boolean;
}

export interface Withdrawal {
  id: string;
  amount: number;
  coins: number;
  status: "Pending" | "Completed" | "Rejected";
  date: string;
}

export interface AppState {
  user: User | null;
  coins: number;
  lastCheckIn: string | null;
  dailyAdsWatched: number;
  lastAdWatchDate: string | null;
  withdrawals: Withdrawal[];
  hasUsedReferral: boolean;
}

export type Screen = "Home" | "Tasks" | "Wallet" | "Profile";
