const features = [
  {
    title: "Detect\nMisleading Content",
    desc: "Identify manipulated charts, exaggerated claims, and missing context.",
    icon: "📄",
  },
  {
    title: "Verify\nEvery Claim",
    desc: "Cross-check statements with credible sources using AI.",
    icon: "🛡️",
  },
  {
    title: "Find\nContradictions",
    desc: "Uncover conflicting data and logical inconsistencies.",
    icon: "⚖️",
  },
  {
    title: "Generate\nTrust Reports",
    desc: "Get explainable reports with evidence and insights.",
    icon: "📑",
  },
  {
    title: "Trust Score\nat a Glance",
    desc: "Instantly understand document reliability.",
    icon: "78%",
  },
];

export default function FeatureStrip() {
  return (
    <section className="bg-[#FAF8F4] pb-12">

      <div className="max-w-7xl mx-auto px-8">

        <div className="bg-white rounded-[30px] shadow-lg grid grid-cols-1 md:grid-cols-5 overflow-hidden">

          {features.map((item, index) => (
            <div
              key={index}
              className="p-8 border-r last:border-r-0 border-[#ECE6DB]"
            >

              <div className="w-16 h-16 rounded-full bg-[#F5EFE5] flex items-center justify-center text-2xl text-[#0F5A49]">

                {item.icon}

              </div>

              <h3 className="mt-6 whitespace-pre-line text-[#134D42] font-bold text-xl">

                {item.title}

              </h3>

              <p className="mt-4 text-gray-500 leading-7 text-sm">

                {item.desc}

              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}