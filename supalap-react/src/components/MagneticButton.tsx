import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRef } from 'react';
import clsx from 'clsx';

interface MagneticButtonProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export default function MagneticButton({ children, className, onClick }: MagneticButtonProps) {
    const ref = useRef<HTMLButtonElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const xSpring = useSpring(x, springConfig);
    const ySpring = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        const { clientX, clientY } = e;
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        const { height, width, left, top } = ref.current!.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        x.set(middleX * 0.3); // Magnetic strength
        y.set(middleY * 0.3);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={ref}
            style={{ x: xSpring, y: ySpring }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            className={clsx(
                'relative px-8 py-4 border border-white rounded-full overflow-hidden group transition-colors duration-300',
                'hover:bg-white hover:text-black',
                'font-mono uppercase tracking-widest text-sm',
                className
            )}
        >
            <span className="relative z-10 mix-blend-difference group-hover:mix-blend-normal">
                {children}
            </span>
            {/* Liquid Mercury Effect Gradient */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-200 via-gray-100 to-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        </motion.button>
    );
}
