"use client";

const testimonials = [
  {
    name: "Rahul M.",
    location: "Pune • Video + eBook",
    avatar: "",
    avatarBg: "from-orange-400/40 to-rose-500/40",
    stars: 5,
    text: "\"Shaadi ke 6 saal baad pehli baar wife ne kaha ki yeh sab kahan se seekha tune?\" Video guidance ne sab itna aasaan kar diya — ek baar try karo aur apna rishta badal ke dekho.\"",
    highlight: "30 din mein rishte mein complete transformation",
    image: "/21.png",
  },
  {
    name: "Priya S.",
    location: "Delhi • Intimacy + Relationship",
    avatar: "",
    avatarBg: "from-pink-400/40 to-purple-500/40",
    stars: 5,
    text: "\"Mein hamesha in cheez discuss karna awkward lagta tha. But TrueCoach365 itna respectful aur shame-free tha! Partner ne 1st week mein hi bol diya ki kya ho gaya achanak se 😍\"",
    highlight: "1st week mein hi partner ne difference notice kiya",
    image: "/22.png",
  },
  {
    name: "Ankit K.",
    location: "Bangalore • Couple",
    avatar: "",
    avatarBg: "from-blue-400/40 to-cyan-500/40",
    stars: 5,
    text: "\"₹299 mein yeh itna sab? Hum dono ne saath padhna shuru kiya. 40 ideas try kar chuke hain — har ek ne kuch naya feel karaya. Video wala part toh next level hai.\"",
    highlight: "40+ techniques try kiya — har ek ne naya experience diya",
    image: "/23.png",
  },
  {
    name: "Deepak R.",
    location: "Mumbai • Video • 10 Years",
    avatar: "",
    avatarBg: "from-green-400/40 to-teal-500/40",
    stars: 5,
    text: "\"10 saal ki shaadi mein routine aa gayi thi. Is bundle ne literally hamare zindagi badal di. Abhi mein available hai toh wife ke saath bhi exactly share kar saka.\"",
    highlight: "10 saal purane rishte mein nai jaan aayi",
    image: "/24.png",
  },
  {
    name: "Sneha T.",
    location: "Chennai • Single",
    avatar: "",
    avatarBg: "from-violet-400/40 to-fuchsia-500/40",
    stars: 5,
    text: "\"Single hun lekin confidence build karna chahti thi. Is bundle ne mujhe itna confident bana diya. Priya coach ki guidance bahut practical aur non-judgmental thi.\"",
    highlight: "Confidence level 10x ho gaya — ready for next relationship",
    image: "/25.png",
  },
  {
    name: "Vikram P.",
    location: "Gurgaon • Single",
    avatar: "",
    avatarBg: "from-amber-400/40 to-orange-500/40",
    stars: 5,
    text: "\"Mera girlfriend ne bola tha ki rishta mein kuch nayi baat laao. Yeh bundle exactly waisi cheez jo chahiye tha. Private link milta hai toh privacy ka koi darr nahi.\"",
    highlight: "Girlfriend aur relationship dono thash — mission accomplished!",
    image: "/26.png",
  },
];

export default function TestimonialsSection() {
  return (
    <div className="w-full bg-[#13111a] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            Real Results
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-3">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            15,000+ Logon Ne
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black text-[#f43f7f] leading-tight">
            Apna Rishta Badla
          </h2>
        </div>

        {/* Rating */}
        <div className="text-center mb-8">
          <p className="text-5xl sm:text-6xl font-black text-white mb-1">4.9</p>
          <div className="flex items-center justify-center gap-0.5 mb-1">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="text-[#f9c46a] text-xl">★</span>
            ))}
          </div>
          <p className="text-[#6b7280] text-xs sm:text-sm">
            2,847 verified reviews • Average 5 stars
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="flex flex-col gap-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl border-2 border-[#1f1d2e] bg-[#1a1726] p-4 sm:p-5"
            >
              {/* Top Row */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center flex-shrink-0 relative overflow-hidden"
                    style={{
                      backgroundImage: `url(${t.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    {/* Gradient overlay */}
                    <div className={`absolute inset-0 bg-linear-to-br ${t.avatarBg}`} />
                    {/* Fallback initial */}
                    <span className="relative z-10 text-white font-black text-sm">{t.avatar}</span>
                  </div>
                  <div>
                    <p className="text-white font-bold text-xs sm:text-sm">{t.name}</p>
                    <p className="text-[#6b7280] text-[10px] sm:text-xs">{t.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="flex gap-0.5">
                    {[...Array(t.stars)].map((_, j) => (
                      <span key={j} className="text-[#f9c46a] text-xs">★</span>
                    ))}
                  </div>
                  <span className="text-[#22c55e] md:text-[10px] text-[7px] font-semibold">✓ Verified</span>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-[#9ca3af] text-xs sm:text-sm leading-relaxed mb-3">
                {t.text}
              </p>

              {/* Highlight */}
              <p className="text-[#f43f7f] text-[10px] sm:text-xs font-semibold">
                {t.highlight}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}