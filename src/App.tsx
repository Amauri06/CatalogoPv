import { useCallback, useRef, useState } from 'react';
import { Smartphone, Maximize2 } from 'lucide-react';
import { BottomTabBar, type AppTab } from './components/BottomTabBar';
import { FloatingCartBar } from './components/FloatingCartBar';
import {
  BUSINESS_CONFIG,
  DISHES,
  SAVED_LOCATIONS,
  type CartItem,
  type Dish,
  type ExtraOption,
} from './data/menuData';
import { HomeScreen } from './screens/HomeScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { DishDetailModal } from './screens/DishDetailModal';
import { CartScreen } from './screens/CartScreen';
import {
  CheckoutScreen,
  type CheckoutConfirmation,
} from './screens/CheckoutScreen';
import { TrackingScreen, type OrderRecord } from './screens/TrackingScreen';

const INITIAL_CART: CartItem[] = [
  {
    cartKey: 'truffle-smash__cheddar-truffle-fries',
    dish: DISHES[0],
    selectedExtras: [DISHES[0].extras[0], DISHES[0].extras[2]],
    quantity: 1,
  },
  {
    cartKey: 'crispy-fries__',
    dish: DISHES[5],
    selectedExtras: [],
    quantity: 1,
  },
];

const INITIAL_ORDERS: OrderRecord[] = [
  {
    number: '4821',
    createdAt: 'Today, 12:13 PM',
    location: `742 Market St, ${SAVED_LOCATIONS[0]}`,
    deliveryNote: 'Leave at front door',
    paymentMethod: 'Apple Pay',
    status: 'in_progress',
    items: INITIAL_CART,
    subtotal: 23.40,
    deliveryFee: 0,
    tip: 2,
    total: 25.40,
  },
  {
    number: '4789',
    createdAt: 'Yesterday, 7:42 PM',
    location: `742 Market St, ${SAVED_LOCATIONS[0]}`,
    deliveryNote: 'Ring bell once',
    paymentMethod: 'Visa •••• 4821',
    status: 'delivered',
    items: [
      {
        cartKey: 'wood-fired-pizza__hot-honey',
        dish: DISHES[2],
        selectedExtras: [DISHES[2].extras[1]],
        quantity: 1,
      },
      {
        cartKey: 'crispy-fries__',
        dish: DISHES[5],
        selectedExtras: [],
        quantity: 1,
      },
    ],
    subtotal: 21.25,
    deliveryFee: 0,
    tip: 2,
    total: 23.25,
  },
  {
    number: '4714',
    createdAt: 'Nov 29, 1:15 PM',
    location: `742 Market St, ${SAVED_LOCATIONS[0]}`,
    paymentMethod: 'Apple Pay',
    status: 'delivered',
    items: [
      {
        cartKey: 'salmon-sushi-set__edamame',
        dish: DISHES[3],
        selectedExtras: [DISHES[3].extras[1]],
        quantity: 1,
      },
      {
        cartKey: 'birria-tacos__guac',
        dish: DISHES[4],
        selectedExtras: [DISHES[4].extras[0]],
        quantity: 1,
      },
    ],
    subtotal: 35.90,
    deliveryFee: 0,
    tip: 4,
    total: 39.90,
  },
];

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [framed, setFramed] = useState(true);

  const [location, setLocation] = useState(SAVED_LOCATIONS[0]);
  const [favorites, setFavorites] = useState<string[]>(['truffle-smash', 'wood-fired-pizza']);
  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  const toggleFavorite = (dishId: string) => {
    setFavorites((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId]
    );
  };

  const addToCart = (dish: Dish, extras: ExtraOption[], quantity: number) => {
    const extraKey = extras
      .map((e) => e.id)
      .sort()
      .join('-');
    const cartKey = `${dish.id}__${extraKey}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { cartKey, dish, selectedExtras: extras, quantity }];
    });

    setSelectedDish(null);
    showToast(`Added ${dish.name} to cart`);
  };

  const updateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleConfirmCheckout = (details: CheckoutConfirmation) => {
    const now = new Date();
    const formattedTime = now.toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
    const newOrder: OrderRecord = {
      number: String(Math.floor(4000 + Math.random() * 5999)),
      createdAt: `Today, ${formattedTime}`,
      location: details.deliveryAddress,
      deliveryNote: details.deliveryNote,
      paymentMethod: details.paymentMethod,
      status: 'in_progress',
      items: cart,
      subtotal: details.subtotal,
      deliveryFee: details.deliveryFee,
      tip: details.tip,
      total: details.total,
    };
    setOrders((prev) => [
      newOrder,
      ...prev.map((o) => ({ ...o, status: 'delivered' as const })),
    ]);
    setCart([]);
    setShowCheckout(false);
    setActiveTab('tracking');
    showToast('Order confirmed! Live tracking active');
  };

  const handleReorder = (order: OrderRecord) => {
    setCart((prev) => {
      const merged = [...prev];
      for (const orderItem of order.items) {
        const idx = merged.findIndex((i) => i.cartKey === orderItem.cartKey);
        if (idx >= 0) {
          merged[idx] = {
            ...merged[idx],
            quantity: merged[idx].quantity + orderItem.quantity,
          };
        } else {
          merged.push({ ...orderItem });
        }
      }
      return merged;
    });
    setActiveTab('cart');
    showToast(`Added items from Order #${order.number} to cart`);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const extrasSum = item.selectedExtras.reduce((s, e) => s + e.price, 0);
    return sum + (item.dish.price + extrasSum) * item.quantity;
  }, 0);

  const cartQuantities = cart.reduce<Record<string, number>>((acc, item) => {
    acc[item.dish.id] = (acc[item.dish.id] ?? 0) + item.quantity;
    return acc;
  }, {});

  const jumpTo = (
    screen: 'home' | 'explore' | 'detail' | 'cart' | 'checkout' | 'tracking'
  ) => {
    setSelectedDish(null);
    setShowCheckout(false);
    if (screen === 'detail') {
      setSelectedDish(DISHES[0]);
      return;
    }
    if (screen === 'checkout') {
      setActiveTab('cart');
      setShowCheckout(true);
      return;
    }
    setActiveTab(screen);
  };

  const currentQuickId = showCheckout
    ? 'checkout'
    : selectedDish
      ? 'detail'
      : activeTab;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0C0E] sm:px-4 sm:py-5">
      {/* Desktop Prototype Toolbar */}
      <div className="mb-3 hidden flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/10 bg-[#151618]/90 px-3 py-1.5 shadow-xl backdrop-blur-md sm:flex">
        {(
          [
            ['home', 'Home'],
            ['explore', 'Explore'],
            ['detail', 'Product'],
            ['cart', 'Cart'],
            ['checkout', 'Checkout'],
            ['tracking', 'Tracking'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => jumpTo(id)}
            className={`rounded-full px-3 py-1 text-[12px] font-semibold transition-colors ${
              currentQuickId === id
                ? 'bg-[#B7F000] text-[#111315]'
                : 'text-white/70 hover:bg-white/10 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}

        <div className="mx-1 h-4 w-px bg-white/15" />

        <button
          type="button"
          onClick={() => setFramed((f) => !f)}
          className="flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium text-white/75 hover:bg-white/10 hover:text-white"
          title="Toggle phone bezel"
        >
          {framed ? (
            <>
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Clean View</span>
            </>
          ) : (
            <>
              <Smartphone className="h-3.5 w-3.5" />
              <span>Phone Frame</span>
            </>
          )}
        </button>
      </div>

      {/* Native Mobile App Viewport */}
      <main
        className={`relative w-full overflow-hidden bg-[#F6F7F9] transition-all duration-300 ${
          framed
            ? 'h-screen sm:h-[844px] sm:w-[390px] sm:rounded-[52px] sm:border-[10px] sm:border-[#1E2024] sm:shadow-[0_30px_90px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.12)]'
            : 'h-screen sm:h-[844px] sm:w-[390px] sm:rounded-[34px] sm:shadow-[0_25px_70px_rgba(0,0,0,0.65)]'
        }`}
      >
        {/* Active Tab View */}
        {activeTab === 'home' && (
          <HomeScreen
            location={location}
            onChangeLocation={setLocation}
            favorites={favorites}
            cartQuantities={cartQuantities}
            hasCartItems={cartCount > 0}
            onToggleFavorite={toggleFavorite}
            onSelectDish={(dish) => setSelectedDish(dish)}
            onQuickAdd={(dish) => addToCart(dish, [], 1)}
            onOpenExplore={() => setActiveTab('explore')}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'explore' && (
          <ExploreScreen
            location={location}
            hasCartItems={cartCount > 0}
            onSelectDish={(dish) => setSelectedDish(dish)}
          />
        )}

        {activeTab === 'cart' && (
          <CartScreen
            items={cart}
            location={location}
            onUpdateQty={updateCartQty}
            onClearCart={() => {
              setCart([]);
              showToast('Cart cleared');
            }}
            onBack={() => setActiveTab('home')}
            onProceedToCheckout={() => setShowCheckout(true)}
          />
        )}

        {activeTab === 'tracking' && (
          <TrackingScreen
            orders={orders}
            onBackHome={() => setActiveTab('home')}
            onReorder={handleReorder}
            onShowToast={showToast}
          />
        )}

        {/* Floating Cart Summary Bar + Bottom Tab Bar */}
        {activeTab !== 'cart' && !selectedDish && !showCheckout && (
          <>
            {activeTab !== 'tracking' && (
              <FloatingCartBar
                itemCount={cartCount}
                subtotal={cartSubtotal}
                accentColor={BUSINESS_CONFIG.accentColor}
                onOpenCart={() => setActiveTab('cart')}
              />
            )}
            <BottomTabBar
              activeTab={activeTab}
              cartCount={cartCount}
              hasActiveOrder={orders[0]?.status === 'in_progress'}
              accentColor={BUSINESS_CONFIG.accentColor}
              onSelectTab={(tab) => setActiveTab(tab)}
            />
          </>
        )}

        {/* Dish Detail Overlay */}
        {selectedDish && (
          <DishDetailModal
            dish={selectedDish}
            isFavorite={favorites.includes(selectedDish.id)}
            onToggleFavorite={() => toggleFavorite(selectedDish.id)}
            onClose={() => setSelectedDish(null)}
            onAddToCart={addToCart}
          />
        )}

        {/* Checkout Overlay */}
        {showCheckout && (
          <CheckoutScreen
            items={cart}
            location={location}
            onBack={() => setShowCheckout(false)}
            onBackToMenu={() => {
              setShowCheckout(false);
              setActiveTab('home');
            }}
            onConfirmOrder={handleConfirmCheckout}
          />
        )}

        {/* Native Toast Notification */}
        {toast && (
          <div className="pointer-events-none absolute inset-x-0 top-14 z-50 flex justify-center px-6">
            <div className="rounded-full border border-white/15 bg-[#151618]/92 px-4 py-2 text-[12.5px] font-semibold text-[#B7F000] shadow-xl backdrop-blur-md">
              {toast}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
