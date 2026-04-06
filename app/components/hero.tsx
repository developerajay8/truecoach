"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ hours: 2, minutes: 47, seconds: 33 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) return { hours, minutes, seconds: seconds - 1 };
        if (minutes > 0) return { hours, minutes: minutes - 1, seconds: 59 };
        if (hours > 0) return { hours: hours - 1, minutes: 59, seconds: 59 };
        clearInterval(timer);
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className="min-h-screen w-full flex items-start bg-[#180e18] justify-center py-6 px-3 sm:px-4"
      
    >
      <div className="w-full" style={{ maxWidth: "1000px" }}>

        {/* Top Badge */}
        <div className="text-center mb-2">
          <p
            className="text-xs sm:text-sm font-semibold tracking-wide"
            style={{ color: "#f9c46a" }}
          >
            ✦ India ka #1 Intimacy Bundle — Ab ₹299 Mein ✦
          </p>
          <p className="text-xs sm:text-sm mt-1" style={{ color: "#f87da0" }}>
            जो रात आपने सोची थी, वो रात अब आएगी 🔥
          </p>
        </div>

        {/* Headline */}
        <div className="text-center mt-4 sm:mt-6 px-2">
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight"
            style={{ color: "#ffffff", fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
          >
            Apne Rishte Mein
          </h1>
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight"
            style={{
              color: "#ff3d7f",
              fontFamily: "'Montserrat', 'Poppins', sans-serif",
              
            }}
          >
            Woh Aag Wapas
          </h1>
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight"
            style={{ fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
          >
            <span style={{ color: "#ffffff" }}>Laao — </span>
            <span
              style={{
                color: "#ff3d7f",
                
              }}
            >
              Aaj Raat Se
            </span>
          </h1>
        </div>

        {/* Subheadline */}
        <p
          className="text-center text-sm sm:text-base mt-4 leading-relaxed px-4 sm:px-10 md:px-16"
          style={{ color: "#c9aab5" }}
        >
          India ka sabse powerful romance bundle —{" "}
          <span className="font-bold" style={{ color: "#ff3d7f" }}>
            Expert eBooks + Exclusive Video Guidance.
          </span>{" "}
          15,000+ couples ne apna rishta badla. Ab aapki baari hai.{" "}
          <span className="font-bold text-white">Sirf ₹299</span> — Aur koi excuse nahi.
        </p>

        {/* Hero Image Placeholder */}
        <div className="relative mt-6 sm:mt-8 mx-auto flex items-center justify-center" style={{ maxWidth: "480px" }}>
          <div
            className="w-full rounded-2xl overflow-hidden relative"
            style={{
              aspectRatio: "4/3",
              
              border: "1px solid rgba(255,61,127,0.2)",
            }}
          >
            {/* Replace this div with your <Image> component */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-3">🕯️</div>
                <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
                 <img src="/image.png" alt="" />
                </p>
              </div>
            </div>
            {/* Candle glow overlays */}
            
          </div>
        </div>

        {/* Product Box */}
        <div
          className="mt-6 sm:mt-8 mx-auto rounded-2xl border-[#252525] border-[1px] bg-[#13131f] p-5 sm:p-7"
          style={{
            
          
           
            maxWidth: "540px",
          }}
        >
          {/* Kit Title */}
          <div className="text-center mb-4">
            <h2
              className="text-base sm:text-lg font-bold text-white"
              style={{ fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
            >
              The Complete Romance Mastery Kit
            </h2>
            <p className="text-xs mt-1" style={{ color: "#9a7080" }}>
              eBooks + Video • Hindi &amp; English • Expert Guided
            </p>
          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5">
            {[
              { label: "eBook 1", title: "365 Intimacy\nIdeas", emoji: "/image.png" },
              { label: "eBook 2", title: "69 Ways to Spice\nUp", emoji: "🔥" },
              { label: "Only Here", title: "Video Guidance", emoji: "🎥", highlight: true },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden flex flex-col"
                style={{
                  
                  
                }}
              >
                {/* Thumbnail */}
                <div
                  className="w-full flex items-center justify-center"
                  style={{
                    aspectRatio: "4/3",
                    background: "linear-gradient(135deg, #2a0d15, #1a0710)",
                    fontSize: "2rem",
                  }}
                >
                  {item.emoji}
                </div>
                {/* Label + Title */}
                <div className="p-1.5 sm:p-2 text-center">
                  {item.highlight && (
                    <span
                      className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded-full mb-1 inline-block"
                      style={{ background: "rgba(255,61,127,0.2)", color: "#ff3d7f" }}
                    >
                      ✦ Only Here
                    </span>
                  )}
                  {!item.highlight && (
                    <p className="text-[9px] sm:text-[10px] mb-0.5" style={{ color: "#7a5060" }}>
                      {item.label}
                    </p>
                  )}
                  <p
                    className="text-[9px] sm:text-xs font-semibold text-white leading-tight whitespace-pre-line"
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <div className="text-center mb-2">
            <div className="flex items-center justify-center gap-3">
              <span
                className="text-sm sm:text-base text-[gray] line-through"
                
              >
                ₹2,997
              </span>
              <span
                className="text-4xl sm:text-5xl font-black"
                style={{
                  color: "#ffffff",
                  fontFamily: "'Montserrat', 'Poppins', sans-serif",
                  
                }}
              >
                <span className="text-xl sm:text-2xl align-super font-bold">₹</span>299
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold mt-1" style={{ color: "#ff3d7f" }}>
              Aap bcha rhe ho ₹2,688 — 90% OFF
            </p>
            <p className="text-xs mt-0.5" style={{ color: "#f9c46a" }}>
              Kal price ₹999 ho jaayegi • Aaj ka last chance
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="flex items-center justify-center gap-1 sm:gap-2 my-3">
            {[
              { val: pad(timeLeft.hours), label: "Ghante" },
              { val: pad(timeLeft.minutes), label: "Minute" },
              { val: pad(timeLeft.seconds), label: "Second" },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-1 sm:gap-2">
                <div className="text-center">
                  <div
                    className="text-xl sm:text-2xl font-black border border-[#363636] bg-[#292929] tabular-nums text-[gray] rounded-lg px-2.5 py-1"
                    style={{
                      
                      
                      
                      minWidth: "52px",
                      fontFamily: "'Courier New', monospace",
                    }}
                  >
                    {t.val}
                  </div>
                  <p className="text-[9px] mt-0.5 text-[gray]" >
                    {t.label}
                  </p>
                </div>
                {i < 2 && (
                  <span className="text-lg font-bold mb-4 text-[gray]" >
                    :
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button
            className="w-full py-4 sm:py-5 rounded-2xl text-white font-black text-[14px] sm:text-lg tracking-wide transition-all duration-300 relative overflow-hidden group"
            style={{
              background: "linear-gradient(135deg, #ff1f6d 0%, #ff5a8d 50%, #ff1f6d 100%)",
              backgroundSize: "200% 200%",
              
              fontFamily: "'Montserrat', 'Poppins', sans-serif",
            }}
            // onMouseEnter={(e) => {
            //   (e.currentTarget as HTMLButtonElement).style.boxShadow =
            //     "0 0 60px rgba(255,61,127,0.7), 0 12px 40px rgba(255,31,109,0.6)";
            //   (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px) scale(1.01)";
            // }}
            // onMouseLeave={(e) => {
            //   (e.currentTarget as HTMLButtonElement).style.boxShadow =
            //     "0 0 40px rgba(255,61,127,0.5), 0 8px 30px rgba(255,31,109,0.4)";
            //   (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0) scale(1)";
            // }}
          >
            <span className="relative z-10">
              हाँ, मुझे यह चाहिए — ₹299 में 🔥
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
          </button>

          {/* Trust Badges */}
          <div className="text-center mt-3">
            <p className="text-[10px] sm:text-xs text-[gray]">
              Instant Access • Video Included • 7-Day Guarantee
            </p>
          </div>

          {/* Payment Icons */}
          <div className="flex items-center justify-center flex-wrap gap-2 mt-3">
            {["UPI", "Paytm", "PhonePe", "GPay", "Cards"].map((method) => (
              <span
                key={method}
                className="text-[10px] sm:text-xs px-2.5 py-1 text-[gray] rounded-md font-medium"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {method}
              </span>
            ))}
          </div>

          {/* Privacy Note */}
          <p className="text-center text-[10px] sm:text-xs mt-3 text-[gray]" >
            🔒 100% Private — Billing mein sirf &quot;TrueCoach365&quot; dikhega
          </p>
        </div>

        {/* Social Proof Strip */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            {"★★★★★".split("").map((s, i) => (
              <span key={i} style={{ color: "#f9c46a", fontSize: "14px" }}>
                {s}
              </span>
            ))}
          </div>
          <p className="text-xs sm:text-sm" style={{ color: "#9a7080" }}>
            <span className="font-bold text-white">15,000+</span> couples ne trust kiya •{" "}
            <span style={{ color: "#ff3d7f" }}>90% OFF sirf aaj</span>
          </p>
        </div>

        {/* Bottom padding */}
        <div className="h-8" />
      </div>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&family=Poppins:wght@400;600;800&display=swap');

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}