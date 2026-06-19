function DashboardPreview() {
  return (
    <section className="py-20 flex justify-center">

      <div className="bg-white shadow-xl rounded-3xl p-10 w-[700px]">

        <h2 className="text-3xl font-bold text-[#2F5D50]">
          AI Trust Report
        </h2>

        <div className="mt-8 space-y-4">

          <p>✅ Verified Claims : 12</p>

          <p>⚠ Contradictions : 2</p>

          <p>📈 Misleading Charts : 1</p>

          <p>📄 Missing Evidence : 3</p>

          <p className="font-bold text-2xl">
            Trust Score : 87%
          </p>

        </div>

      </div>

    </section>
  );
}

export default DashboardPreview;