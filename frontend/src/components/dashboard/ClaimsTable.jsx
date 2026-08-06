import { useState } from "react";
import { ChevronDown, ChevronUp, FileCheck } from "lucide-react";

export default function ClaimsTable({ claims = [] }) {
  const [expanded, setExpanded] = useState(null);

  const getBadge = (verdict) => {
    switch (verdict) {
      case "Supported":
        return "bg-green-100 text-green-700";

      case "Contradicted":
        return "bg-red-100 text-red-700";

      case "Misleading":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-[#E8E0D2] p-8 mb-8">

      {/* Header */}

      <div className="flex items-center gap-4 mb-8">

        <div className="w-14 h-14 rounded-2xl bg-[#F8F4EC] flex items-center justify-center">
          <FileCheck
            size={28}
            className="text-[#BC8A49]"
          />
        </div>

        <div>

          <h2 className="text-2xl font-bold text-[#0E5A4A]">
            Claim Verification
          </h2>

          <p className="text-[#5B6472] text-sm mt-1">
            AI verified factual claims extracted from the document
          </p>

        </div>

      </div>

      {claims.length === 0 ? (
        <p className="text-[#5B6472]">
          No claims found.
        </p>
      ) : (
        <div className="space-y-4">

          {claims.map((claim, index) => (

            <div
              key={index}
              className="border border-[#E8E0D2] rounded-2xl overflow-hidden"
            >

              <button
                onClick={() =>
                  setExpanded(
                    expanded === index ? null : index
                  )
                }
                className="w-full px-6 py-5 flex items-center justify-between bg-[#F8F4EC]"
              >

                <div className="text-left">

                  <h3 className="font-semibold text-[#0E5A4A]">
                    {claim.claim}
                  </h3>

                </div>

                <div className="flex items-center gap-6">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${getBadge(
                      claim.verdict
                    )}`}
                  >
                    {claim.verdict}
                  </span>

                  <span className="font-semibold text-[#0E5A4A]">
                    {claim.confidence}%
                  </span>

                  {expanded === index ? (
                    <ChevronUp size={20} />
                  ) : (
                    <ChevronDown size={20} />
                  )}

                </div>

              </button>

              {expanded === index && (

                <div className="p-6 bg-white">

                  <h4 className="font-semibold text-[#BC8A49] mb-2">
                    Reason
                  </h4>

                  <p className="text-[#5B6472] mb-6">
                    {claim.reason}
                  </p>

                  <h4 className="font-semibold text-[#BC8A49] mb-2">
                    Evidence
                  </h4>

                  {claim.evidence?.length > 0 ? (

                    claim.evidence.map((ev, i) => (

                      <div
                        key={i}
                        className="bg-[#F8F4EC] rounded-xl p-4 mb-3"
                      >

                        <p>
                          <strong>Page:</strong> {ev.page}
                        </p>

                        <p>
                          <strong>Source:</strong> {ev.source}
                        </p>

                        <p>
                          <strong>Quality:</strong> {ev.quality_label}
                        </p>

                        <p>
                          <strong>Similarity:</strong>{" "}
                          {ev.semantic_similarity}%
                        </p>

                      </div>

                    ))

                  ) : (

                    <p className="text-[#5B6472]">
                      No evidence available.
                    </p>

                  )}

                </div>

              )}

            </div>

          ))}

        </div>
      )}

    </div>
  );
}