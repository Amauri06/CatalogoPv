import { useState } from 'react';
import { MapPin, Search, SlidersHorizontal, Star } from 'lucide-react';
import { DISHES, RESTAURANTS, type Dish } from '../data/menuData';
import { ImageWithSkeleton } from '../components/Skeletons';
import dishSmashBurger from '../assets/dish-smash-burger.jpg';
import dishPizza from '../assets/dish-pizza.jpg';
import dishSushi from '../assets/dish-sushi.jpg';
import dishTacos from '../assets/dish-tacos.jpg';

interface ExploreScreenProps {
  location: string;
  hasCartItems: boolean;
  onSelectDish: (dish: Dish) => void;
}

type QuickFilter = 'all' | 'fast' | 'topRated' | 'freeDelivery';

const TOP_CATEGORIES = [
  { id: 'Burgers', label: 'Smash Burgers', image: dishSmashBurger },
  { id: 'Pizza', label: 'Artisan Pizza', image: dishPizza },
  { id: 'Sushi', label: 'Fresh Sushi', image: dishSushi },
  { id: 'Tacos', label: 'Tacos & Grill', image: dishTacos },
] as const;

export function ExploreScreen({
  location,
  hasCartItems,
  onSelectDish,
}: ExploreScreenProps) {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<QuickFilter>('all');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const cityShort = location.split(',')[0];

  const filterChips: Array<{ id: QuickFilter; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'fast', label: 'Under 20 min' },
    { id: 'topRated', label: '4.8+ Rated' },
    { id: 'freeDelivery', label: 'Free Delivery' },
  ];

  const visibleRestaurants = RESTAURANTS.filter((rest) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      rest.name.toLowerCase().includes(q) ||
      rest.cuisine.toLowerCase().includes(q);
    const matchesCat =
      !selectedCategory ||
      rest.cuisine.toLowerCase().includes(selectedCategory.toLowerCase());
    if (!matchesQuery || !matchesCat) return false;

    if (activeFilter === 'fast') return rest.prepMinutes <= 18;
    if (activeFilter === 'topRated') return rest.rating >= 4.9;
    if (activeFilter === 'freeDelivery') return rest.freeDelivery;
    return true;
  });

  const handleOpenFeatured = (dishId: string) => {
    const found = DISHES.find((d) => d.id === dishId) ?? DISHES[0];
    onSelectDish(found);
  };

  const handleCategoryClick = (catId: string) => {
    setSelectedCategory((prev) => (prev === catId ? null : catId));
  };

  return (
    <div className="flex h-full flex-col bg-[#151618]">
      {/* Dark Header */}
      <div className="slate-texture shrink-0 pt-5 pb-5">
        <div className="flex items-center justify-between px-5">
          <h1 className="text-[26px] font-extrabold tracking-tight text-white">
            Explore
          </h1>
          <span className="flex items-center gap-1 rounded-full border border-[#B7F000]/30 bg-[#B7F000]/15 px-3 py-1 text-[12px] font-semibold text-[#B7F000]">
            <MapPin className="h-3.5 w-3.5" />
            {cityShort}
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2.5 px-4">
          <label className="flex h-12 flex-1 items-center gap-2.5 rounded-full bg-white px-4 shadow-md">
            <Search className="h-[18px] w-[18px] shrink-0 text-[#8A919C]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search burgers, sushi, tacos..."
              className="w-full bg-transparent text-[14px] font-medium text-[#111315] placeholder:text-[#8A919C] focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory(null);
              setQuery('');
              setActiveFilter('all');
            }}
            title="Reset explore filters"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B7F000] text-[#111315] shadow-[0_6px_16px_rgba(183,240,0,0.35)] transition-transform active:scale-95"
          >
            <SlidersHorizontal className="h-[18px] w-[18px]" strokeWidth={2.3} />
          </button>
        </div>
      </div>

      {/* Rounded Light Body */}
      <div
        className={`no-scrollbar flex-1 overflow-y-auto rounded-t-[28px] bg-[#F6F7F9] px-4 pt-5 transition-[padding] duration-200 ${
          hasCartItems ? 'pb-44' : 'pb-28'
        }`}
      >
        {/* Quick Filter Chips */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          {filterChips.map((chip) => {
            const active = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActiveFilter(chip.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all active:scale-95 ${
                  active
                    ? 'bg-[#151618] text-[#B7F000] shadow-sm'
                    : 'bg-white text-[#23262B] shadow-[0_2px_8px_rgba(0,0,0,0.05)]'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Top Categories 2x2 */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[17px] font-extrabold tracking-tight text-[#111315]">
              Top Categories
            </h2>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-[12px] font-semibold text-[#5E6570] underline"
              >
                Show all
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {TOP_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`overflow-hidden rounded-[20px] bg-white p-2 text-left shadow-[0_4px_14px_rgba(17,19,21,0.05)] transition-all active:scale-[0.98] ${
                    isSelected ? 'ring-2 ring-[#B7F000]' : ''
                  }`}
                >
                  <div className="h-[78px] w-full overflow-hidden rounded-xl bg-[#151618]">
                    <ImageWithSkeleton
                      src={cat.image}
                      alt={cat.label}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 px-1 text-[13.5px] font-bold text-[#111315]">
                    {cat.label}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Restaurants */}
        <div className="mt-6">
          <h2 className="mb-3 text-[17px] font-extrabold tracking-tight text-[#111315]">
            Featured Restaurants
          </h2>

          {visibleRestaurants.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 text-center text-[13px] font-medium text-[#6B7280] shadow-sm">
              No matching restaurants for the selected filter.
            </div>
          ) : (
            <div className="space-y-3">
              {visibleRestaurants.map((rest) => (
                <button
                  key={rest.id}
                  type="button"
                  onClick={() => handleOpenFeatured(rest.featuredDishId)}
                  className="group w-full overflow-hidden rounded-[22px] bg-white p-2.5 text-left shadow-[0_4px_16px_rgba(17,19,21,0.06)] transition-transform active:scale-[0.99]"
                >
                  <div className="relative h-24 w-full overflow-hidden rounded-2xl bg-[#151618]">
                    <ImageWithSkeleton
                      src={rest.image}
                      alt={rest.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between px-1">
                    <div>
                      <h3 className="text-[14.5px] font-extrabold text-[#111315]">
                        {rest.name}
                      </h3>
                      <p className="text-[11.5px] font-medium text-[#6B7280]">
                        {rest.cuisine}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#111315]">
                      <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                      <span>{rest.rating.toFixed(1)}</span>
                      <span className="text-[#CBD5E1]">|</span>
                      <span className="text-[#6B7280]">{rest.deliveryTime}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
