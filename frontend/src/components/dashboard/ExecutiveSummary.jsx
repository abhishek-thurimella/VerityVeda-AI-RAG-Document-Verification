import { FileText } from "lucide-react";

export default function ExecutiveSummary({ summary }) {
  return (
    <div className="bg-white rounded-3xl border border-[#E8E0D2] shadow-lg p-8 mb-8">

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">

        <div className="w-14 h-14 rounded-2xl bg-[#F8F4EC] flex items-center justify-center">
          <FileText
            size={28}
            className="text-[#BC8A49]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#0E5A4A]">
            Executive Summary
          </h2>

          <p className="text-[#5B6472] text-sm mt-1">
            AI-generated overview of the document
          </p>
        </div>

      </div>

      {/* Summary */}
      <div className="bg-[#F8F4EC] rounded-2xl p-6 border border-[#E8E0D2]">

        <p className="text-[#5B6472] leading-8 text-[16px] whitespace-pre-line">
          {summary?.summary ||
            "No executive summary available."}
        </p>

      </div>

    </div>
  );
}