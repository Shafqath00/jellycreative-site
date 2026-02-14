import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Layout,
  Smartphone,
  List,
  MessageSquare,
  MapPin,
  Search,
  BarChart3,
  Share2,
  Check,
} from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const Deliverables = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const starRef1 = useRef<HTMLDivElement>(null);
  const starRef2 = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const outcomeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // Floating stars animation - only on desktop
      if (!isMobile) {
        gsap.to(starRef1.current, {
          y: -25,
          x: 15,
          rotation: 30,
          duration: 3.5,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });

        gsap.to(starRef2.current, {
          y: 20,
          x: -10,
          rotation: -20,
          duration: 2.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      }

      // Headline entrance animation
      if (headlineRef.current) {
        const headlineBadge = headlineRef.current.querySelector('.headline-badge');
        const headlineText = headlineRef.current.querySelector('.headline-text');
        const subtext = headlineRef.current.querySelector('.subtext');

        gsap.fromTo(
          headlineText,
          {
            x: isMobile ? 0 : -50,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: isMobile ? 0.5 : 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: isMobile ? 'top 90%' : 'top 100%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          headlineBadge,
          {
            scale: 0,
            rotation: isMobile ? 0 : -20,
          },
          {
            scale: 1,
            rotation: 0,
            duration: isMobile ? 0.6 : 0.7,
            ease: isMobile ? 'power2.out' : 'elastic.out(1, 0.6)',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: isMobile ? 'top 90%' : 'top 95%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          subtext,
          {
            y: isMobile ? 10 : 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: isMobile ? 0 : 0.3,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: headlineRef.current,
              start: isMobile ? 'top 85%' : 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Cards animation - different behavior for mobile vs desktop
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.deliverable-card');
        const icons = cardsRef.current.querySelectorAll('.icon-box');

        if (isMobile) {
          // Mobile: Animate cards gently instead of just setting them
          gsap.fromTo(
            cards,
            {
              y: 20,
              opacity: 0,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 90%', // Trigger earlier
                toggleActions: 'play none none reverse',
              },
            });

          // Icon pop animation with smoother ease
          gsap.fromTo(
            icons,
            {
              scale: 0,
              rotation: -45,
            },
            {
              scale: 1,
              rotation: 0,
              duration: 0.4,
              stagger: 0.05,
              ease: 'back.out(1.2)', // Slightly less bouncy
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
              delay: 0.1,
            }
          );
        } else {
          // Desktop: Full card animations
          gsap.fromTo(
            cards,
            {
              y: 60,
              opacity: 0,
              scale: 0.9,
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: 'back.out(1.2)',
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          // Icon pop animation (delayed after card entrance)
          gsap.fromTo(
            icons,
            {
              scale: 0,
              rotation: -180,
            },
            {
              scale: 1,
              rotation: 0,
              duration: 0.5,
              stagger: 0.1,
              ease: 'back.out(2)',
              scrollTrigger: {
                trigger: cardsRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
              delay: 0.2,
            }
          );
        }
      }

      // Outcome section entrance animation
      if (outcomeRef.current) {
        gsap.fromTo(
          outcomeRef.current,
          {
            y: isMobile ? 30 : 50,
            opacity: 0,
            scale: isMobile ? 0.98 : 0.95,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: isMobile ? 0.6 : 0.8,
            ease: isMobile ? 'power2.out' : 'back.out(1.4)',
            scrollTrigger: {
              trigger: outcomeRef.current,
              start: isMobile ? 'top 90%' : 'top 80%', // Trigger earlier on mobile
              toggleActions: 'play none none reverse',
            },
          }
        );

        const checkIcon = outcomeRef.current.querySelector('.check-icon');
        gsap.fromTo(
          checkIcon,
          {
            scale: 0,
            rotation: isMobile ? 0 : -90,
          },
          {
            scale: 1,
            rotation: 0,
            duration: isMobile ? 0.4 : 0.6,
            ease: isMobile ? 'back.out(1.5)' : 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: outcomeRef.current,
              start: isMobile ? 'top 90%' : 'top 80%',
              toggleActions: 'play none none reverse',
            },
            delay: isMobile ? 0.1 : 0.3,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const deliverables = [
    { icon: Layout, text: 'Custom homepage design (clean, modern, on-brand)' },
    { icon: Smartphone, text: 'Mobile optimisation + performance basics' },
    { icon: List, text: 'Clear sections: What you do → Why you → Proof → CTA' },
    { icon: MessageSquare, text: 'Contact system: form + click-to-call + WhatsApp (optional)' },
    { icon: MapPin, text: 'Google Maps embed + service area (if relevant)' },
    { icon: Search, text: 'Basic SEO foundations (titles, descriptions, structure)' },
    { icon: BarChart3, text: 'Analytics setup (so you can track leads and visits)' },
    { icon: Share2, text: 'Social links + trust elements (reviews, badges, FAQs)' },
  ];

  return (
    <section ref={sectionRef} className="relative z-40">
      <AbstractBackground variant="yellow" pattern="grid" className="">
        <div ref={contentRef} className="relative w-full flex flex-col items-center justify-center px-6 lg:px-10 py-10">
          {/* Decorative elements with animation */}
          <div
            ref={starRef1}
            className="absolute left-[7%] top-[10%] text-6xl text-orange/30 rotate-12 will-change-transform"
          >
            ★
          </div>
          <div
            ref={starRef2}
            className="absolute right-[5%] bottom-[12%] text-7xl text-black/10 -rotate-12 will-change-transform"
          >
            ✦
          </div>

          <div className="max-w-5xl mx-auto w-full">
            {/* Headline */}
            <div ref={headlineRef} className="text-center mb-10 lg:mb-12">
              <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
                <span className="headline-text headline-section text-black">WHAT</span>
                <span className="headline-badge headline-section px-5 py-2 bg-orange text-white border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                  YOU GET
                </span>
              </div>
              <p className="subtext text-mono-label text-black/60 mt-4">
                INCLUDED IN A SIMPLE-SITE BUILD
              </p>
            </div>

            {/* Deliverables Grid */}
            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {deliverables.map((item, index) => (
                <div
                  key={index}
                  className="deliverable-card group flex items-start gap-4 p-4 lg:p-5 bg-white border-[3px] border-black rounded-2xl shadow-[6px_6px_0_#000] hover:translate-y-[-3px] hover:shadow-[9px_9px_0_#000] transition-all duration-300 cursor-default"
                >
                  <div className=" w-12 h-12 bg-orange rounded-xl border-[3px] border-black flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_#000] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <item.icon size={20} className="text-white" />
                  </div>
                  <span className="text-sm lg:text-base font-bold text-black pt-2">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Outcome Line */}
            <div ref={outcomeRef} className="flex items-center justify-center">
              <div className="inline-flex items-center gap-4 px-6 py-4 lg:px-8 lg:py-5 bg-orange text-white border-[4px] border-black rounded-2xl shadow-[7px_7px_0_#000] hover:shadow-[10px_10px_0_#000] hover:-translate-y-1 transition-all duration-300">
                <div className="check-icon w-10 h-10 bg-white rounded-full border-[3px] border-black flex items-center justify-center flex-shrink-0">
                  <Check size={20} className="text-orange" />
                </div>
                <span className="font-display font-bold text-sm lg:text-base">
                  A website that feels professional and makes it easy for customers to take the next step
                </span>
              </div>
            </div>
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default Deliverables;