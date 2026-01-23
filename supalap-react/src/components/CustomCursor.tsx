import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import clsx from 'clsx';

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const followerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!cursorRef.current || !followerRef.current) return;

        gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50 });
        gsap.set(followerRef.current, { xPercent: -50, yPercent: -50 });

        const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const mouse = { x: pos.x, y: pos.y };
        const speed = 0.15; // Follower lag speed

        const xSet = gsap.quickSetter(cursorRef.current, 'x', 'px');
        const ySet = gsap.quickSetter(cursorRef.current, 'y', 'px');

        // Follower uses spring-like lag
        const xFollow = gsap.quickSetter(followerRef.current, 'x', 'px');
        const yFollow = gsap.quickSetter(followerRef.current, 'y', 'px');

        const update = () => {
            // Linear interpolation for smooth follower
            pos.x += (mouse.x - pos.x) * speed;
            pos.y += (mouse.y - pos.y) * speed;

            xSet(mouse.x);
            ySet(mouse.y);
            xFollow(pos.x);
            yFollow(pos.y);
        };

        gsap.ticker.add(update);

        const onMouseMove = (e: MouseEvent) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        };

        // Aesthetic: Hover effect on clickables
        const onMouseEnterLink = () => {
            gsap.to(cursorRef.current, { scale: 0, duration: 0.3 });
            gsap.to(followerRef.current, { scale: 3, opacity: 0.5, backgroundColor: '#fff', mixBlendMode: 'difference', duration: 0.3 });
        };
        const onMouseLeaveLink = () => {
            gsap.to(cursorRef.current, { scale: 1, duration: 0.3 });
            gsap.to(followerRef.current, { scale: 1, opacity: 1, backgroundColor: 'transparent', mixBlendMode: 'normal', duration: 0.3 });
        };

        window.addEventListener('mousemove', onMouseMove);

        // Add event listeners to all interactive elements
        const links = document.querySelectorAll('a, button');
        links.forEach(link => {
            link.addEventListener('mouseenter', onMouseEnterLink);
            link.addEventListener('mouseleave', onMouseLeaveLink);
        });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            gsap.ticker.remove(update);
            links.forEach(link => {
                link.removeEventListener('mouseenter', onMouseEnterLink);
                link.removeEventListener('mouseleave', onMouseLeaveLink);
            });
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[100] mix-blend-exclusion"
            />
            <div
                ref={followerRef}
                className={clsx(
                    "fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-[99] transition-colors duration-300",
                    "mix-blend-exclusion"
                )}
            />
        </>
    );
}
