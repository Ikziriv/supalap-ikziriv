import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { statsData } from '../data/stats'

gsap.registerPlugin(ScrollTrigger)

export function StatsSection() {
    const container = useRef<HTMLElement>(null)

    useGSAP(
        () => {
            // Staggered fade-in for stats items
            gsap.from('.stat-item', {
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out',
            })
        },
        { scope: container },
    )

    return (
        <section
            ref={container}
            className="relative w-full bg-neutral-900 border-t border-neutral-800"
        >
            <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
                    {statsData.map((stat, index) => (
                        <div
                            key={index}
                            className="stat-item flex flex-col items-center justify-center text-center space-y-2 group"
                        >
                            <span className="text-4xl md:text-5xl font-light text-white tracking-tight group-hover:text-neutral-200 transition-colors">
                                {stat.number}
                            </span>
                            <span className="text-xs md:text-sm font-medium text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-400 transition-colors">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
