"use client";

const credentials = [
  "Certified Relationship & Intimacy Coach — Psychology-backed methods",
  "15,000+ Indian couples & individuals guided in 8+ years",
  "Specialist in Indian cultural sensitivity — understands our society",
  "Creator of TrueCoach365 — India's most trusted intimacy bundle",
];

export default function CoachSection() {
  return (
    <div className="w-full bg-[#13111a] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            Your Expert Guide
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Miliye Apni
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black text-[#f43f7f] leading-tight">
            Coach Priya Se
          </h2>
        </div>

        {/* Card */}
        <div className="rounded-2xl border-3 border-[#1f1d2e] bg-[#1a1726] px-5 sm:px-4 py-7 sm:py-8">

          {/* Avatar */}
          <div className="flex flex-col items-center mb-4">
            <div className=" rounded-full flex items-center justify-center text-4xl sm:text-5xl mb-3 ring-4 ring-[#2a1f3d]">
              <img src="/Elegant portrait of Bhumi Pednekar.png" className="w-[100px] rounded-full" alt="" />
            </div>
            <h3 className="text-white font-black text-lg sm:text-xl">
              Bhumi Pednekar
            </h3>
            <p className="text-[#f43f7f] text-xs sm:text-sm font-semibold mt-0.5">
              Certified Intimacy &amp; Relationship Coach
            </p>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 sm:gap-10 mb-6">
            {[
              { value: "8+", label: "Years" },
              { value: "15K+", label: "Guided" },
              { value: "4.9★", label: "Rated" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-white font-black text-xl sm:text-2xl leading-none">
                  {stat.value}
                </p>
                <p className="text-[#6b7280] text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="rounded-xl bg-[#13111a] border border-[#1f1d2e] px-4 py-4 mb-6">
            <p className="text-[#9ca3af] text-xs sm:text-sm leading-relaxed italic">
              &ldquo;Maine 8 saalon mein jo seekha — woh sab is bundle mein daal diya hai.
              India mein hum rishton ke baare mein khulke baat nahi karte, lekin iska
              matlab yeh nahi ki hum better nahi ho sakte. Yeh guide aapka best friend,
              therapist, aur coach — teeno ka kaam karega. Koi judgment nahi. Sirf
              honest, helpful guidance.&rdquo;
            </p>
          </div>

          {/* Credentials */}
          <div className="flex flex-col gap-3 px-7">
            {credentials.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-[#22c55e] text-base font-black flex-shrink-0 mt-0.5">
                  ✓
                </span>
                <p className="text-[#d1d5db] text-xs sm:text-sm leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}