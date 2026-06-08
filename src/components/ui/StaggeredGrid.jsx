import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger);

export function StaggeredGrid({
    brandPartners = [],
    centerText = "Made-in-India",
    className
}) {
    const [isLoaded, setIsLoaded] = useState(false);
    const gridFullRef = useRef(null);
    const textRef = useRef(null);

    const splitText = (text) => {
        return text.split('').map((char, i) => (
            <span key={i} className="char inline-block" style={{ willChange: 'transform' }}>
                {char === ' ' ? '\u00A0' : char}
            </span>
        ));
    };

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    useEffect(() => {
        if (!isLoaded) return;

        // Animate Text Element
        if (textRef.current) {
            const chars = textRef.current.querySelectorAll('.char');
            gsap.timeline({
                scrollTrigger: {
                    trigger: textRef.current,
                    start: 'top bottom',
                    end: 'center center-=25%',
                    scrub: 1,
                }
            })
            .from(chars, {
                ease: 'sine.out',
                yPercent: 300,
                autoAlpha: 0,
                stagger: {
                    each: 0.05,
                    from: 'center'
                }
            });
        }

        // Animate Grid Items with smooth scroll reveal
        if (gridFullRef.current) {
            const items = gridFullRef.current.querySelectorAll('.grid__item');
            gsap.from(items, {
                scrollTrigger: {
                    trigger: gridFullRef.current,
                    start: 'top bottom-=50px',
                    end: 'center center',
                    scrub: 1.5,
                },
                y: 80,
                autoAlpha: 0,
                stagger: 0.04,
                ease: 'sine.out'
            });
        }
    }, [isLoaded]);

    return (
        <div className={cn("relative overflow-hidden w-full", className)}>
            <section className="grid place-items-center w-full relative mt-[10vh]">
                <div ref={textRef} className="text font-alt uppercase flex content-center text-[clamp(3rem,14vw,10rem)] leading-[0.7] text-neutral-900 dark:text-white font-bold">
                    {splitText(centerText)}
                </div>
            </section>

            <section className="w-full max-w-7xl mx-auto px-4 my-[10vh]">
                <div 
                    ref={gridFullRef} 
                    className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                >
                    {brandPartners.map((brand) => (
                        <div 
                            key={brand.id} 
                            className="grid__item bg-white dark:bg-zinc-900 rounded-2xl shadow-sm flex items-center justify-center p-6 aspect-[1.6] transition-shadow duration-300"
                        >
                            <img 
                                src={brand.image} 
                                alt={brand.title} 
                                className="max-w-[90%] max-h-[80%] object-contain"
                            />
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

export default StaggeredGrid;
