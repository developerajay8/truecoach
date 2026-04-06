"use client";

const trustBadges = [
  { icon: "📚", label: "eBooks + Video" },
  { icon: "⚡", label: "Instant Access" },
  { icon: "🔒", label: "100% Private" },
  { icon: "💳", label: "Secure Payment" },
  { icon: "🚀", label: "Instant Delivery" },
  { icon: "↩️", label: "7-Day Refund" },
];

export default function ClosingSection() {
  return (
    <>

    <div className="w-full bg-[#0f0d17] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Guarantee Box */}
        <div className="rounded-2xl border border-[#1f3a2a] bg-[#0f1f16] p-6 sm:p-8 text-center">
          {/* Shield Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#14532d]/40 border border-[#22c55e]/20 flex items-center justify-center text-3xl sm:text-4xl">
              🛡️
            </div>
          </div>
          <h3 className="text-white font-black text-lg sm:text-xl mb-3">
            7-Day Money Back Guarantee
          </h3>
          <p className="text-[#6b7280] text-xs sm:text-sm leading-relaxed">
            Hum itne confident hain ki{" "}
            <span className="text-white font-semibold">full guarantee</span>{" "}
            dete hain. Purchase ke{" "}
            <span className="text-white font-semibold">7 din ke andar</span>{" "}
            agar yeh bundle pasand nahi aaya — koi bhi reason se —{" "}
            <span className="text-white font-semibold">
              pura paisa wapas. No questions asked. No drama.
            </span>{" "}
            Aapka koi risk nahi.
          </p>
        </div>

        

      </div>
    </div>
    </>
  );
}