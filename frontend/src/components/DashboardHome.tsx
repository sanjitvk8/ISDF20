import { StatCard } from "./StatCard";
import { GlowButton } from "./GlowButton";
import { StatusChip } from "./StatusChip";
import { motion } from "motion/react";
import { 
  FolderOpen, 
  AlertTriangle, 
  Brain, 
  ListTodo,
  Plus,
  TrendingUp,
  Clock,
  User as UserIcon
} from "lucide-react";

interface DashboardHomeProps {
  onNavigate: (screen: string) => void;
}

const recentCases = [
  { id: "FR-2025-1045", title: "Unauthorized Access - Finance Server", status: "critical" as const, investigator: "Alex Rivera", date: "2025-10-08", confidence: 94 },
  { id: "FR-2025-1044", title: "Ransomware Threat Detection", status: "high" as const, investigator: "Jordan Lee", date: "2025-10-07", confidence: 87 },
  { id: "FR-2025-1043", title: "Data Exfiltration Attempt", status: "medium" as const, investigator: "Sam Chen", date: "2025-10-07", confidence: 76 },
  { id: "FR-2025-1042", title: "Phishing Campaign Analysis", status: "low" as const, investigator: "Morgan Taylor", date: "2025-10-06", confidence: 92 },
  { id: "FR-2025-1041", title: "Privilege Escalation", status: "high" as const, investigator: "Alex Rivera", date: "2025-10-06", confidence: 88 },
];

export function DashboardHome({ onNavigate }: DashboardHomeProps) {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Cases"
          value="1,247"
          icon={FolderOpen}
          trend="+12%"
          color="cyan"
        />
        <StatCard
          title="Critical Alerts"
          value="23"
          icon={AlertTriangle}
          trend="+5 today"
          color="red"
        />
        <StatCard
          title="AI Confidence"
          value="94.2%"
          icon={Brain}
          trend="+2.1%"
          color="violet"
        />
        <StatCard
          title="Open Tasks"
          value="156"
          icon={ListTodo}
          trend="-8%"
          color="green"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Cases Table */}
        <div className="lg:col-span-2 bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[#E6E8EB]">Recent Cases</h3>
            <GlowButton onClick={() => onNavigate("cases")} variant="primary" className="text-sm px-4 py-2">
              <Plus className="w-4 h-4 inline mr-2" />
              New Investigation
            </GlowButton>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(0,255,255,0.2)]">
                  <th className="text-left py-3 px-4 text-sm text-[#8B92A0]">Case ID</th>
                  <th className="text-left py-3 px-4 text-sm text-[#8B92A0]">Title</th>
                  <th className="text-left py-3 px-4 text-sm text-[#8B92A0]">Status</th>
                  <th className="text-left py-3 px-4 text-sm text-[#8B92A0]">AI Score</th>
                  <th className="text-left py-3 px-4 text-sm text-[#8B92A0]">Investigator</th>
                </tr>
              </thead>
              <tbody>
                {recentCases.map((caseItem, index) => (
                  <motion.tr
                    key={caseItem.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-b border-[rgba(0,255,255,0.1)] hover:bg-[rgba(0,255,255,0.05)] cursor-pointer transition-colors"
                    onClick={() => onNavigate("analysis")}
                  >
                    <td className="py-4 px-4 text-sm text-[#00FFFF]">{caseItem.id}</td>
                    <td className="py-4 px-4 text-sm text-[#E6E8EB]">{caseItem.title}</td>
                    <td className="py-4 px-4">
                      <StatusChip status={caseItem.status} />
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-[#2A2D35] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#00FFFF] to-[#00FFB3]"
                            style={{ width: `${caseItem.confidence}%` }}
                          />
                        </div>
                        <span className="text-sm text-[#E6E8EB]">{caseItem.confidence}%</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-[#8B92A0]">{caseItem.investigator}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Insights Sidebar */}
        <div className="space-y-6">
          {/* AI Insights */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(122,92,255,0.2)] rounded-2xl p-6 shadow-[0_0_30px_rgba(122,92,255,0.1)]"
          >
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-[#7A5CFF]" />
              <h3 className="text-[#E6E8EB]">AI Insights</h3>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-[rgba(122,92,255,0.1)] border border-[rgba(122,92,255,0.3)] rounded-lg">
                <p className="text-sm text-[#E6E8EB] mb-2">Detected anomalous pattern in finance server logs</p>
                <p className="text-xs text-[#8B92A0]">Confidence: 94% • 2 hours ago</p>
              </div>
              
              <div className="p-4 bg-[rgba(0,255,255,0.1)] border border-[rgba(0,255,255,0.3)] rounded-lg">
                <p className="text-sm text-[#E6E8EB] mb-2">5 cases show correlation with known APT28 tactics</p>
                <p className="text-xs text-[#8B92A0]">Confidence: 87% • 4 hours ago</p>
              </div>
              
              <div className="p-4 bg-[rgba(0,255,179,0.1)] border border-[rgba(0,255,179,0.3)] rounded-lg">
                <p className="text-sm text-[#E6E8EB] mb-2">Network traffic baseline deviation detected</p>
                <p className="text-xs text-[#8B92A0]">Confidence: 76% • 6 hours ago</p>
              </div>
            </div>
          </motion.div>

          {/* Activity Heatmap */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#00FFFF]" />
              <h3 className="text-[#E6E8EB]">Live Activity</h3>
            </div>
            
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 28 }).map((_, i) => {
                const intensity = Math.random();
                const color = 
                  intensity > 0.7 ? "bg-[#FF3864]" :
                  intensity > 0.5 ? "bg-[#FFB800]" :
                  intensity > 0.3 ? "bg-[#00FFFF]" :
                  "bg-[#2A2D35]";
                return (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.02 }}
                    className={`aspect-square rounded ${color} hover:opacity-80 cursor-pointer transition-opacity`}
                    title={`Activity: ${Math.round(intensity * 100)}%`}
                  />
                );
              })}
            </div>
            
            <div className="flex items-center justify-between mt-4 text-xs text-[#8B92A0]">
              <span>Less</span>
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded-sm bg-[#2A2D35]" />
                <div className="w-3 h-3 rounded-sm bg-[#00FFFF]" />
                <div className="w-3 h-3 rounded-sm bg-[#FFB800]" />
                <div className="w-3 h-3 rounded-sm bg-[#FF3864]" />
              </div>
              <span>More</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
