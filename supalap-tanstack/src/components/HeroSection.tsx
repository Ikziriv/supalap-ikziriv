
import { useRef } from 'react'
import { Route as RouteIcon } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { heroData } from '../data/hero'

export function HeroSection() {
    const container = useRef<HTMLElement>(null)

    useGSAP(
        () => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

            tl.from('.hero-bg', {
                scale: 1.1,
                duration: 2,
                ease: 'power2.out',
            })
                .from(
                    '.hero-text-reveal',
                    {
                        y: 100,
                        opacity: 0,
                        stagger: 0.15,
                        duration: 1.2,
                    },
                    '-=1.5',
                )
                .from(
                    '.hero-fade-in',
                    {
                        opacity: 0,
                        y: 20,
                        duration: 1,
                    },
                    '-=0.8',
                )
                .from(
                    '.hero-play-btn',
                    {
                        scale: 0,
                        opacity: 0,
                        duration: 0.8,
                        ease: 'back.out(1.7)',
                    },
                    '-=0.8',
                )
        },
        { scope: container },
    )

    return (
        <section
            ref={container}
            className="relative h-screen w-full overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={heroData.backgroundImage}
                    alt="Luxury Minimalist Living Room"
                    className="hero-bg h-full w-full object-cover"
                />
                {/* Overlay to ensure text readability while maintaining image mood */}
                <div className="absolute inset-0 bg-black/30 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-transparent to-transparent" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex h-full max-w-7xl mx-auto flex-col items-center justify-center px-6 md:px-12">
                {/* Main Heading */}
                <div className="text-center md:text-left md:self-start md:ml-12 lg:ml-24 max-w-4xl overflow-hidden">
                    <h1 className="text-7xl md:text-8xl lg:text-9xl font-[800] tracking-tighter text-white leading-[0.9] drop-shadow-2xl">
                        <div className="overflow-hidden">
                            <span className="hero-text-reveal block">{heroData.title.line1}</span>
                        </div>
                        <div className="overflow-hidden">
                            <span className="hero-text-reveal italic font-[300] text-neutral-200 block">
                                {heroData.title.line2}
                            </span>
                        </div>
                        <div className="overflow-hidden">
                            <span className="hero-text-reveal block">{heroData.title.line3}</span>
                        </div>
                    </h1>
                    <p className="hero-fade-in mt-8 text-xl md:text-2xl font-light tracking-wide text-neutral-300 max-w-lg shadow-black drop-shadow-md">
                        {heroData.subtitle}
                    </p>
                </div>

                {/* Glassmorphism Video Play Button */}
                <div className="hero-play-btn absolute bottom-32 md:right-32 md:bottom-auto md:top-1/2 md:-translate-y-1/2 group cursor-pointer">
                    <div className="relative flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] transition-all duration-500 ease-out group-hover:scale-110 group-hover:bg-white/20">
                        <div className="absolute inset-0 rounded-full border border-white/10 animate-ping opacity-20 duration-[3000ms]" />
                        <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2 drop-shadow-lg" />
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 text-sm font-medium tracking-widest uppercase text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {heroData.buttonText}
                    </div>
                </div>

                {/* Circular Scroll Down Badge */}
                <div className="hero-fade-in absolute bottom-8 right-8 md:bottom-12 md:right-12 animate-spin-slow">
                    <svg
                        viewBox="0 0 100 100"
                        className="w-32 h-32 md:w-40 md:h-40 fill-white/90"
                    >
                        <path
                            id="curve"
                            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                            fill="transparent"
                        />
                        <text className="text-[11px] font-bold tracking-[0.2em] uppercase">
                            <textPath href="#curve">
                                {heroData.scrollText}
                            </textPath>
                        </text>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <RouteIcon className="w-6 h-6 text-white animate-bounce" />
                    </div>
                </div>
            </div>
        </section>
    )
}

