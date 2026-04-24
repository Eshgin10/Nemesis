/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { LandingPage } from "./components/LandingPage";
import { AuthInterface } from "./components/AuthInterface";
import { Dashboard } from "./components/Dashboard";

type ViewState = "landing" | "login" | "signup" | "dashboard";

export default function App() {
  const [view, setView] = useState<ViewState>("landing");

  const handleAuthSuccess = () => {
    setView("dashboard");
  };

  const handleLogout = () => {
    setView("landing");
  };

  if (view === "dashboard") {
    return <Dashboard onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar onAuthClick={(mode) => setView(mode)} />
      
      <main>
        <LandingPage />
      </main>

      {(view === "login" || view === "signup") && (
        <AuthInterface 
          mode={view} 
          onBack={() => setView("landing")} 
          onSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

