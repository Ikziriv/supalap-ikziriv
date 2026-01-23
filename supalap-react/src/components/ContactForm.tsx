import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';


export default function ContactForm() {
    const [inputValue, setInputValue] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const spansRef = useRef<HTMLDivElement>(null);
    const successRef = useRef<HTMLHeadingElement>(null);

    // LIQUID TYPING EFFECT
    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        const isAdding = val.length > inputValue.length;
        setInputValue(val);

        if (isAdding && spansRef.current) {
            // Animate only the new last character
            // We rely on React rendering the new span, then we animate it
            setTimeout(() => {
                const spans = spansRef.current?.children;
                if (spans && spans.length > 0) {
                    const lastSpan = spans[spans.length - 1];
                    gsap.fromTo(lastSpan,
                        { y: 20, opacity: 0, filter: 'blur(10px)' },
                        { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'back.out(1.7)' }
                    );
                }
            }, 10);
        }
    };

    // SUBMIT MELT EFFECT
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!containerRef.current) return;

        // Animate Container to Melt
        gsap.to(containerRef.current, {
            filter: 'url(#goo) blur(10px)', // Gooey filter trigger
            y: 100,
            opacity: 0,
            scaleY: 2, // Stretch down
            duration: 1.5,
            ease: 'power4.in',
            onComplete: () => {
                setIsSubmitted(true);
            }
        });
    };

    // SUCCESS BREATHING EFFECT
    useEffect(() => {
        if (isSubmitted && successRef.current) {
            gsap.fromTo(successRef.current,
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 1, ease: 'elastic.out' }
            );

            // Breathing Weight loop
            gsap.to(successRef.current, {
                fontWeight: 900,
                duration: 2,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut'
            });
        }
    }, [isSubmitted]);

    return (
        <section className="min-h-screen w-full flex items-center justify-center relative z-20 mix-blend-difference text-white py-32">

            {/* SVG Filter for Melt Effect (Hidden) */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <defs>
                    <filter id="goo">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
                        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
                    </filter>
                </defs>
            </svg>

            {!isSubmitted ? (
                <div ref={containerRef} className="w-full max-w-2xl px-8">
                    <h2 className="text-6xl mb-12 font-bold tracking-tighter">Let's Talk.</h2>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-12">
                        <div className="relative group">
                            {/* Hidden Real Input */}
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={handleInput}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-text z-10"
                                autoFocus
                            />

                            {/* Visual Mirror */}
                            <div
                                ref={spansRef}
                                className="text-4xl md:text-5xl font-light border-b-2 border-white/20 pb-4 min-h-[4rem] flex flex-wrap"
                            >
                                {inputValue.split('').map((char, i) => (
                                    <span key={i} className="inline-block whitespace-pre">
                                        {char}
                                    </span>
                                ))}
                                {/* Cursor Caret */}
                                <span className="w-[2px] h-[40px] bg-white animate-pulse ml-1 inline-block align-middle" />
                            </div>
                            <label className="absolute top-full left-0 mt-2 text-sm font-mono opacity-50">TYPE YOUR MESSAGE</label>
                        </div>

                        <button
                            type="submit"
                            className="self-start px-8 py-4 border border-white rounded-full text-lg hover:bg-white hover:text-black transition-colors duration-300"
                        >
                            SEND MESSAGE
                        </button>
                    </form>
                </div>
            ) : (
                <div className="text-center">
                    <h2
                        ref={successRef}
                        className="text-8xl md:text-9xl font-thin tracking-tighter"
                        style={{ fontWeight: 100 }} // Start thin
                    >
                        RECEIVED
                    </h2>
                </div>
            )}
        </section>
    );
}
