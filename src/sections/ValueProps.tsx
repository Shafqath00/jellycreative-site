import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Smartphone, Clock, Target, Smile, ChevronLeft, ChevronRight } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const ValueProps = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    // Only run desktop animation on larger screens
    if (isMobile) return;

    const ctx = gsap.context(() => {
      // Animate headline
      gsap.fromTo(
        headlineRef.current?.querySelectorAll('.headline-line') || [],
        { x: '-50vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Animate cards
      gsap.fromTo(
        cardsRef.current?.querySelectorAll('.feature-card') || [],
        { y: 60, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  // Mobile entrance animation
  useEffect(() => {
    if (!isMobile) return;

    const ctx = gsap.context(() => {
      // Simple fade in for headline
      gsap.fromTo(
        headlineRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            toggleActions: 'play none none none',
          },
        }
      );

      // Fade in slider
      gsap.fromTo(
        sliderRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  const features = [
    {
      icon: Smartphone,
      title: 'Mobile-first (obviously)',
      description: 'Designed to look sharp and load fast on phones.',
      bgColor: 'bg-orange',
      iconColor: 'text-white',
    },
    {
      icon: Clock,
      title: 'Go live quickly',
      description: 'A structured build process that gets you online in days, not "someday."',
      bgColor: 'bg-yellow',
      iconColor: 'text-black',
    },
    {
      icon: Target,
      title: 'Lead-focused layout',
      description: 'Built around actions: call, message, quote request, booking.',
      bgColor: 'bg-orange',
      iconColor: 'text-white',
    },
    {
      icon: Smile,
      title: 'No agency headache',
      description: 'Clear scope, clean communication, and a website that\'s easy to manage.',
      bgColor: 'bg-yellow',
      iconColor: 'text-black',
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % features.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + features.length) % features.length);
  };

  return (
    <section ref={sectionRef} id="services" className="relative z-20">
      <AbstractBackground variant="yellow" pattern="circles" className={isMobile ? 'py-10' : 'min-h-screen'}>
        <div className={`relative w-full flex flex-col items-center justify-center px-6 lg:px-10 ${isMobile ? 'py-10' : 'min-h-screen py-20'}`}>
          {/* Decorative elements */}
          <div className="absolute left-[5%] top-[15%] text-7xl text-orange/30 rotate-12">✦</div>
          <div className="absolute right-[8%] bottom-[20%] text-6xl text-black/10 -rotate-12">★</div>

          {/* Headline */}
          <div ref={headlineRef} className="text-center mb-10 lg:mb-16">
            <div className="headline-line headline-section text-black mb-2">WHY</div>
            <div className="headline-line flex items-center justify-center gap-3 flex-wrap">
              <span className="headline-section text-black">JELLY</span>
              <span className="headline-section px-5 py-2 bg-orange text-white border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                CREATIVES
              </span>
            </div>
            <p className="mt-6 text-black/70 max-w-xl mx-auto font-body text-lg">
              Premium look. Practical build. Affordable support. Your site should do three jobs: build trust, explain what you do clearly, and generate enquiries — without dragging on for months.
            </p>
          </div>

          {/* Desktop: Grid Layout */}
          <div
            ref={cardsRef}
            className="hidden lg:grid grid-cols-4 gap-5 max-w-6xl mx-auto w-full"
          >
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card card bg-white p-6 lg:p-8 flex flex-col items-start hover:translate-y-[-6px] hover:shadow-[14px_14px_0_#000] transition-all duration-300"
              >
                <div
                  className={`w-14 h-14 ${feature.bgColor} rounded-2xl border-[3px] border-black flex items-center justify-center mb-5 shadow-[4px_4px_0_#000]`}
                >
                  <feature.icon size={26} className={feature.iconColor} />
                </div>
                <h3 className="font-display font-bold text-lg lg:text-xl text-black mb-3 uppercase">
                  {feature.title}
                </h3>
                <p className="text-black/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile: Slider */}
          <div ref={sliderRef} className="lg:hidden w-full max-w-md mx-auto overflow-x-hidden">
            {/* Slider Container */}
            <div className="relative ">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="w-full flex-shrink-0 px-2"
                  >
                    <div className="card bg-white p-6 flex flex-col items-start">
                      <div
                        className={`w-14 h-14 ${feature.bgColor} rounded-2xl border-[3px] border-black flex items-center justify-center mb-5 shadow-[4px_4px_0_#000]`}
                      >
                        <feature.icon size={26} className={feature.iconColor} />
                      </div>
                      <h3 className="font-display font-bold text-lg text-black mb-3 uppercase">
                        {feature.title}
                      </h3>
                      <p className="text-black/60 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={prevSlide}
                className="w-12 h-12 bg-white border-[3px] border-black rounded-full flex items-center justify-center shadow-[4px_4px_0_#000] hover:shadow-[6px_6px_0_#000] hover:translate-y-[-2px] transition-all active:translate-y-[2px] active:shadow-[2px_2px_0_#000]"
              >
                <ChevronLeft size={24} className="text-black" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full border-[2px] border-black transition-all ${currentSlide === index
                      ? 'bg-orange w-6'
                      : 'bg-white hover:bg-yellow'
                      }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="w-12 h-12 bg-yellow border-[3px] border-black rounded-full flex items-center justify-center shadow-[4px_4px_0_#000] hover:shadow-[6px_6px_0_#000] hover:translate-y-[-2px] transition-all active:translate-y-[2px] active:shadow-[2px_2px_0_#000]"
              >
                <ChevronRight size={24} className="text-black" />
              </button>
            </div>
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default ValueProps;