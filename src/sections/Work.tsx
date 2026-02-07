import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const starRef1 = useRef<HTMLDivElement>(null);
  const starRef2 = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating stars animation
      gsap.to(starRef1.current, {
        y: -20,
        x: 10,
        rotation: 25,
        duration: 3.3,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });

      gsap.to(starRef2.current, {
        y: 18,
        x: -12,
        rotation: -20,
        duration: 2.8,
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

      // Work cards staggered entrance
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.work-card');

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
            duration: 0.7,
            stagger: 0.12,
            ease: 'back.out(1.3)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
          }
        );

        // Type badges pop in after cards
        const typeBadges = cardsRef.current.querySelectorAll('.type-badge');
        gsap.fromTo(
          typeBadges,
          {
            scale: 0,
            opacity: 0,
          },
          {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            stagger: 0.12,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top bottom',
              toggleActions: 'play none',
            },
            delay: 0.4,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      image: '/images/sites/web_site.png',
      industry: 'Plumbing',
      outcome: 'more quote requests',
      type: 'Business Website',
    },
    {
      image: '/images/sites/saas.png',
      industry: 'Restaurant',
      outcome: 'more bookings',
      type: 'Landing Page',
    },
    {
      image: '/images/sites/dashboard.png',
      industry: 'Healthcare',
      outcome: 'more appointments',
      type: 'Business Website',
    },
    {
      image: '/images/sites/ecom.png',
      industry: 'Coaching',
      outcome: 'more enquiries',
      type: 'Landing Page',
    },
    {
      image: '/images/sites/ecom2.png',
      industry: 'Real Estate',
      outcome: 'more leads',
      type: 'Business Website',
    },
    {
      image: '/images/sites/saas.png',
      industry: 'SaaS Startup',
      outcome: 'more signups',
      type: 'Landing Page',
    },
  ];

  return (
    <section ref={sectionRef} id="work" className="relative z-[10]">
      <AbstractBackground variant="orange" pattern="circles" className="">
        <div className="relative px-6 lg:px-10 py-16 lg:py-20 max-w-6xl mx-auto min-h-screen flex flex-col justify-center">
          {/* Decorative elements with animation */}
          <div
            ref={starRef1}
            className="absolute left-[5%] top-[8%] text-5xl lg:text-7xl text-yellow/40 rotate-12 will-change-transform"
          >
            ✦
          </div>
          <div
            ref={starRef2}
            className="absolute right-[8%] bottom-[5%] text-4xl lg:text-6xl text-white/20 -rotate-12 will-change-transform"
          >
            ★
          </div>

          {/* Headline */}
          <div ref={headlineRef} className="text-center mb-12 lg:mb-16">
            <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
              <span className="headline-text headline-section text-white drop-shadow-lg">RECENT</span>
              <span className="headline-badge headline-section px-5 py-2 bg-yellow text-black border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                BUILDS
              </span>
            </div>
            <p className="subtext text-white/80 mt-4 max-w-lg mx-auto font-body text-base lg:text-lg">
              Clean, modern, business-first websites that get results.
            </p>
          </div>

          {/* Work Grid */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="work-card group cursor-pointer"
              >
                <div className="card bg-white overflow-hidden hover:translate-y-[-8px] hover:shadow-[16px_16px_0_#000] transition-all duration-300">
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <img
                      src={project.image}
                      alt={`${project.industry} website`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      style={{ imageRendering: 'crisp-edges' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* View Button */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                      <div className="flex items-center gap-2 px-4 py-2 bg-yellow border-[3px] border-black rounded-full shadow-[3px_3px_0_#000]">
                        <span className="text-sm font-bold text-black">View</span>
                        <ArrowUpRight size={16} className="text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3 flex-wrap">
                      <span className="text-mono-label text-orange">
                        {project.industry}
                      </span>
                      <span className="text-black/40">—</span>
                      <span className="text-mono-label text-black/60">
                        {project.outcome}
                      </span>
                    </div>
                    <span className="type-badge inline-block px-3 py-1 bg-yellow/30 border-[2px] border-black/20 rounded-full text-xs font-bold text-black">
                      {project.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default Work;