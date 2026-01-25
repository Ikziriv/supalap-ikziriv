
import { heroData } from '../data/hero'
import { Route as RouteIcon } from 'lucide-react'
import { useRef } from 'react'
// import gsap from 'gsap'
// import { useGSAP } from '@gsap/react'

export function HeroSectionDebug() {
    const container = useRef<HTMLDivElement>(null)
    // useGSAP(() => {
    //     const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    //     tl.from(container.current, { x: 100 })
    // }, { scope: container })

    return <div ref={container}>{heroData.title.line1} <RouteIcon /></div>
}
