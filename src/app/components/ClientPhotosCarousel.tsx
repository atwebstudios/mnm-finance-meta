'use client'

import { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'

const images = [
  { src: '/fb-chat1.png',  alt: 'Kylie — new ute financed'        },
  { src: '/fb-chat2.png',  alt: 'James — truck all sorted'         },
  { src: '/fb-chat3.png',  alt: 'Daniel — loan approved'           },
  { src: '/mail-box1.png', alt: 'Ryan Thompson — truck settled'    },
  { src: '/mail-box2.png', alt: 'Michael Harris — truck picked up' },
]

const N = images.length

export default function ClientPhotosCarousel() {
  const [visibleCount, setVisibleCount] = useState(3)
  const [current, setCurrent] = useState(3)
  const [isAnimated, setIsAnimated] = useState(true)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    function update() {
      const w = window.innerWidth
      const next = w < 640 ? 1 : w < 1024 ? 2 : 3
      setVisibleCount(prev => {
        if (prev !== next) {
          setCurrent(next)
          setIsAnimated(false)
        }
        return next
      })
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const { extended, START, END_POS, JUMP_FWD_TRIGGER } = useMemo(() => {
    const ext = [
      ...images.slice(N - visibleCount),
      ...images,
      ...images.slice(0, visibleCount),
    ]
    const start = visibleCount
    const endPos = visibleCount + N - 1
    const jumpFwd = ext.length - visibleCount
    return { extended: ext, START: start, END_POS: endPos, JUMP_FWD_TRIGGER: jumpFwd }
  }, [visibleCount])

  const go = (dir: 1 | -1) => {
    if (busy) return
    setBusy(true)
    setCurrent(c => c + dir)
    setTimeout(() => setBusy(false), 520)
  }

  useEffect(() => {
    if (current === JUMP_FWD_TRIGGER) {
      const t = setTimeout(() => {
        setIsAnimated(false)
        setCurrent(START)
      }, 500)
      return () => clearTimeout(t)
    }
    if (current === 0) {
      const t = setTimeout(() => {
        setIsAnimated(false)
        setCurrent(END_POS - visibleCount + 1)
      }, 500)
      return () => clearTimeout(t)
    }
  }, [current, JUMP_FWD_TRIGGER, START, END_POS, visibleCount])

  useEffect(() => {
    if (!isAnimated) {
      const t = setTimeout(() => setIsAnimated(true), 30)
      return () => clearTimeout(t)
    }
  }, [isAnimated])

  const activeDot = ((current - visibleCount) % N + N) % N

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
            transform: `translateX(-${current * (100 / visibleCount)}%)`,
            transition: isAnimated ? 'transform 0.5s ease-in-out' : 'none',
          }}
        >
          {extended.map((img, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-2"
              style={{ width: `${100 / visibleCount}%` }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-md border border-gray-100 h-[420px] sm:h-[460px] lg:h-[500px] bg-gray-50">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-contain object-top p-2"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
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
