import { useRef } from 'react'
import { Route as RouteIcon } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { galleryData } from '../data/gallery'

gsap.registerPlugin(ScrollTrigger)

export function GallerySection() {
    const container = useRef<HTMLElement>(null)

    useGSAP(
        () => {
            gsap.from('.gallery-item', {
                scrollTrigger: {
                    trigger: container.current,
                    start: 'top 70%',
                    toggleActions: 'play none none reverse',
                },
                y: 60,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power3.out',
            })
        },
        { scope: container },
    )

    return (
        <section
            ref={container}
            className="py-24 px-6 max-w-7xl mx-auto bg-neutral-900"
        >
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
                    {galleryData.title}
                </h2>
                <div className="w-24 h-1 bg-neutral-700 mx-auto" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {galleryData.items.map((item, index) => (
                    <div
                        key={index}
                        className={`gallery-item relative rounded-2xl overflow-hidden group h-[400px] ${item.heightClass || ''} ${item.isFeature ? 'shadow-2xl z-10' : ''}`}
                    >
                        <img
                            src={item.image}
                            alt={item.alt}
                            className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${item.className || ''}`}
                        />
                        <div className="absolute inset-0 bg-neutral-900/10 group-hover:bg-transparent transition-colors duration-500" />
                        <div
                            className={`absolute bottom-6 left-6 right-6 flex items-center justify-between p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl transition-all duration-300 ${item.isFeature ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'}`}
                        >
                            <span className="text-white font-medium">{item.title}</span>
                            <div className="bg-white rounded-full p-1">
                                <RouteIcon className="w-4 h-4 text-neutral-900" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
