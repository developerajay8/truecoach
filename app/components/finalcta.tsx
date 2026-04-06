"use client";

import { useState, useEffect } from "react";

export default function FinalCTA() {
  const [time, setTime] = useState({ hours: 21, minutes: 11, seconds: 22 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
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
    <div className="w-full bg-[#0f0d17] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
           Sirf 9 Copies Bachi Hain Is Price Par
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-3">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Ab Intezaar Mat Karo
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black text-[#f43f7f] leading-tight">
            Kal Se ₹999 Hoga
          </h2>
        </div>

        {/* Subtitle */}
        <p className="text-center text-[#6b7280] text-sm sm:text-base mb-8 leading-relaxed">
          Yeh offer sirf aaj ke liye hai. Timer zero hote hi price ₹999 ho jaayegi.
        </p>

        {/* Countdown */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8">
          {[
            { val: pad(time.hours), label: "HOURS" },
            { val: pad(time.minutes), label: "MINS" },
            { val: pad(time.seconds), label: "SECS" },
          ].map((t, i) => (
            <div key={i} className="flex items-center gap-3 sm:gap-4">
              <div className="text-center">
                <div className="bg-[#1a1726] border border-[#2a2040] rounded-xl px-4 sm:px-5 py-3 sm:py-4 min-w-[64px] sm:min-w-[76px]">
                  <span className="text-white font-black text-3xl sm:text-4xl tabular-nums leading-none" style={{ fontFamily: "'Courier New', monospace" }}>
                    {t.val}
                  </span>
                </div>
                <p className="text-[#4b5563] text-[10px] font-bold tracking-widest mt-1.5">
                  {t.label}
                </p>
              </div>
              {i < 2 && (
                <span className="text-[#f43f7f] text-2xl font-black mb-5">:</span>
              )}
            </div>
          ))}
        </div>

        {/* Price Box */}
        <div className="rounded-2xl border border-[#1f1d2e] bg-[#1a1726] px-5 sm:px-6 py-5 mb-5 text-center">
          <p className="text-[#4b5563] text-sm line-through mb-1">₹2,997</p>
          <div className="flex items-center justify-center gap-3 mb-1">
            <p className="text-white font-black text-5xl sm:text-6xl">
              <span className="text-2xl align-super font-bold">₹</span>299
            </p>
          </div>
          <p className="text-[#f43f7f] text-xs sm:text-sm font-semibold">
            Aaj hi! — kal se badh jaayega yeh price par
          </p>
        </div>

        {/* CTA Button */}
         <a
            href="https://superprofile.bio/vp/69d399e46e0e1f0013a5d8ef"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full mb-4 items-center justify-center py-4 sm:py-5 rounded-2xl text-white font-black text-[13px] sm:text-lg tracking-wide transition-all duration-300 relative overflow-hidden group cursor-pointer"
            style={{
              background: "linear-gradient(135deg, #ff1f6d 0%, #ff5a8d 50%, #ff1f6d 100%)",
              backgroundSize: "200% 200%",
              
              fontFamily: "'Montserrat', 'Poppins', sans-serif",
            }}
          >
            <span className="relative z-10">
             हाँ, मुझे यह चाहिए — अभी ₹299 में 🔥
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
        <p className="text-center text-[#4b5563] text-xs sm:text-sm mb-5">
          eBooks • Video • 7-Day Guarantee • Instant Access
        </p>

        {/* Payment Methods */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-5">
          {["UPI", "PhonePe", "Paytm", "GPay", "Cards"].map((m) => (
            <span
              key={m}
              className="text-[10px] sm:text-xs font-semibold px-3 py-1 rounded-md bg-[#1a1726] text-[#6b7280] border border-[#1f1d2e]"
            >
              {m}
            </span>
          ))}
        </div>

        {/* Privacy note */}
        <p className="text-center text-[#374151] text-[10px] sm:text-xs">
          🔒 100% Research &amp; Private — Billing sirf &quot;TrueCoach365&quot; dikhega
        </p>

      </div>
    </div>
  );
}