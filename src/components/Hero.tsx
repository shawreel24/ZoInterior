import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/projects';

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handleManualSelect = (index: number) => {
    setCurrentIndex(index);
    setIsPaused(true);
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(goToNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, goToNext]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      aria-label="Hero"
      className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Column: Editorial Headline & CTA */}
        <div className="lg:col-span-5 xl:col-span-5">
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-6">
            Interior Design Studio &middot; Thoughtfully Considered
          </p>

          <h1 className="font-serif text-5xl sm:text-6xl xl:text-[4.25rem] leading-[1.06] tracking-[-0.015em] text-[#22201E] mb-7">
            Spaces that
            <br />
            feel
            <br />
            <span className="italic font-normal">like you.</span>
          </h1>

          <p className="text-base sm:text-[17px] leading-[1.7] text-[#5C5750] max-w-md mb-9">
            At ZO INTERIOR &amp; CO., we design homes and commercial spaces that
            feel warm, calm and luxurious &ndash; spaces that are beautiful to look
            at, and comfortable to live in every day.
          </p>

          <div className="flex flex-col items-start gap-5">
            <button
              type="button"
              onClick={scrollToProjects}
              className="bg-[#7A6F61] hover:bg-[#645A4E] text-[#FAF9F6] text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22201E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F4EF]"
            >
              EXPLORE OUR WORK
            </button>

            <p className="font-serif italic text-sm text-[#5C5750]">
              Thoughtful interiors. Timeless living.
            </p>
          </div>
        </div>

        {/* Right Column: Interior Photography Slideshow */}
        <div className="lg:col-span-7 xl:col-span-7">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Featured interior design projects"
            tabIndex={0}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') {
                e.preventDefault();
                setIsPaused(true);
                goToNext();
              } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                setIsPaused(true);
                goToPrev();
              }
            }}
            className="relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
          >
            <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden bg-[#EAE5DC]">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === currentIndex;
                return (
                  <img
                    key={slide.id}
                    src={slide.src}
                    alt={slide.alt}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 w-full h-full object-cover ${
                      prefersReducedMotion
                        ? ''
                        : 'transition-opacity duration-700 ease-out'
                    } ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  />
                );
              })}

              {/* Subtle bottom gradient for legibility of controls */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#22201E]/40 to-transparent z-20"
              />

              {/* Prev / Next Controls */}
              <div className="absolute inset-x-4 bottom-4 z-30 flex items-center justify-between">
                <span className="text-[11px] tracking-[0.16em] uppercase text-[#FAF9F6]/95 bg-[#22201E]/55 backdrop-blur-xs px-3 py-1.5">
                  {HERO_SLIDES[currentIndex].caption}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaused(true);
                      goToPrev();
                    }}
                    aria-label="Previous slide"
                    className="w-9 h-9 flex items-center justify-center bg-[#FAF9F6]/90 hover:bg-[#FAF9F6] text-[#22201E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaused(true);
                      goToNext();
                    }}
                    aria-label="Next slide"
                    className="w-9 h-9 flex items-center justify-center bg-[#FAF9F6]/90 hover:bg-[#FAF9F6] text-[#22201E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Discreet Pagination Bar */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2" role="tablist" aria-label="Slide selector">
                {HERO_SLIDES.map((slide, index) => {
                  const isActive = index === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View slide ${index + 1}: ${slide.caption}`}
                      onClick={() => handleManualSelect(index)}
                      className={`h-1.5 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61] ${
                        isActive
                          ? 'w-8 bg-[#7A6F61]'
                          : 'w-2.5 bg-[#D8D0C5] hover:bg-[#7A6F61]/60'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] text-[#5C5750]">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  className="inline-flex items-center gap-1 hover:text-[#22201E] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A6F61]"
                >
                  {isPaused ? (
                    <>
                      <Play className="w-3 h-3" />
                      <span>PLAY</span>
                    </>
                  ) : (
                    <>
                      <Pause className="w-3 h-3" />
                      <span>PAUSE</span>
                    </>
                  )}
                </button>
                <span aria-live="polite">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(HERO_SLIDES.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
