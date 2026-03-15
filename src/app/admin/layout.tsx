import { requireAdmin } from '@/lib/admin'
import Link from 'next/link'
import {
  Shield,
  Users,
  FileText,
  PaintBrush,
  Tag,
  Headphones,
  ClipboardText,
  House,
} from '@phosphor-icons/react/dist/ssr'

const navLinks = [
  { href: '/admin', label: 'Overview', icon: Shield },
  { href: '/admin/users', label: 'Usuarios', icon: Users },
  { href: '/admin/blog', label: 'Blog', icon: FileText },
  { href: '/admin/graffiti', label: 'Graffiti', icon: PaintBrush },
  { href: '/admin/promos', label: 'Promos', icon: Tag },
  { href: '/admin/artists', label: 'Artistas', icon: Headphones },
  { href: '/admin/audit', label: 'Audit Log', icon: ClipboardText },
]

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { session } = await requireAdmin()

  return (
    <div className="min-h-screen bg-[var(--surface-base)]">
      {/* Top header */}
      <header className="border-b border-[var(--border-default)] bg-black/60 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield size={20} className="text-purple-500" weight="fill" />
            <span className="font-bold text-[var(--content-primary)] text-sm">Admin Panel</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[var(--content-secondary)]">{session.user.email}</span>
            <Link
              href="/"
              className="flex items-center gap-1 text-xs text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
            >
              <House size={14} />
              Sitio
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <nav className="max-w-7xl mx-auto px-4 pb-0 flex gap-1 overflow-x-auto">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--content-secondary)] hover:text-[var(--content-primary)] border-b-2 border-transparent hover:border-purple-500 transition-colors whitespace-nowrap"
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  )
}
