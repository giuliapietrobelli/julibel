import Link from 'next/link'

export default function SectionDivider({ shopUrl }: { shopUrl?: string }) {
  return (
    <div className="container px-8 md:px-12 py-8">
      {shopUrl && (
        <p className="text-center">
          <Link
            href={shopUrl}
            target="_blank"
            className="text-[9.5px] tracking-[0.3em] uppercase font-light text-[#525252] hover:text-[#1D1D1B] transition-colors duration-300"
          >
            Shop on Spoonflower
          </Link>
        </p>
      )}
    </div>
  )
}
