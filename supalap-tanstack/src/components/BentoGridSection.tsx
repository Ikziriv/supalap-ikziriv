
import { useRef } from 'react'
import { Route as RouteIcon, Sparkles } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { bentoData } from '../data/bento'

gsap.registerPlugin(ScrollTrigger)

export function BentoGridSection() {
    const container = useRef<HTMLElement>(null)

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 75%',
                    toggleActions: 'play none none reverse',
                },
            })

            tl.from('.bento-main', {
                x: -50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            })
                .from(
                    '.bento-sub',
                    {
                        x: 50,
                        opacity: 0,
                        duration: 1,
                        stagger: 0.2,
                        ease: 'power3.out',
                    },
                    '-=0.8',
                )
        },
        { scope: container },
    )

    return (
        <section
            ref={container}
            className="py-24 px-6 max-w-7xl mx-auto bg-neutral-900"
        >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px]">
                {/* Main Image Block (Col 1-8) */}
                <div className="bento-main md:col-span-8 relative rounded-2xl overflow-hidden group">
                    <img
                        src={bentoData.mainItem.image}
                        alt="Minimalist Modular Sofa"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />

                    {/* Floating Card Label */}
                    <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-lg max-w-xs transition-transform duration-500 group-hover:-translate-y-2">
                        <h3 className="text-neutral-900 font-bold text-lg mb-1">
                            {bentoData.mainItem.title}
                        </h3>
                        <p className="text-neutral-500 text-sm leading-relaxed">
                            {bentoData.mainItem.description}
                        </p>
                    </div>
                </div>

                {/* Right Column Stack (Col 9-12) */}
                <div className="md:col-span-4 flex flex-col gap-6">
                    {/* Top Card: Text-based */}
                    <div className="bento-sub flex-1 bg-[#EAE8E4] rounded-2xl p-8 flex flex-col justify-center items-start hover:bg-[#E0DED9] transition-colors duration-300">
                        <div className="w-10 h-10 bg-neutral-900 rounded-full flex items-center justify-center mb-6">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-neutral-900 text-2xl font-bold mb-4">
                            {bentoData.subItem1.title}
                        </h3>
                        <p className="text-neutral-600 leading-relaxed">
                            {bentoData.subItem1.description}
                        </p>
                    </div>

                    {/* Bottom Card: Image + Circular Button */}
                    <div className="bento-sub flex-1 relative rounded-2xl overflow-hidden group cursor-pointer">
                        <img
                            src={bentoData.subItem2.image}
                            alt="Detail View"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale hover:grayscale-0"
                        />
                        <div className="absolute inset-0 bg-neutral-900/40 group-hover:bg-transparent transition-colors duration-500" />

                        <div className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform transition-transform duration-300 group-hover:rotate-45">
                            <RouteIcon className="w-5 h-5 text-neutral-900" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

