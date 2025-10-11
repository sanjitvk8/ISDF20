import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Brain, Activity, MessageSquare, Folder, AlertTriangle, TrendingUp, Upload } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

interface Anomaly {
  severity?: string;
  description?: string;
}

interface AnalyzedFile {
  filename: string;
  anomalies?: Anomaly[];
}

interface AnalysisResults {
  files_analyzed?: AnalyzedFile[];
  timestamp?: string;
  ml_insights?: any[];
  threat_intel?: any[];
  suspicious_entries?: any[];
  infection_indicators?: any[];
}

interface ChatMessage {
  role: "user" | "ai";
  content: string;
}

export function AIAnalysisDashboard() {
  const location = useLocation();
  const analysisResults = location.state?.analysisResults;

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(
    analysisResults?.summary?.key_findings?.map((finding: string) => ({ role: "ai", content: finding })) || [
      { role: "ai", content: "Awaiting analysis results..." },
    ]
  );
  const [chatInput, setChatInput] = useState("");

  const sendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { role: "user", content: chatInput }]);
      setChatInput("");
      setTimeout(() => {
        setChatMessages((prev: ChatMessage[]) => [...prev, { role: "ai", content: "Processing your request..." }]);
      }, 500);
    }
  };

  if (!analysisResults) {
    return (
      <div className="p-6 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(255,56,100,0.3)] rounded-2xl p-12">
          <AlertTriangle className="w-16 h-16 mx-auto mb-6 text-red-400" />
          <h2 className="text-2xl font-bold text-[#E6E8EB] mb-2">No Analysis Data Found</h2>
          <p className="text-[#8B92A0] mb-8">Please upload and analyze evidence files first to see the AI-powered analysis.</p>
          <Link to="/dashboard/intake">
            <motion.button 
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0, 255, 255, 0.3)" }}
              className="flex items-center gap-2 mx-auto px-6 py-3 bg-gradient-to-r from-[#00FFFF] to-[#00B3B3] text-black font-bold rounded-lg transition-all"
            >
              <Upload className="w-5 h-5" />
              Go to Evidence Intake
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  // Map API response to expected dashboard data structure
  const summary = {
    total_anomalies_found: analysisResults.files_analyzed?.reduce((sum: number, file: AnalyzedFile) => 
      sum + (file.anomalies?.length || 0), 0) || 0,
    total_files_analyzed: analysisResults.files_analyzed?.length || 0,
    overall_severity_score: 50, // Default to medium; calculate based on your criteria
    key_findings: analysisResults.files_analyzed?.flatMap((file: AnalyzedFile) => 
      file.anomalies?.map((anomaly: Anomaly) => anomaly.description || JSON.stringify(anomaly))
    ) || []
  };

  const anomalyDetection = {
    timeline: analysisResults.files_analyzed?.map((file: AnalyzedFile, index: number) => ({
      time: new Date(analysisResults.timestamp || Date.now()).toLocaleTimeString(),
      events: file.anomalies?.length || 0,
      anomalies: file.anomalies?.filter((a: Anomaly) => a.severity === 'HIGH')?.length || 0
    })) || []
  };

  const threatAnalysis = {
    categories: [
      { category: 'Malware', value: analysisResults.ml_insights?.length || 0 },
      { category: 'Network', value: analysisResults.threat_intel?.length || 0 },
      { category: 'Access', value: analysisResults.suspicious_entries?.length || 0 },
      { category: 'Data', value: analysisResults.infection_indicators?.length || 0 }
    ]
  };

  const evidenceSummary = analysisResults.files_analyzed?.map((file: AnalyzedFile) => ({
    name: file.filename,
    count: file.anomalies?.length || 0
  })) || [];

  return (
    <div className="p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 bg-gradient-to-r from-[rgba(122,92,255,0.2)] to-[rgba(0,255,255,0.2)] border border-[#7A5CFF] rounded-xl p-4 flex items-center gap-4"
      >
        <Brain className="w-6 h-6 text-[#7A5CFF]" />
        <div className="flex-1">
          <p className="text-[#E6E8EB]">Analysis Complete</p>
          <p className="text-sm text-[#8B92A0]">{summary.total_anomalies_found} anomalies found across {summary.total_files_analyzed} file(s).</p>
        </div>
      </motion.div>

      {/* Three Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Evidence Tree */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Folder className="w-5 h-5 text-[#00FFFF]" />
            <h3 className="text-[#E6E8EB]">Evidence Summary</h3>
          </div>

          <div className="space-y-2">
            {evidenceSummary.map((item: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-3 bg-[rgba(0,255,255,0.05)] hover:bg-[rgba(0,255,255,0.1)] border border-[rgba(0,255,255,0.1)] rounded-lg cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-[#E6E8EB]">{item.name}</p>
                  <span className="text-xs text-[#00FFFF]">{item.count}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Center: Analysis Visualizations */}
        <div className="lg:col-span-6 space-y-6">
          {/* Anomaly Heatmap */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Activity className="w-5 h-5 text-[#00FFFF]" />
              <h3 className="text-[#E6E8EB]">Anomaly Detection Over Time</h3>
            </div>
            
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={anomalyDetection.timeline}>
                <defs>
                  <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00FFFF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00FFFF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF3864" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FF3864" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,255,255,0.1)" />
                <XAxis dataKey="time" stroke="#8B92A0" />
                <YAxis stroke="#8B92A0" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(28,31,38,0.9)",
                    border: "1px solid rgba(0,255,255,0.3)",
                    borderRadius: "8px",
                  }}
                />
                <Area type="monotone" dataKey="events" stroke="#00FFFF" fillOpacity={1} fill="url(#colorEvents)" />
                <Area type="monotone" dataKey="anomalies" stroke="#FF3864" fillOpacity={1} fill="url(#colorAnomalies)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Threat Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(122,92,255,0.2)] rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <AlertTriangle className="w-5 h-5 text-[#7A5CFF]" />
              <h3 className="text-[#E6E8EB]">Threat Category Analysis</h3>
            </div>
            
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={threatAnalysis.categories}>
                <PolarGrid stroke="rgba(0,255,255,0.2)" />
                <PolarAngleAxis dataKey="category" stroke="#8B92A0" />
                <PolarRadiusAxis stroke="#8B92A0" />
                <Radar name="Threat Level" dataKey="value" stroke="#7A5CFF" fill="#7A5CFF" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Severity Gauge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-[#00FFB3]" />
              <h3 className="text-[#E6E8EB]">Overall Severity Score</h3>
            </div>

            <div className="relative h-32">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-5xl bg-gradient-to-r from-[#FF3864] to-[#FFB800] bg-clip-text text-transparent">{summary.overall_severity_score}</div>
                  <p className="text-sm text-[#8B92A0] mt-2">{summary.overall_severity_score > 75 ? "HIGH RISK" : "MEDIUM RISK"}</p>
                </div>
              </div>
              <svg className="w-full h-full" viewBox="0 0 200 100">
                <defs>
                  <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00FFB3" />
                    <stop offset="50%" stopColor="#FFB800" />
                    <stop offset="100%" stopColor="#FF3864" />
                  </linearGradient>
                </defs>
                <path
                  d="M 20 80 A 80 80 0 0 1 180 80"
                  fill="none"
                  stroke="rgba(0,255,255,0.1)"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <motion.path
                  d="M 20 80 A 80 80 0 0 1 180 80"
                  fill="none"
                  stroke="url(#gaugeGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray="251.2"
                  initial={{ strokeDashoffset: 251.2 }}
                  animate={{ strokeDashoffset: 251.2 - (251.2 * (summary.overall_severity_score / 100)) }}
                  transition={{ duration: 2, ease: "easeOut" }}
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Right: ForensAI Assistant */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(122,92,255,0.2)] rounded-2xl p-6 flex flex-col h-[600px]"
        >
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-[#7A5CFF]" />
            <h3 className="text-[#E6E8EB]">ForensAI Assistant</h3>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 mb-4">
            {chatMessages.map((msg: ChatMessage, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-xl ${
                    msg.role === "user"
                      ? "bg-[rgba(0,255,255,0.1)] border border-[rgba(0,255,255,0.3)] text-[#E6E8EB]"
                      : "bg-[rgba(122,92,255,0.1)] border border-[rgba(122,92,255,0.3)] text-[#E6E8EB]"
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Suggested Prompts */}
          <div className="space-y-2 mb-4">
            <p className="text-xs text-[#8B92A0]">Suggested:</p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setChatInput("Summarize anomalies")}
                className="text-xs px-3 py-1 bg-[rgba(0,255,255,0.1)] border border-[rgba(0,255,255,0.3)] rounded-full text-[#00FFFF] hover:bg-[rgba(0,255,255,0.2)] transition-colors"
              >
                Summarize anomalies
              </button>
              <button
                onClick={() => setChatInput("Generate timeline")}
                className="text-xs px-3 py-1 bg-[rgba(122,92,255,0.1)] border border-[rgba(122,92,255,0.3)] rounded-full text-[#7A5CFF] hover:bg-[rgba(122,92,255,0.2)] transition-colors"
              >
                Generate timeline
              </button>
              <button
                onClick={() => setChatInput("Explain risk score")}
                className="text-xs px-3 py-1 bg-[rgba(0,255,179,0.1)] border border-[rgba(0,255,179,0.3)] rounded-full text-[#00FFB3] hover:bg-[rgba(0,255,179,0.2)] transition-colors"
              >
                Explain risk score
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask ForensAI anything..."
              className="flex-1 px-4 py-2 bg-[rgba(28,31,38,0.8)] border border-[rgba(122,92,255,0.3)] rounded-lg focus:border-[#7A5CFF] focus:outline-none text-[#E6E8EB] text-sm"
            />
            <button
              onClick={sendMessage}
              className="px-4 py-2 bg-[#7A5CFF] rounded-lg hover:shadow-[0_0_20px_rgba(122,92,255,0.5)] transition-all"
            >
              <MessageSquare className="w-5 h-5 text-white" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}