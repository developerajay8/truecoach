"use client";

const steps = [
  {
    number: "1",
    title: "₹299 Mein Buy Karo — 2 Minutes",
    desc: "UPI, PhonePe, Paytm ya card se pay karo. Payment ke baad INSTANTLY WhatsApp/Email par private download link milega. Koi wait nahi.",
  },
  {
    number: "2",
    title: "Padhein & Dekhein — Apni Privacy Mein",
    desc: "eBooks padhein, video guidance dekhein — apni speed se, apne phone par. Hindi ya English — jo comfortable lage.",
  },
  {
    number: "3",
    title: "Rishta Badal Jaayega — 7 Din Mein",
    desc: "Pehle hafte se hi partner notice karega. 30 din mein aapka rishta hamesha ke liye transform ho jaayega.",
  },
];

export default function HowItWorks() {
  return (
    <div className="w-full bg-[#0f0d17] flex items-center justify-center px-4 py-14 sm:py-20">
      <div className="w-full max-w-[560px] mx-auto">

        {/* Badge */}
        <div className="flex justify-center mb-5">
          <span className="bg-[#2a1f3d] text-[#c084fc] text-xs font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border border-[#4a2f7a]">
            How It Works
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Sirf{" "}
            <span className="text-[#f43f7f]">3 Simple Steps</span> — Rishta Badal Jaayega
          </h2>
          
        </div>

        {/* Steps */}
        <div className="flex flex-col gap-5">
          {steps.map((step, i) => (
            <div key={i} className="flex items-start gap-4">
              {/* Number Circle */}
              <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#f43f7f] to-[#c026a0] flex items-center justify-center">
                <span className="text-white font-black text-sm sm:text-base leading-none">
                  {step.number}
                </span>
              </div>
              {/* Content */}
              <div className="flex-1 pt-0.5">
                <h3 className="text-white font-bold text-sm sm:text-base leading-snug mb-1">
                  {step.title}
                </h3>
                <p className="text-[#6b7280] text-xs sm:text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

