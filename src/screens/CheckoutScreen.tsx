import { useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  Check,
  Clock,
  CreditCard,
  Lock,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  User,
  Zap,
} from 'lucide-react';
import { BUSINESS_CONFIG, type CartItem } from '../data/menuData';

export interface CheckoutConfirmation {
  subtotal: number;
  deliveryFee: number;
  tip: number;
  total: number;
  paymentMethod: string;
  deliveryAddress: string;
  deliveryNote: string;
  deliverySpeed: 'standard' | 'priority';
  recipientName: string;
  recipientPhone: string;
}

interface CheckoutScreenProps {
  items: CartItem[];
  location: string;
  onBack: () => void;
  onBackToMenu: () => void;
  onConfirmOrder: (details: CheckoutConfirmation) => void;
}

const PAYMENT_OPTIONS = [
  { id: 'Apple Pay', label: 'Apple Pay', subtitle: 'Express biometric pay', icon: Smartphone },
  { id: 'Visa •••• 4821', label: 'Visa •••• 4821', subtitle: 'Expires 09/28', icon: CreditCard },
  { id: 'Cash on Delivery', label: 'Cash on Delivery', subtitle: 'Pay courier at door', icon: Banknote },
] as const;

const TIP_OPTIONS = [0, 2, 4, 6] as const;

