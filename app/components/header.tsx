"use client";

import React from "react";

export default function Header() {
  return (
    <div className="w-full ">
      {/* TOP OFFER BAR */}
      <div className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white text-[12px] md:text-base py-2 px-4 flex items-center justify-center">
        <p className="flex items-center gap-2 text-center">
          🔥 Offer Khatam Ho Raha Hai:
           23:32:56
          ⚡ Sirf 9 Copies Bachi
        </p>
      </div>

      {/* HEADER */}
      <div className="w-full bg-black text-white px-4 md:px-10 py-0 flex items-center justify-between">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col">
          {/* <h1 className="text-[14px] md:text-xl font-bold relative">
            TrueCoach<span className="text-pink-500 absolute top-[-4]">365</span>
          </h1>
          <p className="md:text-xs text-[10px] text-gray-400">
            Relationship & Intimacy Guide
          </p> */}
          <img src="/logo.png" className=" md:w-[180px] w-[120px]" alt="" />
        </div>

        {/* RIGHT BUTTON */}
        <a
          href="https://superprofile.bio/vp/69d399e46e0e1f0013a5d8ef"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center bg-pink-500 hover:bg-pink-600 transition-all duration-300 text-white text-[12px] md:text-base px-5 md:px-6 py-2 md:py-2.5 rounded-full font-semibold shadow-lg cursor-pointer"
        >
          ₹299 Buy Karo →
        </a>
      </div>
    </div>
  );
}