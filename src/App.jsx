import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Clock3, MapPin, Phone, Search, ShoppingBag } from 'lucide-react';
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
  const [cakeFlavour, setCakeFlavour] = useState('');
  const [cakeWeight, setCakeWeight] = useState('');
  const [cakeDate, setCakeDate] = useState('');
  const [cakeMessage, setCakeMessage] = useState('');

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.body.style.overflow = cartOpen || checkoutOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [cartOpen, checkoutOpen]);

  const categories = ['All', 'Cakes', 'Pastries', 'Breads', 'Cookies'];
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = category === 'All'
      || product.category === category
      || (category === 'Breads' && product.category === 'Bread');
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }), [category, search]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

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

  function submitCakeEnquiry(event) {
    event.preventDefault();
    const details = [
      `Hello ${shop.name}!`,
      '',
      'I would like to enquire about a custom cake:',
      `Flavour: ${cakeFlavour || 'Not specified'}`,
      `Weight: ${cakeWeight || 'Not specified'}`,
      `Required date: ${cakeDate || 'Not specified'}`,
      `Message on cake: ${cakeMessage || 'Not specified'}`,
    ];
    window.open(`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(details.join('\n'))}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="min-h-screen bg-white text-[#30342B]">
      <Header cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <section className="pt-[72px]">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 lg:grid-cols-2 lg:px-8 lg:py-16">
            <div className="order-2 lg:order-1">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8862B]">Freshly baked in Satna</p>
              <h1 className="mt-4 max-w-xl font-serif text-[48px] leading-[0.98] sm:text-[64px] lg:text-[72px]">Fresh bakes, made for every occasion.</h1>
              <p className="mt-5 max-w-lg text-base leading-7 text-[#62675D]">Pastries, artisan breads and celebration cakes prepared fresh for our neighbourhood.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#menu" className="flex h-12 items-center gap-2 rounded-full bg-[#30342B] px-6 text-sm font-bold text-white">View menu <ArrowRight size={17} /></a>
                <a href={`https://wa.me/${shop.whatsapp}`} target="_blank" rel="noreferrer" className="flex h-12 items-center rounded-full border border-[#30342B]/20 px-6 text-sm font-bold">Order on WhatsApp</a>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-[#62675D]"><Clock3 size={16} /> Opening hours: [Please add]</p>
            </div>
            <div className="order-1 overflow-hidden rounded-2xl lg:order-2">
              <img src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1200&q=88" alt="Fresh bread and pastries from Satna Bakery" className="aspect-[4/3] h-full w-full object-cover" fetchPriority="high" />
            </div>
          </div>
        </section>

        <section className="border-y border-[#30342B]/8 bg-[#F6F5F2] py-16" aria-labelledby="bestsellers-heading">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8862B]">Popular picks</p>
              <h2 id="bestsellers-heading" className="mt-2 font-serif text-[40px] leading-tight sm:text-[48px]">Bestsellers</h2>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {['classic-croissant', 'chocolate-croissant', 'sourdough', 'red-velvet'].map((id) => products.find((product) => product.id === id)).filter(Boolean).map((product) => {
                const cartItem = cart.find((item) => item.id === product.id);
                return <ProductCard key={product.id} product={product} quantity={cartItem?.quantity || 0} onAdd={addItem} onIncrement={incrementItem} onDecrement={decrementItem} />;
              })}
            </div>
          </div>
        </section>

        <section id="menu" className="scroll-mt-20 py-16 md:py-20" aria-labelledby="menu-heading">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8862B]">Our menu</p>
                <h2 id="menu-heading" className="mt-2 font-serif text-[40px] leading-tight sm:text-[48px]">Choose your favourites</h2>
              </div>
              <label className="flex h-12 w-full items-center gap-3 rounded-full border border-[#30342B]/15 px-4 md:w-80">
                <Search size={17} />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search menu" className="min-w-0 flex-1 text-base outline-none" />
              </label>
            </div>
            <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Product categories">
              {categories.map((item) => (
                <button type="button" role="tab" aria-selected={category === item} key={item} onClick={() => setCategory(item)} className={`h-10 shrink-0 rounded-full px-5 text-sm font-bold ${category === item ? 'bg-[#30342B] text-white' : 'border border-[#30342B]/15 text-[#30342B]'}`}>{item}</button>
              ))}
            </div>
            {filteredProducts.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const cartItem = cart.find((item) => item.id === product.id);
                  return <ProductCard key={product.id} product={product} quantity={cartItem?.quantity || 0} onAdd={addItem} onIncrement={incrementItem} onDecrement={decrementItem} />;
                })}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-dashed border-[#30342B]/20 py-16 text-center">
                <p className="font-serif text-2xl">No items found</p>
                <button type="button" onClick={() => { setSearch(''); setCategory('All'); }} className="mt-4 text-sm font-bold text-[#C8862B] underline underline-offset-4">Clear filters</button>
              </div>
            )}
          </div>
        </section>

        <section className="bg-[#F6F5F2] py-16 md:py-20" aria-labelledby="cake-heading">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8862B]">Made for your occasion</p>
              <h2 id="cake-heading" className="mt-2 font-serif text-[40px] leading-tight sm:text-[48px]">Custom cake enquiry</h2>
              <p className="mt-4 max-w-md text-base leading-7 text-[#62675D]">Share a few details and send your request directly on WhatsApp.</p>
            </div>
            <form onSubmit={submitCakeEnquiry} className="grid gap-4 rounded-2xl border border-[#30342B]/10 bg-white p-5 sm:grid-cols-2 sm:p-6">
              <label className="grid gap-2 text-sm font-bold">Flavour
                <input value={cakeFlavour} onChange={(event) => setCakeFlavour(event.target.value)} placeholder="e.g. Chocolate" className="h-12 rounded-lg border border-[#30342B]/15 px-4 text-base font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-bold">Weight
                <input value={cakeWeight} onChange={(event) => setCakeWeight(event.target.value)} placeholder="e.g. 1 kg" className="h-12 rounded-lg border border-[#30342B]/15 px-4 text-base font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-bold">Required date
                <input type="date" value={cakeDate} onChange={(event) => setCakeDate(event.target.value)} className="h-12 rounded-lg border border-[#30342B]/15 px-4 text-base font-normal" />
              </label>
              <label className="grid gap-2 text-sm font-bold">Message on cake
                <input value={cakeMessage} onChange={(event) => setCakeMessage(event.target.value)} placeholder="Text for the cake" className="h-12 rounded-lg border border-[#30342B]/15 px-4 text-base font-normal" />
              </label>
              <button type="submit" className="h-12 rounded-full bg-[#30342B] text-sm font-bold text-white sm:col-span-2">Send cake enquiry on WhatsApp</button>
            </form>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 py-16 md:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2 lg:px-8">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1000&q=85" alt="Preparing fresh baked goods" loading="lazy" className="aspect-[5/4] w-full rounded-2xl object-cover" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8862B]">About Satna Bakery</p>
              <h2 className="mt-2 font-serif text-[40px] leading-tight sm:text-[48px]">Made locally, served fresh.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#62675D]">[Add a genuine short story about Satna Bakery, your bakers, and what makes your bakes special.]</p>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="scroll-mt-20 border-t border-[#30342B]/10 bg-[#30342B] py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div><p className="font-serif text-2xl">{shop.name}</p><p className="mt-3 text-sm leading-6 text-white/70">Fresh pastries, breads and celebration cakes in Satna.</p></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8862B]">Address</p><a href={shop.mapsLink} target="_blank" rel="noreferrer" className="mt-3 flex gap-2 text-sm leading-6 text-white/80"><MapPin size={17} className="mt-1 shrink-0" /> {shop.location || '[Please add address]'}</a></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8862B]">Opening hours</p><p className="mt-3 text-sm leading-6 text-white/80">[Please add opening hours]</p></div>
          <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8862B]">Contact & delivery</p><a href={`tel:${shop.phone}`} className="mt-3 flex items-center gap-2 text-sm text-white/80"><Phone size={16} /> {shop.phoneDisplay}</a><p className="mt-2 text-sm leading-6 text-white/70">Delivery area: [Please add]</p></div>
        </div>
        <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs text-white/50 lg:px-8">© {CURRENT_YEAR} {shop.name}</div>
      </footer>

      {cartCount > 0 && (
        <button type="button" onClick={() => setCartOpen(true)} className="fixed bottom-3 left-3 right-3 z-30 flex h-14 items-center justify-between rounded-full bg-[#30342B] px-5 text-sm font-bold text-white shadow-lg md:hidden" aria-label={`Open basket with ${cartCount} items`}>
          <span className="flex items-center gap-2"><ShoppingBag size={18} /> {cartCount} {cartCount === 1 ? 'item' : 'items'}</span>
          <span>View basket · ₹{cartSubtotal}</span>
        </button>
      )}

      <CartDrawer open={cartOpen} cart={cart} onClose={() => setCartOpen(false)} onIncrement={incrementItem} onDecrement={decrementItem} onRemove={removeItem} onCheckout={openCheckout} />
      <CheckoutModal open={checkoutOpen} cart={cart} onClose={() => setCheckoutOpen(false)} />
    </div>
  );
}

export default App;
