import logo from "../assets/logo/logo.png";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#FAF8F4]">
      <div className="max-w-[1400px] mx-auto px-8 py-6 flex items-center justify-between">

        <div className="flex items-center gap-4">

          <img
            src={logo}
            alt="VerityVeda"
            className="w-16 h-16 object-contain"
          />

          <div>

            <h1 className="text-[48px] font-bold leading-none">

              <span className="text-[#124D42]">
                Verity
              </span>

              <span className="text-[#B78645]">
                Veda
              </span>

            </h1>

            <p className="uppercase tracking-[6px] text-[11px] text-gray-500 mt-2">
              Knowledge Through Verification
            </p>

          </div>

        </div>

        <div className="hidden lg:flex items-center gap-12 text-[17px] text-[#374151]">

          <a href="#">Features</a>

          <a href="#">How it works</a>

          <a href="#">Use cases</a>

          <a href="#">Pricing</a>

          <a href="#">Docs</a>

          <a href="#">About</a>

        </div>

        <div className="flex items-center gap-4">

          <button className="border border-[#D6B88D] px-7 py-3 rounded-xl text-[#A97834] font-medium hover:bg-[#FFF7ED] transition">

            Log in

          </button>

          <button className="bg-[#0F5A49] text-white px-8 py-3 rounded-xl font-medium hover:bg-[#0A473A] transition">

            Try VerityVeda →

          </button>

        </div>

      </div>
    </nav>
  );
}