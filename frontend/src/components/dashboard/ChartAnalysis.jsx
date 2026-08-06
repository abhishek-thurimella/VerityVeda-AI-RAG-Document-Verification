import {
  BarChart3,
  CheckCircle,
  AlertTriangle,
  Image,
} from "lucide-react";

export default function ChartAnalysis({ chart }) {
  if (!chart) {
    return (
      <div className="bg-white rounded-3xl border border-[#E8E0D2] shadow-lg p-8 mb-8">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-[#F8F4EC] flex items-center justify-center">
            <BarChart3
              size={28}
              className="text-[#BC8A49]"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#0E5A4A]">
              Chart Analysis
            </h2>

            <p className="text-[#5B6472] text-sm">
              No charts were detected in this document.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#E8E0D2] shadow-lg p-8 mb-8">

      {/* Header */}

      <div className="flex items-center gap-4 mb-8">

        <div className="w-14 h-14 rounded-2xl bg-[#F8F4EC] flex items-center justify-center">
          <BarChart3
            size={28}
            className="text-[#BC8A49]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#0E5A4A]">
            Chart Analysis
          </h2>

          <p className="text-[#5B6472] text-sm">
            AI analysis of charts and visual integrity
          </p>
        </div>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-3 gap-6 mb-8">

        <div className="bg-[#F8F4EC] rounded-2xl p-5 border border-[#E8E0D2]">

          <Image
            size={26}
            className="text-[#BC8A49] mb-3"
          />

          <p className="text-sm text-[#5B6472]">
            Chart Detected
          </p>

          <h3 className="text-2xl font-bold text-[#0E5A4A] mt-2">
            {chart.chart_detected ? "Yes" : "No"}
          </h3>

        </div>

        <div className="bg-[#F8F4EC] rounded-2xl p-5 border border-[#E8E0D2]">

          {chart.manipulated ? (
            <AlertTriangle
              size={26}
              className="text-red-500 mb-3"
            />
          ) : (
            <CheckCircle
              size={26}
              className="text-green-600 mb-3"
            />
          )}

          <p className="text-sm text-[#5B6472]">
            Manipulation
          </p>

          <h3
            className={`text-2xl font-bold mt-2 ${
              chart.manipulated
                ? "text-red-600"
                : "text-green-600"
            }`}
          >
            {chart.manipulated ? "Detected" : "Not Found"}
          </h3>

        </div>

        <div className="bg-[#F8F4EC] rounded-2xl p-5 border border-[#E8E0D2]">

          <BarChart3
            size={26}
            className="text-[#BC8A49] mb-3"
          />

          <p className="text-sm text-[#5B6472]">
            Dimensions
          </p>

          <h3 className="text-2xl font-bold text-[#0E5A4A] mt-2">
            {chart.dimensions || "-"}
          </h3>

        </div>

      </div>

      {/* AI Findings */}

      <h3 className="text-xl font-semibold text-[#0E5A4A] mb-4">
        AI Findings
      </h3>

      {chart.analysis_summary?.length > 0 ? (

        <div className="space-y-3">

          {chart.analysis_summary.map((item, index) => (

            <div
              key={index}
              className="bg-[#F8F4EC] border border-[#E8E0D2] rounded-xl p-4"
            >
              {item}
            </div>

          ))}

        </div>

      ) : (

        <div className="bg-[#F8F4EC] rounded-xl p-5 text-[#5B6472]">
          No suspicious chart manipulation was detected.
        </div>

      )}

    </div>
  );
}