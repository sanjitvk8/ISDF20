import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { LoginScreen } from "./components/LoginScreen";
import { MFAScreen } from "./components/MFAScreen";
import { Header } from "./components/Header";
import { Navigation } from "./components/Navigation";
import { DashboardHome } from "./components/DashboardHome";
import { EvidenceIntake } from "./components/EvidenceIntake";
import { AIAnalysisDashboard } from "./components/AIAnalysisDashboard";
import { TimelineReconstruction } from "./components/TimelineReconstruction";
import { CaseManagement } from "./components/CaseManagement";
import { ThreatIntelligence } from "./components/ThreatIntelligence";
import { ReportGenerator } from "./components/ReportGenerator";
import { ChainOfCustody } from "./components/ChainOfCustody";
import { ForensAIChat } from "./components/ForensAIChat";

type AuthStep = "login" | "mfa" | "authenticated";

export default function App() {
  const [authStep, setAuthStep] = useState<AuthStep>("login");
  const [currentScreen, setCurrentScreen] = useState("dashboard");

  const handleLogin = () => {
    setAuthStep("mfa");
  };

  const handleMfaSuccess = () => {
    setAuthStep("authenticated");
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const getScreenTitle = () => {
    const titles: Record<string, string> = {
      dashboard: "Dashboard Overview",
      intake: "Evidence Intake",
      analysis: "AI-Powered Analysis",
      timeline: "Timeline Reconstruction",
      cases: "Case Management",
      threats: "Threat Intelligence",
      reports: "Report Generator",
      custody: "Chain of Custody & Settings",
    };
    return titles[currentScreen] || "Dashboard";
  };

  if (authStep === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (authStep === "mfa") {
    return <MFAScreen onMfaSuccess={handleMfaSuccess} />;
  }

  return (
    <div className="min-h-screen bg-[#0D1117] flex flex-col overflow-hidden">
      <Header currentScreen={getScreenTitle()} />
      
      <div className="flex-1 flex overflow-hidden">
        <Navigation currentScreen={currentScreen} onNavigate={handleNavigate} />
        
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentScreen === "dashboard" && <DashboardHome onNavigate={handleNavigate} />}
              {currentScreen === "intake" && <EvidenceIntake onNavigate={handleNavigate} />}
              {currentScreen === "analysis" && <AIAnalysisDashboard />}
              {currentScreen === "timeline" && <TimelineReconstruction />}
              {currentScreen === "cases" && <CaseManagement />}
              {currentScreen === "threats" && <ThreatIntelligence />}
              {currentScreen === "reports" && <ReportGenerator />}
              {currentScreen === "custody" && <ChainOfCustody />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global ForensAI Chat */}
      <ForensAIChat />
    </div>
  );
}
