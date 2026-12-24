import { Minus, Plus, ShoppingBag } from 'lucide-react';

export default function ProductCard({ product, quantity = 0, onAdd, onIncrement, onDecrement }) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/3.7] overflow-hidden rounded-[20px] bg-[#ebe7da]">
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
        {product.badge && <span className="absolute left-4 top-4 rounded-full bg-[#f7f5ef] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#8d4937] shadow-sm">{product.badge}</span>}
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
            <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#8d4937]">{product.category}</p>
            <h3 className="font-serif text-[21px] leading-tight text-[#20231d]">{product.name}</h3>
          </div>
          <p className="shrink-0 text-sm font-bold text-[#20231d]">₹{product.price}</p>
        </div>
        <p className="mt-2 line-clamp-2 min-h-10 text-[13px] leading-5 text-[#777c70]">{product.description}</p>
        {quantity === 0 && (
          <button type="button" disabled={!product.available} onClick={() => onAdd(product)} className="mt-4 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#20231d]/15 text-sm font-bold text-[#20231d] transition hover:border-[#20231d] hover:bg-[#20231d] hover:text-white disabled:cursor-not-allowed disabled:opacity-40">
            <ShoppingBag size={16} /> Add to order
          </button>
        )}
      </div>
    </article>
  );
}
