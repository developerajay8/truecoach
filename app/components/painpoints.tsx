"use client";

const painPoints = [
  "Rishte mein wo pehli raat jaisi excitement khatam ho gayi?",
  "Bedroom mein same routine — partner bored lagta hai?",
  "Partner ko surprise karna chahte ho but ideas nahi?",
  "Kisi se pooch nahi sakte — awkward aur embarrassing lagta hai?",
  "Online search kiya but quality content nahi mila?",
];

export default function PainPoints() {
  return (
    <div className="min-h-screen w-full bg-[#13111a] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            Seedhi Baat
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-3">
          <h2 className="text-3xl sm:text-5xl  font-black text-white leading-tight">
            Kya Aap Bhi Yeh
          </h2>
          <h2 className="text-3xl sm:text-5xl  font-black text-[#f43f7f] leading-tight">
            Mehsoos Kar Rahe Hain?
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-center text-[#6b7280] text-sm sm:text-base sm:mb-10 mb-5">
          (Are you feeling this?)
        </p>

        {/* Pain Points List */}
        <div className="flex flex-col divide-y divide-[#1f1d2e] mb-8">
          {painPoints.map((point, i) => (
            <div
              key={i}
              className="flex items-center gap-4 py-4 sm:py-5"
            >
              {/* X Icon */}
              <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                <span className="text-[#f43f7f] text-lg font-black leading-none">✕</span>
              </div>
              {/* Text */}
              <p className="text-[#d1d5db] text-sm sm:text-base leading-relaxed">
                {point}
              </p>
            </div>
          ))}

          {/* Green check row */}
          <div className="flex items-start gap-4 py-4 sm:py-5">
            <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center mt-0.5">
              <span className="text-[#22c55e] text-lg font-black leading-none">✓</span>
            </div>
            <p className="text-white text-sm sm:text-base font-bold leading-relaxed">
              Agar in mein se ek bhi &quot;haan&quot; hai — yeh bundle exactly aapke liye banaya gaya hai.
            </p>
          </div>
        </div>

        {/* Bottom Stats */}
        <p className="text-center text-[#9ca3af] text-sm sm:text-base leading-relaxed">
          India mein{" "}
          <span className="text-[#f43f7f] font-bold">78% couples</span>{" "}
          yeh problems face karte hain — but sirf{" "}
          <span className="text-[#f43f7f] font-bold">4% kuch karte hain.</span>
          <br className="hidden sm:block" />
          {" "}TrueCoach365 un 4% ke liye hai.{" "}
          <span className="text-[#f43f7f] font-bold">Kya aap us 4% mein ho?</span>
        </p>

      </div>
    </div>
  );
}