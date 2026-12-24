import { Check, MapPin, ShoppingBag, Store, X } from 'lucide-react';
import { useState } from 'react';
import { shop } from '../config/shop';

export default function CheckoutModal({ open, cart, onClose }) {
  const [method, setMethod] = useState('Delivery');
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function submit(event) {
    event.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (method === 'Delivery' && !address.trim()) return setError('Please enter a delivery address.');
    setError('');

    const lines = [
      `Hello ${shop.name}!`,
      '',
      'I would like to place an order:',
      ...cart.map((item) => `• ${item.name} × ${item.quantity} — ₹${item.price * item.quantity} (₹${item.price} each)`),
      '',
      `Subtotal: ₹${subtotal}`,
      `Fulfilment: ${method}`,
      `Name: ${name.trim()}`,
    ];
    if (method === 'Delivery') lines.push(`Address: ${address.trim()}`);
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    lines.push('', 'Please confirm availability and delivery details. Thank you!');
    window.open(`https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] grid place-items-end bg-[#25261f]/45 p-0 backdrop-blur-sm md:place-items-center md:p-5" role="dialog" aria-modal="true" aria-label="Checkout">
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-[#f7f5ef] shadow-2xl md:max-w-[820px] md:rounded-[28px]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#20231d]/10 bg-[#f7f5ef]/95 px-5 py-4 backdrop-blur md:px-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8d4937]">Final step</p>
            <h2 className="mt-1 font-serif text-2xl text-[#30342b]">Complete your order</h2>
          </div>
          <button type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full border border-stone-200" aria-label="Close checkout"><X size={19} /></button>
        </div>
        <form onSubmit={submit} className="grid md:grid-cols-[1.25fr_.75fr]">
          <div className="p-5 md:p-7">
            <fieldset>
              <legend className="mb-3 text-sm font-bold text-[#30342b]">How would you like your order?</legend>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: 'Delivery', icon: MapPin },
                  { value: 'Pickup', icon: Store },
                ].map(({ value, icon: Icon }) => (
                  <button type="button" key={value} onClick={() => setMethod(value)} className={`flex h-[72px] items-center gap-3 rounded-2xl border px-4 text-left ${method === value ? 'border-[#8d4937] bg-[#ebe7da] text-[#20231d]' : 'border-[#20231d]/12 text-[#777c70]'}`}>
                    <Icon size={20} />
                    <div><p className="text-sm font-bold">{value}</p><p className="mt-0.5 text-[11px]">{value === 'Delivery' ? 'At my address' : 'Collect from store'}</p></div>
                    {method === value && <Check size={15} className="ml-auto text-[#9b3d2f]" />}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-6 grid gap-4">
              <label className="grid gap-2 text-sm font-bold text-[#30342b]">Your name
                <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" className="h-12 rounded-xl border border-[#20231d]/12 bg-white px-4 text-sm font-normal outline-none transition focus:border-[#8d4937]" />
              </label>
              {method === 'Delivery' && (
                <label className="grid gap-2 text-sm font-bold text-[#30342b]">Delivery address
                  <textarea value={address} onChange={(event) => setAddress(event.target.value)} placeholder="House / flat, street, landmark" rows="3" className="resize-none rounded-xl border border-[#20231d]/12 bg-white px-4 py-3 text-sm font-normal outline-none transition focus:border-[#8d4937]" />
                </label>
              )}
              <label className="grid gap-2 text-sm font-bold text-[#30342b]">Order note <span className="font-normal text-[#85877d]">(optional)</span>
                <input value={note} onChange={(event) => setNote(event.target.value)} placeholder="Eg. no nuts, less sweet" className="h-12 rounded-xl border border-[#20231d]/12 bg-white px-4 text-sm font-normal outline-none transition focus:border-[#8d4937]" />
              </label>
            </div>
            {error && <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700" role="alert">{error}</p>}
          </div>
          <aside className="border-t border-[#20231d]/10 bg-[#ebe7da] p-5 md:border-l md:border-t-0 md:p-7">
            <p className="mb-4 flex items-center gap-2 text-sm font-bold text-[#30342b]"><ShoppingBag size={17} /> Order summary</p>
            <div className="max-h-48 space-y-3 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between gap-3 text-sm">
                  <span className="text-[#77796f]">{item.quantity} × {item.name}</span>
                  <span className="shrink-0 font-bold">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-end justify-between border-t border-stone-300 pt-4">
              <span className="text-sm text-[#77796f]">Total</span>
              <span className="font-serif text-3xl text-[#30342b]">₹{subtotal}</span>
            </div>
            <button type="submit" className="mt-5 h-14 w-full rounded-full bg-[#18794e] text-sm font-bold text-white shadow-sm transition hover:bg-[#11633e]">Send order on WhatsApp</button>
            <p className="mt-3 text-center text-[11px] leading-4 text-[#85877d]">You won't be charged online. We'll confirm availability and delivery.</p>
          </aside>
        </form>
      </div>
    </div>
  );
}
