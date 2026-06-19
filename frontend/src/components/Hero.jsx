export default function Hero() {
  return (
    <section className="bg-[#FAF8F4] overflow-hidden">

    <div className="max-w-[1500px] mx-auto px-8 pt-4 pb-4 grid lg:grid-cols-[58%_42%] gap-4 items-center min-h-[78vh]">

        {/* LEFT */}

        <div className="ml-20">

          <div className="inline-block px-5 py-2 rounded-full bg-[#F2E8DB] text-[#B78645] text-sm font-semibold">

            ✦ AI-POWERED PRESENTATION FORENSICS

          </div>

          <h1 className="mt-4 leading-[0.95]">

             <span className="block text-5xl xl:text-5xl font-bold text-[#134D42]">
              From Information
            </span>


          <span className="block text-5xl xl:text-5xl font-bold">

              <span className="text-[#C19556]">
                to Verified
              </span>

              <span className="text-[#134D42]">
                {" "}Knowledge
              </span>

            </span>

          </h1>

         <p className="mt-8 text-lg lg:text-xl leading-9 text-gray-600 max-w-xl">

            VerityVeda analyzes presentations and
            documents to detect misleading charts,
            verify claims, uncover contradictions,
            and generate trustworthy reports.

          </p>

          <div className="flex gap-4 mt-6">

            <button className="bg-[#0F5A49] text-white px-8 py-4 rounded-2xl shadow-lg">

              Upload a Document

            </button>

            <button className="border border-gray-300 px-8 py-4 rounded-2xl bg-white">

              See how it works

            </button>

          </div>

          <p className="mt-5 text-gray-400">

            Supports PDF, PPTX, DOCX, Images

          </p>

        </div>

        {/* RIGHT */}

        {/* RIGHT */}

<div className="relative h-[430px] hidden lg:block">

  {/* Background Circle */}

  <div className="absolute right-10 top-4 w-[340px] h-[340px] rounded-full bg-[#EFE9DE]"></div>

  {/* Left Card */}

  <div className="absolute top-10 left-16 w-[220px] h-[280px] bg-white rounded-[28px] shadow-2xl p-6">

    <div className="h-3 w-24 rounded bg-[#E8E7E2]"></div>

    <div className="h-3 w-32 rounded bg-[#E8E7E2] mt-4"></div>

    <div className="mt-10 flex justify-center">

      <div className="w-28 h-28 rounded-full border-[12px] border-[#BFD3C4] border-r-[#0F5A49] border-b-[#0F5A49]"></div>

    </div>

    <div className="space-y-3 mt-8">

      <div className="h-2 bg-[#E8E7E2] rounded"></div>

      <div className="h-2 bg-[#E8E7E2] rounded w-5/6"></div>

      <div className="h-2 bg-[#E8E7E2] rounded w-2/3"></div>

    </div>

  </div>

  {/* Right Card */}

  <div className="absolute top-24 right-8 w-[230px] h-[300px] bg-white rounded-[28px] shadow-2xl p-6">

    <div className="h-3 w-28 rounded bg-[#E8E7E2]"></div>

    <div className="h-3 w-24 rounded bg-[#E8E7E2] mt-4"></div>

    <div className="flex items-end gap-4 mt-16 h-32">

      <div className="w-5 h-10 rounded bg-[#0F5A49]"></div>

      <div className="w-5 h-16 rounded bg-[#2E715F]"></div>

      <div className="w-5 h-20 rounded bg-[#4D8C73]"></div>

      <div className="w-5 h-28 rounded bg-[#0F5A49]"></div>

    </div>

    <div className="space-y-3 mt-8">

      <div className="h-2 bg-[#E8E7E2] rounded"></div>

      <div className="h-2 bg-[#E8E7E2] rounded w-4/5"></div>

      <div className="h-2 bg-[#E8E7E2] rounded w-2/3"></div>

    </div>

  </div>

  {/* Check Badge */}

  <div className="absolute left-[250px] top-[250px] w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center">

    <span className="text-[#C19556] text-5xl font-bold">

      ✓

    </span>

  </div>

</div>

      </div>

    </section>
  );
}