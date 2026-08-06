import {
  FileText,
  ShieldCheck,
  AlertTriangle,
} from "lucide-react";

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">

      {[
        {
          icon: <FileText size={22} />,
          value: stats.documents,
          label: "Documents Analyzed",
        },
        {
          icon: <ShieldCheck size={22} />,
          value: stats.reports,
          label: "Trust Reports",
        },
        {
          icon: <AlertTriangle size={22} />,
          value: stats.contradictions,
          label: "Contradictions Found",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl p-6 shadow-lg border border-[#EFE8DD]"
        >
          <div className="w-12 h-12 rounded-xl bg-[#F8F2E9] flex items-center justify-center text-[#BC8A49] mb-4">
            {item.icon}
          </div>

          <h3 className="text-[34px] font-bold text-[#0E5A4A]">
            {item.value}
          </h3>

          <p className="text-[#5B6472] mt-2">
            {item.label}
          </p>
        </div>
      ))}

      <div className="bg-white rounded-3xl p-6 shadow-lg border border-[#EFE8DD] flex items-center justify-between">

        <div>
          <h3 className="text-[34px] font-bold text-[#0E5A4A]">
            {stats.trustScore}%
          </h3>

          <p className="text-[#5B6472] mt-2">
            Average Trust Score
          </p>
        </div>

        <div className="relative w-20 h-20 flex items-center justify-center">

          <svg className="absolute top-0 left-0 w-20 h-20 -rotate-90">

            <circle
              cx="40"
              cy="40"
              r="34"
              stroke="#E9E2D5"
              strokeWidth="6"
              fill="none"
            />

            <circle
              cx="40"
              cy="40"
              r="34"
              stroke="#0E5A4A"
              strokeWidth="6"
              fill="none"
              strokeDasharray={2 * Math.PI * 34}
              strokeDashoffset={
                2 * Math.PI * 34 -
                (stats.trustScore / 100) *
                  (2 * Math.PI * 34)
              }
              strokeLinecap="round"
            />

          </svg>

          <span className="text-[#0E5A4A] font-bold text-lg z-10">
            {stats.trustScore}%
          </span>

        </div>

      </div>

    </div>
  );
}