import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { shop } from '../config/shop';

export default function Header({ cartCount, onCartOpen }) {
  const [open, setOpen] = useState(false);
  const links = [['Menu', 'menu'], ['Our Story', 'story'], ['Visit Us', 'visit']];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-stone-200/80 bg-[#fdfcf8]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label={`${shop.name} home`}>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#9b3d2f] font-serif text-xl text-white">S</div>
          <div>
            <p className="font-serif text-[21px] leading-none text-[#2e3328]">{shop.name}</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.24em] text-[#9b3d2f]">Bakery & Cafe</p>
          </div>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-sm font-semibold text-[#4e5148] transition hover:text-[#9b3d2f]">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onCartOpen} className="relative grid h-11 w-11 place-items-center rounded-full border border-stone-200 text-[#30342b] transition hover:border-[#9b3d2f] hover:text-[#9b3d2f]" aria-label={`Open cart with ${cartCount} items`}>
            <ShoppingBag size={20} strokeWidth={1.8} />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#9b3d2f] px-1 text-[10px] font-bold text-white">{cartCount}</span>}
          </button>
          <button type="button" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center md:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-stone-200 bg-[#fdfcf8] px-5 py-4 md:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-stone-100 py-3 text-sm font-semibold text-[#4e5148]">{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
