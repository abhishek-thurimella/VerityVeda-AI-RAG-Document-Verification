import 
{ UploadCloud, 
  Brain, 
  ShieldCheck, 
  FileSearch, } 
from "lucide-react";
import { Link } from "react-router-dom";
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

          <div className="flex gap-3">

            <Link
  to="/login"
  className="px-5 py-2 rounded-xl border border-[#C9A46A] text-[#C9A46A]"
>
  Log in
</Link>

           <Link to="/signup">
  <button className="px-6 py-2 rounded-xl bg-[#0E5A4A] text-white shadow-lg">
    Try VerityVeda →
  </button>
</Link>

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

   <Link to="/signup">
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
</Link>
   <a
  href="#how-it-works"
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
</a>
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
<div className="h-10 bg-[#F8F7F2]"></div>
{/* HOW IT WORKS */}

<section id="how-it-works" className="bg-[#F8F7F2] py-24">

  <div className="px-[80px]">

    {/* Heading */}
    <div className="flex flex-col items-center text-center mb-20">
      <p className="text-[#BC8A49] text-[16px] font-semibold tracking-[6px] uppercase">
        How It Works
      </p>

      <h2 className="text-[46px] font-bold text-[#0E5A4A] mt-6">
        Turn Raw Data into
        <span className="text-[#BC8A49]"> Trusted Intelligence</span>
      </h2>

     <p className="mt-6 w-[700px] text-[20px] leading-9 text-[#5B6472]">
  VerityVeda follows a structured verification pipeline
  to detect misinformation, verify claims, and generate
  explainable trust reports.
</p>
<div className="h-6 bg-[#F8F7F2]"></div>
    </div>

   {/* Process Timeline */}
<div className="relative mt-6">

  {/* Premium Dashed Line */}
  <div className="absolute top-12 left-[8%] w-[84%] border-t-2 border-dashed border-[#D8CCBA] opacity-80"></div>

  <div className="grid grid-cols-4 gap-16 relative z-10">

    {/* Step 1 */}
    <div className="text-center transition-all duration-300 hover:-translate-y-3">

      <div className="w-24 h-24 mx-auto rounded-full bg-[#EFE8DD] flex items-center justify-center text-4xl shadow-[0_15px_35px_rgba(188,138,73,0.18)] relative">

        <UploadCloud size={38} strokeWidth={1.8} className="text-[#0E5A4A]" />

        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#BC8A49] text-white text-sm font-bold flex items-center justify-center">
          1
        </div>

      </div>

      <h3 className="text-[30px] font-semibold text-[#0E5A4A] mt-8">
        Upload
      </h3>

      <p className="text-[16px] text-[#5B6472] mt-4 leading-8 max-w-[220px] mx-auto">
        Upload PDFs, slides,
        reports and visual
        documents.
      </p>

    </div>

    {/* Step 2 */}
    <div className="text-center transition-all duration-300 hover:-translate-y-3">

      <div className="w-24 h-24 mx-auto rounded-full bg-[#EFE8DD] flex items-center justify-center text-4xl shadow-[0_15px_35px_rgba(188,138,73,0.18)] relative">

        <Brain size={38} strokeWidth={1.8} className="text-[#0E5A4A]" />

        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#BC8A49] text-white text-sm font-bold flex items-center justify-center">
          2
        </div>

      </div>

      <h3 className="text-[30px] font-semibold text-[#0E5A4A] mt-8">
        Analyze
      </h3>

      <p className="text-[16px] text-[#5B6472] mt-4 leading-8 max-w-[220px] mx-auto">
        AI scans charts,
        narratives and
        hidden patterns.
      </p>

    </div>

    {/* Step 3 */}
    <div className="text-center transition-all duration-300 hover:-translate-y-3">

      <div className="w-24 h-24 mx-auto rounded-full bg-[#EFE8DD] flex items-center justify-center text-4xl shadow-[0_15px_35px_rgba(188,138,73,0.18)] relative">

        <ShieldCheck size={38} strokeWidth={1.8} className="text-[#0E5A4A]" />

        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#BC8A49] text-white text-sm font-bold flex items-center justify-center">
          3
        </div>

      </div>

      <h3 className="text-[30px] font-semibold text-[#0E5A4A] mt-8">
        Verify
      </h3>

      <p className="text-[16px] text-[#5B6472] mt-4 leading-8 max-w-[220px] mx-auto">
        Cross-check claims
        using trusted sources
        and evidence.
      </p>

    </div>

    {/* Step 4 */}
    <div className="text-center transition-all duration-300 hover:-translate-y-3">

      <div className="w-24 h-24 mx-auto rounded-full bg-[#EFE8DD] flex items-center justify-center text-4xl shadow-[0_15px_35px_rgba(188,138,73,0.18)] relative">

        <FileSearch size={38} strokeWidth={1.8} className="text-[#0E5A4A]" />

        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#BC8A49] text-white text-sm font-bold flex items-center justify-center">
          4
        </div>

      </div>

      <h3 className="text-[30px] font-semibold text-[#0E5A4A] mt-8">
        Report
      </h3>

      <p className="text-[16px] text-[#5B6472] mt-4 leading-8 max-w-[220px] mx-auto">
        Generate trust score,
        evidence map and
        final insights.
      </p>

    </div>

  </div>

</div>

  </div>

