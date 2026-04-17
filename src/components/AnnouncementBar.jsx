import { Link } from 'react-router-dom'

export default function AnnouncementBar() {
  return (
    <div className="bg-black text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-2 text-center text-[11px] font-medium leading-snug tracking-wide sm:text-xs">
        <p>
          Ride the wave of our new creamy and sensual solar fragrance,{' '}
          <Link
            to="/products/glossier-you-soie"
            className="underline decoration-white/80 underline-offset-2 transition hover:decoration-white"
          >
            Glossier You Soie
          </Link>
          ☀️
        </p>
      </div>
    </div>
  )
}
