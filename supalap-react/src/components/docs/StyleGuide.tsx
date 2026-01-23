import { motion } from 'framer-motion';

import MagneticButton from '../MagneticButton';

/**
 * StyleGuide Component
 * 
 * A living documentation of the SupalapCreative design system.
 * This component visualizes the core design tokens: Typography, Colors, Grid, and UI Components.
 */
export default function StyleGuide() {
    // Animation variants for staggered entrance
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const sectionVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }
        }
    };

    return (
        <motion.div
            className="min-h-screen w-full bg-black text-white py-24 px-[var(--grid-gutter)]"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            <div className="max-w-[1440px] mx-auto">
                {/* Header */}
                <motion.header variants={sectionVariants} className="mb-24 border-b border-white/10 pt-16 pb-8">
                    <h1 className="text-6xl md:text-8xl font-bold tracking-tighter pt-8 mb-4">Design System</h1>
                    <div className="flex justify-between items-end">
                        <p className="text-xl text-zinc-400 max-w-2xl">
                            The visual language of SupalapCreative. Defined by Swiss precision, fluid aesthetics, and raw materials.
                        </p>
                        <span className="text-mono text-xs opacity-50">V 1.0.0</span>
                    </div>
                </motion.header>

                {/* Section 1: Typography */}
                <motion.section variants={sectionVariants} className="mb-32 grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="col-span-12 md:col-span-3">
                        <h2 className="text-mono text-sm border-b border-white/20 pb-2 mb-4">01. Typography</h2>
                    </div>
                    <div className="col-span-12 md:col-span-9 space-y-16">
                        {/* Hero Text */}
                        <div className="space-y-4">
                            <span className="text-mono text-xs text-zinc-500 block">Class: .text-hero</span>
                            <div className="p-8 bg-zinc-900 border border-zinc-800 overflow-hidden">
                                <h1 className="text-hero leading-[0.8] text-white">Agitation</h1>
                            </div>
                        </div>

                        {/* Headings */}
                        <div className="space-y-4">
                            <span className="text-mono text-xs text-zinc-500 block">Headings (Inter Variable)</span>
                            <div className="space-y-8">
                                <div>
                                    <h2 className="text-6xl font-bold tracking-tight">H1 Headline</h2>
                                    <p className="text-mono text-xs mt-2 text-zinc-400">64px / Bold / Tracking -0.02em</p>
                                </div>
                                <div>
                                    <h3 className="text-4xl font-medium">H2 Subheadline</h3>
                                    <p className="text-mono text-xs mt-2 text-zinc-400">36px / Medium</p>
                                </div>
                            </div>
                        </div>

                        {/* Mono / Metadata */}
                        <div className="space-y-4">
                            <span className="text-mono text-xs text-zinc-500 block">Class: .text-mono</span>
                            <p className="text-mono text-zinc-300">INITIALIZING PHYSICS ENGINE...</p>
                        </div>
                    </div>
                </motion.section>

                {/* Section 2: Colors & Materials */}
                <motion.section variants={sectionVariants} className="mb-32 grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="col-span-12 md:col-span-3">
                        <h2 className="text-mono text-sm border-b border-white/20 pb-2 mb-4">02. Colors & Materials</h2>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {/* Mercury Gradient */}
                            <div className="aspect-square relative group">
                                <div className="absolute inset-0 bg-[var(--color-mercury)] rounded-lg shadow-inner border border-white/5" />
                                <div className="absolute bottom-4 left-4 text-white text-xs text-mono mix-blend-difference">
                                    MERCURY
                                    <br />
                                    --color-mercury
                                </div>
                            </div>

                            {/* Solid Black */}
                            <div className="aspect-square relative">
                                <div className="absolute inset-0 bg-black rounded-lg border border-white/10" />
                                <div className="absolute bottom-4 left-4 text-white text-xs text-mono">
                                    ONYX
                                    <br />
                                    #000000
                                </div>
                            </div>

                            {/* Solid White */}
                            <div className="aspect-square relative border border-zinc-800 rounded-lg">
                                <div className="absolute inset-0 bg-white rounded-lg" />
                                <div className="absolute bottom-4 left-4 text-black text-xs text-mono">
                                    VOID WHITE
                                    <br />
                                    #FFFFFF
                                </div>
                            </div>

                            {/* Glass */}
                            <div className="aspect-square relative bg-zinc-900 rounded-lg overflow-hidden flex items-center justify-center border border-white/5">
                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                                <div className="w-1/2 h-1/2 glass rounded-xl flex items-center justify-center backdrop-blur-md border border-white/10">
                                    <span className="text-white text-xs text-mono">GLASS</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Section 3: Interactive Components */}
                <motion.section variants={sectionVariants} className="mb-32 grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="col-span-12 md:col-span-3">
                        <h2 className="text-mono text-sm border-b border-white/20 pb-2 mb-4">03. Interface</h2>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <div className="bg-zinc-900/50 border border-white/5 p-12 rounded-xl text-white flex flex-col md:flex-row gap-12 items-center justify-center relative overflow-hidden">
                            {/* Background decoration */}
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)] pointer-events-none" />

                            <div className="text-center space-y-4">
                                <span className="text-mono text-xs opacity-50 block">MAGNETIC BUTTON</span>
                                <MagneticButton onClick={() => console.log('Button Clicked')}>
                                    Get In Touch
                                </MagneticButton>
                            </div>

                            <div className="text-center space-y-4">
                                <span className="text-mono text-xs opacity-50 block">OUTLINE VARIANT</span>
                                <MagneticButton className="border-zinc-700 hover:bg-zinc-800 text-white">
                                    View Projects
                                </MagneticButton>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Section 4: Grid System */}
                <motion.section variants={sectionVariants} className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    <div className="col-span-12 md:col-span-3">
                        <h2 className="text-mono text-sm border-b border-white/20 pb-2 mb-4">04. Layout Grid</h2>
                    </div>
                    <div className="col-span-12 md:col-span-9">
                        <div className="bg-zinc-900 p-4 rounded-lg border border-zinc-800">
                            <span className="text-mono text-xs text-zinc-500 block mb-4">.grid-12 (Responsive)</span>
                            <div className="grid-12 bg-zinc-800 h-40 relative border border-white/5">
                                {Array.from({ length: 12 }).map((_, i) => (
                                    <div key={i} className="bg-red-500/10 h-full border-x border-red-500/20 flex items-center justify-center">
                                        <span className="text-[10px] text-red-500 font-mono hidden md:block">{i + 1}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.section>
            </div>
        </motion.div>
    );
}
