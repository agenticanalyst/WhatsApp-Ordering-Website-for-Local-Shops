import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';

export default function CartDrawer({ open, cart, onClose, onIncrement, onDecrement, onRemove, onCheckout }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <>
      <div onClick={onClose} className={`fixed inset-0 z-50 bg-[#25261f]/35 backdrop-blur-[2px] transition-opacity ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} />
      <aside className={`fixed bottom-0 right-0 top-0 z-[60] flex w-full max-w-md flex-col bg-[#f7f5ef] shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`} aria-label="Shopping cart" aria-hidden={!open}>
        <div className="flex h-[72px] items-center justify-between border-b border-[#20231d]/10 px-5">
          <div>
            <p className="font-serif text-2xl text-[#30342b]">Your order</p>
            <p className="text-xs text-[#85877d]">{cart.reduce((sum, item) => sum + item.quantity, 0)} items</p>
          </div>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-stone-200" aria-label="Close cart"><X size={20} /></button>
        </div>
        {cart.length === 0 ? (
          <div className="grid flex-1 place-items-center px-8 text-center">
            <div>
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ebe7da] text-[#8d4937]"><ShoppingBag size={28} /></div>
              <h2 className="mt-5 font-serif text-2xl text-[#30342b]">Your basket is empty</h2>
              <p className="mt-2 text-sm text-[#77796f]">Add something fresh from today's menu.</p>
              <button type="button" onClick={onClose} className="mt-6 rounded-full bg-[#20231d] px-6 py-3 text-sm font-bold text-white">Browse menu</button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-2">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 border-b border-[#20231d]/10 py-4">
                  <img src={item.image} alt="" className="h-20 w-20 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-serif text-base text-[#30342b]">{item.name}</h3>
                      <button type="button" onClick={() => onRemove(item)} className="text-stone-400 hover:text-[#9b3d2f]" aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button>
                    </div>
                    <p className="mt-1 text-xs text-[#85877d]">₹{item.price} each</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-stone-200">
                        <button type="button" onClick={() => onDecrement(item)} className="grid h-8 w-8 place-items-center" aria-label={`Decrease ${item.name}`}><Minus size={13} /></button>
                        <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                        <button type="button" onClick={() => onIncrement(item)} className="grid h-8 w-8 place-items-center" aria-label={`Increase ${item.name}`}><Plus size={13} /></button>
                      </div>
                      <p className="text-sm font-bold">₹{item.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-[#20231d]/10 p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-sm text-[#77796f]">Subtotal</span>
                <span className="font-serif text-2xl text-[#30342b]">₹{subtotal}</span>
              </div>
              <button type="button" onClick={onCheckout} className="h-14 w-full rounded-full bg-[#20231d] text-sm font-bold text-white transition hover:bg-[#8d4937]">Checkout on WhatsApp</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
