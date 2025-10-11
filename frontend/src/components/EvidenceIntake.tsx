import { useState } from "react";
import { GlowButton } from "./GlowButton";
import { motion } from "motion/react";
import { Upload, File, Cloud, HardDrive, Shield, CheckCircle2 } from "lucide-react";

interface EvidenceIntakeProps {
  onNavigate: (screen: string) => void;
}

export function EvidenceIntake({ onNavigate }: EvidenceIntakeProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadMode, setUploadMode] = useState<"cloud" | "local">("local");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; hash: string; timestamp: string }[]>([]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    simulateUpload();
  };

  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setUploadedFiles([
            {
              name: "evidence_disk_image.dd",
              size: "2.4 GB",
              hash: "a3f5c9d2e1b4f7a8c6d9e2f5a7b3c1d8",
              timestamp: new Date().toISOString(),
            },
          ]);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-[#E6E8EB] mb-2">Upload & Analyze Evidence</h2>
        <p className="text-sm text-[#8B92A0]">Import forensic artifacts for AI-powered analysis</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Zone */}
        <div className="lg:col-span-2 space-y-6">
          {/* Mode Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex gap-4"
          >
            <button
              onClick={() => setUploadMode("local")}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                uploadMode === "local"
                  ? "bg-[rgba(0,255,255,0.1)] border-[#00FFFF] shadow-[0_0_20px_rgba(0,255,255,0.3)]"
                  : "bg-[rgba(28,31,38,0.6)] border-[rgba(0,255,255,0.2)] hover:border-[rgba(0,255,255,0.4)]"
              }`}
            >
              <HardDrive className={`w-6 h-6 mx-auto mb-2 ${uploadMode === "local" ? "text-[#00FFFF]" : "text-[#8B92A0]"}`} />
              <p className={`text-sm ${uploadMode === "local" ? "text-[#00FFFF]" : "text-[#8B92A0]"}`}>Local Import</p>
            </button>
            
            <button
              onClick={() => setUploadMode("cloud")}
              className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                uploadMode === "cloud"
                  ? "bg-[rgba(122,92,255,0.1)] border-[#7A5CFF] shadow-[0_0_20px_rgba(122,92,255,0.3)]"
                  : "bg-[rgba(28,31,38,0.6)] border-[rgba(122,92,255,0.2)] hover:border-[rgba(122,92,255,0.4)]"
              }`}
            >
              <Cloud className={`w-6 h-6 mx-auto mb-2 ${uploadMode === "cloud" ? "text-[#7A5CFF]" : "text-[#8B92A0]"}`} />
              <p className={`text-sm ${uploadMode === "cloud" ? "text-[#7A5CFF]" : "text-[#8B92A0]"}`}>Cloud Import</p>
            </button>
          </motion.div>

          {/* Drag & Drop Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative border-2 border-dashed rounded-2xl p-12 text-center transition-all
              ${isDragging
                ? "border-[#00FFFF] bg-[rgba(0,255,255,0.1)] shadow-[0_0_30px_rgba(0,255,255,0.3)]"
                : "border-[rgba(0,255,255,0.3)] bg-[rgba(28,31,38,0.6)] hover:border-[#00FFFF]"
              }
            `}
          >
            <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragging ? "text-[#00FFFF]" : "text-[#8B92A0]"}`} />
            <h3 className="text-[#E6E8EB] mb-2">Drop evidence files here</h3>
            <p className="text-sm text-[#8B92A0] mb-6">
              Supported: .log, .pcap, .dd, .E01, .json, .xml, .csv
            </p>
            <GlowButton onClick={simulateUpload}>
              Browse Files
            </GlowButton>
          </motion.div>

          {/* Upload Progress */}
          {isUploading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-[rgba(0,255,255,0.1)] flex items-center justify-center">
                  <File className="w-6 h-6 text-[#00FFFF]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-[#E6E8EB]">evidence_disk_image.dd</p>
                  <p className="text-xs text-[#8B92A0]">Uploading... {uploadProgress}%</p>
                </div>
              </div>
              
              {/* Neural Network Progress Bar */}
              <div className="relative h-3 bg-[#2A2D35] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#00FFFF] via-[#7A5CFF] to-[#00FFB3]"
                  style={{ width: `${uploadProgress}%` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
            </motion.div>
          )}
        </div>

        {/* Metadata Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Shield className="w-5 h-5 text-[#00FFB3]" />
            <h3 className="text-[#E6E8EB]">Evidence Metadata</h3>
          </div>

          {uploadedFiles.length > 0 ? (
            <div className="space-y-4">
              {uploadedFiles.map((file, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#00FFB3] mt-1" />
                    <div className="flex-1">
                      <p className="text-sm text-[#E6E8EB] mb-1">{file.name}</p>
                      <p className="text-xs text-[#8B92A0]">Size: {file.size}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pl-7">
                    <div>
                      <p className="text-xs text-[#8B92A0] mb-1">SHA-256 Hash</p>
                      <p className="text-xs text-[#00FFFF] font-mono break-all">{file.hash}</p>
                    </div>
                    
                    <div>
                      <p className="text-xs text-[#8B92A0] mb-1">Timestamp</p>
                      <p className="text-xs text-[#E6E8EB]">{new Date(file.timestamp).toLocaleString()}</p>
                    </div>

                    <div>
                      <p className="text-xs text-[#8B92A0] mb-1">Chain of Custody</p>
                      <p className="text-xs text-[#E6E8EB]">Verified ✓</p>
                    </div>
                  </div>

                  <div className="pl-7 pt-4">
                    <GlowButton 
                      onClick={() => onNavigate("analysis")}
                      className="w-full text-sm"
                    >
                      Analyze Evidence
                    </GlowButton>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <File className="w-12 h-12 mx-auto mb-4 text-[#8B92A0] opacity-50" />
              <p className="text-sm text-[#8B92A0]">No files uploaded yet</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
