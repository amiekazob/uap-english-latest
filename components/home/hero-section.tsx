"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Slide {
  id: number
  image: string
  title: string
  description: string
  ctaText?: string
  ctaAction?: () => void
  hideContent?: boolean
  overlayClass?: string
}

const slides: Slide[] = [
  {
    id: 1,
    image: "/images/hero/5.jpg",
    title: "Excellence in Higher Education",
    description: "Empowering minds, shaping futures, and building tomorrow's leaders through innovative education and research",
    ctaText: "Apply Now"
  },
  {
    id: 2,
    image: "/images/hero/2.jpeg",
    title: "World-Class Research Facilities",
    description: "Discover cutting-edge laboratories and research opportunities that drive innovation and scientific breakthroughs",
    ctaText: "Explore Research",
    hideContent: true,
    overlayClass: "bg-black/0"
  },
  {
    id: 3,
    image: "/images/hero/3.jpeg",
    title: "Vibrant Campus Community",
    description: "Join a diverse community of scholars, innovators, and leaders from around the world in our beautiful campus",
    ctaText: "Campus Life"
  },
  {
    id: 4,
    image: "/images/hero/4.jpeg",
    title: "Shape Your Future",
    description: "Transform your passion into expertise with our comprehensive programs and dedicated faculty mentorship",
    ctaText: "View Programs"
  }
]

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const nextSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }

  // Use a ref to hold the callback to avoid stale closures in setInterval
  const savedCallback = useRef(nextSlide);
  useEffect(() => {
    savedCallback.current = nextSlide;
  }, [nextSlide]);

  // Auto-rotate slides every 12 seconds
  useEffect(() => {
    const tick = () => {
      savedCallback.current();
    }
    const intervalId = setInterval(tick, 12000);

    return () => clearInterval(intervalId);
  }, []);

  const prevSlide = () => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentSlide) return
    setIsTransitioning(true)
    setCurrentSlide(index)
    setTimeout(() => setIsTransitioning(false), 500)
  }

  return (
    <section className="relative h-[70vh] overflow-hidden">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority={index === 0}
          />
          <div className={`absolute inset-0 ${slide.overlayClass ?? "bg-black/35"}`} />
        </div>
      ))}

      {/* Content */}
      {!slides[currentSlide].hideContent && (
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="container mx-auto px-4">
            <div
              className={`relative max-w-3xl text-left text-white transition-all duration-500 transform ${isTransitioning ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"
                }`}
            >
              <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-r from-blue-950/80 via-blue-900/45 to-transparent" />
              <div className="p-7 md:p-10">
                <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 border border-white/20 mb-6">
                  <span className="w-2 h-2 rounded-full bg-pink-400" />
                  <span className="text-xs md:text-sm font-semibold tracking-wide text-white/90">
                    Department of English, University of Asia Pacific
                  </span>
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5">
                  {slides[currentSlide].title}
                </h1>
                <p className="text-lg md:text-2xl text-white/90 mb-8 max-w-2xl">
                  {slides[currentSlide].description}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-start">
                  {slides[currentSlide].ctaText && (
                    <Button size="lg" className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-3">
                      {slides[currentSlide].ctaText}
                    </Button>
                  )}
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white text-blue-900 hover:bg-white hover:text-blue-900 px-8 py-3"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide
              ? 'bg-white scale-110'
              : 'bg-white/50 hover:bg-white/70'
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
