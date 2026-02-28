import { useState, useEffect } from "react";
import { useAppStore } from "./hooks/useAppStore";
import { Screen } from "./types";
import LoginScreen from "./components/LoginScreen";
import OTPScreen from "./components/OTPScreen";
import MainLayout from "./components/MainLayout";
import HomeScreen from "./components/HomeScreen";
import TasksScreen from "./components/TasksScreen";
import WalletScreen from "./components/WalletScreen";
import ProfileScreen from "./components/ProfileScreen";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const store = useAppStore();
  const [currentScreen, setCurrentScreen] = useState<Screen>("Home");
  const [authStep, setAuthStep] = useState<"login" | "otp" | "authenticated">("login");
  const [tempUser, setTempUser] = useState<{ name: string; mobile: string } | null>(null);

  useEffect(() => {
    if (store.user?.isLoggedIn) {
      setAuthStep("authenticated");
    } else {
      setAuthStep("login");
    }
  }, [store.user]);

  const handleLogin = (name: string, mobile: string) => {
    setTempUser({ name, mobile });
    setAuthStep("otp");
  };

  const handleVerifyOTP = () => {
    if (tempUser) {
      store.login(tempUser.name, tempUser.mobile);
      setAuthStep("authenticated");
    }
  };

  if (authStep === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (authStep === "otp") {
    return <OTPScreen onVerify={handleVerifyOTP} onBack={() => setAuthStep("login")} />;
  }

  return (
    <MainLayout currentScreen={currentScreen} onScreenChange={setCurrentScreen}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="pb-24"
        >
          {currentScreen === "Home" && <HomeScreen store={store} />}
          {currentScreen === "Tasks" && <TasksScreen store={store} />}
          {currentScreen === "Wallet" && <WalletScreen store={store} />}
          {currentScreen === "Profile" && <ProfileScreen store={store} />}
        </motion.div>
      </AnimatePresence>
    </MainLayout>
  );
}
