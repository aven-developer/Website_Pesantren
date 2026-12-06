"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { HeroCarousel as HeroCarouselType } from "@prisma/client";

declare global {
  interface Window {
    YT: any;
  }
}

interface HeroCarouselProps {
  slides: HeroCarouselType[];
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 20 }, [
    Autoplay({ delay: 8000, stopOnInteraction: false }),
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const videoTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const playerRef = useRef<any>(null); // YouTube Player Instance

  // Helper to extract Video ID
  const getYoutubeId = (url: string) => {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  // Load YouTube Iframe API
  useEffect(() => {
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }
  }, []);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCurrentIndex(emblaApi.selectedScrollSnap());
    setShowVideo(false); // Reset video state on slide change
    if (videoTimeoutRef.current) clearTimeout(videoTimeoutRef.current);

    // Auto-play logic handled in useEffect based on current index
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    onSelect(); // Initial call
  }, [emblaApi, onSelect]);

  // Logic for 3s delay then video
  useEffect(() => {
    const currentSlide = slides[currentIndex];
    if (currentSlide?.youtubeUrl) {
      // Pause embla autoplay while handling video logic manually?
      // Actually simpler: let Autoplay run, but if video starts, we stop it.

      const timer = setTimeout(() => {
        const videoId = getYoutubeId(currentSlide.youtubeUrl!);
        if (videoId) {
          emblaApi?.plugins().autoplay.stop(); // Stop carousel autoplay
          setShowVideo(true);
        }
      }, 3000);
      videoTimeoutRef.current = timer;
    } else {
      emblaApi?.plugins().autoplay.reset(); // Resume normal carousel for image-only slides
    }

    return () => {
      if (videoTimeoutRef.current) clearTimeout(videoTimeoutRef.current);
    };
  }, [currentIndex, slides, emblaApi]);

  // Initialize Player when showVideo becomes true
  useEffect(() => {
    if (showVideo && slides[currentIndex]?.youtubeUrl) {
      const videoId = getYoutubeId(slides[currentIndex].youtubeUrl!);
      if (!videoId) return;

      const playerDivId = `youtube-player-${currentIndex}`;

      // Small timeout to ensure DOM is ready
      setTimeout(() => {
        if (window.YT && window.YT.Player) {
          playerRef.current = new window.YT.Player(playerDivId, {
            height: "100%",
            width: "100%",
            videoId: videoId,
            playerVars: {
              autoplay: 1,
              controls: 0,
              rel: 0,
              showinfo: 0,
              mute: 0, // Unmuted
              origin: window.location.origin,
            },
            events: {
              onReady: (event: any) => {
                event.target.playVideo();
              },
              onStateChange: (event: any) => {
                // 0 = Ended
                if (event.data === 0 && emblaApi) {
                  emblaApi.scrollNext();
                  emblaApi.plugins().autoplay.reset();
                }
              },
            },
          });
        }
      }, 100);
    }
  }, [showVideo, currentIndex, slides, emblaApi]);

  if (!slides || slides.length === 0) {
    return null; // Don't render if no slides
  }

  return (
    <div
      className="relative w-full overflow-hidden bg-background"
      ref={emblaRef}
    >
      <div className="flex h-[600px] md:h-[700px]">
        {slides.map((slide, index) => (
          <div key={slide.id} className="relative min-w-full flex-[0_0_100%]">
            {/* Conditional Rendering: Image OR Video */}

            {/* Background Image (Always there as base, hidden if video plays) */}
            <div
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${showVideo && index === currentIndex ? "opacity-0" : "opacity-100"}`}
              style={{ backgroundImage: `url('${slide.imageUrl}')` }}
            >
              <div className="absolute inset-0 bg-[#083344]/60 backdrop-grayscale-[0.3]" />
            </div>

            {/* YouTube Player Container */}
            {showVideo && index === currentIndex && (
              <div className="absolute inset-0 z-10 bg-black">
                <div
                  id={`youtube-player-${index}`}
                  className="w-full h-full pointer-events-none"
                />
                {/* pointer-events-none to prevent interaction if desired, allows clicks to pass to arrows? 
                      Actually user usually wants to see video. But request said 'auto play'. 
                      We'll keep pointer events for now in case they want to unmute if blocked. */}
              </div>
            )}

            {/* Content Overlay - Hidden when video plays? Or Keep it? 
                Usually for full video exp, we hide text. User said "putar video youtube ... menampilkan gambar ... pindah slide".
                Implied: Video replaces everything.
            */}
            <div
              className={`relative container h-full flex flex-col justify-center items-center text-center px-4 transition-opacity duration-500 ${showVideo && index === currentIndex ? "opacity-0" : "opacity-100"}`}
            >
              <div className="space-y-6 max-w-4xl animate-in fade-in zoom-in duration-1000">
                <div className="inline-flex items-center rounded-full border border-teal-500/30 bg-teal-500/10 px-3 py-1 text-sm font-medium text-teal-300 shadow-lg shadow-teal-500/20 backdrop-blur-sm">
                  <Star className="mr-1 h-3.5 w-3.5 fill-teal-300" />
                  {slide.subtitle ? "Featured Info" : "Pondok Pesantren"}
                </div>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white drop-shadow-lg">
                  {slide.title}
                </h1>
                {slide.subtitle && (
                  <p className="mx-auto max-w-[700px] text-lg md:text-xl text-cyan-100/90 drop-shadow-md">
                    {slide.subtitle}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  {slide.ctaText && slide.ctaLink && (
                    <Link href={slide.ctaLink}>
                      <Button
                        size="lg"
                        className="bg-[#22d3ee] text-[#083344] hover:bg-[#06b6d4] border-0 shadow-[0_0_20px_rgba(34,211,238,0.4)] font-bold text-lg h-12 px-8"
                      >
                        {slide.ctaText} <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Decorative Elements (keep on top? maybe hide on video) */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none ${showVideo ? "opacity-0" : "opacity-100"}`}
      />
    </div>
  );
}
