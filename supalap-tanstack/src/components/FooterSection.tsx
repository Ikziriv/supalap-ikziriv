import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { footerData } from '../data/footer'

gsap.registerPlugin(ScrollTrigger)

export function FooterSection() {
    const container = useRef<HTMLElement>(null)

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                },
            })

            tl.from('.footer-content', {
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
            })
        },
        { scope: container },
    )

    return (
        <footer
            ref={container}
            className="relative bg-[#050505] text-white pt-24 pb-12 overflow-hidden border-t border-neutral-800"
        >
            <div className="footer-content max-w-7xl mx-auto px-6">
                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
                    {/* Left Column: CTA */}
                    <div className="flex flex-col justify-center">
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 leading-[0.9]">
                            {footerData.cta.title.line1} <br />
                            <span className="text-neutral-500">
                                {footerData.cta.title.line2}
                            </span>
                        </h2>
                        <p className="text-xl text-neutral-400 font-light max-w-md leading-relaxed mb-12">
                            {footerData.cta.description}
                        </p>

                        <div className="flex gap-4">
                            <input
                                type="email"
                                placeholder={footerData.cta.placeholder}
                                className="bg-neutral-900 border border-neutral-800 px-6 py-4 w-full md:w-80 rounded-lg focus:outline-none focus:border-white/20 transition-colors"
                            />
                            <button className="bg-white text-black px-8 py-4 rounded-lg font-bold hover:bg-neutral-200 transition-colors">
                                {footerData.cta.buttonText}
                            </button>
                        </div>
                    </div>

                    {/* Right Column: Featured Image */}
                    <div className="relative rounded-3xl overflow-hidden h-[400px] group">
                        <img
                            src={footerData.featured.image}
                            alt={footerData.featured.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <p className="text-sm font-medium tracking-widest uppercase text-white/80">
                                {footerData.featured.subtitle}
                            </p>
                            <p className="text-xl font-bold">{footerData.featured.title}</p>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Links & Logo */}
                <div className="border-t border-neutral-800 pt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <span className="text-xl font-black tracking-tighter text-white">
                            LIVILUX
                        </span>
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-2 md:flex gap-12 md:gap-16">
                        {footerData.links.map((section, index) => (
                            <div key={index} className="flex flex-col gap-4">
                                <h4 className="text-sm font-bold tracking-widest text-neutral-500 uppercase">
                                    {section.header}
                                </h4>
                                {section.items.map((link, i) => (
                                    <a
                                        key={i}
                                        href={link.href}
                                        className="hover:text-neutral-300 transition-colors"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-12 text-center md:text-left text-neutral-600 text-sm">
                    {footerData.copyright}
                </div>
            </div>
        </footer>
    )
}
