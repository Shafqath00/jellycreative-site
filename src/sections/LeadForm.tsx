import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, Loader2, CheckCircle } from 'lucide-react';
import AbstractBackground from '../components/AbstractBackground';
import axios from 'axios';

gsap.registerPlugin(ScrollTrigger);

const LeadForm = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        service: '',
        budget: '',
        name: '',
        email: '',
        details: '',
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                contentRef.current?.querySelectorAll('.animate-item') || [],
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.1,
                    duration: 0.8,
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

    const services = ['Website', 'SaaS', 'Dashboard', 'Branding', 'Automation', 'SEO & CRO'];
    const budgets = ['£1k–5k', '£5k–10k', '£10k–20k', '£20k–50k', '£50k+'];

    const handleSubmit = async () => {
        if (!formData.name || !formData.email) {
            alert('Please fill in your name and email.');
            return;
        }

        setLoading(true);

        const payload = {
            name: formData.name,
            email: formData.email,
            service: formData.service || 'Not specified',
            budget: formData.budget || 'Not specified',
            projectDetails: formData.details,
        };

        try {
            await axios.post('https://api-wk5glfdx6q-uc.a.run.app/', payload, {
                headers: { 'x-api-key': '06c9eb4dcbb2a88061c078c45df5b71b' },
            });
            setSuccess(true);
            setFormData({ service: '', budget: '', name: '', email: '', details: '' });
            setTimeout(() => setSuccess(false), 5000);
        } catch (error) {
            console.error('Submission error:', error);
            alert('Failed to send request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section ref={sectionRef} id="contact" className="relative ">
            <AbstractBackground variant="orange" pattern="dots" className="min-h-screen">
                <div className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 lg:px-10 py-10">
                    {/* Decorative elements */}
                    <div className="absolute left-[5%] top-[10%] text-7xl text-white/20 rotate-12">✦</div>
                    <div className="absolute right-[8%] bottom-[15%] text-6xl text-black/10 -rotate-12">★</div>
                    <div className="absolute right-[15%] top-[20%] text-5xl text-yellow/30 rotate-6">✧</div>

                    <div ref={contentRef} className="max-w-4xl mx-auto w-full">
                        {/* Headline */}
                        <div className="animate-item text-center mb-10 lg:mb-14">
                            <div className="flex items-center justify-center gap-3 mb-4 flex-wrap">
                                <span className="headline-section text-white">TELL US WHAT YOU</span>
                                <span className="headline-section px-5 py-2 bg-yellow text-black border-[4px] border-black rounded-full shadow-[5px_5px_0_#000]">
                                    WANT TO BUILD
                                </span>
                            </div>
                            <p className="text-white/80 text-lg max-w-xl mx-auto">
                                Fill out the form below and we'll get back to you within 24 hours
                            </p>
                        </div>

                        {/* Form Card */}
                        <div className="animate-item bg-white rounded-[28px] border-[4px] border-black p-6 lg:p-10 shadow-[10px_10px_0_#000]">
                            {/* Service Selection */}
                            <div className="mb-10">
                                <p className="text-mono-label text-black/60 mb-4">SERVICE</p>
                                <div className="flex flex-wrap gap-3">
                                    {services.map((item, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setFormData({ ...formData, service: item })}
                                            className={`px-5 py-3 rounded-full border-[3px] border-black font-bold text-sm transition-all ${formData.service === item
                                                    ? 'bg-orange text-white shadow-[4px_4px_0_#000] translate-y-[-2px]'
                                                    : 'bg-white text-black hover:bg-yellow hover:shadow-[4px_4px_0_#000] hover:translate-y-[-2px]'
                                                }`}
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Budget Selection */}
                            <div className="mb-10">
                                <p className="text-mono-label text-black/60 mb-4">BUDGET</p>
                                <div className="flex flex-wrap gap-3">
                                    {budgets.map((item, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setFormData({ ...formData, budget: item })}
                                            className={`px-5 py-3 rounded-full border-[3px] border-black font-bold text-sm transition-all ${formData.budget === item
                                                    ? 'bg-orange text-white shadow-[4px_4px_0_#000] translate-y-[-2px]'
                                                    : 'bg-white text-black hover:bg-yellow hover:shadow-[4px_4px_0_#000] hover:translate-y-[-2px]'
                                                }`}
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Input Fields */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="text-mono-label text-black/60 mb-2 block">NAME *</label>
                                    <input
                                        type="text"
                                        placeholder="Your name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-5 py-4 bg-cream border-[3px] border-black rounded-xl text-black placeholder-black/40 focus:outline-none shadow-[4px_4px_0_#000] focus:translate-y-[-2px] transition-all font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="text-mono-label text-black/60 mb-2 block">EMAIL *</label>
                                    <input
                                        type="email"
                                        placeholder="Your email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-5 py-4 bg-cream border-[3px] border-black rounded-xl text-black placeholder-black/40 focus:outline-none shadow-[4px_4px_0_#000] focus:translate-y-[-2px] transition-all font-medium"
                                    />
                                </div>
                            </div>

                            <div className="mb-8">
                                <label className="text-mono-label text-black/60 mb-2 block">PROJECT DETAILS (OPTIONAL)</label>
                                <textarea
                                    placeholder="Tell us about your project..."
                                    value={formData.details}
                                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                                    rows={4}
                                    className="w-full px-5 py-4 bg-cream border-[3px] border-black rounded-xl text-black placeholder-black/40 focus:outline-none shadow-[4px_4px_0_#000] focus:translate-y-[-2px] transition-all font-medium resize-none"
                                />
                            </div>

                            {/* Submit Button */}
                            <button
                                onClick={handleSubmit}
                                disabled={loading || success}
                                className={`w-full md:w-auto px-10 py-5 rounded-full border-[4px] border-black font-display font-bold text-lg uppercase transition-all disabled:opacity-70 disabled:cursor-not-allowed ${success
                                        ? 'bg-green-500 text-white shadow-[6px_6px_0_#000]'
                                        : 'bg-yellow text-black shadow-[6px_6px_0_#000] hover:shadow-[10px_10px_0_#000] hover:translate-y-[-3px]'
                                    }`}
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-3">
                                        Sending...
                                        <Loader2 className="animate-spin w-5 h-5" />
                                    </span>
                                ) : success ? (
                                    <span className="flex items-center justify-center gap-3">
                                        Request Sent!
                                        <CheckCircle className="w-5 h-5" />
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-3">
                                        Send Request
                                        <Send className="w-5 h-5" />
                                    </span>
                                )}
                            </button>
                        </div>

                        {/* Decorative stickers */}
                        <div className="animate-item relative mt-8 flex justify-center items-center gap-6">
                            <div className="sticker bg-yellow text-black w-20 h-20 text-xs rotate-6">
                                24H
                                <span className="text-[8px] block">RESPONSE</span>
                            </div>
                            <div className="sticker bg-white text-black w-16 h-16 text-xs -rotate-6">
                                FREE
                                <span className="text-[8px] block">QUOTE</span>
                            </div>
                            <div className="sticker bg-black border-white text-white w-12 h-12 text-xs rotate-12">
                                NO
                                <span className="text-[8px] block">SPAM</span>
                            </div>
                        </div>
                    </div>
                </div>
            </AbstractBackground>
        </section>
    );
};

export default LeadForm;
