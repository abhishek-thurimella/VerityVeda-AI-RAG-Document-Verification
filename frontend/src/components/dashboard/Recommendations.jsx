import { Lightbulb } from "lucide-react";

export default function Recommendations({
  recommendations = [],
}) {
  return (
    <div className="bg-white rounded-3xl border border-[#E8E0D2] shadow-lg p-8 mb-8">

      {/* Header */}

      <div className="flex items-center gap-4 mb-6">

        <div className="w-14 h-14 rounded-2xl bg-[#F8F4EC] flex items-center justify-center">

          <Lightbulb
            size={28}
            className="text-[#BC8A49]"
          />

        </div>

        <div>

          <h2 className="text-2xl font-bold text-[#0E5A4A]">
            Recommendations
          </h2>

          <p className="text-[#5B6472] text-sm">
            AI-generated suggestions to improve document reliability
          </p>

        </div>

      </div>

      {recommendations.length === 0 ? (

        <div className="bg-[#F8F4EC] border border-[#E8E0D2] rounded-2xl p-6">

          <p className="text-[#5B6472]">
            No recommendations available.
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {recommendations.map((item, index) => (

            <div
              key={index}
              className="bg-[#F8F4EC] border border-[#E8E0D2] rounded-2xl p-5 flex items-start gap-4"
            >

              <div className="w-10 h-10 rounded-full bg-[#BC8A49] text-white flex items-center justify-center font-bold flex-shrink-0">
                {index + 1}
              </div>

              <div>

                <p className="text-[#0E5A4A] font-medium leading-7">
                  {item}
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}