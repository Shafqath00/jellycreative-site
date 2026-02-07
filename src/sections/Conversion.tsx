import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Phone,
  MessageCircle,
  FileText,
  Calendar,
  Star,
  Image,
  HelpCircle,
} from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const Conversion = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const starRef1 = useRef<HTMLDivElement>(null);
  const starRef2 = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating stars animation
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
        rotation: -25,
        duration: 2.7,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      // Headline entrance animation
      if (headlineRef.current) {
        const headlineBadge = headlineRef.current.querySelector('.headline-badge');
        const headlineText = headlineRef.current.querySelector('.headline-text');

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
      }

      // Left copy section entrance
      if (copyRef.current) {
        const title = copyRef.current.querySelector('.copy-title');
        const description = copyRef.current.querySelector('.copy-description');
        const listItems = copyRef.current.querySelectorAll('.list-item');

        gsap.fromTo(
          title,
          {
            y: 40,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: copyRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        gsap.fromTo(
          description,
          {
            y: 30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            delay: 0.2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: copyRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        // Staggered list items
        gsap.fromTo(
          listItems,
          {
            x: -30,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: copyRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
            delay: 0.4,
          }
        );

        // Number badges pop
        const badges = copyRef.current.querySelectorAll('.number-badge');
        gsap.fromTo(
          badges,
          {
            scale: 0,
            rotation: -90,
          },
          {
            scale: 1,
            rotation: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(2.5)',
            scrollTrigger: {
              trigger: copyRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
            delay: 0.5,
          }
        );
      }

      // Right conversion elements entrance
      if (elementsRef.current) {
        const label = elementsRef.current.querySelector('.elements-label');
        const badges = elementsRef.current.querySelectorAll('.conversion-badge');

        gsap.fromTo(
          label,
          {
            y: 20,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: elementsRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        gsap.fromTo(
          badges,
          {
            scale: 0,
            opacity: 0,
            y: 20,
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.08,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: elementsRef.current,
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

  const conversionElements = [
    { icon: Phone, label: 'Click-to-call' },
    { icon: MessageCircle, label: 'WhatsApp button' },
    { icon: FileText, label: 'Quick quote form' },
    { icon: Calendar, label: 'Booking link' },
    { icon: Star, label: 'Testimonials' },
    { icon: Image, label: 'Before/after' },
    { icon: HelpCircle, label: 'FAQs' },
  ];

  return (
    <section ref={sectionRef} className="relative">
      <AbstractBackground variant="yellow" pattern="lines" className="">
        <div ref={contentRef} className="relative w-full flex flex-col items-center justify-center px-6 lg:px-10 py-10">
          {/* Decorative elements with animation */}
          <div
            ref={starRef1}
            className="absolute left-[5%] top-[15%] text-7xl text-orange/30 rotate-12 will-change-transform"
          >
            ✦
          </div>
          <div
            ref={starRef2}
            className="absolute right-[8%] bottom-[12%] text-6xl text-black/10 -rotate-12 will-change-transform"
          >
            ★
          </div>

          <div className="max-w-5xl mx-auto w-full">
            {/* Headline */}
            <div ref={headlineRef} className="text-center mb-8 lg:mb-10">
              <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
                <span className="headline-text headline-section text-black">DESIGNED TO</span>
                <span className="headline-badge headline-section px-5 py-2 bg-orange text-white border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                  GET LEADS
                </span>
              </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Left - Copy */}
              <div ref={copyRef}>
                <h3 className="copy-title font-display font-bold text-2xl lg:text-4xl text-black mb-4 uppercase">
                  Built to turn visitors into enquiries
                </h3>
                <p className="copy-description text-black/70 mb-6 leading-relaxed text-lg">
                  Design isn&apos;t decoration. Your page structure matters. We place the right content in the right order so people quickly understand:
                </p>
                <ul className="space-y-4">
                  {['what you do', 'who it\'s for', 'why they should trust you', 'how to contact you now'].map(
                    (item, index) => (
                      <li key={index} className=" flex items-center gap-4">
                        <div className="number-badge w-8 h-8 bg-orange rounded-full border-[3px] border-black flex items-center justify-center flex-shrink-0 shadow-[2px_2px_0_#000]">
                          <span className="text-sm font-bold text-white">{index + 1}</span>
                        </div>
                        <span className="text-black font-bold text-lg">{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              {/* Right - Conversion Elements */}
              <div ref={elementsRef}>
                <p className="elements-label text-mono-label text-black/60 mb-5">
                  CONVERSION ELEMENTS:
                </p>
                <div className="flex flex-wrap gap-3">
                  {conversionElements.map((element, index) => (
                    <div
                      key={index}
                      className="conversion-badge group flex items-center gap-2 px-4 py-3 bg-white border-[3px] border-black rounded-xl shadow-[5px_5px_0_#000] hover:translate-y-[-3px] hover:shadow-[7px_7px_0_#000] transition-all duration-300 cursor-default"
                    >
                      <element.icon size={20} className="text-orange group-hover:scale-110 group-hover:rotate-12 transition-all duration-300" />
                      <span className="text-sm font-bold text-black">{element.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default Conversion;