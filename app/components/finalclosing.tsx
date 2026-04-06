"use client";

export default function FinalClosing() {
  return (
    <div className="w-full bg-[#0f0d17]">

      {/* Main CTA Section */}
      <div className="flex items-center justify-center px-4 py-16 sm:py-24">
        <div className="w-full max-w-[560px] mx-auto text-center">

          {/* Badge */}
          <div className="flex justify-center mb-6">
            <span className="bg-[#f43f7f] text-white text-xs font-black tracking-widest uppercase px-5 py-2 rounded-full">
              Aakhri Mauka
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-1">
            Aaj Ka Ek Step —
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black leading-tight mb-6">
            <span className="text-[#f43f7f]">Poori Zindagi </span>
            <span className="text-[#f9c46a]">Badal Sakta Hai</span>
          </h2>

          {/* Subtitle */}
          <p className="text-[#6b7280] text-sm sm:text-base leading-relaxed mb-10 max-w-[480px] mx-auto">
            15,000+ logon ne yeh step liya. Unka rishta hamesha ke liye badal gaya. Aapka number next hai.
          </p>

          {/* CTA Button */}
         

          <a
            href="https://superprofile.bio/vp/69d399e46e0e1f0013a5d8ef"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center py-4 sm:py-5 mb-4 rounded-2xl text-white font-black text-[13px] sm:text-lg tracking-wide transition-all duration-300 relative overflow-hidden group cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #ff1f6d 0%, #ff5a8d 50%, #ff1f6d 100%)",
              backgroundSize: "200% 200%",
              
              fontFamily: "'Montserrat', 'Poppins', sans-serif",
            }}
          >
            <span className="relative z-10">
            हाँ, Main Tayaar Hoon — ₹299<br className="sm:hidden" /> Mein Abhi →
            </span>
            {/* shimmer */}
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.2) 50%, transparent 70%)",
                animation: "shimmer 1.5s infinite",
              }}
            />
          </a>

        

          {/* Trust line */}
          <p className="text-[#4b5563] text-xs sm:text-sm mb-4">
            eBooks + Video + Guarantee + Instant Access + Privacy
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {[
              "Secure Payment",
              "Instant Delivery",
              "100% Private",
              "7-Day Refund",
            ].map((item) => (
              <span key={item} className="flex items-center gap-1 text-[#22c55e] text-xs sm:text-sm font-semibold">
                <span>✓</span>
                <span>{item}</span>
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-[#1f1d2e]" />

      {/* Footer */}
      <div className="flex items-center justify-center px-4 py-10 sm:py-12">
        <div className="w-full max-w-[560px] mx-auto text-center">

          {/* Logo */}
          <p className="font-black text-xl sm:text-2xl mb-2 tracking-wide">
            {/* <span className="text-white">TrueCoach</span>
            <span className="text-[#f43f7f]">365</span> */}
            <img src="/logo.png" className="w-[200px] mx-auto" alt="" />
          </p>

          {/* Tagline */}
          <p className="text-[#4b5563] text-xs sm:text-sm mb-5">
            Relationship &amp; Intimacy Coaching | India
          </p>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-5">
            {["Privacy Policy", "Terms of Service", "Refund Policy", "Contact Us"].map((link) => (
              <a
                key={link}
                href="https://superprofile.bio/vp/69d399e46e0e1f0013a5d8ef"
                target="_blank"
                rel="noreferrer"
                className="text-[#4b5563] hover:text-[#9ca3af] text-xs sm:text-sm transition-colors duration-200 cursor-pointer"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-[#374151] text-[10px] sm:text-xs leading-relaxed">
            © 2025 TrueCoach365™ — For Adults Only (18+)
          </p>
          <p className="text-[#374151] text-[10px] sm:text-xs mt-1">
            contact@truecoach365.in
          </p>

        </div>
      </div>

    </div>
  );
}