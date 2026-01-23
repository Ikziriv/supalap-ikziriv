import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                // Randomish increment for "loading" feel
                const increment = Math.floor(Math.random() * 10) + 1;
                return Math.min(prev + increment, 100);
            });
        }, 150);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (progress === 100) {
            // Slight delay before finishing to let the user see 100%
            const timeout = setTimeout(() => {
                onComplete();
            }, 800);
            return () => clearTimeout(timeout);
        }
    }, [progress, onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
            className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center text-white cursor-none"
        >
            <div className="w-full max-w-md px-8">
                {/* Swiss-style minimalist percentage */}
                <div className="flex justify-between items-end mb-4 font-mono text-sm mix-blend-difference">
                    <span>AGENCY®</span>
                    <span>INITIALIZING SYSTEM...</span>
                    <span>{progress.toString().padStart(3, '0')}%</span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-[1px] bg-gray-900 relative overflow-hidden">
                    <motion.div
                        className="absolute top-0 left-0 h-full bg-white"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.2, ease: "linear" }}
                    />
                </div>
            </div>
        </motion.div>
    );
}
