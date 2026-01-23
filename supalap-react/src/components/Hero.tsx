import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const charVariants = {
    hidden: { y: '110%' },
    visible: {
        y: '0%',
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
};

// Helper to split text into characters
const SplitText = ({ text, className }: { text: string, className?: string }) => (
    <span className={`inline-block whitespace-nowrap overflow-hidden ${className}`}>
        {text.split('').map((char, i) => (
            <motion.span
                key={i}
                variants={charVariants}
                className="inline-block"
            >
                {char === ' ' ? '\u00A0' : char}
            </motion.span>
        ))}
    </span>
);

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring physics for the parallax
    const springConfig = { damping: 25, stiffness: 150 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Map mouse position to movement (Parallax strength)
    // Headline moves opposite to mouse slightly (-20px to 20px)
    const x = useTransform(springX, [-0.5, 0.5], [-30, 30]);
    const y = useTransform(springY, [-0.5, 0.5], [-30, 30]);

    const handleMouseMove = (e: React.MouseEvent) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        // Normalize -0.5 to 0.5
        mouseX.set((clientX / innerWidth) - 0.5);
        mouseY.set((clientY / innerHeight) - 0.5);
    };

    // Animation Variants
    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.2
            }
        }
    };



    return (
        <section
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="min-h-screen w-full flex flex-col justify-center pt-32 pb-12 px-[var(--grid-gutter)] relative overflow-hidden"
        >
            {/* Background Liquid Mercury Gradient Orb (Subtle) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-[radial-gradient(circle,_var(--color-mercury),_transparent_70%)] opacity-30 blur-[100px] pointer-events-none" />

            <div className="w-full relative z-10 pointer-events-none">
                <div className="grid-12">
                    {/* Main Headline */}
                    <motion.div
                        className="col-span-12"
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                    >
                        <h1 className="text-hero leading-none flex flex-col gap-0 tracking-[-0.05em] uppercase font-bold mix-blend-exclusion text-white">
                            <div className="overflow-hidden">
                                <SplitText text="We Build" />
                            </div>
                            <div className="ml-[10vw] -mt-[3vw]">
                                {/* Magnetic Parallax Wrapper */}
                                <motion.div style={{ x, y }} className="inline-block relative">
                                    <div className="overflow-hidden">
                                        <SplitText text="SupalapCreative" className="text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-300 to-gray-500" />
                                    </div>
                                </motion.div>
                            </div>
                        </h1>
                    </motion.div>

                    {/* Subtext / Description */}
                    <div className="col-span-12 md:col-start-8 md:col-span-5 mt-16 pointer-events-auto">
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                            className="text-xl md:text-2xl leading-relaxed text-zinc-400 font-light mix-blend-difference"
                        >
                            Transforming digital presence through <span className="text-white">Swiss precision</span> and fluid aesthetics. We are the architects of the new internet.
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Bottom Metadata */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-12 left-0 w-full px-[var(--grid-gutter)] flex justify-between items-end text-mono text-xs mix-blend-difference text-white"
            >
                <div>
                    SCROLL TO EXPLORE
                </div>
                <div className="text-right">
                    (C) 2025
                </div>
            </motion.div>
        </section>
    );
}
