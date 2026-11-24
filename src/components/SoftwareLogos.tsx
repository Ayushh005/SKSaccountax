'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Exactly 8 softwares in the requested order:
// Slide 1: Xero, QuickBooks, Sage, Dext
// Slide 2: Digita, IRIS, TaxCalc, Capium
const slide1 = [
  {
    name: 'Xero',
    src: '/images/partners/xero.png',
    width: 200,
    height: 200,
    className: 'w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 max-w-[48px] sm:max-w-none max-h-full object-contain',
  },
  {
    name: 'QuickBooks',
    src: '/images/partners/quickbooks.jpg',
    width: 320,
    height: 90,
    className: 'max-w-[115px] sm:max-w-[180px] md:max-w-[210px] max-h-8 sm:max-h-12 md:max-h-14 w-auto h-auto max-w-full object-contain',
  },
  {
    name: 'Sage',
    src: '/images/partners/sage.png',
    width: 240,
    height: 120,
    className: 'max-w-[95px] sm:max-w-[140px] md:max-w-[160px] max-h-8 sm:max-h-12 md:max-h-14 w-auto h-auto max-w-full object-contain',
  },
  {
    name: 'Dext',
    src: '/images/partners/dext.png',
    width: 220,
    height: 100,
    className: 'max-w-[90px] sm:max-w-[130px] md:max-w-[150px] max-h-8 sm:max-h-12 md:max-h-14 w-auto h-auto max-w-full object-contain',
  },
];

const slide2 = [
  {
    name: 'Digita',
    src: '/images/partners/digita.png',
    width: 200,
    height: 200,
    className: 'w-11 h-11 sm:w-16 sm:h-16 md:w-20 md:h-20 max-w-[48px] sm:max-w-none max-h-full object-contain',
  },
  {
    name: 'IRIS',
    src: '/images/partners/iris.jpg',
    width: 240,
    height: 100,
    className: 'max-w-[95px] sm:max-w-[140px] md:max-w-[160px] max-h-7 sm:max-h-10 md:max-h-12 w-auto h-auto max-w-full object-contain',
  },
  {
    name: 'TaxCalc',
    src: '/images/partners/taxcalc.png',
    width: 300,
    height: 70,
    className: 'max-w-[115px] sm:max-w-[180px] md:max-w-[210px] max-h-7 sm:max-h-10 md:max-h-12 w-auto h-auto max-w-full object-contain',
  },
  {
    name: 'Capium',
    src: '/images/partners/capium.png',
    width: 240,
    height: 100,
    className: 'max-w-[100px] sm:max-w-[145px] md:max-w-[165px] max-h-8 sm:max-h-12 md:max-h-14 w-auto h-auto max-w-full object-contain',
  },
];

export default function SoftwareLogos() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Touch swipe support for mobile
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Auto slide every 5 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    if (distance > 40) {
      nextSlide();
    } else if (distance < -40) {
      prevSlide();
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-white select-none overflow-hidden">
      <div className="max-w-6xl mx-auto px-2 sm:px-6 lg:px-8 text-center">

        <h3 className="text-2xl sm:text-3xl font-bold text-[#081423] mb-3 font-heading">
          Accounting <span className="text-[#154e9b]">Software Expertise</span>
        </h3>

        <p className="text-xs sm:text-sm text-[#172c3f] max-w-2xl mx-auto mb-8 sm:mb-10 font-body px-4">
          Our team has extensive experience working with leading accounting and bookkeeping platforms, including:
        </p>

        {/* Carousel Container */}
        <div
          className="relative max-w-5xl mx-auto flex items-center justify-between gap-1 sm:gap-3 mb-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous software logos"
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-slate-700 hover:text-[#154e9b] hover:bg-slate-100 active:scale-90 transition-all focus:outline-none shrink-0 z-10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Sliding Track */}
          <div
            className="flex-1 overflow-hidden min-w-0 relative"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out w-full min-w-0"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {/* Slide 1: Xero, QuickBooks, Sage, Dext */}
              <div className="w-full min-w-full shrink-0 basis-full grid grid-cols-2 sm:grid-cols-4 items-center justify-items-center gap-x-2 gap-y-6 sm:gap-x-6 sm:gap-y-0 px-1 sm:px-4 py-2">
                {slide1.map((partner) => (
                  <div
                    key={partner.name}
                    className="w-full flex items-center justify-center min-w-0 overflow-hidden px-1"
                    title={partner.name}
                  >
                    <div className="relative h-11 sm:h-16 md:h-20 w-full flex items-center justify-center min-w-0">
                      <Image
                        src={partner.src}
                        alt={`${partner.name} logo`}
                        width={partner.width}
                        height={partner.height}
                        className={`${partner.className} transition-transform duration-200 hover:scale-105`}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Slide 2: Digita, IRIS, TaxCalc, Capium */}
              <div className="w-full min-w-full shrink-0 basis-full grid grid-cols-2 sm:grid-cols-4 items-center justify-items-center gap-x-2 gap-y-6 sm:gap-x-6 sm:gap-y-0 px-1 sm:px-4 py-2">
                {slide2.map((partner) => (
                  <div
                    key={partner.name}
                    className="w-full flex items-center justify-center min-w-0 overflow-hidden px-1"
                    title={partner.name}
                  >
                    <div className="relative h-11 sm:h-16 md:h-20 w-full flex items-center justify-center min-w-0">
                      <Image
                        src={partner.src}
                        alt={`${partner.name} logo`}
                        width={partner.width}
                        height={partner.height}
                        className={`${partner.className} transition-transform duration-200 hover:scale-105`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next software logos"
            className="w-8 h-8 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-slate-700 hover:text-[#154e9b] hover:bg-slate-100 active:scale-90 transition-all focus:outline-none shrink-0 z-10 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

        </div>

        {/* Pagination Indicators */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setCurrentSlide(0)}
            aria-label="Slide 1"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              currentSlide === 0
                ? 'w-6 h-2 bg-[#154e9b]'
                : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
            }`}
          />
          <button
            type="button"
            onClick={() => setCurrentSlide(1)}
            aria-label="Slide 2"
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              currentSlide === 1
                ? 'w-6 h-2 bg-[#154e9b]'
                : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        </div>

        <p className="text-xs text-[#172c3f] font-body px-4">
          This allows us to integrate seamlessly with your existing accounting systems and processes.
        </p>

      </div>
    </section>
  );
}
