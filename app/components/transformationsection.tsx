"use client";

const benefits = [
  {
    emoji: "💝",
    title: "Deeper Emotional Bond",
    desc: "Partner ke saath connection itna deep hoga jo pehle kabhi nahi tha",
  },
  {
    emoji: "✨",
    title: "365 Naye Ideas",
    desc: "Kabhi boring nahi — poore saal ke liye fresh, exciting ideas",
  },
  {
    emoji: "🔥",
    title: "Woh Spark Wapas",
    desc: "Pehli raat jaisi magic phir se — aur is baar permanently",
  },
  {
    emoji: "📹",
    title: "Video Se Samjho",
    desc: "Zero confusion — har cheez visually step-by-step explain hogi",
  },
  {
    emoji: "🔒",
    title: "Total Privacy",
    desc: "Koi nahi jaanega. Discreet billing. Aapka secret, sirf aapke paas",
  },
  {
    emoji: "🏆",
    title: "Partner Impressed",
    desc: "Woh partner banoge jo unhe hamesha yaad rahe — guaranteed",
  },
];

export default function TransformationSection() {
  return (
    <div className="w-full bg-[#13111a] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            Transformation
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Yeh Bundle Use Karne Ke Baad
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
             <span className="text-[#f43f7f]">Kya Badlega?</span>
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 gap-3">
          {benefits.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#1f1d2e] bg-transparent p-4 sm:p-5 flex flex-col items-center text-center  transition-colors duration-300"
            >
              <span className="text-3xl sm:text-4xl mb-3">{item.emoji}</span>
              <h3 className="text-white font-bold text-xs sm:text-sm leading-snug mb-2">
                {item.title}
              </h3>
              <p className="text-[#6b7280] text-[11px] sm:text-xs leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}