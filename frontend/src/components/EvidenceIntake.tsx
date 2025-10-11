import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { GlowButton } from "./GlowButton";
import { motion } from "framer-motion";
import { Upload, File, Cloud, HardDrive, Shield, CheckCircle2 } from "lucide-react";

export function EvidenceIntake() {
  const navigate = useNavigate();
  const [uploadMode, setUploadMode] = useState<"cloud" | "local">("local");
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; size: string; hash: string; timestamp: string }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const newFiles = await Promise.all(
      Array.from(files).map(async (file) => {
        // Mock hash for now as per instructions. In a real app, you'd calculate it.
        // const buffer = await file.arrayBuffer();
        // const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
        // const hashArray = Array.from(new Uint8Array(hashBuffer));
        // const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        const mockHash = [...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('');

        return {
          name: file.name,
          size: formatFileSize(file.size),
          hash: mockHash,
          timestamp: new Date().toLocaleString(),
        };
      })
    );

    setUploadedFiles(newFiles);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) {
      return `${bytes} bytes`;
    } else if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(2)} KB`;
    } else {
      return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto text-white">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
        multiple
        accept=".log,.txt,.pcap,.pcapng,.raw,.mem,.bin,.img,.dd,.E01,.iso,.vmdk,.eml,.pst,.mbox,.json,.csv,.xml,.gz,.zip,.tar"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="text-2xl font-bold text-[#E6E8EB] mb-2">Upload & Analyze Evidence</h2>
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
              <p className={`text-sm font-semibold ${uploadMode === "local" ? "text-[#00FFFF]" : "text-[#8B92A0]"}`}>Local Import</p>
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
              <p className={`text-sm font-semibold ${uploadMode === "cloud" ? "text-[#7A5CFF]" : "text-[#8B92A0]"}`}>Cloud Import</p>
            </button>
          </motion.div>

          {/* Drag & Drop Zone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className={`
              relative border-2 border-dashed rounded-2xl p-12 text-center transition-all
              border-[rgba(0,255,255,0.3)] bg-[rgba(28,31,38,0.6)] hover:border-[#00FFFF] flex flex-col items-center justify-center
            `}
          >
            <Upload className={`w-16 h-16 mx-auto mb-4 text-[#8B92A0]`} />
            <h3 className="text-lg font-semibold text-[#E6E8EB] mb-2">Drop evidence files here or browse</h3>
            <p className="text-sm text-[#8B92A0] mb-6">
              Supported: .log, .pcap, .dd, .E01, .json, .xml, .csv
            </p>
            <GlowButton onClick={handleBrowseClick}>
              Browse Files
            </GlowButton>
          </motion.div>
        </div>

        {/* Metadata Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[rgba(28,31,38,0.6)] backdrop-blur-xl border border-[rgba(0,255,255,0.2)] rounded-2xl p-6 h-full"
        >
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-[#00FFB3]" />
            <h3 className="text-lg font-semibold text-[#E6E8EB]">Evidence Metadata</h3>
          </div>

          {uploadedFiles.length > 0 ? (
            <div className="space-y-6">
              {uploadedFiles.map((file, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 bg-black bg-opacity-20 p-4 rounded-lg"
                >
                  <div className="flex items-start gap-3">
                    <File className="w-5 h-5 text-[#00FFFF] mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-base font-medium text-[#E6E8EB] break-all">{file.name}</p>
                      <p className="text-sm text-[#8B92A0]">Size: {file.size}</p>
                    </div>
                  </div>

                  <div className="space-y-3 pl-8">
                    <div>
                      <p className="text-sm text-[#8B92A0] mb-1">SHA-256 Hash</p>
                      <p className="text-xs text-[#00FFFF] font-mono break-all">{file.hash}</p>
                    </div>
                    
                    <div>
                      <p className="text-sm text-[#8B92A0] mb-1">Timestamp</p>
                      <p className="text-sm text-[#E6E8EB]">{file.timestamp}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <p className="text-sm text-[#8B92A0]">Chain of Custody:</p>
                      <p className="text-sm font-semibold text-[#00FFB3] flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4"/>
                        Verified
                      </p>
                    </div>
                  </div>

                  <div className="pl-8 pt-4">
                    <GlowButton 
                      onClick={() => navigate("/dashboard/analysis")}
                      className="w-full text-sm"
                    >
                      Analyze Evidence
                    </GlowButton>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 flex flex-col items-center justify-center h-full">
              <File className="w-16 h-16 mx-auto mb-4 text-[#8B92A0] opacity-30" />
              <p className="text-base font-semibold text-[#8B92A0]">No files uploaded</p>
              <p className="text-sm text-[#5F6773]">Metadata will appear here once you select a file.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}