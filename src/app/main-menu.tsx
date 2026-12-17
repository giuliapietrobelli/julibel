"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'

const workItems = [
  { title: 'Retro Country', href: '/retro-country' },
  { title: 'Secret Garden', href: '/secret-garden' },
  { title: 'Soft Tide', href: '/soft-tide' },
  { title: 'Playful Cats', href: '/playful-cats' },
  { title: 'Echoes of Siam', href: '/echoes-of-siam' },
]

export default function MainMenu({ onClose, mobile = false }: { onClose?: () => void; mobile?: boolean }) {
  const [workOpen, setWorkOpen] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pathname = usePathname()

  function openDropdown() {
    if (closeTimeout.current) clearTimeout(closeTimeout.current)
    setWorkOpen(true)
  }

  function closeDropdown() {
    closeTimeout.current = setTimeout(() => setWorkOpen(false), 150)
  }

  function handleWorkClick(e: React.MouseEvent) {
    if (mobile) {
      e.preventDefault()
      setWorkOpen(prev => !prev)
    }
  }

  const isWorkActive = pathname === '/' || workItems.some(i => i.href === pathname)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setWorkOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navClasses = mobile
    ? 'flex flex-col items-center gap-8 text-3xl font-light tracking-wide'
    : 'flex items-center gap-8 text-[11.5px] font-light tracking-[0.15em] uppercase'

  // Set to true to show the Shop (Spoonflower) link in the main menu again
  const SHOW_SHOP_LINK = false

  const linkBase = 'transition-opacity duration-200 hover:opacity-50'
  const activeClass = 'underline underline-offset-8 decoration-1'

  return (
    <ul className={navClasses} style={{ color: '#1D1D1B' }}>
      <li>
        <Link
          href="/#collections"
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault()
              document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' })
            }
            onClose?.()
          }}
          className={`${linkBase} ${isWorkActive ? activeClass : ''}`}
        >
          Collections
        </Link>
      </li>
      <li>
        <Link href="/about" onClick={onClose}
          className={`${linkBase} ${pathname === '/about' ? activeClass : ''}`}>
          About
        </Link>
      </li>
      {SHOW_SHOP_LINK && (
        <li>
          <a
            href="https://www.spoonflower.com/profiles/julibel_studio?sort=bestselling"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className={linkBase}
          >
            Shop
          </a>
        </li>
      )}
      <li>
        <Link href="/contact" onClick={onClose}
          className={`${linkBase} ${pathname === '/contact' ? activeClass : ''}`}>
          Contact
        </Link>
      </li>
    </ul>
  )
}
