export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F2] overflow-hidden">

      {/* NAVBAR */}

      <header className="w-full">
        <div className="max-w-[1450px] mx-auto h-[90px] flex items-center justify-between px-10">

          <div className="flex items-center gap-4">

            <img
              src="src/assets/logo/logo.png"
              alt="VerityVeda"
              className="w-16 h-16 object-contain"
            />

            <div>
              <h1 className="text-4xl font-bold leading-none">
                <span className="text-[#0E5A4A]">Verity</span>
                <span className="text-[#BC8A49]">Veda</span>
              </h1>

              <p className="text-[10px] tracking-[7px] text-gray-500 mt-2">
                KNOWLEDGE THROUGH VERIFICATION
              </p>
            </div>

          </div>

          <nav className="hidden xl:flex items-center gap-10 text-[#2D3748]">

            <a href="#">Features</a>
            <a href="#">How it works</a>
            <a href="#">Use cases</a>
            <a href="#">Pricing</a>
            <a href="#">Docs</a>
            <a href="#">About</a>

          </nav>

          <div className="flex gap-3">

            <button className="px-5 py-2 rounded-xl border border-[#C9A46A] text-[#C9A46A]">

              Log in

            </button>

            <button className="px-6 py-2 rounded-xl bg-[#0E5A4A] text-white shadow-lg">

              Try VerityVeda →

            </button>

          </div>

        </div>
      </header>

      {/* HERO */}

      <section>


   <div className="max-w-[1450px] mx-auto pt-8">

    <div className="grid lg:grid-cols-[60%_40%] items-center">

      <div
        style={{
          marginLeft: "100px",
        }}
      >


              <div className="inline-flex items-center px-5 py-2 rounded-full bg-[#F3E8D8] text-[#BC8A49] font-semibold -translate-y-10">
                ✦ AI-POWERED PRESENTATION FORENSICS

              </div>

              <h1 className="mt-8 leading-[0.92]">

                <span className="block text-[70px] font-bold text-[#0E5A4A]">

                  From Information

                </span>

                <span className="block text-[70px] font-bold">

                  <span className="text-[#BC8A49]">

                    to Verified

                  </span>

                  <span className="text-[#0E5A4A]">

                    {" "}Knowledge

                  </span>

                </span>

              </h1>

             <div className="w-24 h-[4px] rounded-full bg-[#D2B07C] mt-8"></div>

<p className="mt-8 max-w-[560px] text-[23px] leading-10 text-[#4A5568]">

  VerityVeda analyzes presentations and documents
  to detect misleading charts, verify claims,
  uncover contradictions and generate trustworthy reports.

</p>

{/* GAP */}

<div className="h-5"></div>

<div className="w-[560px] flex justify-center">

  <div className="flex gap-8">

    <button
