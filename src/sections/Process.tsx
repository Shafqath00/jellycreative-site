import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, Palette, Rocket, ArrowRight } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const starRef1 = useRef<HTMLDivElement>(null);
  const starRef2 = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating stars animation
      gsap.to(starRef1.current, {
        y: -20,
        x: 12,
        rotation: 25,
        duration: 3.2,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to(starRef2.current, {
        y: 18,
        x: -15,
        rotation: -22,
        duration: 2.6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Headline entrance animation
      if (headlineRef.current) {
        const headlineBadge = headlineRef.current.querySelector('.headline-badge');
        const headlineText = headlineRef.current.querySelector('.headline-text');
        const subtext = headlineRef.current.querySelector('.subtext');

        gsap.fromTo(
          headlineText,
          {
            x: -50,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        gsap.fromTo(
          headlineBadge,
          {
            scale: 0,
            rotation: -20,
          },
          {
            scale: 1,
            rotation: 0,
            duration: 0.7,
            ease: 'elastic.out(1, 0.6)',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        gsap.fromTo(
          subtext,
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );
      }

      // Process cards staggered entrance
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.process-card');

        gsap.fromTo(
          cards,
          {
            y: 80,
            opacity: 0,
            scale: 0.85,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: 'back.out(1.3)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        // Phase badges pop in
        const badges = cardsRef.current.querySelectorAll('.phase-badge');
        gsap.fromTo(
          badges,
          {
            scale: 0,
            y: -20,
          },
          {
            scale: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.15,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
            delay: 0.2,
          }
        );

        // Icons spin and scale in
        const icons = cardsRef.current.querySelectorAll('.icon-box');
        gsap.fromTo(
          icons,
          {
            scale: 0,
            rotation: -180,
          },
          {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(2.5)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
            delay: 0.4,
          }
        );
      }

      // CTA section entrance
      if (ctaRef.current) {
        const ctaText = ctaRef.current.querySelector('.cta-text');
        const ctaButton = ctaRef.current.querySelector('.cta-button');

        gsap.fromTo(
          ctaText,
          {
            x: -30,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        gsap.fromTo(
          ctaButton,
          {
            scale: 0,
            rotation: -10,
          },
          {
            scale: 1,
            rotation: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.6)',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
            delay: 0.2,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const phases = [
    {
      number: '01',
      title: 'Quick kickoff',
      description:
        'We align on your goal (calls, quote requests, bookings) and collect what you already have: logo, images, services, and any text.',
      icon: MessageSquare,
      bgColor: 'bg-yellow',
      textColor: 'text-black',
    },
    {
      number: '02',
      title: 'Design + build',
      description:
        'We design a conversion-focused layout and build it cleanly so it\'s easy to use, easy to scan, and easy to trust.',
      icon: Palette,
      bgColor: 'bg-orange',
      textColor: 'text-white',
    },
    {
      number: '03',
      title: 'Launch + support',
      description:
        'We connect your domain, go live, and make sure everything works smoothly — forms, tracking, and mobile experience included.',
      icon: Rocket,
      bgColor: 'bg-yellow',
      textColor: 'text-black',
    },
  ];

  return (
    <section ref={sectionRef} id="process" className="relative">
      <AbstractBackground variant="orange" pattern="dots" className="">
        <div ref={contentRef} className="relative w-full flex flex-col items-center justify-center px-6 lg:px-10 py-10">
          {/* Decorative elements with animation */}
          <div
            ref={starRef1}
            className="absolute right-[8%] top-[12%] text-7xl text-yellow/40 rotate-12 will-change-transform"
          >
            ✦
          </div>
          <div
            ref={starRef2}
            className="absolute left-[6%] bottom-[18%] text-6xl text-white/20 -rotate-12 will-change-transform"
          >
            ★
          </div>

          <div className="max-w-5xl mx-auto w-full">
            {/* Headline */}
            <div ref={headlineRef} className="text-center mb-10 lg:mb-14">
              <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
                <span className="headline-text headline-section text-white drop-shadow-lg">HOW IT</span>
                <span className="headline-badge headline-section px-5 py-2 bg-yellow text-black border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                  WORKS
                </span>
              </div>
              <p className="subtext text-white/80 mt-4 max-w-lg mx-auto font-body text-lg">
                Three simple phases from idea to live website. No surprises, no delays.
              </p>
            </div>

            {/* Process Cards */}
            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              {phases.map((phase, index) => (
                <div
                  key={index}
                  className="process-card group relative bg-white border-[4px] border-black rounded-[28px] p-6 lg:p-8 shadow-[8px_8px_0_#000] hover:translate-y-[-5px] hover:shadow-[12px_12px_0_#000] transition-all duration-300 cursor-default"
                >
                  {/* Phase Badge */}
                  <div
                    className={`phase-badge absolute -top-4 left-6 ${phase.bgColor} border-[3px] border-black rounded-full px-4 py-1 shadow-[3px_3px_0_#000]`}
                  >
                    <span className={`font-mono font-bold text-xs ${phase.textColor}`}>
                      PHASE {phase.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div
                    className={`icon-box w-14 h-14 ${phase.bgColor} rounded-2xl border-[3px] border-black flex items-center justify-center mb-5 mt-4 shadow-[4px_4px_0_#000] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                  >
                    <phase.icon size={26} className={phase.textColor} />
                  </div>

                  {/* Content */}
                  <h3 className="font-display font-bold text-xl text-black mb-3 uppercase">
                    {phase.title}
                  </h3>
                  <p className="text-black/60 text-sm leading-relaxed">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Bar */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <span className="cta-text text-white font-display font-bold text-xl drop-shadow-lg">
                Ready to go live?
              </span>
              <button
                onClick={scrollToContact}
                className="cta-button pill bg-yellow text-black border-black shadow-[5px_5px_0_#000] hover:shadow-[7px_7px_0_#000] hover:translate-y-[-3px] transition-all group"
              >
                Book a quick call
                <ArrowRight size={16} className="ml-2 inline-block group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default Process;