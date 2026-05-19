'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

const images = [
  { src: '/fb-chat1.png',  alt: 'Kylie — new ute financed',        type: 'chat'  },
  { src: '/fb-chat2.png',  alt: 'James — truck all sorted',         type: 'chat'  },
  { src: '/fb-chat3.png',  alt: 'Daniel — loan approved',           type: 'chat'  },
  { src: '/mail-box1.png', alt: 'Ryan Thompson — truck settled',    type: 'email' },
  { src: '/mail-box2.png', alt: 'Michael Harris — truck picked up', type: 'email' },
]

const VISIBLE = 3
const N = images.length // 5

// Prepend last VISIBLE clones + append first VISIBLE clones for seamless loop
// [img2,img3,img4, img0,img1,img2,img3,img4, img0,img1,img2]
//  ← prepended →  ←———— originals ————→  ←— appended —→
const extended = [
  ...images.slice(N - VISIBLE),
  ...images,
  ...images.slice(0, VISIBLE),
]

const START   = VISIBLE            // index 3  — first real position
const END_POS = VISIBLE + N - 1   // index 7  — last real position
const JUMP_FWD_TRIGGER  = extended.length - VISIBLE  // index 8  — after end clones
const JUMP_BWD_TRIGGER  = 0                          // index 0  — before start clones

export default function ClientPhotosCarousel() {
  const [current,     setCurrent]     = useState(START)
  const [isAnimated,  setIsAnimated]  = useState(true)
  const [busy,        setBusy]        = useState(false)

  const go = (dir: 1 | -1) => {
    if (busy) return
    setBusy(true)
    setCurrent(c => c + dir)
    setTimeout(() => setBusy(false), 520)
  }

  // Silent jump after transition ends
  useEffect(() => {
    if (current === JUMP_FWD_TRIGGER) {
      // Showing [img0*,img1*,img2*] — looks same as START
      const t = setTimeout(() => {
        setIsAnimated(false)
        setCurrent(START)
      }, 500)
      return () => clearTimeout(t)
    }
    if (current === JUMP_BWD_TRIGGER) {
      // Showing [img2*,img3*,img4*] — looks same as END_POS - VISIBLE + 1 = 5
      const t = setTimeout(() => {
        setIsAnimated(false)
        setCurrent(END_POS - VISIBLE + 1) // = 5
      }, 500)
      return () => clearTimeout(t)
    }
  }, [current])

  // Re-enable animation one tick after silent jump
  useEffect(() => {
    if (!isAnimated) {
      const t = setTimeout(() => setIsAnimated(true), 30)
      return () => clearTimeout(t)
    }
  }, [isAnimated])

  // Active dot: map any current back to 0–(N-1)
  const activeDot = ((current - VISIBLE) % N + N) % N

  return (
    <div className="relative">
      {/* Prev arrow */}
      <button
        onClick={() => go(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 hover:text-gray-800 transition"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Track */}
      <div className="overflow-hidden">
        <div
          className="flex"
          style={{
            transform: `translateX(-${current * (100 / VISIBLE)}%)`,
            transition: isAnimated ? 'transform 0.5s ease-in-out' : 'none',
          }}
        >
          {extended.map((img, i) => (
            <div key={i} className="flex-shrink-0 w-1/3 px-2">
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-100 h-[500px] bg-gray-50">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-contain object-top p-2"
                  sizes="480px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next arrow */}
      <button
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center text-gray-500 hover:text-gray-800 transition"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6 items-center">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => { setIsAnimated(true); setCurrent(START + i) }}
            className={`rounded-full transition-all duration-300 ${
              i === activeDot ? 'w-6 h-2 bg-[#0ea5e9]' : 'w-2 h-2 bg-gray-200 hover:bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
