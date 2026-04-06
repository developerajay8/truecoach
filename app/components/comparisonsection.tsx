"use client";

const oldWay = [
  "Random YouTube — unreliable aur awkward",
  "Friends se puchna — embarrassing, judgment ka darr",
  "Same boring routine — rishta slowly weak ho raha hai",
  "Koi structure nahi — pata hi nahi kahan se shuru karein",
  "Therapist — ₹3,000–₹8,000 per session. Too expensive.",
];

const newWay = [
  "Expert eBooks + Video — clear, proven guidance",
  "100% private — koi nahi jaanega, zero judgment",
  "365 fresh ideas — har din naya, kabhi boring nahi",
  "Proven 3-step system — exactly pata hoga kya karna hai",
  "One-time ₹299 — ek session se bhi zyada value",
];

export default function ComparisonSection() {
  return (
    <div className="w-full bg-[#13111a] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            Sach Yeh Hai
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Purana Tarika
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black text-[#f43f7f] leading-tight">
            Kaam Nahi Karta
          </h2>
        </div>

        {/* Comparison Grid */}
        <div className="grid md:grid-cols-2 gap-3 mb-8">

          {/* Old Way */}
          <div className="rounded-2xl border border-[#3f1f1f] bg-[#1e1218] p-4 sm:p-5">
            <div className="flex items-start gap-2 mb-4">
              <span className="text-[#f43f7f] text-base font-black flex-shrink-0">✕</span>
              <h3 className="text-white font-bold text-sm sm:text-base leading-snug">
                Old Way — Aapka Current Situation
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {oldWay.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-[#f43f7f] text-xs font-black flex-shrink-0 mt-0.5">✕</span>
                  <p className="text-[#9ca3af] text-xs leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* New Way */}
          <div className="rounded-2xl border border-[#14532d]/60 bg-[#0f1f16] p-4 sm:p-5">
            <div className="flex items-start gap-2 mb-4">
              <span className="text-[#22c55e] text-base font-black flex-shrink-0">✓</span>
              <h3 className="text-[#22c55e] font-bold text-sm sm:text-base leading-snug">
                TrueCoach365 Way — Naya Tarika
              </h3>
            </div>
            <div className="flex flex-col gap-3">
              {newWay.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-[#22c55e] text-xs font-black flex-shrink-0 mt-0.5">✓</span>
                  <p className="text-[#d1d5db] text-xs leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
 {/* CTA Button */}
          <a
            href="https://superprofile.bio/vp/69d399e46e0e1f0013a5d8ef"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center py-4 sm:py-5 rounded-2xl text-white font-black text-[13px] sm:text-lg tracking-wide transition-all duration-300 relative overflow-hidden group cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #ff1f6d 0%, #ff5a8d 50%, #ff1f6d 100%)",
              backgroundSize: "200% 200%",
              
              fontFamily: "'Montserrat', 'Poppins', sans-serif",
            }}
          >
            <span className="relative z-10">
             Switch to Better Way — ₹299 →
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

        

      </div>
    </div>
  );
}