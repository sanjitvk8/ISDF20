import { Shield, Bell, Settings, User, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useLocation, Link } from "react-router-dom";

const breadcrumbNameMap: Record<string, string> = {
  "/dashboard": "Dashboard Overview",
  "/intake": "Evidence Intake",
  "/analysis": "AI-Powered Analysis",
  "/timeline": "Timeline Reconstruction",
  "/cases": "Case Management",
  "/threats": "Threat Intelligence",
  "/reports": "Report Generator",
  "/custody": "Chain of Custody & Settings",
};

export function Header() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border-b border-[rgba(0,255,255,0.2)] px-6 py-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00FFFF] to-[#7A5CFF] flex items-center justify-center shadow-[0_0_20px_rgba(0,255,255,0.4)]">
            <Shield className="w-6 h-6 text-[#0D1117]" />
          </div>
          <div>
            <h2 className="text-[#E6E8EB]">Cyber Forensic Command</h2>
            <nav aria-label="breadcrumb" className="text-xs text-[#8B92A0] flex items-center">
              <Link to="/dashboard" className="hover:text-[#00FFFF]">Dashboard</Link>
              {pathnames.map((value, index) => {
                const to = `/${pathnames.slice(0, index + 1).join("/")}`;
                const isLast = index === pathnames.length - 1;
                const name = breadcrumbNameMap[to] || value.charAt(0).toUpperCase() + value.slice(1);

                if (to === '/dashboard') return null;

                return (
                  <span key={to} className="flex items-center">
                    <ChevronRight className="w-3 h-3 mx-1" />
                    {isLast ? (
                      <span className="text-[#E6E8EB]">{name}</span>
                    ) : (
                      <Link to={to} className="hover:text-[#00FFFF]">{name}</Link>
                    )}
                  </span>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="relative p-2 rounded-lg bg-[rgba(0,255,255,0.1)] border border-[rgba(0,255,255,0.2)] hover:border-[#00FFFF] transition-colors"
          >
            <Bell className="w-5 h-5 text-[#00FFFF]" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF3864] rounded-full text-[10px] flex items-center justify-center">
              3
            </span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 rounded-lg bg-[rgba(122,92,255,0.1)] border border-[rgba(122,92,255,0.2)] hover:border-[#7A5CFF] transition-colors"
          >
            <Settings className="w-5 h-5 text-[#7A5CFF]" />
          </motion.button>

          <div className="flex items-center gap-3 pl-4 border-l border-[rgba(0,255,255,0.2)]">
            <div className="text-right">
              <p className="text-sm text-[#E6E8EB]">Alex Rivera</p>
              <p className="text-xs text-[#8B92A0]">Lead Investigator</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00FFB3] to-[#00FFFF] flex items-center justify-center">
              <User className="w-5 h-5 text-[#0D1117]" />
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
