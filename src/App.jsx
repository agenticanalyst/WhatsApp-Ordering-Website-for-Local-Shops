import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Camera, Clock3, MapPin, Phone, Quote, Search, Users } from 'lucide-react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import { products } from './data/products';
import { shop } from './config/shop';

const CART_KEY = 'satna-bakery-cart';
const CURRENT_YEAR = new Date().getFullYear();

function App() {
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.body.style.overflow = cartOpen || checkoutOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, checkoutOpen]);

  const categories = ['All', ...new Set(products.map((product) => product.category))];
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function addItem(product) {
    if (!product.available) return;
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
  }

  function incrementItem(product) {
    setCart((current) => current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
  }

  function decrementItem(product) {
    setCart((current) => current
      .map((item) => item.id === product.id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0));
  }

  function removeItem(product) {
    setCart((current) => current.filter((item) => item.id !== product.id));
  }

  function openCheckout() {
    if (cart.length === 0) return;
    setCartOpen(false);
    setCheckoutOpen(true);
  }

  return (
    <div className="min-h-screen bg-[#fdfcf8] text-[#30342b]">
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <section className="relative min-h-[680px] overflow-hidden pt-[76px] md:min-h-[720px]">
          <div className="absolute inset-0 pt-[76px]">
            <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1800&q=88" alt="Fresh bread and pastries at Satna Bakery" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#25271f]/85 via-[#25271f]/55 to-transparent" />
          </div>
          <div className="relative mx-auto flex min-h-[604px] max-w-7xl items-center px-5 lg:px-8 md:min-h-[644px]">
            <div className="max-w-[620px] text-white">
              <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#f2cf9d]">
                <span className="h-px w-9 bg-[#f2cf9d]" /> Satna, Madhya Pradesh
              </p>
              <h1 className="font-serif text-[52px] leading-[0.98] sm:text-[68px] md:text-[82px]">Baked slowly.<br /><em className="font-light text-[#f1c98c]">Enjoyed always.</em></h1>
              <p className="mt-7 max-w-md text-base leading-7 text-white/85 md:text-lg">Small-batch pastries, artisan breads and celebration cakes made fresh each morning.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#menu" className="flex h-14 items-center gap-3 rounded-full bg-[#fdfcf8] px-7 text-sm font-bold text-[#30342b] transition hover:bg-[#f1c98c]">Explore the menu <ArrowRight size={17} /></a>
                <a href={`tel:${shop.phone}`} className="flex h-14 items-center gap-3 rounded-full border border-white/45 px-6 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"><Phone size={17} /> Call us</a>
              </div>
              <div className="mt-10 flex items-center gap-3 text-xs text-white/75"><Clock3 size={16} /> Open today until 9:30 PM</div>
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9b3d2f]">Fresh from the oven</p>
                <h2 className="mt-3 font-serif text-[42px] leading-tight text-[#30342b] md:text-[54px]">Today's favourites</h2>
              </div>
              <label className="flex h-12 w-full items-center gap-3 rounded-full border border-stone-200 bg-white px-5 md:w-[300px]">
                <Search size={17} className="text-[#85877d]" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the menu" className="min-w-0 flex-1 text-sm outline-none" />
              </label>
            </div>
            <div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Product categories">
              {categories.map((item) => (
                <button type="button" role="tab" aria-selected={category === item} key={item} onClick={() => setCategory(item)} className={`h-10 shrink-0 rounded-full px-5 text-xs font-bold transition ${category === item ? 'bg-[#30342b] text-white' : 'border border-stone-200 bg-white text-[#77796f] hover:border-[#30342b]'}`}>{item}</button>
              ))}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const cartItem = cart.find((item) => item.id === product.id);
                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      quantity={cartItem?.quantity || 0}
                      onAdd={addItem}
                      onIncrement={incrementItem}
                      onDecrement={decrementItem}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="mt-8 rounded-[24px] border border-dashed border-stone-300 py-16 text-center">
                <p className="font-serif text-2xl">No treats found</p>
                <p className="mt-2 text-sm text-[#77796f]">Try a different search or category.</p>
                <button type="button" onClick={() => { setSearch(''); setCategory('All'); }} className="mt-5 text-sm font-bold text-[#9b3d2f] underline underline-offset-4">Clear filters</button>
              </div>
            )}
          </div>
        </section>

        <section id="story" className="scroll-mt-20 bg-[#f1eee3] py-20 md:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:px-8 md:grid-cols-2 md:gap-16">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85" alt="Satna Bakery chef preparing fresh dough" className="aspect-[5/4] w-full rounded-[28px] object-cover" />
              <div className="absolute -bottom-6 -right-2 rounded-2xl bg-[#9b3d2f] px-5 py-4 text-white shadow-xl sm:right-5">
                <p className="font-serif text-3xl">12</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em]">years of craft</p>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9b3d2f]">Our story</p>
              <h2 className="mt-3 max-w-lg font-serif text-[42px] leading-[1.05] md:text-[56px]">Made by hand, with a little patience.</h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-[#686b61]">We began with a simple idea: neighbourhood baking should feel personal. Our bakers start before sunrise, using honest ingredients and traditional techniques to make every loaf and pastry worth sharing.</p>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#d6d2c2] pt-7">
                {[['Daily', 'baked fresh'], ['Local', 'ingredients'], ['100%', 'handcrafted']].map(([title, label]) => (
                  <div key={title}><p className="font-serif text-xl text-[#30342b]">{title}</p><p className="mt-1 text-[11px] text-[#85877d]">{label}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#30342b] py-20 text-white md:py-24">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid gap-8 md:grid-cols-3 md:gap-5">
              {[
                ['“The croissants are genuinely the best in the neighbourhood. Always warm, crisp, and never overly sweet.”', 'Rhea M.'],
                ['“Our Sunday brunch order arrived perfectly packed. The sourdough is outstanding.”', 'Arjun K.'],
                ['“Satna Bakery made the cake for our little celebration — beautiful, fresh and exactly as requested.”', 'Meera S.'],
              ].map(([quote, name]) => (
                <article key={name} className="border-t border-white/15 pt-6">
                  <Quote size={22} className="text-[#f1c98c]" />
                  <p className="mt-5 font-serif text-xl leading-8 text-white/90">{quote}</p>
                  <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#f1c98c]">{name}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="grid overflow-hidden rounded-[28px] border border-stone-200 bg-white md:grid-cols-[.75fr_1.25fr]">
              <div className="p-7 md:p-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#9b3d2f]">Visit the bakery</p>
                <h2 className="mt-3 font-serif text-[40px] leading-tight">Come say hello.</h2>
                <div className="mt-7 space-y-5">
                  <a href={shop.mapsLink} target="_blank" rel="noreferrer" className="flex gap-3 text-sm leading-6 text-[#686b61] hover:text-[#9b3d2f]"><MapPin size={18} className="mt-1 shrink-0" />{shop.location}</a>
                  <a href={`tel:${shop.phone}`} className="flex gap-3 text-sm text-[#686b61] hover:text-[#9b3d2f]"><Phone size={18} />{shop.phoneDisplay}</a>
                  <div className="flex gap-3 text-sm">
                    <Clock3 size={18} className="shrink-0" />
                    <div className="space-y-1">{shop.hours.map((item) => <p key={item.days} className="text-[#686b61]"><span className="font-bold text-[#30342b]">{item.days}:</span> {item.time}</p>)}</div>
                  </div>
                </div>
                <div className="mt-8 flex gap-2">
                  <a href={shop.instagram} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 hover:border-[#9b3d2f]" aria-label="Instagram"><Camera size={17} /></a>
                  <a href={shop.facebook} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-full border border-stone-200 hover:border-[#9b3d2f]" aria-label="Facebook"><Users size={17} /></a>
                </div>
              </div>
              <iframe title="Satna Bakery location" src={shop.mapUrl} className="h-[320px] w-full border-0 md:h-full md:min-h-[430px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center text-xs text-[#85877d] sm:flex-row lg:px-8">
          <p>© {CURRENT_YEAR} {shop.name}. All rights reserved.</p>
          <p>Freshly baked in Satna</p>
        </div>
      </footer>

      <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#18794e] text-white shadow-[0_10px_30px_rgba(24,121,78,.35)] transition hover:-translate-y-1 md:bottom-7 md:right-7" aria-label="Chat with Satna Bakery on WhatsApp">
        <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M16.04 3A12.97 12.97 0 003.1 15.94c0 2.28.59 4.5 1.72 6.46L3 29l6.75-1.77A13 13 0 0016.04 29 12.97 12.97 0 0029 16.06 12.97 12.97 0 0016.04 3zm7.58 18.48c-.32.9-1.89 1.72-2.62 1.83-.67.1-1.52.14-2.45-.15-.57-.17-1.3-.42-2.23-.82-3.92-1.69-6.48-5.64-6.68-5.9-.19-.26-1.59-2.12-1.59-4.05 0-1.93 1.01-2.87 1.37-3.26.36-.39.79-.49 1.05-.49h.76c.24.01.57-.09.89.68.32.77 1.09 2.67 1.19 2.86.1.19.16.42.03.68-.13.26-.19.42-.39.65-.19.23-.41.52-.58.7-.19.19-.39.4-.17.78.22.39.97 1.6 2.09 2.59 1.44 1.28 2.65 1.68 3.03 1.87.38.19.61.16.84-.1.22-.26.97-1.13 1.23-1.52.26-.39.52-.32.87-.19.36.13 2.27 1.07 2.66 1.26.39.19.65.29.74.45.1.16.1.91-.22 1.81z"/></svg>
      </a>

      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onIncrement={incrementItem}
        onDecrement={decrementItem}
        onRemove={removeItem}
        onCheckout={openCheckout}
      />
      <CheckoutModal open={checkoutOpen} cart={cart} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}

export default App;
