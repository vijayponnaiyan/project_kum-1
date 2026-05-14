"use client";

import React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const Banner = () => {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);

  const slides = [
    {
      id: 1,
      // Traditional Brass/Metal Work style image
      src: "https://images.unsplash.com/photo-1614362196531-9039641775f0?q=80&w=1600&auto=format&fit=crop",
      alt: "Exquisite Brass Collection",
      title: "Traditional Brass Works",
    },
    {
      id: 2,
      // Workshop/Craftsman style image
      src: "https://images.unsplash.com/photo-1504148455328-c376907d081c?q=80&w=1600&auto=format&fit=crop",
      alt: "New Arrivals",
      title: "New Modern Designs",
    },
    {
      id: 3,
      // Luxury metal decor style image
      src: "https://images.unsplash.com/photo-1615529182904-14819c35db37?q=80&w=1600&auto=format&fit=crop",
      alt: "Special Offers",
      title: "Handcrafted with Love",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-gray-200" ref={emblaRef}>
      <div className="flex">
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="flex-[0_0_100%] min-w-0 relative h-[300px] md:h-[500px] lg:h-[600px]"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              className="object-cover"
              priority={slide.id === 1}
              unoptimized // Use this if you don't want to configure next.config.js yet
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h2 className="text-white text-3xl md:text-5xl font-bold drop-shadow-2xl text-center px-4">
                {slide.title}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <div
            key={index}
            className="w-3 h-3 rounded-full bg-white/40 border border-white/20"
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
