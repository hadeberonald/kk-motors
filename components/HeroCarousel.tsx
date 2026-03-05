'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface CarouselSlide {
  id: string
  title: string
  subtitle: string
  image_url: string
  order_index: number
}

interface HeroCarouselProps {
  slides: CarouselSlide[]
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    if (slides.length === 0) return
    const timer = setInterval(() => advance(1), 6000)
    return () => clearInterval(timer)
  }, [current, slides.length])

  const advance = (dir: number) => {
    if (animating || slides.length === 0) return
    setAnimating(true)
    setCurrent(i => ((i + dir) + slides.length) % slides.length)
    setTimeout(() => setAnimating(false), 600)
  }

  if (slides.length === 0) {
    return (
      <section className="relative min-h-[640px] bg-neutral-900 flex items-center overflow-hidden">
        {/* Racing stripe bg */}
        <div className="absolute inset-0 bg-grid-dark opacity-60" />
        <div className="absolute inset-0 bg-red-glow" />
        {/* Diagonal red accent */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-red/8" style={{
          clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)'
        }} />
        <div className="absolute right-0 top-0 bottom-0 w-1 bg-brand-red/60" style={{
          right: '33.333%'
        }} />

        <div className="relative max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-0.5 bg-brand-red" />
              <span className="font-display font-700 text-brand-red text-xs uppercase tracking-widest">
                Witbank&apos;s Vehicle Specialists
              </span>
            </div>
            <h1 className="font-display font-900 text-white text-6xl md:text-8xl leading-none mb-6 uppercase">
              We Buy.<br />
              <span className="text-brand-red">We Sell.</span><br />
              We Deal.
            </h1>
            <p className="text-neutral-400 text-lg max-w-lg mb-10 font-light leading-relaxed">
              Running or non-running, KK Motors makes offers on all vehicles.
              Quality stock at honest prices — cash deals, no drama.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/vehicles" className="btn-primary text-base px-8 py-3.5">
                Browse Stock
              </Link>
              <Link href="/contact" className="btn-white text-base px-8 py-3.5">
                Sell Your Vehicle
              </Link>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative min-h-[640px] bg-neutral-900 overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0">
            <Image
              src={slide.image_url}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            {/* Strong left-side overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/95 via-neutral-900/70 to-neutral-900/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent" />
          </div>

          {/* Red vertical accent line */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />

          <div className="relative h-full flex items-center min-h-[640px]">
            <div className="max-w-7xl mx-auto px-8 w-full">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-0.5 bg-brand-red" />
                  <span className="font-display font-700 text-brand-red text-xs uppercase tracking-widest">
                    KK Motors · Witbank
                  </span>
                </div>
                <h1 className="font-display font-900 text-white text-5xl md:text-7xl leading-none mb-5 uppercase">
                  {slide.title}
                </h1>
                <p className="text-neutral-300 text-lg mb-10 max-w-xl font-light leading-relaxed">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/vehicles" className="btn-primary text-base px-8 py-3.5">
                    Browse Stock
                  </Link>
                  <Link href="/contact" className="btn-white text-base px-8 py-3.5">
                    Sell Your Vehicle
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation controls */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-0 right-0 z-10 flex items-center px-8">
          <button
            onClick={() => advance(-1)}
            className="w-10 h-10 border border-white/20 text-white flex items-center justify-center hover:bg-brand-red hover:border-brand-red transition-all duration-200 flex-shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 flex items-center justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  if (!animating) {
                    setAnimating(true)
                    setCurrent(i)
                    setTimeout(() => setAnimating(false), 600)
                  }
                }}
                className={`transition-all duration-300 ${
                  i === current
                    ? 'w-8 h-1 bg-brand-red'
                    : 'w-1 h-1 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => advance(1)}
            className="w-10 h-10 border border-white/20 text-white flex items-center justify-center hover:bg-brand-red hover:border-brand-red transition-all duration-200 flex-shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Slide counter */}
      {slides.length > 1 && (
        <div className="absolute top-8 right-8 font-display font-700 text-white/40 text-sm">
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </div>
      )}
    </section>
  )
}
