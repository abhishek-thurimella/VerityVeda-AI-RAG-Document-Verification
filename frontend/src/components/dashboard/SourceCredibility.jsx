import { ShieldCheck, ExternalLink } from "lucide-react";

export default function SourceCredibility({ sources }) {
  const credibilityScore = sources?.credibility_score || 0;
  const sourcesFound = sources?.sources_found || [];

  return (
    <div className="bg-white rounded-3xl border border-[#E8E0D2] shadow-lg p-8 mb-8">

      {/* Header */}
      <div className="flex items-center gap-4 mb-6">

        <div className="w-14 h-14 rounded-2xl bg-[#F8F4EC] flex items-center justify-center">
          <ShieldCheck
            size={28}
            className="text-[#BC8A49]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-[#0E5A4A]">
            Source Credibility
          </h2>

          <p className="text-[#5B6472] text-sm">
            Reliability of sources referenced in the document
          </p>
        </div>

      </div>

      {/* Score */}

      <div className="bg-[#F8F4EC] rounded-2xl border border-[#E8E0D2] p-6 mb-6">

        <div className="flex items-center justify-between">

          <div>

            <h3 className="text-[#5B6472]">
              Credibility Score
            </h3>

            <p className="text-5xl font-bold text-[#0E5A4A] mt-2">
              {credibilityScore}
            </p>

          </div>

          <div className="text-[#BC8A49]">

            <ShieldCheck size={52} />

          </div>

        </div>

      </div>

      {/* Sources */}

      <h3 className="text-lg font-semibold text-[#0E5A4A] mb-4">
        Detected Sources
      </h3>

      {sourcesFound.length === 0 ? (

        <div className="bg-[#F8F4EC] rounded-xl p-5 text-[#5B6472]">
          No credible sources detected.
        </div>

      ) : (

        <div className="space-y-3">

          {sourcesFound.map((source, index) => (

            <div
              key={index}
              className="bg-[#F8F4EC] rounded-xl p-4 flex justify-between items-center"
            >

              <div>

                <p className="font-semibold text-[#0E5A4A]">
                  {source.source}
                </p>

                <p className="text-sm text-[#5B6472]">
                  Credibility Score: {source.score}
                </p>

              </div>

              <ExternalLink
                size={18}
                className="text-[#BC8A49]"
              />

            </div>

          ))}

        </div>

      )}

    </div>
  );
}