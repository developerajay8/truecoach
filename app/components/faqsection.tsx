"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Yeh mujhe kaise milega — kitne time mein?",
    a: "Payment ke turant baad (2 min se bhi kam) aapko WhatsApp/Email par private download link milega. Instant digital delivery — koi courier nahi, koi wait nahi.",
  },
  {
    q: "Kya yeh Hindi mein hai? English nahi aati mujhe.",
    a: "Haan! Poora content Hindi + English dono mein available hai. Aap apni comfort ke hisaab se choose kar sakte hain.",
  },
  {
    q: "Kya jo janega ki maine yeh purchase kiya?",
    a: "Bilkul nahi. Billing mein sirf 'TrueCoach365' dikhega. Koi nahi jaanega aapne kya purchase kiya. 100% private aur discreet.",
  },
  {
    q: "Payment safe hai? UPI se kar sakte hain?",
    a: "Haan, bilkul safe hai. UPI, PhonePe, Paytm, GPay, aur Cards sab accepted hain. SSL-secured checkout hai.",
  },
  {
    q: "Agar pasand nahi aaya to? Refund milega?",
    a: "7-din ka full money-back guarantee hai. Agar satisfied nahi hain — no questions asked, full refund milega.",
  },
  {
    q: "Kya sirf couples ke liye hai?",
    a: "Nahi! Singles bhi use kar sakte hain — confidence build karne ke liye, future relationship ke liye ready hone ke liye.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="w-full bg-[#13111a] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            FAQ
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Koi Sawaal?
          </h2>
          <h2 className="text-3xl sm:text-5xl font-black text-[#f43f7f] leading-tight">
            Hum Jawab Dete Hain
          </h2>
        </div>

        {/* Accordion */}
        <div className="flex flex-col divide-y divide-[#1f1d2e]">
          {faqs.map((faq, i) => (
            <div key={i} className="py-4">
              <button
                className="w-full flex items-center justify-between gap-3 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-white font-semibold text-sm sm:text-base leading-snug">
                  {faq.q}
                </span>
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm font-black transition-all duration-300 ${
                    open === i
                      ? "bg-[#f43f7f] text-white rotate-45"
                      : "bg-[#1f1d2e] text-[#6b7280]"
                  }`}
                >
                  +
                </span>
              </button>
              {open === i && (
                <p className="text-[#6b7280] text-xs sm:text-sm leading-relaxed mt-3 pr-8">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}