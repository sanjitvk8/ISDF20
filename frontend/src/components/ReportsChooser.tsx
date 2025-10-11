import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GlowButton } from "./GlowButton";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "./ui/select";
import { Column } from "./CaseManagement";

interface ReportsChooserProps {
  columns: Column[];
}

export function ReportsChooser({ columns }: ReportsChooserProps) {
  const navigate = useNavigate();
  const [selectedCase, setSelectedCase] = useState<string>("");

  // extract closed case IDs
  const closedColumn = columns.find(c => c.id === 'closed');
  const closedCases = closedColumn ? closedColumn.cases : [];


  const handleProceed = () => {
    if (!selectedCase) {
      alert('Please select a closed Case ID');
      return;
    }
    // navigate to the existing report generator page and pass selected data
    navigate('/reports/generate', { state: { caseId: selectedCase } });
  };

  return (
    <div className="p-6">
      <div className="max-w-xl mx-auto bg-[rgba(28,31,38,0.9)] text-white rounded-2xl p-6">
        <h2 className="text-[#00FFFF] text-2xl mb-4">Prepare Report</h2>
        <p className="text-[#8B92A0] mb-6">Select a closed case and choose a file to include in the report.</p>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-[#E6E8EB] mb-1 block">Closed Case</label>
            <Select value={selectedCase} onValueChange={setSelectedCase}>
              <SelectTrigger className="bg-[rgba(28,31,38,0.8)] border-[rgba(0,255,255,0.3)] text-white">
                <SelectValue placeholder="Select Case ID" />
              </SelectTrigger>
              <SelectContent className="bg-[rgba(28,31,38,0.9)] border-[rgba(0,255,255,0.3)] text-white">
                {closedCases.map(c => (
                  <SelectItem key={c.id} value={c.id}>{c.id}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* File upload removed per request */}

          <div className="flex justify-end gap-4 mt-6">
            <GlowButton variant="secondary" onClick={() => navigate(-1)}>Cancel</GlowButton>
            <GlowButton variant="primary" onClick={handleProceed}>Proceed</GlowButton>
          </div>
        </div>
      </div>
    </div>
  );
}
