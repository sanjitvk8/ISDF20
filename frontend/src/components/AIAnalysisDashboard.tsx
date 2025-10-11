import { useState } from "react";
import { motion } from "motion/react";
import { Brain, Activity, MessageSquare, Folder, AlertTriangle, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

const anomalyData = [
  { time: "00:00", events: 45, anomalies: 2 },
  { time: "04:00", events: 32, anomalies: 1 },
  { time: "08:00", events: 78, anomalies: 5 },
  { time: "12:00", events: 120, anomalies: 12 },
  { time: "16:00", events: 156, anomalies: 23 },
  { time: "20:00", events: 89, anomalies: 8 },
];

const threatData = [
  { category: "Malware", value: 85 },
  { category: "Phishing", value: 45 },
  { category: "DDoS", value: 30 },
  { category: "Insider", value: 65 },
  { category: "Exploit", value: 75 },
];

const evidenceTree = [
  { name: "Network Logs", count: 1247, type: "folder" },
  { name: "System Events", count: 3421, type: "folder" },
  { name: "Disk Images", count: 3, type: "folder" },
  { name: "Memory Dumps", count: 5, type: "folder" },
  { name: "Registry Hives", count: 892, type: "folder" },
];

export function AIAnalysisDashboard() {
  const [aiProcessing, setAiProcessing] = useState(true);
  const [chatMessages, setChatMessages] = useState([
    { role: "ai", content: "Analysis complete. I've identified 23 high-confidence anomalies across your evidence set." },
    { role: "ai", content: "The attack pattern matches known APT28 tactics. Should I generate a detailed timeline?" },
  ]);
  const [chatInput, setChatInput] = useState("");

  const sendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { role: "user", content: chatInput }]);
      setChatInput("");
      setTimeout(() => {
        setChatMessages(prev => [...prev, { role: "ai", content: "Processing your request..." }]);
      }, 500);
    }
  };

  return (
    <div className="p-6">
      {/* AI Processing Header */}
      {aiProcessing && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 bg-gradient-to-r from-[rgba(122,92,255,0.2)] to-[rgba(0,255,255,0.2)] border border-[#7A5CFF] rounded-xl p-4 flex items-center gap-4"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <Brain className="w-6 h-6 text-[#7A5CFF]" />
          </motion.div>
          <div className="flex-1">
            <p className="text-[#E6E8EB]">AI Processing Evidence...</p>
            <p className="text-sm text-[#8B92A0]">Analyzing patterns, correlating threats, generating insights</p>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00FFFF] animate-pulse" />
            <div className="w-2 h-2 rounded-full bg-[#7A5CFF] animate-pulse" style={{ animationDelay: "0.2s" }} />
            <div className="w-2 h-2 rounded-full bg-[#00FFB3] animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
        </motion.div>
      )}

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
            <h3 className="text-[#E6E8EB]">Evidence Tree</h3>
          </div>

          <div className="space-y-2">
            {evidenceTree.map((item, index) => (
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
              <AreaChart data={anomalyData}>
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
              <RadarChart data={threatData}>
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
                  <div className="text-5xl bg-gradient-to-r from-[#FF3864] to-[#FFB800] bg-clip-text text-transparent">87</div>
                  <p className="text-sm text-[#8B92A0] mt-2">HIGH RISK</p>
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
                  animate={{ strokeDashoffset: 251.2 - (251.2 * 0.87) }}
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
            {chatMessages.map((msg, index) => (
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
