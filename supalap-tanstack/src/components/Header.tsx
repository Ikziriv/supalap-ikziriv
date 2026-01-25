import { Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import {
  Compass,
  Home,
  Menu,
  Info,
  Briefcase,
  BookOpen,
  X,
} from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    // Initial check
    handleScroll()

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 px-6 flex items-center justify-between text-white transition-all duration-500 ${isScrolled
            ? 'bg-black/20 backdrop-blur-xl border-b border-white/5 py-4 pointer-events-auto shadow-sm'
            : 'bg-transparent py-6 pointer-events-none'
          }`}
      >
        {/* Logo Area */}
        <div className={isScrolled ? '' : 'pointer-events-auto'}>
          <Link to="/">
            <span className="text-xl font-black tracking-tighter text-white">
              LIVILUX
            </span>
          </Link>
        </div>

        {/* Minimal Hamburger */}
        <button
          onClick={() => setIsOpen(true)}
          className={`p-2 rounded-full transition-all duration-300 group ${isScrolled ? 'hover:bg-white/10' : 'pointer-events-auto hover:bg-white/10'}`}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6 text-white/90 group-hover:text-white" strokeWidth={1.5} />
        </button>
      </header>

      {/* Luxury Drawer / Overlay */}
      <aside
        className={`fixed inset-0 z-50 transform transition-transform duration-500 cubic-bezier(0.16, 1, 0.3, 1) ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
      >
        {/* Backdrop for click-to-close */}
        {isOpen && (
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-500"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Actual Drawer Content */}
        <div className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[#0a0a0a]/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl flex flex-col">

          {/* Drawer Header */}
          <div className="flex items-center justify-between p-8 border-b border-white/5">
            <span className="text-xs font-bold tracking-[0.2em] text-neutral-500 uppercase">
              Menu
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 -mr-2 hover:bg-white/10 rounded-full transition-colors group"
              aria-label="Close menu"
            >
              <X className="w-6 h-6 text-neutral-400 group-hover:text-white transition-colors" strokeWidth={1.5} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex-1 overflow-y-auto py-8 px-8">
            <div className="space-y-6">
              <NavLink
                to="/"
                icon={<Home size={18} />}
                label="Home"
                onClick={() => setIsOpen(false)}
              />

              <div className="h-px bg-white/5 my-4" />

              <div className="space-y-4">
                <p className="text-xs font-medium text-neutral-600 uppercase tracking-widest px-2">
                  Discover
                </p>

                <NavLink
                  to="/explore"
                  icon={<Compass size={18} />}
                  label="Explore"
                  onClick={() => setIsOpen(false)}
                />

                <NavLink
                  to="/about"
                  icon={<Info size={18} />}
                  label="About"
                  onClick={() => setIsOpen(false)}
                />

                <NavLink
                  to="/services"
                  icon={<Briefcase size={18} />}
                  label="Services"
                  onClick={() => setIsOpen(false)}
                />

                <NavLink
                  to="/journal"
                  icon={<BookOpen size={18} />}
                  label="Journal"
                  onClick={() => setIsOpen(false)}
                />
              </div>
            </div>
          </nav>

          {/* Drawer Footer */}
          <div className="p-8 border-t border-white/5">
            <div className="text-xs text-neutral-600 font-medium tracking-wider text-center">
              © 2026 LiviLux
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

function NavLink({ to, icon, label, onClick }: { to: string; icon: React.ReactNode; label: string; onClick: () => void }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="flex items-center gap-4 p-2 text-neutral-400 hover:text-white transition-all duration-300 group"
      activeProps={{ className: 'text-white pl-4' }}
    >
      <span className="text-neutral-500 group-hover:text-white transition-colors stroke-[1.5]">
        {icon}
      </span>
      <span className="font-light tracking-wide text-lg group-hover:translate-x-1 transition-transform">
        {label}
      </span>
    </Link>
  )
}


