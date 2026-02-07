import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MessageCircle, MapPin, Linkedin, Instagram, Twitter } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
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

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Work', id: 'work' },
    { label: 'FAQs', id: 'faq' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <footer ref={sectionRef} id="contact" className="relative">
      <AbstractBackground variant="black" pattern="none" className="py-16 lg:py-20">
        <div ref={contentRef} className="px-6 lg:px-10">
          {/* Orange glow effects */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-orange/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-yellow/15 rounded-full blur-3xl" />
          
          <div className="max-w-6xl mx-auto relative">
            {/* Top Section */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 mb-12">
              {/* Logo & Tagline */}
              <div>
                <h3 className="font-display font-extrabold text-3xl lg:text-4xl text-white mb-2">
                  Jelly <span className="text-yellow">Creatives</span>
                </h3>
                <p className="text-white/60 font-body">
                  Design that sticks. Websites that convert.
                </p>
              </div>

              {/* Navigation */}
              <nav className="flex flex-wrap gap-6">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-white/70 hover:text-yellow transition-colors font-bold text-sm uppercase tracking-wide"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Divider */}
            <div className="w-full h-[2px] bg-white/20 mb-12" />

            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow rounded-xl border-[3px] border-black flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_#fff]">
                  <Mail size={20} className="text-black" />
                </div>
                <div>
                  <p className="text-mono-label text-white/50 mb-1">EMAIL</p>
                  <a
                    href="mailto:hello@jellycreatives.co"
                    className="text-white hover:text-yellow transition-colors font-bold"
                  >
                    hello@jellycreatives.co
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange rounded-xl border-[3px] border-black flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_#fff]">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-mono-label text-white/50 mb-1">WHATSAPP</p>
                  <a
                    href="https://wa.me/440000000000"
                    className="text-white hover:text-yellow transition-colors font-bold"
                  >
                    +44 0000 000000
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow rounded-xl border-[3px] border-black flex items-center justify-center flex-shrink-0 shadow-[3px_3px_0_#fff]">
                  <MapPin size={20} className="text-black" />
                </div>
                <div>
                  <p className="text-mono-label text-white/50 mb-1">LOCATION</p>
                  <p className="text-white font-bold">UK (Remote)</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center gap-4 mb-12">
              {[
                { icon: Linkedin, href: '#' },
                { icon: Instagram, href: '#' },
                { icon: Twitter, href: '#' },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 bg-white/10 hover:bg-yellow rounded-xl border-[3px] border-white/20 flex items-center justify-center transition-all hover:translate-y-[-3px] hover:border-black group"
                >
                  <social.icon size={20} className="text-white group-hover:text-black transition-colors" />
                </a>
              ))}
            </div>

            {/* Bottom Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
              <p className="text-white/40 text-sm">
                © {new Date().getFullYear()} Jelly Creatives. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </AbstractBackground>
    </footer>
  );
};

export default Footer;
