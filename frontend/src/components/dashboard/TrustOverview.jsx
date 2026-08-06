import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
} from "lucide-react";

export default function TrustOverview({
  overview,
  metrics,
}) {
  const trustScore = overview?.trust_score ?? 0;
  const riskLevel = overview?.risk_level ?? "Unknown";

  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference -
    (trustScore / 100) * circumference;

  const badgeColor =
    riskLevel === "Low"
      ? "bg-green-100 text-green-700"
      : riskLevel === "Medium"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">

      {/* Left Card */}
      <div className="lg:col-span-2 bg-white rounded-[30px] shadow-lg border border-[#EFE8DD] p-8">

        <div className="flex items-center justify-between mb-8">

          <div>
            <h2 className="text-3xl font-bold text-[#0E5A4A]">
              Trust Overview
            </h2>

            <p className="text-gray-500 mt-1">
              Overall document credibility
            </p>
          </div>

          <span
            className={`px-4 py-2 rounded-full text-sm font-semibold ${badgeColor}`}
          >
            {riskLevel} Risk
          </span>

        </div>

        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* Circular Score */}

          <div className="relative w-[170px] h-[170px]">

            <svg
              className="-rotate-90"
              width="170"
              height="170"
            >
              <circle
                cx="85"
                cy="85"
                r={radius}
                stroke="#ECE5D8"
                strokeWidth="12"
                fill="none"
              />

              <circle
                cx="85"
                cy="85"
                r={radius}
                stroke="#0E5A4A"
                strokeWidth="12"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">

              <h2 className="text-4xl font-bold text-[#0E5A4A]">
                {trustScore}%
              </h2>

              <p className="text-gray-500 text-sm">
                Trust Score
              </p>

            </div>

          </div>

          {/* Metrics */}

          <div className="grid grid-cols-2 gap-5 flex-1">

            <MetricCard
              icon={<CheckCircle2 size={20} />}
              color="text-green-600"
              title="Supported"
              value={metrics?.supported_claims ?? 0}
            />

            <MetricCard
              icon={<XCircle size={20} />}
              color="text-red-600"
              title="Contradicted"
              value={metrics?.contradicted_claims ?? 0}
            />

            <MetricCard
              icon={<HelpCircle size={20} />}
              color="text-yellow-600"
              title="Insufficient"
              value={metrics?.insufficient_claims ?? 0}
            />

            <MetricCard
              icon={<AlertTriangle size={20} />}
              color="text-orange-600"
              title="Misleading"
              value={metrics?.misleading_claims ?? 0}
            />

          </div>

        </div>

      </div>

      {/* Right Card */}

      <div className="bg-white rounded-[30px] shadow-lg border border-[#EFE8DD] p-8">

        <div className="flex items-center gap-3 mb-6">

          <ShieldCheck
            className="text-[#0E5A4A]"
            size={28}
          />

          <h2 className="text-2xl font-bold text-[#0E5A4A]">
            Summary
          </h2>

        </div>

        <div className="space-y-5">

          <InfoRow
            label="Risk Level"
            value={riskLevel}
          />

          <InfoRow
            label="Supported"
            value={metrics?.supported_claims ?? 0}
          />

          <InfoRow
            label="Contradicted"
            value={metrics?.contradicted_claims ?? 0}
          />

          <InfoRow
            label="Bias"
            value={metrics?.bias_instances ?? 0}
          />

          <InfoRow
            label="Source Score"
            value={metrics?.source_score ?? 0}
          />

        </div>

      </div>

    </div>
  );
}

function MetricCard({
  icon,
  title,
  value,
  color,
}) {
  return (
    <div className="rounded-2xl bg-[#F8F4EC] p-5">

      <div className={`${color} mb-3`}>
        {icon}
      </div>

      <p className="text-gray-500 text-sm">
        {title}
      </p>

      <h3 className="text-3xl font-bold text-[#0E5A4A] mt-2">
        {value}
      </h3>

    </div>
  );
}

function InfoRow({
  label,
  value,
}) {
  return (
    <div className="flex justify-between items-center border-b border-[#EFE8DD] pb-3">

      <span className="text-gray-500">
        {label}
      </span>

      <span className="font-semibold text-[#0E5A4A]">
        {value}
      </span>

    </div>
  );
}