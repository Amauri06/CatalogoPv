import { useEffect, useState } from 'react';
import {
  Beef,
  Bell,
  ChevronDown,
  Clock,
  Fish,
  Flame,
  Heart,
  LayoutGrid,
  MapPin,
  Phone,
  Pizza,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  CATEGORIES,
  DISHES,
  SAVED_LOCATIONS,
  type Dish,
} from '../data/menuData';
import { ImageWithSkeleton, ProductCardSkeleton } from '../components/Skeletons';

interface HomeScreenProps {
  location: string;
  onChangeLocation: (loc: string) => void;
  favorites: string[];
  cartQuantities: Record<string, number>;
  hasCartItems: boolean;
  onToggleFavorite: (dishId: string) => void;
  onSelectDish: (dish: Dish) => void;
  onQuickAdd: (dish: Dish) => void;
  onOpenExplore: () => void;
  onShowToast: (msg: string) => void;
}

const CATEGORY_ICONS: Record<'All' | Dish['category'], typeof LayoutGrid> = {
  All: LayoutGrid,
  Burgers: Beef,
  Pizza: Pizza,
  Sushi: Fish,
  Tacos: Flame,
  Sides: Sparkles,
};

export function HomeScreen({
  location,
  onChangeLocation,
  favorites,
  cartQuantities,
  hasCartItems,
  onToggleFavorite,
  onSelectDish,
  onQuickAdd,
  onOpenExplore,
  onShowToast,
}: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | Dish['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showLocationMenu, setShowLocationMenu] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  useEffect(() => {
    setIsLoadingProducts(true);
    const timer = setTimeout(() => setIsLoadingProducts(false), 260);
    return () => clearTimeout(timer);
  }, [selectedCategory]);

  const filteredDishes = DISHES.filter((dish) => {
    const matchesCategory =
      selectedCategory === 'All' || dish.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      dish.name.toLowerCase().includes(q) ||
      dish.restaurant.toLowerCase().includes(q) ||
      dish.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const heroBackgroundStyle = {
    backgroundImage: `image-set(url("${BUSINESS_CONFIG.heroImageAvif}") type("image/avif"), url("${BUSINESS_CONFIG.heroImageFallback}") type("image/jpeg"))`,
    backgroundSize: 'cover',
    backgroundPosition: 'center center',
    backgroundRepeat: 'no-repeat',
  };

  return (
    <div className="flex h-full flex-col bg-[#F6F7F9]">
      {/* Scrollable container with safe clearance for FloatingCartBar + BottomTabBar */}
      <div
        className={`no-scrollbar flex-1 overflow-y-auto transition-[padding] duration-200 ${
          hasCartItems ? 'pb-44' : 'pb-28'
        }`}
      >
        {/* Full-Bleed Optimized AVIF/Fallback Restaurant Hero */}
        <section
          style={heroBackgroundStyle}
          className="relative flex min-h-[348px] flex-col justify-between overflow-hidden rounded-b-[32px] bg-[#151618] pt-5 pb-5 text-white shadow-[0_14px_34px_rgba(0,0,0,0.22)]"
        >
          {/* Contrast Dark Gradient Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-black/80 via-black/45 to-[#111315]/92"
          />

          {/* Top Nav Bar (Location + Notification Bell) */}
          <div className="relative z-20 flex items-center justify-between px-4">
            <div className="relative flex flex-col items-start">
              <span className="px-1 text-[11px] font-medium text-white/75">
                Delivery location
              </span>
              <button
                type="button"
                onClick={() => setShowLocationMenu((prev) => !prev)}
                className="mt-0.5 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/60"
              >
                <MapPin
                  className="h-3.5 w-3.5"
                  style={{ color: BUSINESS_CONFIG.accentColor }}
                  strokeWidth={2.5}
                />
                <span className="max-w-[190px] truncate">{location}</span>
                <ChevronDown className="h-3.5 w-3.5 text-white/70" />
              </button>

              {showLocationMenu && (
                <div className="absolute top-14 left-0 z-40 w-56 rounded-2xl border border-white/15 bg-[#1D1F22]/95 p-1.5 shadow-2xl backdrop-blur-xl">
                  {SAVED_LOCATIONS.map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        onChangeLocation(loc);
                        setShowLocationMenu(false);
                        onShowToast(`Delivery set to ${loc}`);
                      }}
                      className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-[12.5px] transition-colors ${
                        loc === location
                          ? 'bg-[#B7F000] font-semibold text-[#111315]'
                          : 'text-white/85 hover:bg-white/10'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{loc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setHasUnread(false);
                onShowToast('Notifications cleared');
              }}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/40 backdrop-blur-md transition-transform hover:bg-black/60 active:scale-95"
              aria-label="Notifications"
            >
              <Bell className="h-[19px] w-[19px] text-white" strokeWidth={2} />
              {hasUnread && (
                <span className="absolute top-2.5 right-3 h-2 w-2 rounded-full bg-[#FF3B30] ring-2 ring-[#1D1F22]" />
              )}
            </button>
          </div>

          {/* Configurable Restaurant Info Header */}
          <div className="relative z-10 mt-9 px-4">
            <span
              className="inline-flex items-center rounded-full border px-3 py-1 text-[10.5px] font-bold tracking-wider uppercase backdrop-blur-md"
              style={{
                borderColor: `${BUSINESS_CONFIG.accentColor}66`,
                backgroundColor: `${BUSINESS_CONFIG.accentColor}22`,
                color: BUSINESS_CONFIG.accentColor,
              }}
            >
              {BUSINESS_CONFIG.badge}
            </span>

            <h1 className="mt-2.5 text-[24px] leading-tight font-extrabold tracking-tight text-white drop-shadow-sm">
              {BUSINESS_CONFIG.name}
            </h1>

            <p className="mt-1.5 text-[12.5px] leading-[1.45] text-white/85">
              {BUSINESS_CONFIG.description}
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-white/90">
              <span className="inline-flex items-center gap-1.5">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: BUSINESS_CONFIG.accentColor }}
                  strokeWidth={2.3}
                />
                <span className="truncate">
                  {BUSINESS_CONFIG.addressPrefix}, {location}
                </span>
              </span>

              <button
                type="button"
                onClick={() =>
                  onShowToast(`Calling ${BUSINESS_CONFIG.name} • ${BUSINESS_CONFIG.phone}`)
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/10 px-2.5 py-1 backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Phone
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: BUSINESS_CONFIG.accentColor }}
                  strokeWidth={2.3}
                />
                <span>{BUSINESS_CONFIG.phone}</span>
              </button>
            </div>
          </div>

          {/* Search Bar & Filter Button */}
          <div className="relative z-20 mt-4 flex items-center gap-2.5 px-4">
            <label className="flex h-12 flex-1 items-center gap-2.5 rounded-full bg-white/95 px-4 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md focus-within:ring-2 focus-within:ring-[#B7F000]">
              <Search className="h-[18px] w-[18px] shrink-0 text-[#8A919C]" strokeWidth={2.2} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dishes, restaurants..."
                className="w-full bg-transparent text-[14px] font-medium text-[#111315] placeholder:text-[#8A919C] focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={onOpenExplore}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#111315] shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md transition-all hover:bg-[#B7F000] active:scale-95"
              aria-label="Open filters"
            >
              <SlidersHorizontal className="h-[18px] w-[18px]" strokeWidth={2.2} />
            </button>
          </div>
        </section>

        {/* Polished Category Chips */}
        <div className="no-scrollbar mt-4 flex snap-x items-center gap-2 overflow-x-auto px-4 py-1.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            const Icon = CATEGORY_ICONS[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex shrink-0 snap-start items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] transition-all duration-200 active:scale-95 ${
                  active
                    ? 'bg-[#B7F000] font-bold text-[#111315] shadow-[0_6px_16px_rgba(183,240,0,0.36)] ring-1 ring-[#9FD100]'
                    : 'border border-black/[0.05] bg-white font-semibold text-[#374151] shadow-[0_2px_8px_rgba(16,18,22,0.04)] hover:border-black/15 hover:text-[#111315]'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    active ? 'scale-110 text-[#111315]' : 'text-[#6B7280]'
                  }`}
                  strokeWidth={2.2}
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Popular Near You */}
        <div className="mt-4 px-4">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-[18px] font-extrabold tracking-tight text-[#111315]">
                Popular Near You
              </h2>
              <p className="text-[11.5px] font-medium text-[#6B7280]">
                {filteredDishes.length}{' '}
                {filteredDishes.length === 1 ? 'dish' : 'dishes'} available
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenExplore}
              className="rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#374151] shadow-xs transition-colors hover:bg-[#151618] hover:text-[#B7F000]"
            >
              See all
            </button>
          </div>

          {isLoadingProducts ? (
            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <ProductCardSkeleton key={idx} />
              ))}
            </div>
          ) : filteredDishes.length === 0 ? (
            <div className="rounded-3xl border border-black/[0.04] bg-white p-8 text-center shadow-sm">
              <p className="text-[14px] font-semibold text-[#111315]">
                No dishes match "{searchQuery}"
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-3 rounded-full bg-[#B7F000] px-4 py-1.5 text-[12.5px] font-bold text-[#111315]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filteredDishes.map((dish) => {
                const isFav = favorites.includes(dish.id);
                const qtyInCart = cartQuantities[dish.id] ?? 0;

                return (
                  <article
                    key={dish.id}
                    className="group flex flex-col overflow-hidden rounded-[22px] border border-black/[0.04] bg-white p-2.5 shadow-[0_4px_16px_rgba(17,19,21,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(17,19,21,0.1)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#151618]">
                      <button
                        type="button"
                        onClick={() => onSelectDish(dish)}
                        className="h-full w-full text-left"
                      >
                        <ImageWithSkeleton
                          src={dish.image}
                          alt={dish.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(dish.id)}
                        aria-label={`Favorite ${dish.name}`}
                        className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-transform active:scale-90"
                      >
                        <Heart
                          className={`h-3.5 w-3.5 transition-colors ${
                            isFav ? 'fill-[#B7F000] text-[#B7F000]' : 'text-white'
                          }`}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectDish(dish)}
                      className="mt-2.5 px-0.5 text-left"
                    >
                      <h3 className="truncate text-[14px] leading-snug font-extrabold tracking-tight text-[#111315]">
                        {dish.name}
                      </h3>
                      <p className="mt-0.5 truncate text-[11px] font-medium text-[#6B7280]">
                        {dish.restaurant}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-[#4B5563]">
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#F3F4F6] px-1.5 py-0.5 font-bold text-[#111315]">
                          <Star className="h-3 w-3 fill-[#F59E0B] text-[#F59E0B]" />
                          {dish.rating.toFixed(1)}
                        </span>
                        <span className="inline-flex items-center gap-0.5 text-[#6B7280]">
                          <Clock className="h-3 w-3" />
                          {dish.prepTime}
                        </span>
                      </div>
                    </button>

                    <div className="mt-auto flex items-center justify-between px-0.5 pt-2.5">
                      <span className="text-[16px] font-extrabold tracking-tight text-[#111315]">
                        ${dish.price.toFixed(2)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(dish)}
                        aria-label={`Add ${dish.name} to cart`}
                        className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#B7F000] text-[#111315] shadow-[0_4px_10px_rgba(183,240,0,0.4)] transition-all hover:bg-[#A5DA00] active:scale-90"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2.6} />
                        {qtyInCart > 0 && (
                          <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#151618] px-1 text-[9.5px] font-bold text-[#B7F000] ring-2 ring-white">
                            {qtyInCart}
                          </span>
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