</section>
{/* USE CASES */}
<div className="h-10 bg-[#F8F7F2]"></div>
<section id="use-cases" className="bg-[#F8F7F2] pt-24 pb-36">

  <div className="px-[80px]">

    {/* Heading */}
   <div className="flex flex-col items-center text-center mb-20">

  <p className="text-[#BC8A49] text-[15px] font-semibold tracking-[6px] uppercase">
    USE CASES
  </p>

  <h2 className="mt-5 text-[52px] font-bold text-[#0E5A4A] leading-tight">
    Built for High-Stakes
    <span className="text-[#BC8A49]"> Decision Making</span>
  </h2>

  <p className="mt-6 w-[650px] text-[19px] leading-9 text-[#5B6472]">
    VerityVeda empowers professionals to verify information,
    uncover hidden inconsistencies and build trust with evidence.
  </p>
<div className="h-6 bg-[#F8F7F2]"></div>
</div>

    {/* Cards */}
    <div className="grid grid-cols-2 gap-8 mt-16">

      {[
        {
          icon: "src/assets/icons/research.png",
          title: "Research & Academia",
          desc: "Validate papers, claims and citations with AI-backed evidence.",
        },
        {
          icon: "src/assets/icons/media.png",
          title: "Journalism & Media",
          desc: "Detect manipulated visuals and verify factual narratives.",
        },
        {
          icon: "src/assets/icons/enterprise.png",
          title: "Enterprise & Finance",
          desc: "Audit business reports and ensure trusted decision-making.",
        },
        {
          icon: "src/assets/icons/government.png",
          title: "Government & Policy",
          desc: "Verify public documents and large-scale policy data.",
        },
      ].map((item, i) => (
        <div
          key={i}
          className="
            bg-white
            rounded-[22px]
            px-8
            py-7
            border border-[#EFE8DD]
            shadow-[0_12px_30px_rgba(0,0,0,0.03)]
            hover:shadow-[0_18px_40px_rgba(14,90,74,0.08)]
            hover:-translate-y-1
            transition-all duration-300
          "
        >
          <div className="flex items-center gap-5">

           <div className="w-20 h-20 rounded-2xl bg-[#F6F1E8] flex items-center justify-center shrink-0">

  <img
    src={item.icon}
    alt={item.title}
    className="w-30 h-30 object-contain"
  />

</div>

            <div>
              <h3 className="text-[24px] font-bold text-[#0E5A4A] leading-tight">
                {item.title}
              </h3>

              <p className="text-[15px] text-[#5B6472] mt-2 leading-7 max-w-[380px]">
                {item.desc}
              </p>
            </div>

          </div>
        </div>
      ))}

    </div>

  </div>

</section>

{/* WHITE GAP */}
<div className="h-10 bg-[#F8F7F2]"></div>

{/* FOOTER */}
<footer className="bg-[#0E5A4A] text-white pt-24 pb-10 relative overflow-hidden">
<div className="h-6 bg-[#0E5A4A]"></div>
  {/* subtle top glow */}
  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D8B179] to-transparent opacity-50"></div>

  <div className="px-[80px]">

    {/* Main Footer */}
    <div className="grid grid-cols-[1.5fr_1fr_1fr] gap-24 pb-14 border-b border-white/10">

      {/* Left */}
      <div>

        <div className="flex items-center gap-5">

          <img
            src="src/assets/logo/logo.png"
            alt="VerityVeda"
            className="w-16 h-16 object-contain"
          />

          <div>
            <h2 className="text-[42px] font-bold leading-none">
              <span className="text-white">Verity</span>
              <span className="text-[#D8B179]">Veda</span>
            </h2>

            <p className="text-[11px] tracking-[6px] text-white/60 mt-2">
              KNOWLEDGE THROUGH VERIFICATION
            </p>
          </div>

        </div>

        <p className="mt-8 text-white/75 text-[18px] leading-9 max-w-[500px]">
          VerityVeda transforms raw information into verified,
          explainable intelligence by detecting manipulation,
          contradictions and unsupported claims.
        </p>

      </div>

      {/* Quick Links */}
      <div>

        <h3 className="text-[24px] font-semibold mb-8 text-white">
          Quick Links
        </h3>

        <div className="flex flex-col gap-6 text-[18px] text-white/70">

          <a href="#" className="hover:text-[#D8B179] transition-all">
            Features
          </a>

          <a href="#how-it-works" className="hover:text-[#D8B179] transition-all">
            Workflow
          </a>

          <a href="#use-cases" className="hover:text-[#D8B179] transition-all">
            Use Cases
          </a>

          <a href="#" className="hover:text-[#D8B179] transition-all">
            Docs
          </a>

        </div>

      </div>

      {/* Get Started */}
      <div>

        <h3 className="text-[24px] font-semibold mb-8 text-white">
          Get Started
        </h3>

        <div className="flex flex-col gap-6 text-[18px] text-white/70">

          <a href="/login" className="hover:text-[#D8B179] transition-all">
            Log in
          </a>

          <a href="/dashboard" className="hover:text-[#D8B179] transition-all">
            Try VerityVeda
          </a>

          <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=asvithathurimella@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
>
  Contact
</a>

        </div>

      </div>

    </div>

    {/* Bottom */}
    <div className="pt-8 flex items-center justify-between">

      <p className="text-white/50 text-[15px]">
        © 2026 VerityVeda. All rights reserved.
      </p>

      <p className="text-white/40 text-[15px] italic">
        Built with trust, evidence & intelligence.
      </p>

    </div>

  </div>

</footer>

    </div>
  );
}