import { Brain } from "lucide-react";

export default function BiasDetection({ bias = [] }) {
  return (
    <div className="bg-white rounded-3xl border border-[#E8E0D2] shadow-lg p-8 mb-8">

      {/* Header */}

      <div className="flex items-center gap-4 mb-6">

        <div className="w-14 h-14 rounded-2xl bg-[#F8F4EC] flex items-center justify-center">

          <Brain
            size={28}
            className="text-[#BC8A49]"
          />

        </div>

        <div>

          <h2 className="text-2xl font-bold text-[#0E5A4A]">
            Bias Detection
          </h2>

          <p className="text-[#5B6472] text-sm">
            AI analysis of subjective or emotionally biased language
          </p>

        </div>

      </div>

      {bias.length === 0 ? (

        <div className="bg-[#F8F4EC] rounded-2xl border border-[#E8E0D2] p-6">

          <p className="text-[#0E5A4A] font-semibold">
            ✅ No significant bias detected.
          </p>

          <p className="text-[#5B6472] mt-2">
            The document appears to use neutral language.
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {bias.map((item, index) => (

            <div
              key={index}
              className="bg-[#F8F4EC] rounded-2xl border border-[#E8E0D2] p-5"
            >

              <h3 className="font-semibold text-[#0E5A4A] mb-2">
                Instance {index + 1}
              </h3>

              <p className="text-[#5B6472]">
                {typeof item === "string"
                  ? item
                  : item.text || JSON.stringify(item)}
              </p>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}