import { ChevronRight, ShoppingBag } from 'lucide-react';

interface FloatingCartBarProps {
  itemCount: number;
  subtotal: number;
  accentColor?: string;
  onOpenCart: () => void;
}

export function FloatingCartBar({
  itemCount,
  subtotal,
  accentColor = '#B7F000',
  onOpenCart,
}: FloatingCartBarProps) {
  if (itemCount <= 0) return null;

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[78px] z-30 px-4">
      <button
        type="button"
        onClick={onOpenCart}
        className="pointer-events-auto flex w-full items-center justify-between rounded-[22px] border border-white/10 bg-[#151618]/95 px-4 py-3 text-white shadow-[0_12px_32px_rgba(0,0,0,0.28)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#111315] shadow-sm"
            style={{ backgroundColor: accentColor }}
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={2.4} />
          </div>
          <div className="text-left">
            <p className="text-[13.5px] leading-tight font-extrabold tracking-tight">
              View Cart
            </p>
            <p className="mt-0.5 text-[11.5px] font-medium text-white/70">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} added
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-right">
            <span className="block text-[10px] font-medium tracking-wide text-white/60 uppercase">
              Subtotal
            </span>
            <span
              className="text-[15.5px] leading-tight font-extrabold"
              style={{ color: accentColor }}
            >
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white">
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
      </button>
    </div>
  );
}
