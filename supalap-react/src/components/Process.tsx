import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const steps = [
    {
        title: 'Deep Discovery',
        description: 'Uncovering the core DNA of your brand through exhaustive research and competitive mapping.',
        phase: 'Phase 01'
    },
    {
        title: 'Neural Mapping',
        description: 'Generating architecture and user flows that optimize for both intuition and conversion.',
        phase: 'Phase 02'
    },
    {
        title: 'Visual Synthesis',
        description: 'Where Swiss precision meets digital fluidity. Crafting the aesthetic core of the project.',
        phase: 'Phase 03'
    },
    {
        title: 'Momentum Delivery',
        description: 'High-performance deployment and continuous evolution of the digital ecosystem.',
        phase: 'Phase 04'
    }
];

export default function Process() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start center', 'end center']
    });

    const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section ref={containerRef} id="process" className="section-padding bg-black text-white relative z-20 overflow-hidden">
            <div className="grid-12">
                <div className="col-span-12 md:col-start-7 md:col-span-6 mb-24">
                    <span className="text-mono block mb-4 opacity-50">HOW WE WORK</span>
                    <h2 className="text-5xl md:text-7xl font-bold tracking-tight">
                        A rigorous process <br />
                        <span className="text-gray-400">for radical results.</span>
                    </h2>
                </div>

                <div className="col-span-12 relative mt-12 md:mt-0">
                    {/* Progress Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gray-100 -translate-x-1/2 hidden md:block" />
                    <motion.div
                        style={{ scaleY, originY: 0 }}
                        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-black -translate-x-1/2 hidden md:block"
                    />

                    <div className="flex flex-col gap-32 relative">
                        {steps.map((step, i) => (
                            <div
                                key={i}
                                className={`flex flex-col md:flex-row items-center gap-8 md:gap-32 w-full ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                            >
                                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                    <span className="text-mono text-zinc-400 block mb-2">{step.phase}</span>
                                    <h3 className="text-3xl md:text-5xl font-bold mb-4">{step.title}</h3>
                                    <p className="text-lg text-zinc-500 max-w-md inline-block">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Mobile Center Dot (Visual) */}
                                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-black rounded-full -translate-x-1/2 md:block" />

                                <div className="hidden md:block w-1/2" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
