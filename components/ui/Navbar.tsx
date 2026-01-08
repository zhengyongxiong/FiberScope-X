import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Problem', href: '/problem' },
    { name: 'Product', href: '/product' },
    // Validation removed
    { name: 'Brand', href: '/brand' },
    { name: 'SDG', href: '/sdg' },
    // Resources removed
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 transition-transform group-hover:scale-105">
            <Image 
              src="/images/logo-mark.png" 
              alt="AxonGuard Logo" 
              fill 
              className="object-contain"
              unoptimized
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
            AxonGuard
          </span>
        </Link>
        <div className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
