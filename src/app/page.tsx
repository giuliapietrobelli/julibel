"use client";
import { useEffect, useState } from 'react';
import Image from 'next/image'
import Link from 'next/link'
import HeroCarousel from './hero-carousel'
import ContactCta from './contact-cta'

const galleryItems = [
  { title: 'Retro Country', href: '/retro-country', src: '/collection-retro-country.png', alt: 'Retro Country' },
  { title: 'Secret Garden', href: '/secret-garden', src: '/collection-enchanted-woodland.png', alt: 'Secret Garden' },
  { title: 'Dreamy Jungle Nursery', href: '/dreamy-jungle-nursery', src: '/collection-sleepy-jungle.png', alt: 'Dreamy Jungle Nursery' },
  { title: 'Playful Cats', href: '/playful-cats', src: '/collection-playful-cats.png', alt: 'Playful Cats' },
  { title: 'Echoes of Siam', href: '/echoes-of-siam', src: '/collection-echoes-siam.png', alt: 'Echoes of Siam' },
  { title: 'Soft Tide', href: '/soft-tide', src: '/collection-beachy-boho.png', alt: 'Soft Tide' },
]

export default function Home() {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (visibleCount >= galleryItems.length) return
    const timeout = setTimeout(() => setVisibleCount((n) => n + 1), 120)
    return () => clearTimeout(timeout)
  }, [visibleCount])

  return (
    <>
      <main className="flex flex-col max-w-[1440px] mx-auto">

        <HeroCarousel />

        <div id="collections" className="px-8 md:px-16 pt-10 pb-4">
          <p className="text-[9.5px] tracking-[0.3em] uppercase font-light text-center md:mt-6 mb-1" style={{ color: '#525252' }}>
            All Collections
          </p>
        </div>

        <div className="w-full px-8 md:px-16 pt-4 pb-11">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-14 lg:gap-y-16">
            {galleryItems.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                aria-label={`${item.title} collection`}
                // Empty handler lets iOS Safari apply :active styles on tap
                onTouchStart={() => {}}
                className={`group block transition-all duration-700 ease-out ${index < visibleCount ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
              >
                {/* Tap feedback lives on an inner wrapper so it isn't slowed by the entrance transition */}
                <div className="transition-[transform,opacity] duration-150 ease-out active:scale-[0.98] active:opacity-80">
                  <div className="overflow-hidden leading-[0]">
                    {/* Hover effects only on devices that can hover, so taps never leave them stuck */}
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1400}
                      height={799}
                      priority
                      className="w-full transition-[transform,opacity] duration-700 ease-out [@media(hover:hover)]:group-hover:scale-[1.03] [@media(hover:hover)]:group-hover:opacity-90"
                    />
                  </div>

                  {/* Caption: always-visible cue that the card is a link */}
                  <div className="pt-3.5 md:pt-4">
                    <span className="block font-serif text-[19px] md:text-[20px] lg:text-[21px] leading-tight text-charcoal" style={{ letterSpacing: '0.02em' }}>
                      {item.title}
                    </span>
                    <span className="mt-1.5 md:mt-2 block text-[10.5px] md:text-[11px] font-light uppercase tracking-[0.14em] text-charcoal/70 transition-colors duration-300 [@media(hover:hover)]:group-hover:text-charcoal">
                      View collection{' '}
                      <span aria-hidden="true" className="inline-block transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>

      <ContactCta />
    </>
  )
}
