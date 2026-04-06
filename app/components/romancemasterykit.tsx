"use client";

const products = [
  {
    emoji: "",
    title: "365 Romance & Intimacy Ideas",
    desc: "Har din ke liye ek naya idea — 365 unique, expert-verified techniques jo aapke rishte ko poore saal exciting rakhein.",
    tags: [
      { label: "eBook", color: "bg-[#1e293b] text-[#94a3b8]" },
      { label: "Hindi + English", color: "bg-[#1e293b] text-[#94a3b8]" },
      { label: "600+ Pages", color: "bg-[#1e293b] text-[#94a3b8]" },
    ],
    gradient: "from-rose-900/40 via-red-950/30 to-black/80",
    image: "/9.png",
  },
  {
    emoji: "",
    title: "69 Ways to Spice Up Your Rishta",
    desc: "69 proven methods jo aapke partner ko hamesha surprised aur deeply connected rakhein. Tested by 15,000+ Indians.",
    tags: [
      { label: "eBook", color: "bg-[#1e293b] text-[#94a3b8]" },
      { label: "Hindi + English", color: "bg-[#1e293b] text-[#94a3b8]" },
      { label: "🏆 Bestseller", color: "bg-[#7f1d1d] text-[#fca5a5]" },
    ],
    gradient: "from-orange-900/40 via-red-900/30 to-black/80",
    image: "/10.png",
  },
  {
    emoji: "",
    title: "★ Exclusive Video Guidance",
    desc: "Sirf TrueCoach365 mein milti hai yeh video guidance. Har technique visually explained — Hinglish mein, step-by-step.",
    tags: [
      { label: "Exclusive Video", color: "bg-[#1e1b4b] text-[#a5b4fc]" },
      { label: "Private Access", color: "bg-[#1e1b4b] text-[#a5b4fc]" },
      { label: "✦ New", color: "bg-[#14532d] text-[#86efac]" },
    ],
    gradient: "from-zinc-800/40 via-neutral-900/30 to-black/80",
    image: "/11.png",
  },
];

const priceRows = [
  { label: "365 Intimacy Ideas eBook", price: "₹999" },
  { label: "69 Ways to Spice Up eBook", price: "₹999" },
  { label: "Video Guidance Series", price: "₹999" },
];

export default function RomanceMasteryKit() {
  return (
    <div className="w-full bg-[#13111a] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            Complete Bundle
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-3">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            The Complete
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black text-[#f43f7f] leading-tight">
            Romance Mastery Kit
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-center text-[#6b7280] text-sm sm:text-base mb-8 leading-relaxed">
          Teen cheezein jo competitor ke paas nahi hain — sabki sabse zyada value{" "}
          <span className="text-white font-semibold">₹299 mein</span>
        </p>

        {/* Product Cards */}
        <div className="flex flex-col gap-3 mb-6">
          {products.map((p, i) => (
            <div
              key={i}
              className="flex gap-3 sm:gap-4 rounded-xl border border-[#363636] bg-[#1a1726] p-3 sm:p-4  transition-colors duration-300"
            >
              {/* Thumbnail */}
              <div
                className="flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center text-2xl sm:text-3xl relative overflow-hidden"
                style={{
                  backgroundImage: `url(${p.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-linear-to-br ${p.gradient}`} />
                {/* Fallback emoji */}
                <span className="relative z-10">{p.emoji}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-white font-bold text-sm sm:text-base leading-snug mb-1">
                  {p.title}
                </h3>
                <p className="text-[#6b7280] text-xs sm:text-sm leading-relaxed mb-2">
                  {p.desc}
                </p>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag, j) => (
                    <span
                      key={j}
                      className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full ${tag.color}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Breakdown Box */}
        <div className="rounded-xl border border-[#1f1d2e] bg-[#1a1726] px-4 sm:px-5 py-4 mb-6">
          {priceRows.map((row, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2 border-b border-[#1f1d2e] last:border-0"
            >
              <span className="text-[#6b7280] text-sm">{row.label}</span>
              <span className="text-[#4b5563] text-sm line-through">{row.price}</span>
            </div>
          ))}

          {/* Total Row */}
          <div className="flex items-center justify-between pt-3 mt-1">
            <span className="text-white font-bold text-sm sm:text-base">Aaj Sirf:</span>
            <div className="flex items-center gap-2">
              <span className="text-[#4b5563] text-sm line-through">₹2,997</span>
              <span className="text-white font-black text-3xl sm:text-4xl">
                <span className="text-xl align-super font-bold">₹</span>299
              </span>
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
             Abhi ₹299 Mein Grab Karo →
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

        {/* Footer note */}
        <p className="text-center text-[#4b5563] text-xs sm:text-sm mt-4">
          Instant Download • Hindi • English • Video Access
        </p>

      </div>
    </div>
  );
}