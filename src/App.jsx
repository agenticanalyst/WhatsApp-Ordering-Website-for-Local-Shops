import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Camera, Clock3, MapPin, Phone, Search, Star } from 'lucide-react';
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
    <div className="min-h-screen bg-[#f7f5ef] text-[#20231d]">
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <section className="paper-grid relative overflow-hidden pt-[72px]">
          <div className="mx-auto grid min-h-[650px] max-w-[1280px] items-stretch lg:grid-cols-[.92fr_1.08fr]">
            <div className="flex items-center px-5 py-16 lg:px-8 lg:py-20">
              <div className="max-w-[620px]">
                <div className="mb-7 flex items-center gap-3">
                  <span className="h-px w-9 bg-[#8d4937]" />
                  <p className="eyebrow text-[#8d4937]">Baked in Satna</p>
                </div>
                <h1 className="display-tight font-serif text-[64px] leading-[0.88] sm:text-[82px] lg:text-[96px]">
                  Made by hand.<br /><em className="font-normal text-[#8d4937]">Best enjoyed fresh.</em>
                </h1>
                <p className="mt-7 max-w-[500px] text-base leading-7 text-[#62675d] sm:text-lg">
                  Small-batch bakes, daily breads and celebration cakes—crafted with honest ingredients and a little patience.
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href="#menu" className="flex h-14 items-center gap-3 rounded-full bg-[#20231d] px-7 text-sm font-bold text-white transition hover:bg-[#8d4937]">
                    Explore today's menu <ArrowRight size={17} />
                  </a>
                  <a href={`tel:${shop.phone}`} className="flex h-14 items-center gap-3 rounded-full border border-[#20231d]/20 px-6 text-sm font-bold transition hover:border-[#20231d]">
                    <Phone size={17} /> Call the bakery
                  </a>
                </div>
                <div className="mt-10 flex items-center gap-5 border-t border-[#20231d]/10 pt-5 text-xs text-[#62675d]">
                  <span className="flex items-center gap-2"><Clock3 size={16} /> Open until 9:30 PM</span>
                  <span className="hidden h-4 w-px bg-[#20231d]/15 sm:block" />
                  <span className="hidden items-center gap-1.5 sm:flex"><Star size={15} fill="#dcae71" strokeWidth={0} /> Neighbourhood favourite</span>
                </div>
              </div>
            </div>
            <div className="relative min-h-[440px] lg:min-h-0">
              <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1400&q=88" alt="Fresh bread and pastries from Satna Bakery" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between rounded-2xl border border-white/30 bg-[#20231d]/85 p-5 text-white backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                <div>
                  <p className="eyebrow text-[#e6c79a]">Morning bake</p>
                  <p className="mt-2 font-serif text-2xl">Fresh out of the oven</p>
                </div>
                <p className="hidden text-right text-xs leading-5 text-white/70 sm:block">Baked in small batches<br />Wednesday — Sunday</p>
              </div>
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
            <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-[#8d4937]">From the counter</p>
                <h2 className="mt-3 font-serif text-[50px] leading-none sm:text-[62px]">Today's favourites</h2>
              </div>
              <label className="flex h-12 w-full items-center gap-3 rounded-full border border-[#20231d]/12 bg-white px-5 md:w-[320px]">
                <Search size={17} className="text-[#777c70]" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the menu" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              </label>
            </div>
            <div className="mt-9 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Product categories">
              {categories.map((item) => (
                <button type="button" role="tab" aria-selected={category === item} key={item} onClick={() => setCategory(item)} className={`h-10 shrink-0 rounded-full px-5 text-xs font-bold transition ${category === item ? 'bg-[#20231d] text-white' : 'border border-[#20231d]/12 bg-transparent text-[#65695f] hover:border-[#20231d]'}`}>{item}</button>
              ))}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="mt-9 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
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
              <div className="mt-9 rounded-[24px] border border-dashed border-[#20231d]/20 py-16 text-center">
                <p className="font-serif text-3xl">No treats found</p>
                <p className="mt-2 text-sm text-[#777c70]">Try a different search or category.</p>
                <button type="button" onClick={() => { setSearch(''); setCategory('All'); }} className="mt-5 text-sm font-bold text-[#8d4937] underline underline-offset-4">Clear filters</button>
              </div>
            )}
          </div>
        </section>

        <section id="story" className="scroll-mt-20 bg-[#ebe7da] py-20 md:py-28">
          <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:px-8 md:grid-cols-2 md:gap-16">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85" alt="Bakery chef preparing fresh dough" className="aspect-[5/4] w-full rounded-[28px] object-cover" />
              <div className="absolute -bottom-5 -right-1 grid h-28 w-28 place-items-center rounded-full bg-[#8d4937] text-center text-white shadow-xl sm:right-5">
                <div><p className="font-serif text-4xl">12</p><p className="text-[8px] font-bold uppercase tracking-[0.16em]">Years of craft</p></div>
              </div>
            </div>
            <div>
              <p className="eyebrow text-[#8d4937]">Our story</p>
              <h2 className="mt-4 max-w-[560px] font-serif text-[48px] leading-[0.98] sm:text-[64px]">A neighbourhood bakery, made slowly.</h2>
              <p className="mt-6 max-w-[580px] text-base leading-7 text-[#62675d]">We start before sunrise, shaping each loaf and pastry with traditional techniques and ingredients chosen for flavour. The result is simple: food that feels personal, fresh and worth sharing.</p>
              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#20231d]/12 pt-7">
                {[['Daily', 'baked fresh'], ['Local', 'ingredients'], ['100%', 'handcrafted']].map(([title, label]) => (
                  <div key={title}><p className="font-serif text-2xl">{title}</p><p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-[#777c70]">{label}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#20231d] py-16 text-white md:py-20">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-5 lg:px-8 md:grid-cols-[.55fr_1.45fr] md:items-center">
            <div>
              <p className="eyebrow text-[#dcae71]">Community notes</p>
              <p className="mt-4 font-serif text-[38px] leading-tight">Loved around the neighbourhood.</p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-3">
              {[
                ['“The croissants are crisp, warm and never overly sweet.”', 'Rhea M.'],
                ['“Sunday brunch always arrives beautifully packed.”', 'Arjun K.'],
                ['“Our celebration cake was fresh and exactly as requested.”', 'Meera S.'],
              ].map(([quote, name]) => (
                <article key={name} className="bg-[#20231d] p-6">
                  <p className="font-serif text-xl leading-7 text-white/90">{quote}</p>
                  <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.16em] text-[#dcae71]">{name}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="visit" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="eyebrow text-[#8d4937]">Visit the bakery</p>
                <h2 className="mt-3 font-serif text-[50px] leading-none sm:text-[62px]">Come say hello.</h2>
              </div>
              <a href={shop.mapsLink} target="_blank" rel="noreferrer" className="hidden items-center gap-2 text-xs font-bold underline decoration-[#8d4937] underline-offset-4 sm:flex">Open in Maps <ArrowRight size={14} /></a>
            </div>
            <div className="grid overflow-hidden rounded-[28px] border border-[#20231d]/10 bg-white md:grid-cols-[.75fr_1.25fr]">
              <div className="p-7 md:p-10">
                <div className="space-y-6">
                  <a href={shop.mapsLink} target="_blank" rel="noreferrer" className="flex gap-3 text-sm leading-6 text-[#62675d] hover:text-[#8d4937]"><MapPin size={18} className="mt-1 shrink-0" />{shop.location}</a>
                  <a href={`tel:${shop.phone}`} className="flex gap-3 text-sm text-[#62675d] hover:text-[#8d4937]"><Phone size={18} />{shop.phoneDisplay}</a>
                  <div className="flex gap-3 text-sm">
                    <Clock3 size={18} className="shrink-0" />
                    <div className="space-y-2">{shop.hours.map((item) => <p key={item.days} className="text-[#62675d]"><span className="font-bold text-[#20231d]">{item.days}:</span> {item.time}</p>)}</div>
                  </div>
                </div>
                <a href={shop.instagram} target="_blank" rel="noreferrer" className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-[#20231d]/15 px-4 text-xs font-bold transition hover:border-[#20231d]" aria-label="Instagram"><Camera size={16} /> Follow us</a>
              </div>
              <iframe title="Satna Bakery location" src={shop.mapUrl} className="h-[320px] w-full border-0 md:h-full md:min-h-[430px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#20231d]/10 py-8">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-4 px-5 text-center text-xs text-[#777c70] sm:flex-row lg:px-8">
          <p>© {CURRENT_YEAR} {shop.name}. All rights reserved.</p>
          <p>Freshly baked in Satna</p>
        </div>
      </footer>

      <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full border-4 border-[#f7f5ef] bg-[#18794e] text-white shadow-[0_10px_30px_rgba(24,121,78,.28)] transition hover:-translate-y-1 md:bottom-7 md:right-7" aria-label="Chat with Satna Bakery on WhatsApp">
        <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M16.04 3A12.97 12.97 0 003.1 15.94c0 2.28.59 4.5 1.72 6.46L3 29l6.75-1.77A13 13 0 0016.04 29 12.97 12.97 0 0029 16.06 12.97 12.97 0 0016.04 3zm7.58 18.48c-.32.9-1.89 1.72-2.62 1.83-.67.1-1.52.14-2.45-.15-.57-.17-1.3-.42-2.23-.82-3.92-1.69-6.48-5.64-6.68-5.9-.19-.26-1.59-2.12-1.59-4.05 0-1.93 1.01-2.87 1.37-3.26.36-.39.79-.49 1.05-.49h.76c.24.01.57-.09.89.68.32.77 1.09 2.67 1.19 2.86.1.19.16.42.03.68-.13.26-.19.42-.39.65-.19.23-.41.52-.58.7-.19.19-.39.4-.17.78.22.39.97 1.6 2.09 2.59 1.44 1.28 2.65 1.68 3.03 1.87.38.19.61.16.84-.1.22-.26.97-1.13 1.23-1.52.26-.39.52-.32.87-.19.36.13 2.27 1.07 2.66 1.26.39.19.65.29.74.45.1.16.1.91-.22 1.81z"/></svg>
      </a>

      <CartDrawer open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onIncrement={incrementItem} onDecrement={decrementItem} onRemove={removeItem} onCheckout={openCheckout} />
      <CheckoutModal open={checkoutOpen} cart={cart} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}

export default App;
