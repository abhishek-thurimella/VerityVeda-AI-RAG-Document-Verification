import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "OCR",
    description: "Extract text from PDFs and presentations."
  },
  {
    title: "Chart Analysis",
    description: "Detect misleading visualizations."
  },
  {
    title: "Fact Verification",
    description: "Cross-check claims using AI."
  },
  {
    title: "Trust Score",
    description: "Generate an explainable credibility score."
  },
  {
    title: "Contradiction Detection",
    description: "Find conflicting statements."
  },
  {
    title: "Explainable AI",
    description: "Show why each decision was made."
  }
];

function Features() {
  return (
    <section className="py-20 px-10 bg-[#F8F7F2]">

      <h2 className="text-4xl font-bold text-center text-[#2F5D50]">
        Core Features
      </h2>

      <div className="grid md:grid-cols-3 gap-8 mt-12">

        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
          />
        ))}

      </div>

    </section>
  );
}

export default Features;