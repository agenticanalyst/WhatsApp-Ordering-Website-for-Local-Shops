import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { shop } from '../config/shop';

export default function Header({ cartCount, onCartOpen }) {
  const [open, setOpen] = useState(false);
  const links = [['Menu', 'menu'], ['Our Story', 'story'], ['Visit Us', 'visit']];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#20231d]/10 bg-[#f7f5ef]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label={`${shop.name} home`}>
          <div className="grid h-10 w-10 place-items-center rounded-full border border-[#20231d] bg-[#20231d] font-serif text-xl text-[#f7f5ef]">S</div>
          <div>
            <p className="font-serif text-[22px] leading-none text-[#20231d]">{shop.name}</p>
            <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.22em] text-[#8d4937]">Bakery & Cafe</p>
          </div>
        </a>
        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-[13px] font-semibold text-[#565a50] transition-colors hover:text-[#8d4937]">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onCartOpen} className="relative flex h-11 items-center gap-2 rounded-full border border-[#20231d]/15 px-3.5 text-[#20231d] transition hover:border-[#20231d] hover:bg-white" aria-label={`Open cart with ${cartCount} items`}>
            <ShoppingBag size={20} strokeWidth={1.8} />
            <span className="hidden text-xs font-bold sm:inline">My basket</span>
            {cartCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#8d4937] px-1 text-[10px] font-bold text-white">{cartCount}</span>}
          </button>
          <button type="button" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center md:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#20231d]/10 bg-[#f7f5ef] px-5 py-4 md:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-[#20231d]/8 py-3 text-sm font-semibold text-[#565a50]">{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
