import { Home, Search, ShoppingBag, Navigation } from "lucide-react";

export type AppTab = "home" | "explore" | "cart" | "tracking";

interface BottomTabBarProps {
  activeTab: AppTab;
  cartCount: number;
  hasActiveOrder?: boolean;
  accentColor?: string;
  onSelectTab: (tab: AppTab) => void;
}

export function BottomTabBar({
  activeTab,
  cartCount,
  hasActiveOrder = false,
  accentColor = "#B7F000",
  onSelectTab,
}: BottomTabBarProps) {
  const items: Array<{ id: AppTab; label: string; icon: typeof Home }> = [
    { id: "home", label: "Home", icon: Home },
    { id: "explore", label: "Explore", icon: Search },
    { id: "cart", label: "Cart", icon: ShoppingBag },
    { id: "tracking", label: "Tracking", icon: Navigation },
  ];

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#F6F7F9] via-[#F6F7F9]/95 to-transparent px-4 pt-3 pb-3">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex w-full items-center justify-around rounded-[26px] border border-black/[0.06] bg-white/95 px-2 py-1.5 shadow-[0_10px_28px_rgba(15,18,22,0.12)] backdrop-blur-xl"
      >
        {items.map(({ id, label, icon: Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl py-1.5 transition-all duration-200 active:scale-95 ${
                isActive
                  ? "text-[#111315]"
                  : "text-[#7B828E] hover:text-[#111315]"
              }`}
            >
              <div
                className={`relative flex h-7 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                  isActive ? "text-[#111315] shadow-sm" : ""
                }`}
                style={isActive ? { backgroundColor: accentColor } : undefined}
              >
                <Icon
                  className="h-[18px] w-[18px]"
                  strokeWidth={isActive ? 2.4 : 1.9}
                />
                {id === "cart" && cartCount > 0 && (
                  <span
                    className="absolute -top-1 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#151618] px-1 text-[10px] font-bold ring-2 ring-white"
                    style={{ color: accentColor }}
                  >
                    {cartCount}
                  </span>
                )}
                {id === "tracking" && hasActiveOrder && !isActive && (
                  <span
                    className="absolute top-0.5 right-1.5 h-2 w-2 animate-pulse rounded-full ring-2 ring-white"
                    style={{ backgroundColor: accentColor }}
                  />
                )}
              </div>
              <span
                className={`text-[10.5px] leading-tight transition-colors ${
                  isActive ? "font-bold text-[#111315]" : "font-medium"
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