export function CheckoutScreen({
  items,
  location,
  onBack,
  onBackToMenu,
  onConfirmOrder,
}: CheckoutScreenProps) {
  const [streetAddress, setStreetAddress] = useState('742 Market St, Apt 4B');
  const [deliveryNote, setDeliveryNote] = useState('Leave at front door');
  const [recipientName, setRecipientName] = useState('Alex Morgan');
  const [recipientPhone, setRecipientPhone] = useState('415-555-0148');
  const [deliverySpeed, setDeliverySpeed] = useState<'standard' | 'priority'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_OPTIONS[0].id);
  const [tip, setTip] = useState<number>(2);
  const [isProcessing, setIsProcessing] = useState(false);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => {
    const extrasSum = item.selectedExtras.reduce((s, e) => s + e.price, 0);
    return sum + (item.dish.price + extrasSum) * item.quantity;
  }, 0);

  const deliveryFee = deliverySpeed === 'priority' ? 2.99 : 0;
  const total = subtotal + deliveryFee + tip;

  const handleConfirm = () => {
    if (isProcessing || items.length === 0) return;
    setIsProcessing(true);
    setTimeout(() => {
      onConfirmOrder({
        subtotal,
        deliveryFee,
        tip,
        total,
        paymentMethod,
        deliveryAddress: `${streetAddress.trim() || '742 Market St'}, ${location}`,
        deliveryNote: deliveryNote.trim(),
        deliverySpeed,
        recipientName: recipientName.trim() || 'Guest',
        recipientPhone: recipientPhone.trim() || '—',
      });
      setIsProcessing(false);
    }, 650);
  };

  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-[#151618]">
      {/* Dark Compact Header */}
      <div className="slate-texture shrink-0 pt-5 pb-4 text-white">
        <div className="flex items-center justify-between px-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to cart"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform hover:bg-white/25 active:scale-90"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="text-center">
            <h1 className="text-[19px] font-extrabold tracking-tight text-white">
              Checkout
            </h1>
            <p className="text-[11.5px] font-medium text-white/65">
              {BUSINESS_CONFIG.name}
            </p>
          </div>

          <span
            className="rounded-full px-3 py-1 text-[11.5px] font-extrabold text-[#111315]"
            style={{ backgroundColor: BUSINESS_CONFIG.accentColor }}
          >
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      {/* Rounded Light Body */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-t-[28px] bg-[#F6F7F9]">
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="text-[16px] font-extrabold text-[#111315]">
              Your cart is empty
            </p>
            <p className="mt-1 text-[13px] text-[#6B7280]">
              Add dishes to your cart before proceeding to checkout.
            </p>
            <button
              type="button"
              onClick={onBackToMenu}
              className="mt-5 rounded-full bg-[#B7F000] px-6 py-2.5 text-[13.5px] font-extrabold text-[#111315]"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            <div className="no-scrollbar flex-1 space-y-3.5 overflow-y-auto px-4 pt-5 pb-5">
              {/* Delivery Address & Instructions */}
              <section className="rounded-[22px] bg-white p-4 shadow-[0_4px_14px_rgba(17,19,21,0.05)]">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-[14.5px] font-extrabold text-[#111315]">
                    Delivery Details
                  </h2>
                  <span className="text-[11.5px] font-semibold text-[#6B7280]">
                    {location}
                  </span>
                </div>

                <div className="space-y-2.5">
                  <label className="flex items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2.5 focus-within:border-[#111315] focus-within:bg-white">
                    <MapPin className="h-4 w-4 shrink-0 text-[#111315]" />
                    <input
                      type="text"
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      placeholder="Street, building & apartment"
                      className="w-full bg-transparent text-[13.5px] font-medium text-[#111315] placeholder:text-[#9CA3AF] focus:outline-none"
                    />
                  </label>

                  <label className="flex items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2.5 focus-within:border-[#111315] focus-within:bg-white">
                    <MessageSquare className="h-4 w-4 shrink-0 text-[#6B7280]" />
                    <input
                      type="text"
                      value={deliveryNote}
                      onChange={(e) => setDeliveryNote(e.target.value)}
                      placeholder="Delivery instructions (e.g. gate code)"
                      className="w-full bg-transparent text-[13px] font-medium text-[#111315] placeholder:text-[#9CA3AF] focus:outline-none"
                    />
                  </label>
                </div>

                {/* Delivery Speed */}
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliverySpeed('standard')}
                    className={`flex flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                      deliverySpeed === 'standard'
                        ? 'border-[#B7F000] bg-[#B7F000]/12 shadow-xs'
                        : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Clock className="h-4 w-4 text-[#111315]" />
                      <span className="text-[11px] font-extrabold text-[#15803D]">
                        Free
                      </span>
                    </div>
                    <span className="mt-1.5 text-[13px] font-bold text-[#111315]">
                      Standard
                    </span>
                    <span className="text-[11px] text-[#6B7280]">15-20 min</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliverySpeed('priority')}
                    className={`flex flex-col items-start rounded-2xl border p-3 text-left transition-all ${
                      deliverySpeed === 'priority'
                        ? 'border-[#B7F000] bg-[#B7F000]/12 shadow-xs'
                        : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Zap className="h-4 w-4 text-[#111315]" />
                      <span className="text-[11px] font-extrabold text-[#111315]">
                        +$2.99
                      </span>
                    </div>
                    <span className="mt-1.5 text-[13px] font-bold text-[#111315]">
                      Priority
                    </span>
                    <span className="text-[11px] text-[#6B7280]">8-12 min</span>
                  </button>
                </div>
              </section>

              {/* Contact Info */}
              <section className="rounded-[22px] bg-white p-4 shadow-[0_4px_14px_rgba(17,19,21,0.05)]">
                <h2 className="mb-3 text-[14.5px] font-extrabold text-[#111315]">
                  Contact Info
                </h2>
                <div className="grid grid-cols-2 gap-2.5">
                  <label className="flex items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2 focus-within:border-[#111315] focus-within:bg-white">
                    <User className="h-3.5 w-3.5 shrink-0 text-[#6B7280]" />
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Your name"
                      className="w-full min-w-0 bg-transparent text-[13px] font-medium text-[#111315] focus:outline-none"
                    />
                  </label>
                  <input
                    type="tel"
                    value={recipientPhone}
                    onChange={(e) => setRecipientPhone(e.target.value)}
                    placeholder="Phone"
                    className="w-full rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-2 text-[13px] font-medium text-[#111315] focus:border-[#111315] focus:bg-white focus:outline-none"
                  />
                </div>
              </section>

              {/* Payment Method */}
              <section className="rounded-[22px] bg-white p-4 shadow-[0_4px_14px_rgba(17,19,21,0.05)]">
                <h2 className="mb-2.5 text-[14.5px] font-extrabold text-[#111315]">
                  Payment Method
                </h2>
                <div className="space-y-2">
                  {PAYMENT_OPTIONS.map(({ id, label, subtitle, icon: Icon }) => {
                    const selected = paymentMethod === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPaymentMethod(id)}
                        className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                          selected
                            ? 'border-[#B7F000] bg-[#B7F000]/12 shadow-xs'
                            : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F3F4F6] text-[#111315]">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-[13.5px] font-bold text-[#111315]">
                              {label}
                            </p>
                            <p className="text-[11px] text-[#6B7280]">{subtitle}</p>
                          </div>
                        </div>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                            selected
                              ? 'border-[#B7F000] bg-[#B7F000] text-[#111315]'
                              : 'border-[#D1D5DB] bg-white'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Courier Tip */}
              <section className="rounded-[22px] bg-white p-4 shadow-[0_4px_14px_rgba(17,19,21,0.05)]">
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="text-[14.5px] font-extrabold text-[#111315]">
                    Courier Tip
                  </h2>
                  <span className="text-[11.5px] font-medium text-[#6B7280]">
                    100% goes to courier
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {TIP_OPTIONS.map((amount) => {
                    const active = tip === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setTip(amount)}
                        className={`rounded-full py-2 text-[12.5px] font-bold transition-all active:scale-95 ${
                          active
                            ? 'bg-[#B7F000] text-[#111315] shadow-xs'
                            : 'bg-[#F3F4F6] text-[#374151] hover:bg-[#E5E7EB]'
                        }`}
                      >
                        {amount === 0 ? 'None' : `$${amount.toFixed(0)}`}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Summary Breakdown */}
              <section className="rounded-[22px] bg-white p-4 shadow-[0_4px_14px_rgba(17,19,21,0.05)]">
                <h2 className="mb-2.5 text-[14.5px] font-extrabold text-[#111315]">
                  Order Summary
                </h2>
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between text-[#4B5563]">
                    <span>Items Subtotal ({itemCount})</span>
                    <span className="font-semibold text-[#111315]">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4B5563]">
                    <span>
                      Delivery ({deliverySpeed === 'priority' ? 'Priority' : 'Standard'})
                    </span>
                    <span
                      className={`font-semibold ${
                        deliveryFee === 0 ? 'text-[#16A34A]' : 'text-[#111315]'
                      }`}
                    >
                      {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  {tip > 0 && (
                    <div className="flex justify-between text-[#4B5563]">
                      <span>Courier Tip</span>
                      <span className="font-semibold text-[#111315]">
                        ${tip.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#F1F3F5] pt-2.5 text-[16px] font-extrabold text-[#111315]">
                    <span>Total to Pay</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </section>
            </div>

            {/* Sticky Confirm CTA */}
            <div className="border-t border-black/[0.06] bg-white px-4 py-3.5 shadow-[0_-6px_20px_rgba(0,0,0,0.05)]">
              <div className="mb-2 flex items-center justify-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                <span>Encrypted checkout • Instant order confirmation</span>
              </div>
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleConfirm}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#B7F000] text-[15px] font-extrabold text-[#111315] shadow-[0_8px_20px_rgba(183,240,0,0.4)] transition-all hover:bg-[#A5DA00] disabled:opacity-75 active:scale-[0.98]"
              >
                {isProcessing ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#111315] border-t-transparent" />
                    <span>Confirming order...</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" strokeWidth={2.4} />
                    <span>Confirm &amp; Pay • ${total.toFixed(2)}</span>
                  </>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
