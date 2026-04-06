import React from 'react'

export default function BottomBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 w-full bg-black text-white px-4 md:px-10 py-4 flex items-center justify-between shadow-lg">
      {/* LEFT SIDE */}
      <div className="flex flex-col">
       <div>
          <h2 className="text-white text-base md:block hidden sm:text-lg md:text-xl font-semibold truncate">
            The Complete Romance Mastery Kit
          </h2>
          <h2 className="text-white text-base md:hidden block sm:text-lg md:text-xl font-semibold truncate">
            The Complete...
          </h2>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-gray-400 line-through text-sm sm:text-base">
              ₹2,997
            </span>

            <span className="text-yellow-400 text-lg sm:text-xl font-bold">
              ₹299
            </span>
          </div>
      </div>
      </div>

      {/* RIGHT BUTTON */}
        <a
          href="https://superprofile.bio/vp/69d399e46e0e1f0013a5d8ef"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center bg-pink-500 cursor-pointer hover:bg-pink-600 transition-all duration-300 text-white text-[12px] md:text-base px-5 md:px-6 py-2 md:py-2.5 rounded-full font-semibold shadow-lg"
        >
          ₹299 Buy Karo 
        </a>
    </div>
  )
}