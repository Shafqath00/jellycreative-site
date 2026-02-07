import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Smartphone, Palette, MessageSquare, Zap } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const stickerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bulletsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        headlineRef.current?.querySelectorAll('.headline-line') || [],
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
        0.2
      );

      tl.fromTo(
        stickerRef.current,
        { scale: 0, rotation: -60 },
        { scale: 1, rotation: -15, duration: 0.7, ease: 'back.out(1.8)' },
        0.5
      );

      tl.fromTo(
        bulletsRef.current?.querySelectorAll('.bullet-item') || [],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
        0.7
      );

      tl.fromTo(
        ctaRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.9
      );

      // Scroll-driven exit animation
      // const scrollTl = gsap.timeline({
      //   scrollTrigger: {
      //     trigger: sectionRef.current,
      //     start: 'top top',
      //     end: '+=130%',
      //     pin: true,
      //     scrub: 0.6,
      //     onLeaveBack: () => {
      //       const headlineLines = headlineRef.current?.querySelectorAll('.headline-line');
      //       if (headlineLines && headlineLines.length > 0) {
      //         gsap.set(headlineLines, { x: 0, opacity: 1 });
      //       }
      //       gsap.set(stickerRef.current, { y: 0, rotation: -15, opacity: 1 });
      //       gsap.set(ctaRef.current, { y: 0, opacity: 1 });
      //       gsap.set(bulletsRef.current, { y: 0, opacity: 1 });
      //     },
      //   },
      // });

      // scrollTl.fromTo(
      //   headlineRef.current?.querySelectorAll('.headline-line') || [],
      //   { x: 0, opacity: 1 },
      //   { x: '40vw', opacity: 0, stagger: 0.02, ease: 'power2.in' },
      //   0.7
      // );

      // scrollTl.fromTo(
      //   stickerRef.current,
      //   { y: 0, rotation: -15, opacity: 1 },
      //   { y: '-35vh', rotation: 20, opacity: 0, ease: 'power2.in' },
      //   0.75
      // );

      // scrollTl.fromTo(
      //   bulletsRef.current,
      //   { y: 0, opacity: 1 },
      //   { y: '15vh', opacity: 0, ease: 'power2.in' },
      //   0.75
      // );

      // scrollTl.fromTo(
      //   ctaRef.current,
      //   { y: 0, opacity: 1 },
      //   { y: '15vh', opacity: 0, ease: 'power2.in' },
      //   0.8
      // );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const bullets = [
    { icon: Zap, text: 'Simple process — you share the essentials, we handle the rest' },
    { icon: MessageSquare, text: 'Lead-focused layout: calls, WhatsApp, forms, booking links' },
    { icon: Smartphone, text: 'Built for mobile (where your customers actually are)' },
    { icon: Palette, text: 'Clean, modern design that fits your brand' },


  ];

  return (
    <section ref={sectionRef} className="relative z-10 overflow-hidden">
      <AbstractBackground variant="orange" pattern="dots" className="min-h-screen">
        <div className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 lg:px-10 pt-24 pb-12">
          {/* Yellow Sticker */}
          <div
            ref={stickerRef}
            className="absolute right-[6vw] top-[12vh] sticker bg-yellow text-black w-20 h-20 lg:w-28 lg:h-28 text-sm lg:text-lg -rotate-12 z-0"
          >
            NEW
          </div>

          {/* Decorative star */}
          <div className="absolute left-[8%] top-[20%] text-6xl lg:text-8xl text-white/20 rotate-12">
            ✦
          </div>
          <div className="absolute right-[12%] bottom-[25%] text-5xl lg:text-7xl text-black/10 -rotate-12">
            ★
          </div>

          {/* Main Content */}
          <div className="max-w-5xl mx-auto text-center">
            {/* Headline */}
            <div ref={headlineRef} className="mb-8">
              <div className="headline-line headline-display text-white mb-2 drop-shadow-lg">
                MODERN BUSINESS
              </div>
              <div className="headline-line flex items-center justify-center gap-3 lg:gap-4 mb-3">
                <span className="headline-display text-white drop-shadow-lg">WEBSITES</span>
              </div>
              <div className="headline-line">
                <span className="inline-block px-6 lg:px-8 py-2 lg:py-3 bg-yellow text-black border-[4px] border-black rounded-full font-display font-extrabold text-[0.5em] lg:text-[0.4em] shadow-[6px_6px_0_#000]">
                  BUILT TO CONVERT
                </span>
              </div>
            </div>

            {/* Subheadline */}
            <p className="text-base lg:text-xl text-white/90 max-w-4xl mx-auto mb-8 font-body font-medium">
              We design and build fast, mobile-first business websites and landing pages that help you look credible, show up on Google, and turn visitors into calls, messages, and bookings.
            </p>

            {/* Bullets */}
            <div ref={bulletsRef} className="flex flex-wrap justify-center gap-3 lg:gap-4 mb-10 max-w-3xl mx-auto">
              {bullets.map((bullet, index) => (
                <div
                  key={index}
                  className="bullet-item flex items-center gap-2 px-4 py-2 lg:px-5 lg:py-3 bg-white text-black border-[3px] border-black rounded-full shadow-[5px_5px_0_#000]"
                >
                  <bullet.icon size={18} className="text-orange flex-shrink-0" />
                  <span className="text-xs lg:text-sm font-bold">{bullet.text}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="pill bg-black text-white border-black text-base px-8 py-4 shadow-[6px_6px_0_#ffd026] hover:shadow-[8px_8px_0_#ffd026] hover:translate-y-[-3px] transition-all group"
              >
                Book a quick call
                <ArrowRight size={18} className="ml-2 inline-block group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => scrollToSection('work')}
                className="pill bg-white text-black border-black text-base px-8 py-4 shadow-[6px_6px_0_#000] hover:shadow-[8px_8px_0_#000] hover:translate-y-[-3px] transition-all"
              >
                See recent work
              </button>
            </div>

            {/* Trust Microcopy */}
            {/* <div className="mt-12 flex items-center justify-center gap-3">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-gradient-to-br from-yellow to-white border-[3px] border-black"
                  />
                ))}
              </div>
              <span className="text-sm lg:text-base text-white font-bold">
                Trusted by founders, local businesses, and growing UK brands
              </span>
            </div> */}
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default Hero;
