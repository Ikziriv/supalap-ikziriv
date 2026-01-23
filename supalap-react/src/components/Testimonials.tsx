import { motion } from 'framer-motion';

const testimonials = [
    {
        quote: "They didn't just build a website, they built a engine for our growth.",
        author: "CEO, TechNova",
        role: "Series B Startup"
    },
    {
        quote: "The fluid aesthetics set us apart in a crowded marketplace. Pure Swiss precision.",
        author: "Design Lead, Arthro",
        role: "Global Fintech"
    },
    {
        quote: "Radical transparency and momentum delivery. The best agency experience yet.",
        author: "Founder, Zenith",
        role: "AI Labs"
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-zinc-950 text-white overflow-hidden relative z-20">
            <div className="mb-24 px-[var(--grid-gutter)]">
                <span className="text-mono opacity-50 block mb-4">CLIENT VOICES</span>
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl">
                    Trusted by builders of the <span className="text-zinc-600 italic">new internet.</span>
                </h2>
            </div>

            <div className="flex flex-col gap-16">
                {/* Horizontal Marquee 01 */}
                <div className="flex whitespace-nowrap overflow-hidden">
                    <motion.div
                        initial={{ x: 0 }}
                        animate={{ x: '-50%' }}
                        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                        className="flex gap-16 items-center px-8"
                    >
                        {[...testimonials, ...testimonials].map((t, i) => (
                            <div key={i} className="flex-shrink-0 flex flex-col gap-4">
                                <p className="text-5xl md:text-8xl font-black tracking-tighter uppercase mix-blend-difference">
                                    "{t.quote}"
                                </p>
                                <div className="flex items-center gap-4 text-mono opacity-50">
                                    <span>— {t.author}</span>
                                    <span className="w-8 h-[1px] bg-white opacity-20" />
                                    <span>{t.role}</span>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Horizontal Marquee 02 (Reverse) */}
                <div className="flex whitespace-nowrap overflow-hidden opacity-30">
                    <motion.div
                        initial={{ x: '-50%' }}
                        animate={{ x: 0 }}
                        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                        className="flex gap-16 items-center px-8"
                    >
                        {[...testimonials, ...testimonials].reverse().map((t, i) => (
                            <div key={i} className="flex-shrink-0 flex flex-col gap-4">
                                <p className="text-5xl md:text-8xl font-black tracking-tighter uppercase outline-text text-transparent border-white">
                                    {t.author.split(',')[1] || t.author} // {t.role}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            <style>{`
                .outline-text {
                    -webkit-text-stroke: 1px rgba(255,255,255,0.3);
                }
            `}</style>
        </section>
    );
}
