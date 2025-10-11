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
import { CaseManagement, Column } from "./components/CaseManagement";
import { ThreatIntelligence } from "./components/ThreatIntelligence";
import { ReportGenerator } from "./components/ReportGenerator";
import { ChainOfCustody } from "./components/ChainOfCustody";
import { ForensAIChat } from "./components/ForensAIChat";

type AuthStep = "login" | "mfa" | "authenticated";

const initialColumns: Column[] = [
  {
    id: "new",
    title: "New",
    color: "#7A5CFF",
    cases: [
      { id: "FR-1048", title: "Suspicious Network Traffic", severity: "high", investigator: "Unassigned", attachments: 3, comments: 0, date: "2025-10-08" },
      { id: "FR-1047", title: "Malware Detection Alert", severity: "critical", investigator: "Unassigned", attachments: 5, comments: 1, date: "2025-10-08" },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "#00FFFF",
    cases: [
      { id: "FR-1045", title: "Unauthorized Access", severity: "critical", investigator: "Alex Rivera", attachments: 12, comments: 8, date: "2025-10-07" },
      { id: "FR-1044", title: "Ransomware Threat", severity: "high", investigator: "Jordan Lee", attachments: 7, comments: 5, date: "2025-10-07" },
      { id: "FR-1042", title: "Phishing Campaign", severity: "medium", investigator: "Sam Chen", attachments: 4, comments: 3, date: "2025-10-06" },
    ],
  },
  {
    id: "review",
    title: "Under Review",
    color: "#FFB800",
    cases: [
      { id: "FR-1040", title: "Data Exfiltration", severity: "high", investigator: "Morgan Taylor", attachments: 9, comments: 6, date: "2025-10-05" },
      { id: "FR-1038", title: "Insider Threat Analysis", severity: "medium", investigator: "Alex Rivera", attachments: 6, comments: 4, date: "2025-10-04" },
    ],
  },
  {
    id: "closed",
    title: "Closed",
    color: "#00FFB3",
    cases: [
      { id: "FR-1035", title: "False Positive - Port Scan", severity: "low", investigator: "Jordan Lee", attachments: 2, comments: 2, date: "2025-10-03" },
    ],
  },
];

export default function App() {
  const [authStep, setAuthStep] = useState<AuthStep>("login");
  const [currentScreen, setCurrentScreen] = useState("dashboard");
  const [columns, setColumns] = useState<Column[]>(initialColumns);

  const handleLogin = () => {
    setAuthStep("mfa");
  };

  const handleMfaSuccess = () => {
    setAuthStep("authenticated");
  };

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleCreateCase = (caseDetails: { title: string; severity: "critical" | "high" | "medium" | "low" }) => {
    const newCase = {
      id: `FR-${Math.floor(Math.random() * 1000) + 1049}`,
      ...caseDetails,
      investigator: "Unassigned",
      attachments: 0,
      comments: 0,
      date: new Date().toISOString().split("T")[0],
    };
    const newColumns = columns.map(c => {
      if (c.id === 'new') {
        return { ...c, cases: [newCase, ...c.cases] };
      }
      return c;
    });
    setColumns(newColumns);
    setCurrentScreen("cases");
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
              {currentScreen === "dashboard" && <DashboardHome onNavigate={handleNavigate} onCreateCase={handleCreateCase} />}
              {currentScreen === "intake" && <EvidenceIntake onNavigate={handleNavigate} />}
              {currentScreen === "analysis" && <AIAnalysisDashboard />}
              {currentScreen === "timeline" && <TimelineReconstruction />}
              {currentScreen === "cases" && <CaseManagement columns={columns} setColumns={setColumns} />}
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