className="
bg-[#0E5A4A]
text-white
text-[18px]
font-semibold
px-8
py-4
rounded-2xl
shadow-xl
transition-all
duration-300
hover:-translate-y-1
hover:scale-105
hover:shadow-2xl"
>
  Upload a Document
</button>

   <button
className="
bg-white
border
border-gray-300
text-[18px]
font-semibold
px-8
py-4
rounded-2xl
transition-all
duration-300
hover:-translate-y-1
hover:scale-105
hover:shadow-xl"
>
  See how it works
</button>

  </div>

</div>

<p className="w-[560px] text-center mt-4 text-[18px] text-gray-400">

  Supports PDF, PPTX, DOCX and Images

</p>

            </div>

            {/* RIGHT */}

            {/* RIGHT */}
<div className="relative h-[540px] -ml-32 animate-[float_6s_ease-in-out_infinite]">

  {/* Background Circle */}

  <div className="absolute right-10 top-10 w-[360px] h-[360px] rounded-full bg-[#F2EEE7]"></div>

  {/* Left Analytics Card */}
 <div
    className="absolute left-24 top-4
               w-[280px] h-[360px]
               bg-white
               rounded-[36px]
               shadow-[0_30px_80px_rgba(0,0,0,0.12)]
               p-7"
    style={{ transform: "rotate(-3deg)" }}
  >

    <div className="w-20 h-3 rounded-full bg-[#E7E4DD]"></div>
    <div className="w-14 h-3 rounded-full bg-[#E7E4DD] mt-3"></div>

    <div
      className="w-40 h-40 mx-auto mt-10 rounded-full
                 border-[14px]
                 border-[#BFD4C7]
                 border-r-[#0E5A4A]
                 border-b-[#0E5A4A]"
    ></div>

    <div className="mt-8 space-y-3">
      <div className="h-2 rounded-full bg-[#E7E4DD]"></div>
      <div className="h-2 w-5/6 rounded-full bg-[#E7E4DD]"></div>
      <div className="h-2 w-2/3 rounded-full bg-[#E7E4DD]"></div>
    </div>

  </div>

  {/* Right Chart Card */}

  <div
    className="absolute right-14 top-20
               w-[300px] h-[360px]
               bg-white
               rounded-[36px]
               shadow-[0_30px_80px_rgba(0,0,0,0.12)]
               p-7"
    style={{ transform: "rotate(2deg)" }}
  >

    <div className="w-24 h-3 rounded-full bg-[#E7E4DD]"></div>
    <div className="w-16 h-3 rounded-full bg-[#E7E4DD] mt-3"></div>

    <div className="flex justify-center items-end gap-5 h-48 mt-12">

      <div className="w-7 h-14 rounded-t-lg bg-[#0E5A4A]"></div>

      <div className="w-7 h-24 rounded-t-lg bg-[#2F755F]"></div>

      <div className="w-7 h-32 rounded-t-lg bg-[#5E967E]"></div>

      <div className="w-7 h-44 rounded-t-lg bg-[#0E5A4A]"></div>

    </div>

    <div className="mt-8 space-y-3">

      <div className="h-2 rounded-full bg-[#E7E4DD]"></div>

      <div className="h-2 w-5/6 rounded-full bg-[#E7E4DD]"></div>

      <div className="h-2 w-2/3 rounded-full bg-[#E7E4DD]"></div>

    </div>

  </div>
  {/* Check Badge */}

  
  <div
    className="absolute
               left-[280px]
top-[300px]
w-33
h-33
               rounded-full
               bg-white
               shadow-[0_35px_90px_rgba(0,0,0,0.15)]
               flex
               items-center
               justify-center"
  >

    <span className="text-8xl text-[#C09252]">

      ✓

    </span>

  </div>

  {/* Decorative Dots */}

   <div className="absolute -left-6 top-40 grid grid-cols-6 gap-2 opacity-50">

    {[...Array(30)].map((_, i) => (
      <div
        key={i}
        className="w-1 h-1 rounded-full bg-[#D9BB90]"
      />
    ))}

  </div>

  {/* Decorative Leaves */}
<img
  src="src/assets/logo/logo.png"
  alt=""
  className="
    absolute
    right-10
    top-10
    w-100
    opacity-15
    rotate-[-0deg]
    pointer-events-none
  "
/>
    

</div>

          </div>

        </div>

      </section>
     {/* PREMIUM FEATURE STRIP */}

<section className="bg-[#F8F7F2] pt-14 pb-20">

  <div className="px-[80px]">

    <div className="grid grid-cols-5 gap-12">

      {/* 1 */}
      <div className="flex items-start gap-5">

        <div className="w-20 h-20 rounded-full bg-[#EFE8DD] flex items-center justify-center text-3xl">
          📄
        </div>

        <div>
          <h3 className="text-[28px] font-semibold text-[#0E5A4A] leading-tight">
            Detect
          </h3>

          <p className="text-[17px] text-[#5B6472] mt-3 leading-8">
            Identify manipulated charts,
            exaggerated claims and
            missing context.
          </p>
        </div>

      </div>

      {/* 2 */}
      <div className="flex items-start gap-5">

        <div className="w-20 h-20 rounded-full bg-[#EFE8DD] flex items-center justify-center text-3xl">
          🛡️
        </div>

        <div>
          <h3 className="text-[28px] font-semibold text-[#0E5A4A] leading-tight">
            Verify
          </h3>

          <p className="text-[17px] text-[#5B6472] mt-3 leading-8">
            Cross-check statements
            with credible AI-backed
            sources.
          </p>
        </div>

      </div>

      {/* 3 */}
      <div className="flex items-start gap-5">

        <div className="w-20 h-20 rounded-full bg-[#EFE8DD] flex items-center justify-center text-3xl">
          ⚖️
        </div>

        <div>
          <h3 className="text-[28px] font-semibold text-[#0E5A4A] leading-tight">
            Find
          </h3>

          <p className="text-[17px] text-[#5B6472] mt-3 leading-8">
            Find contradictions,
unsupported claims
and narrative conflicts.
          </p>
        </div>

      </div>

      {/* 4 */}
      <div className="flex items-start gap-5">

        <div className="w-20 h-20 rounded-full bg-[#EFE8DD] flex items-center justify-center text-3xl">
          📑
        </div>

        <div>
          <h3 className="text-[28px] font-semibold text-[#0E5A4A] leading-tight">
            Generate
          </h3>

          <p className="text-[17px] text-[#5B6472] mt-3 leading-8">
            Build explainable
            trust reports with
            evidence.
          </p>
        </div>

      </div>

      {/* 5 */}
      <div className="flex items-start gap-5">

        <div className="w-20 h-20 rounded-full bg-[#EFE8DD] flex items-center justify-center text-[28px] font-bold text-[#0E5A4A]">
          78%
        </div>

        <div>
          <h3 className="text-[28px] font-semibold text-[#0E5A4A] leading-tight">
            Trust Score
          </h3>

          <p className="text-[17px] text-[#5B6472] mt-3 leading-8">
            Reliability score
            generated instantly
            by VerityVeda.
          </p>
        </div>

      </div>

    </div>

  </div>

</section>
    </div>
  );
}