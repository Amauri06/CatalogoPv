import {
  ArrowLeft,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { ImageWithSkeleton } from '../components/Skeletons';
import type { CartItem } from '../data/menuData';

interface CartScreenProps {
  items: CartItem[];
  location: string;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onClearCart: () => void;
  onBack: () => void;
  onProceedToCheckout: () => void;
}

export function CartScreen({
  items,
  location,
  onUpdateQty,
  onClearCart,
  onBack,
  onProceedToCheckout,
}: CartScreenProps) {
  const subtotal = items.reduce((sum, item) => {
    const extrasSum = item.selectedExtras.reduce((s, e) => s + e.price, 0);
    return sum + (item.dish.price + extrasSum) * item.quantity;
  }, 0);

  const total = subtotal;

  return (
    <div className="flex h-full flex-col bg-[#151618]">
      {/* Dark Compact Header */}
      <div className="slate-texture shrink-0 pt-5 pb-4">
        <div className="flex items-center justify-between px-4">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform hover:bg-white/25 active:scale-90"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-[19px] font-extrabold tracking-tight text-white">
            My Cart
          </h1>
          <button
            type="button"
            onClick={onClearCart}
            disabled={items.length === 0}
            aria-label="Clear cart"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform hover:bg-white/25 disabled:opacity-40 active:scale-90"
          >
            <Trash2 className="h-[18px] w-[18px]" />
          </button>
        </div>

        <div className="mt-3 flex justify-center px-4">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[12px] font-medium text-white/95 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#B7F000]" strokeWidth={2.4} />
            <span>
              Deliver to: <strong className="font-semibold">{location}</strong> • 15-20 min
            </span>
          </div>
        </div>
      </div>

      {/* Rounded Light Body */}
      <div className="flex flex-1 flex-col overflow-hidden rounded-t-[28px] bg-[#F6F7F9]">
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
              <ShoppingBag className="h-7 w-7 text-[#151618]" />
            </div>
            <h2 className="mt-4 text-[18px] font-extrabold text-[#111315]">
              Your cart is empty
            </h2>
            <p className="mt-1.5 text-[13px] text-[#6B7280]">
              Add a smash burger or wood-fired pizza to get started.
            </p>
            <button
              type="button"
              onClick={onBack}
              className="mt-5 rounded-full bg-[#B7F000] px-6 py-3 text-[14px] font-extrabold text-[#111315] shadow-[0_6px_18px_rgba(183,240,0,0.35)] transition-transform active:scale-95"
            >
              Explore Menu
            </button>
          </div>
        ) : (
          <>
            <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto px-4 pt-5 pb-4">
              {/* Cart Items */}
              {items.map((item) => {
                const extrasSum = item.selectedExtras.reduce(
                  (s, e) => s + e.price,
                  0
                );
                const unitPrice = item.dish.price + extrasSum;
                const extrasLabel =
                  item.selectedExtras.length > 0
                    ? item.selectedExtras.map((e) => e.name).join(', ')
                    : 'Regular';

                return (
                  <div
                    key={item.cartKey}
                    className="flex items-center gap-3 rounded-[22px] bg-white p-3 shadow-[0_4px_14px_rgba(17,19,21,0.05)]"
                  >
                    <div className="h-[74px] w-[74px] shrink-0 overflow-hidden rounded-2xl bg-[#151618]">
                      <ImageWithSkeleton
                        src={item.dish.image}
                        alt={item.dish.name}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-[14.5px] font-extrabold text-[#111315]">
                        {item.dish.name}
                      </h3>
                      <p className="mt-0.5 truncate text-[12px] text-[#6B7280]">
                        {extrasLabel}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[15px] font-extrabold text-[#111315]">
                          ${(unitPrice * item.quantity).toFixed(2)}
                        </span>

                        <div className="flex items-center gap-2 rounded-full bg-[#F3F4F6] px-2 py-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, -1)}
                            aria-label="Decrease"
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#111315] hover:bg-white active:scale-90"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[14px] text-center text-[13px] font-bold text-[#111315]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartKey, 1)}
                            aria-label="Increase"
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#111315] hover:bg-white active:scale-90"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Subtotal Breakdown Card */}
              <div className="rounded-[22px] bg-white p-4 shadow-[0_4px_14px_rgba(17,19,21,0.05)]">
                <div className="space-y-2 text-[13.5px]">
                  <div className="flex justify-between text-[#4B5563]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#111315]">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#4B5563]">
                    <span>Standard Delivery</span>
                    <span className="font-semibold text-[#16A34A]">Free</span>
                  </div>
                  <div className="flex justify-between border-t border-[#F1F3F5] pt-2.5 text-[16px] font-extrabold text-[#111315]">
                    <span>Estimated Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Sticky CTA */}
            <div className="bg-white px-4 py-3.5 shadow-[0_-6px_20px_rgba(0,0,0,0.05)]">
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="flex h-12 w-full items-center justify-center rounded-full bg-[#B7F000] text-[15px] font-extrabold text-[#111315] shadow-[0_8px_20px_rgba(183,240,0,0.4)] transition-transform hover:bg-[#A5DA00] active:scale-[0.98]"
              >
                Proceed to Checkout • ${total.toFixed(2)}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
