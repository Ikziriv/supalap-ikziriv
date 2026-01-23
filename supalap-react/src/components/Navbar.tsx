import { useState, useEffect } from 'react';
import clsx from 'clsx';
import MagneticButton from './MagneticButton';


export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const date = new Date();
    const timeString = date.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={clsx(
                "fixed top-0 left-0 w-full z-50 transition-all duration-500 py-6 px-[var(--grid-gutter)]",
                isScrolled ? "glass border-b py-4" : "bg-transparent py-8"
            )}
        >
            <div className="w-full flex justify-between items-center bg-transparent">
                {/* Logo / Brand Area */}
                <div className="flex items-center gap-4 mix-blend-difference text-white">
                    <span className="text-xl font-bold tracking-tighter">AGENCY®</span>
                    <span className="text-mono opacity-50 text-xs hidden md:block">EST. 2025</span>
                </div>

                {/* Metadata - purely aesthetic */}
                <div className="hidden lg:flex gap-12 text-mono text-xs opacity-70 mix-blend-difference text-white">
                    <span>40.7128° N, 74.0060° W</span>
                    <span>NYC / LND / TKY</span>
                    <span>{timeString} UTC</span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 md:gap-8">
                    <div className="hidden sm:flex items-center gap-8 mix-blend-difference text-white">
                        <a href="#work" className="text-sm uppercase tracking-widest hover:opacity-50 transition-opacity">Work</a>
                        <a href="#services" className="text-sm uppercase tracking-widest hover:opacity-50 transition-opacity">Services</a>
                    </div>

                    <MagneticButton className={clsx(
                        "transition-colors duration-300",
                        isScrolled ? "border-white text-white hover:bg-white hover:text-black" : "border-white text-white hover:bg-white hover:text-black"
                    )}>
                        Let's Talk
                    </MagneticButton>
                </div>
            </div>
        </nav>
    );
}
