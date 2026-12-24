import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { shop } from '../config/shop';

export default function Header({ cartCount, onCartOpen }) {
  const [open, setOpen] = useState(false);
  const links = [['Menu', 'menu'], ['About', 'about'], ['Contact', 'contact']];

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[#30342B]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 lg:px-8">
        <a href="#" className="flex items-center gap-3" aria-label={`${shop.name} home`}>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#30342B] font-serif text-xl text-white">S</div>
          <div>
            <p className="font-serif text-[21px] leading-none text-[#30342B]">{shop.name}</p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#C8862B]">Bakery & Cafe</p>
          </div>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-sm font-semibold text-[#30342B] transition-colors hover:text-[#C8862B]">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onCartOpen} className="relative grid h-11 w-11 place-items-center rounded-full border border-[#30342B]/15 text-[#30342B] md:hidden" aria-label={`Open cart with ${cartCount} items`}>
            <ShoppingBag size={20} strokeWidth={1.8} />
            {cartCount > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#C8862B] px-1 text-[10px] font-bold text-white">{cartCount}</span>}
          </button>
          <button type="button" onClick={onCartOpen} className="hidden h-11 items-center gap-2 rounded-full border border-[#30342B]/15 px-4 text-sm font-bold text-[#30342B] md:flex">
            <ShoppingBag size={18} /> Basket {cartCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#C8862B] px-1 text-[10px] text-white">{cartCount}</span>}
          </button>
          <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer" className="hidden h-11 items-center rounded-full bg-[#30342B] px-5 text-sm font-bold text-white sm:flex">Order on WhatsApp</a>
          <button type="button" onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center md:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#30342B]/10 bg-white px-4 py-3 md:hidden">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block border-b border-[#30342B]/8 py-3 text-sm font-semibold text-[#30342B]">{label}</a>
          ))}
          <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="mt-3 flex h-12 items-center justify-center rounded-full bg-[#30342B] text-sm font-bold text-white">Order on WhatsApp</a>
        </nav>
      )}
    </header>
  );
}
