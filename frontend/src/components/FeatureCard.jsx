function FeatureCard({ title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300">

      <h3 className="text-2xl font-bold text-[#2F5D50]">
        {title}
      </h3>

      <p className="text-gray-600 mt-3">
        {description}
      </p>

    </div>
  );
}

export default FeatureCard;