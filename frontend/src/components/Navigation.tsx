import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  Upload, 
  Brain, 
  Clock, 
  FolderKanban, 
  Shield, 
  FileText, 
  Settings 
} from "lucide-react";

interface NavigationProps {
  currentScreen: string;
  onNavigate: (screen: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "intake", label: "Evidence Intake", icon: Upload },
  { id: "analysis", label: "AI Analysis", icon: Brain },
  { id: "timeline", label: "Timeline", icon: Clock },
  { id: "cases", label: "Cases", icon: FolderKanban },
  { id: "threats", label: "Threat Intel", icon: Shield },
  { id: "reports", label: "Reports", icon: FileText },
  { id: "custody", label: "Settings", icon: Settings },
];

export function Navigation({ currentScreen, onNavigate }: NavigationProps) {
  return (
    <motion.nav
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border-r border-[rgba(0,255,255,0.2)] w-64 p-4"
    >
      <div className="space-y-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;

          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onNavigate(item.id)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${isActive
                  ? "bg-gradient-to-r from-[rgba(0,255,255,0.2)] to-[rgba(122,92,255,0.2)] border border-[#00FFFF] shadow-[0_0_20px_rgba(0,255,255,0.2)]"
                  : "hover:bg-[rgba(0,255,255,0.05)] border border-transparent"
                }
              `}
            >
              <Icon
                className={`w-5 h-5 ${
                  isActive ? "text-[#00FFFF]" : "text-[#8B92A0]"
                }`}
              />
              <span
                className={`text-sm ${
                  isActive ? "text-[#00FFFF]" : "text-[#E6E8EB]"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </motion.nav>
  );
}
