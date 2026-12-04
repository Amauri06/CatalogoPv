import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Flame,
  Heart,
  Minus,
  Plus,
  Star,
} from 'lucide-react';
import { ImageWithSkeleton } from '../components/Skeletons';
import type { Dish, ExtraOption } from '../data/menuData';

interface DishDetailModalProps {
  dish: Dish;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onClose: () => void;
  onAddToCart: (dish: Dish, selectedExtras: ExtraOption[], quantity: number) => void;
}

export function DishDetailModal({
  dish,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddToCart,
}: DishDetailModalProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    dish.extras.length > 0 ? [dish.extras[0].id] : []
  );
  const [quantity, setQuantity] = useState(1);

  const toggleExtra = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedExtras = dish.extras.filter((ex) => selectedIds.includes(ex.id));
  const extrasTotal = selectedExtras.reduce((sum, ex) => sum + ex.price, 0);
  const unitPrice = dish.price + extrasTotal;
  const lineTotal = unitPrice * quantity;

  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-[#151618]">
      {/* Top Hero */}
      <div className="slate-texture relative h-[42%] shrink-0 overflow-hidden">
        <ImageWithSkeleton
          src={dish.image}
          alt={dish.name}
          wrapperClassName="absolute inset-0 h-full w-full"
          className="h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/15 to-black/60" />

        {/* Floating Top Controls */}
        <div className="relative z-20 flex items-center justify-between px-4 pt-5">
          <button
            type="button"
            onClick={onClose}
            aria-label="Go back"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-transform hover:bg-black/60 active:scale-90"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11.5px] font-semibold text-white/95 backdrop-blur-md">
            {dish.restaurant}
          </span>

          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label="Toggle favorite"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white backdrop-blur-md transition-transform hover:bg-black/60 active:scale-90"
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                isFavorite ? 'fill-[#B7F000] text-[#B7F000]' : 'text-white'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Rounded White Detail Sheet */}
      <div className="relative z-10 -mt-6 flex flex-1 flex-col overflow-hidden rounded-t-[30px] bg-white shadow-[0_-10px_30px_rgba(0,0,0,0.22)]">
        <div className="no-scrollbar flex-1 overflow-y-auto px-5 pt-5 pb-4">
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#E5E7EB]" />

          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-[22px] leading-tight font-extrabold tracking-tight text-[#111315]">
                {dish.name}
              </h1>
              <p className="mt-0.5 text-[12.5px] font-semibold text-[#6B7280]">
                Base price ${dish.price.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Metadata Pills */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] px-3 py-1 text-[12px] font-semibold text-[#111315]">
              <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {dish.rating.toFixed(1)}
              <span className="font-normal text-[#6B7280]">({dish.reviews})</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] px-3 py-1 text-[12px] font-medium text-[#374151]">
              <Clock className="h-3.5 w-3.5 text-[#6B7280]" />
              {dish.prepTime}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F3F4F6] px-3 py-1 text-[12px] font-medium text-[#374151]">
              <Flame className="h-3.5 w-3.5 text-[#6B7280]" />
              {dish.calories} kcal
            </span>
          </div>

          <p className="mt-3.5 text-[13.5px] leading-relaxed text-[#4B5563]">
            {dish.description}
          </p>

          {/* Key Ingredients */}
          {dish.ingredients.length > 0 && (
            <div className="mt-4">
              <h2 className="text-[13px] font-bold tracking-wide text-[#6B7280] uppercase">
                Ingredients
              </h2>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {dish.ingredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full border border-black/[0.06] bg-[#F6F7F9] px-3 py-1 text-[12px] font-medium text-[#1F2937]"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Extras */}
          {dish.extras.length > 0 && (
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <h2 className="text-[15.5px] font-extrabold tracking-tight text-[#111315]">
                  Customize Extras
                </h2>
                <span className="text-[11.5px] font-medium text-[#6B7280]">
                  Optional
                </span>
              </div>
              <div className="mt-2.5 space-y-2">
                {dish.extras.map((extra) => {
                  const checked = selectedIds.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-3.5 py-3 text-left transition-all active:scale-[0.99] ${
                        checked
                          ? 'border-[#B7F000] bg-[#B7F000]/12 shadow-xs'
                          : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                      }`}
                    >
                      <div>
                        <span className="block text-[13.5px] font-bold text-[#111315]">
                          {extra.name}
                        </span>
                        <span className="text-[12px] font-medium text-[#6B7280]">
                          +${extra.price.toFixed(2)}
                        </span>
                      </div>
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                          checked
                            ? 'border-[#B7F000] bg-[#B7F000] text-[#111315]'
                            : 'border-[#D1D5DB] bg-white'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Checkout Bar */}
        <div className="border-t border-[#F1F3F5] bg-white px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 items-center gap-3 rounded-full bg-[#F3F4F6] px-3.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#111315] transition-colors hover:bg-white active:scale-90"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-[16px] text-center text-[15px] font-bold text-[#111315]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#111315] transition-colors hover:bg-white active:scale-90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(dish, selectedExtras, quantity)}
              className="flex h-12 flex-1 items-center justify-center rounded-full bg-[#B7F000] px-5 text-[15px] font-extrabold text-[#111315] shadow-[0_6px_18px_rgba(183,240,0,0.4)] transition-transform hover:bg-[#A5DA00] active:scale-[0.98]"
            >
              Add to Cart • ${lineTotal.toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
