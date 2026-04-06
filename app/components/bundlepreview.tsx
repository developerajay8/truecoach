"use client";

const previewItems = [
  { tag: "#1", title: "The Midnight Surprise Method", blur: true, image: "/1.png" },
  { tag: "#7", title: "Deep Connection Technique", blur: true, image: "/2.png" },
  { tag: "#21", title: "Partner Ko Mad Kar Do", blur: true, image: "/3.png" },
  { tag: null, title: "Unlock karo ₹299 mein", blur: true, locked: true, image: "/4.png" },
  { tag: null, title: "🔥 69 Hot Ways Inside →", blur: true, image: "/5.png" },
  { tag: null, title: "📹 Video Guide Exclusive →", blur: true, image: "/6.png" },
  { tag: null, title: "🌙 365 Raatain Badlo →", blur: true, image: "/7.png" },
  { tag: null, title: "✦ +300 More Inside →", blur: true, image: "/8.png" },
];

const overlayGradients = [
  "from-rose-900/40 via-red-950/30 to-black/80",
  "from-red-900/40 via-rose-950/30 to-black/80",
  "from-pink-900/40 via-red-950/30 to-black/80",
  "from-purple-900/50 via-violet-950/40 to-black/90",
  "from-red-900/40 via-pink-950/30 to-black/80",
  "from-rose-900/40 via-neutral-900/30 to-black/80",
  "from-red-900/40 via-rose-900/30 to-black/80",
  "from-pink-900/40 via-red-950/30 to-black/80",
];

export default function BundlePreview() {
  return (
    <div className="w-full bg-[#13111a] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a] flex items-center gap-1.5">
            <span className="text-[#f43f7f]">🎁</span> Inside The Bundle
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-3">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Dekhein Andar{" "}
            <span className="text-[#f43f7f]">Kya Hai</span> — Curiosity Guarantee!
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-center text-[#6b7280] text-sm sm:text-base mb-8">
          Yeh sirf kuch jhalkiyan hain. Poora bundle unlock karo ₹299 mein.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mb-8">
          {previewItems.map((item, i) => (
            <div
              key={i}
              className="relative rounded-xl overflow-hidden aspect-[4/3] flex flex-col justify-end"
              style={{
                backgroundImage: `url(${item.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Image overlay with gradient */}
              <div className={`absolute inset-0 bg-gradient-to-b ${overlayGradients[i]}`} />

              {/* Blur effect */}
              <div className="absolute inset-0 backdrop-blur-[1px] opacity-30" />

              {/* Shine texture */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_30%_40%,_rgba(255,255,255,0.2)_0%,_transparent_70%)]" />

              {/* Tag */}
              {item.tag && (
                <span className="absolute top-2 left-2 bg-[#f43f7f] text-white text-[10px] font-black px-1.5 py-0.5 rounded z-10">
                  {item.tag}
                </span>
              )}

              {/* Lock icon for locked item */}
              {item.locked && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="bg-black/60 rounded-full p-3 backdrop-blur-sm">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 2a4 4 0 00-4 4v2H5a2 2 0 00-2 2v7a2 2 0 002 2h10a2 2 0 002-2V10a2 2 0 00-2-2h-1V6a4 4 0 00-4-4zm2 6V6a2 2 0 10-4 0v2h4z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}

              {/* Bottom label */}
              <div className="relative z-10 p-2.5 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
                <p className="text-white text-xs sm:text-sm font-semibold leading-snug">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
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
             🎁 Sab Unlock Karo — ₹299 Mein →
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
          Sirf ₹299 mein{" "}
          <span className="text-[#c2c2c2]">400+ unique ideas + videos</span>{" "}
          — kisi bhi jagah nahi milega
        </p>

      </div>
    </div>
  );
}





