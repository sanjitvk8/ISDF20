import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LoginScreen } from "./components/LoginScreen";
import { MFAScreen } from "./components/MFAScreen";
import { DashboardLayout } from "./components/DashboardLayout";
import { DashboardHome } from "./components/DashboardHome";
import { EvidenceIntake } from "./components/EvidenceIntake";
import { AIAnalysisDashboard } from "./components/AIAnalysisDashboard";
import { TimelineReconstruction } from "./components/TimelineReconstruction";
import { CaseManagement, Column } from "./components/CaseManagement";
import { ThreatIntelligence } from "./components/ThreatIntelligence";
import { ReportGenerator } from "./components/ReportGenerator";
import { ChainOfCustody } from "./components/ChainOfCustody";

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
  const [columns, setColumns] = useState<Column[]>(initialColumns);

  const handleLogin = () => {
    setAuthStep("mfa");
  };

  const handleMfaSuccess = () => {
    setAuthStep("authenticated");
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
    // Navigation will now be handled by the component that calls this.
  };

  if (authStep === "login") {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (authStep === "mfa") {
    return <MFAScreen onMfaSuccess={handleMfaSuccess} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardHome onCreateCase={handleCreateCase} />} />
          <Route path="intake" element={<EvidenceIntake />} />
          <Route path="analysis" element={<AIAnalysisDashboard />} />
          <Route path="timeline" element={<TimelineReconstruction />} />
          <Route path="cases" element={<CaseManagement columns={columns} setColumns={setColumns} />} />
          <Route path="threats" element={<ThreatIntelligence />} />
          <Route path="reports" element={<ReportGenerator />} />
          <Route path="custody" element={<ChainOfCustody />} />
          {/* Fallback route to redirect unknown paths to the dashboard */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
