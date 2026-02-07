import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const FinalCTA = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { y: 100, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          delay: 0.2,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            toggleActions: 'play none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} className="relative">
      <AbstractBackground variant="yellow" pattern="lines" className="">
        <div className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 lg:px-10 py-10">
          {/* Decorative elements */}
          <div className="absolute left-[8%] top-[15%] text-7xl text-orange/30 rotate-12">✦</div>
          <div className="absolute right-[6%] bottom-[12%] text-6xl text-black/10 -rotate-12">★</div>

          <div ref={cardRef} className="w-full max-w-4xl mx-auto">
            {/* Main CTA Card */}
            <div className="bg-black rounded-[34px] border-[4px] border-black p-8 lg:p-14 shadow-[12px_12px_0_#fe4d23] relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-6 right-6 w-20 h-20 bg-yellow rounded-2xl border-[3px] border-white/20 flex items-center justify-center rotate-12">
                <span className="text-3xl">🚀</span>
              </div>
              <div className="absolute bottom-6 left-6 w-14 h-14 bg-orange rounded-xl border-[3px] border-white/20 flex items-center justify-center -rotate-6">
                <span className="text-xl">✨</span>
              </div>

              {/* Floating shapes */}
              <div className="absolute top-1/2 left-[10%] w-8 h-8 bg-yellow/30 rounded-full blur-sm" />
              <div className="absolute bottom-1/3 right-[15%] w-6 h-6 bg-orange/40 rounded-full blur-sm" />

              {/* Content */}
              <div className="relative z-10 text-center">
                <h2 className="font-display font-extrabold text-3xl lg:text-5xl text-white mb-4 uppercase leading-tight">
                  Let&apos;s get your business looking serious online
                </h2>
                <p className="text-white/70 text-base lg:text-lg max-w-xl mx-auto mb-8">
                  If you want a clean website that builds trust and brings enquiries, we&apos;ll make it happen — quickly, smoothly, and without the agency fuss.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={scrollToContact}
                    className="pill bg-yellow text-black border-white/20 text-base px-8 py-4 shadow-[6px_6px_0_#fff] hover:shadow-[10px_10px_0_#fff] hover:translate-y-[-3px] transition-all group"
                  >
                    Book a quick call
                    <ArrowRight size={18} className="ml-2 inline-block group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={scrollToContact}
                    className="pill bg-transparent text-white border-[3px] border-white/30 hover:bg-white/10 hover:translate-y-[-3px] transition-all text-base px-8 py-4"
                  >
                    <MessageCircle size={18} className="mr-2 inline-block" />
                    Message us
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AbstractBackground>
    </section>
  );
};

export default FinalCTA;
