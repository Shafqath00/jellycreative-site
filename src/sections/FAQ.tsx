import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const FAQ = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.querySelectorAll('.animate-item') || [],
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.6,
          ease: 'power2.out',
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

  const faqs = [
    {
      question: 'What do you need from me to start?',
      answer:
        'Logo + services + any images/text you have. If you don\'t have copy, we\'ll help structure and polish it.',
    },
    {
      question: 'Can you make it look premium even if my business is small?',
      answer:
        'Yes — clarity, layout, spacing, and trust elements do most of the heavy lifting.',
    },
    {
      question: 'Will my website work on mobile properly?',
      answer: 'Yes. Mobile-first is non-negotiable.',
    },
    {
      question: 'Can you connect my domain and emails?',
      answer:
        'Yes — we\'ll guide you through domain connection and make sure your contact routes work properly.',
    },
    {
      question: 'Can I edit the website later?',
      answer:
        'Yes. We can build it so it\'s easy to update, and we can also handle updates for you.',
    },
    {
      question: 'Do I own my website?',
      answer: 'Yes — it\'s your business asset.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={sectionRef} id="faq" className="relative">
      <AbstractBackground variant="orange" pattern="zigzag" className="py-10 ">
        <div className="px-6 lg:px-10 max-w-3xl mx-auto">
          {/* Decorative elements */}
          <div className="absolute left-[5%] top-[8%] text-7xl text-yellow/40 rotate-12">✦</div>
          <div className="absolute right-[8%] bottom-[5%] text-6xl text-white/20 -rotate-12">★</div>
          
          {/* Headline */}
          <div className="animate-item text-center mb-10 lg:mb-14">
            <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
              <span className="headline-section text-white drop-shadow-lg">FREQUENTLY</span>
              <span className="headline-section px-5 py-2 bg-yellow text-black border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                ASKED
              </span>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="animate-item bg-white border-[4px] border-black rounded-2xl overflow-hidden shadow-[6px_6px_0_#000] hover:shadow-[8px_8px_0_#000] transition-shadow"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
                >
                  <span className="font-display font-bold text-base lg:text-lg text-black pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`w-10 h-10 flex-shrink-0 flex items-center justify-center rounded-xl border-[3px] border-black transition-all duration-300 ${
                      openIndex === index ? 'bg-orange rotate-0' : 'bg-yellow rotate-0'
                    }`}
                  >
                    {openIndex === index ? (
                      <Minus size={18} className="text-white" />
                    ) : (
                      <Plus size={18} className="text-black" />
                    )}
                  </div>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? 'max-h-40' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 lg:px-6 pb-5 lg:pb-6 pt-0">
                    <p className="text-black/70 leading-relaxed">{faq.answer}</p>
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

export default FAQ;
