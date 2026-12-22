import { Minus, Plus, ShoppingBag } from 'lucide-react';

export default function ProductCard({ product, quantity = 0, onAdd, onIncrement, onDecrement }) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/3.7] overflow-hidden rounded-[22px] bg-stone-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85';
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        {product.badge && <span className="absolute left-4 top-4 rounded-full bg-[#fdfcf8] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9b3d2f] shadow-sm">{product.badge}</span>}
        {!product.available && <span className="absolute inset-0 grid place-items-center bg-[#26251f]/55 text-sm font-bold text-white">Currently unavailable</span>}
        {quantity > 0 && (
          <div className="absolute bottom-3 right-3 flex items-center rounded-full bg-white p-1 shadow-lg">
            <button type="button" onClick={() => onDecrement(product)} className="grid h-9 w-9 place-items-center rounded-full hover:bg-stone-100" aria-label={`Remove one ${product.name}`}><Minus size={15} /></button>
            <span className="w-8 text-center text-sm font-bold">{quantity}</span>
            <button type="button" onClick={() => onIncrement(product)} className="grid h-9 w-9 place-items-center rounded-full bg-[#30342b] text-white" aria-label={`Add one ${product.name}`}><Plus size={15} /></button>
          </div>
        )}
      </div>
      <div className="pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#9b3d2f]">{product.category}</p>
            <h3 className="font-serif text-[19px] leading-tight text-[#30342b]">{product.name}</h3>
          </div>
          <p className="shrink-0 text-base font-bold text-[#30342b]">₹{product.price}</p>
        </div>
        <p className="mt-2 line-clamp-2 min-h-10 text-[13px] leading-5 text-[#77796f]">{product.description}</p>
        {quantity === 0 && (
          <button type="button" disabled={!product.available} onClick={() => onAdd(product)} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#d9d7cd] text-sm font-bold text-[#30342b] transition hover:border-[#30342b] hover:bg-[#30342b] hover:text-white disabled:cursor-not-allowed disabled:opacity-40">
            <ShoppingBag size={16} /> Add to order
          </button>
        )}
      </div>
    </article>
  );
}
