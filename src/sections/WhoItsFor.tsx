import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wrench, Store, UtensilsCrossed, Heart, Users, Lightbulb, Rocket } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const WhoItsFor = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const starRef1 = useRef<HTMLDivElement>(null);
  const starRef2 = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const examplesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // Main entrance animation - plays when section enters viewport
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.animate-item') || [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            toggleActions: 'play none none none',
          },
        }
      );

      // Floating stars animation - desktop only
      if (!isMobile) {
        gsap.to(starRef1.current, {
          y: -20,
          x: 10,
          rotation: 25,
          duration: 3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });

        gsap.to(starRef2.current, {
          y: 15,
          x: -15,
          rotation: -25,
          duration: 2.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      }

      // Staggered card animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.perfect-card');
        gsap.fromTo(
          cards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 95%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Examples badges animation
      if (examplesRef.current) {
        const badges = examplesRef.current.querySelectorAll('.example-badge');

        if (badges.length > 0) {
          gsap.fromTo(
            badges,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              stagger: 0.06,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: badges[0], // 🔥 FIRST badge only
                start: '-300% 90%',
                // markers: true,
                toggleActions: 'play none none none',
              },
            }
          );
        }
      }



      // Headline badge animation - desktop only gets pop effect
      const headlineBadge = contentRef.current?.querySelector('.headline-badge');
      if (headlineBadge) {
        gsap.fromTo(
          headlineBadge,
          { scale: isMobile ? 1 : 0, rotation: isMobile ? 0 : -15 },
          {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            ease: isMobile ? 'power3.out' : 'back.out(1.4)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 95%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const perfectFor = [
    'A business website that makes you look credible',
    'A landing page for ads or a new offer',
    'A refresh from an old, slow, confusing website',
    'A site that turns traffic into enquiries',
    'A site that actually explains what you do in seconds',
  ];

  const examples = [
    { icon: Wrench, label: 'Trades' },
    { icon: Store, label: 'Local services' },
    { icon: UtensilsCrossed, label: 'Restaurants' },
    { icon: Heart, label: 'Clinics' },
    { icon: Users, label: 'Coaches' },
    { icon: Lightbulb, label: 'Consultants' },
    { icon: Users, label: 'Creators' },
    { icon: Rocket, label: 'Startups' },
  ];

  return (
    <section ref={sectionRef} className="relative z-30">
      <AbstractBackground variant="orange" pattern="waves" className="">
        <div ref={contentRef} className="relative w-full flex flex-col items-center justify-center px-6 lg:px-10 py-10">
          {/* Decorative stars with animation */}
          <div
            ref={starRef1}
            className="absolute right-[10%] top-[12%] text-7xl text-yellow/40 rotate-12 will-change-transform"
          >
            ✦
          </div>
          <div
            ref={starRef2}
            className="absolute left-[8%] bottom-[15%] text-6xl text-white/20 -rotate-12 will-change-transform"
          >
            ★
          </div>

          <div className="max-w-5xl mx-auto w-full">
            {/* Headline */}
            <div className="animate-item text-center mb-10 lg:mb-14">
              <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
                <span className="headline-section text-white drop-shadow-lg">WHO THIS</span>
                <span className="headline-badge headline-section px-5 py-2 bg-yellow text-black border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                  IS FOR
                </span>
              </div>
            </div>

            {/* Perfect For Section */}
            <div className="animate-item mb-12">
              <h3 className="text-mono-label text-white/80 mb-5 text-center">
                PERFECT IF YOU NEED:
              </h3>
              <div ref={cardsRef} className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                {perfectFor.map((item, index) => (
                  <div
                    key={index}
                    className="perfect-card group flex items-center gap-2 px-4 py-3 bg-white text-black border-[3px] border-black rounded-xl shadow-[5px_5px_0_#000] hover:shadow-[8px_8px_0_#000] hover:-translate-y-1 transition-all duration-300 cursor-default"
                  >
                    <div className="w-6 h-6 bg-yellow rounded-full border-[2px] border-black flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-xs font-bold">✓</span>
                    </div>
                    <span className="text-sm font-bold">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Examples */}
            <div className="animate-item">
              <h3 className="text-mono-label text-white/80 mb-5 text-center">
                COMMON EXAMPLES:
              </h3>
              <div ref={examplesRef} className="flex flex-wrap justify-center gap-3">
                {examples.map((example, index) => (
                  <div
                    key={index}
                    className="example-badge group flex items-center gap-2 px-4 py-2 bg-black/20 text-white border-[2px] border-white/30 rounded-full hover:bg-yellow hover:text-black hover:border-black hover:scale-105 transition-all duration-300 cursor-default"
                  >
                    <example.icon size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                    <span className="text-sm font-bold">{example.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default WhoItsFor;