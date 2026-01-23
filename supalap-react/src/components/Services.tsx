import { motion } from 'framer-motion';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect } from 'react';

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        id: '01',
        title: 'Digital Architecture',
        description: 'We design and build robust digital ecosystems that scale with your ambitions.',
        tags: ['UX/UI', 'Fullstack', 'Arch']
    },
    {
        id: '02',
        title: 'Fluid Experience',
        description: 'Interactive interfaces that feel alive and respond to human intuition.',
        tags: ['Motion', 'WebGL', 'Creative']
    },
    {
        id: '03',
        title: 'Brand Momentum',
        description: 'Accelerating your market presence through strategic visual narratives.',
        tags: ['Strategy', 'Identity', 'Motion']
    },
    {
        id: '04',
        title: 'Neural Systems',
        description: 'Integrating next-gen AI capabilities into your existing workflow.',
        tags: ['AI/ML', 'Automation', 'Bots']
    }
];

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!sectionRef.current) return;

        const cards = sectionRef.current.querySelectorAll('.service-card');

        cards.forEach((card) => {
            gsap.fromTo(card,
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 90%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });
    }, []);

    return (
        <section ref={sectionRef} id="services" className="section-padding bg-black text-white relative z-20 overflow-hidden">
            <div className="grid-12">
                <div className="col-span-12 md:col-span-6 mb-24">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 0.5 }}
                        className="text-mono block mb-4"
                    >
                        OUR EXPERTISE
                    </motion.span>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                        We define the <br />
                        <span className="text-gray-500">Next Standard.</span>
                    </h2>
                </div>

                <div className="col-span-12 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-px bg-gray-900/50">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="service-card group relative bg-black p-8 md:p-16 border border-gray-900 transition-colors hover:bg-zinc-950 flex flex-col justify-between min-h-[400px]"
                        >
                            <div>
                                <span className="text-mono text-zinc-700 group-hover:text-white transition-colors">
                                    {service.id}
                                </span>
                                <h3 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
                                    {service.title}
                                </h3>
                                <p className="text-lg text-zinc-500 max-w-sm leading-relaxed">
                                    {service.description}
                                </p>
                            </div>

                            <div className="flex gap-2 flex-wrap mt-12">
                                {service.tags.map(tag => (
                                    <span key={tag} className="px-3 py-1 border border-zinc-800 rounded-full text-[10px] text-mono text-zinc-500 uppercase">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Hover Reveal Indicator */}
                            <div className="absolute top-8 right-8 w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-45">
                                    <path d="M1 1H14V14" stroke="currentColor" strokeWidth="2" />
                                </svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
