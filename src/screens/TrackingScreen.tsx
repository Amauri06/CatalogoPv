import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bike,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  History,
  Home,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Printer,
  ReceiptText,
  RotateCcw,
  Star,
  Utensils,
  X,
} from 'lucide-react';
import { BUSINESS_CONFIG, type CartItem } from '../data/menuData';
import { ImageWithSkeleton } from '../components/Skeletons';

export interface OrderRecord {
  number: string;
  createdAt: string;
  location: string;
  deliveryNote?: string;
  paymentMethod: string;
  status: 'in_progress' | 'delivered';
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tip: number;
  total: number;
}

interface TrackingScreenProps {
  orders: OrderRecord[];
  onBackHome: () => void;
  onReorder: (order: OrderRecord) => void;
  onShowToast: (msg: string) => void;
}

const STEPS = ['Confirmed', 'Preparing', 'On the way', 'Delivered'] as const;

export function TrackingScreen({
  orders,
  onBackHome,
  onReorder,
  onShowToast,
}: TrackingScreenProps) {
  const [viewMode, setViewMode] = useState<'live' | 'history'>('live');
  const [stepIndex, setStepIndex] = useState(2); // "On the way" active by default
  const [receiptOrder, setReceiptOrder] = useState<OrderRecord | null>(null);

  const activeOrder = orders[0];

  useEffect(() => {
    setStepIndex(2);
  }, [activeOrder?.number]);

  useEffect(() => {
    if (viewMode !== 'live' || stepIndex >= 3) return;
    const timer = setTimeout(() => {
      setStepIndex((prev) => Math.min(3, prev + 1));
    }, 9000);
    return () => clearTimeout(timer);
  }, [stepIndex, viewMode]);

  const etaMinutes = stepIndex === 3 ? 0 : stepIndex === 2 ? 12 : 18;

  const formatOrderSummary = (order: OrderRecord) => {
    const count = order.items.reduce((sum, item) => sum + item.quantity, 0);
    const firstName = order.items[0]?.dish.name ?? 'Order';
    return `${count} ${count === 1 ? 'item' : 'items'} • ${firstName}${
      count > 1 ? ` +${count - 1}` : ''
    }`;
  };

  return (
    <div className="relative flex h-full flex-col bg-[#141517]">
      {viewMode === 'history' ? (
        /* Order History View */
        <div className="flex h-full flex-col bg-[#151618]">
          <div className="slate-texture shrink-0 pt-5 pb-4 text-white">
            <div className="flex items-center justify-between px-4">
              <button
                type="button"
                onClick={onBackHome}
                aria-label="Back to home"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-transform hover:bg-white/25 active:scale-90"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="text-center">
                <h1 className="text-[19px] font-extrabold tracking-tight text-white">
                  Order History
                </h1>
                <p className="text-[11.5px] font-medium text-white/65">
                  {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
                </p>
              </div>

              <div className="w-10" />
            </div>

            {/* Mode Switcher */}
            <div className="mt-4 px-4">
              <div className="grid grid-cols-2 rounded-full border border-white/10 bg-black/35 p-1 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => setViewMode('live')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-[12.5px] font-bold text-white/75 transition-colors hover:text-white"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Live Tracking</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('history')}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B7F000] py-2 text-[12.5px] font-extrabold text-[#111315] shadow-sm"
                >
                  <History className="h-3.5 w-3.5" />
                  <span>Past Orders ({orders.length})</span>
                </button>
              </div>
            </div>
          </div>

          <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto rounded-t-[28px] bg-[#F6F7F9] px-4 pt-5 pb-28">
            {orders.map((order, idx) => {
              const isLive = idx === 0 && order.status === 'in_progress' && stepIndex < 3;
              const previewItems = order.items.slice(0, 3);

              return (
                <article
                  key={order.number}
                  className="rounded-[22px] border border-black/[0.04] bg-white p-3.5 shadow-[0_4px_14px_rgba(17,19,21,0.05)]"
                >
                  {/* Top Row: Order # + Date + Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[14.5px] font-extrabold text-[#111315]">
                          Order #{order.number}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold ${
                            isLive
                              ? 'bg-[#B7F000] text-[#111315]'
                              : 'bg-[#DCFCE7] text-[#15803D]'
                          }`}
                        >
                          {isLive ? 'On the way' : 'Delivered'}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#6B7280]">
                        {order.createdAt} • {order.paymentMethod}
                      </p>
                    </div>
                    <span className="text-[15.5px] font-extrabold text-[#111315]">
                      ${order.total.toFixed(2)}
                    </span>
                  </div>

                  {/* Dish Thumbnails + Summary */}
                  <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#F6F7F9] p-2.5">
                    <div className="flex -space-x-2.5">
                      {previewItems.map((item) => (
                        <div
                          key={item.cartKey}
                          className="h-10 w-10 overflow-hidden rounded-xl bg-[#151618] ring-2 ring-white"
                        >
                          <ImageWithSkeleton
                            src={item.dish.image}
                            alt={item.dish.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-[#111315]">
                        {formatOrderSummary(order)}
                      </p>
                      <p className="truncate text-[11.5px] text-[#6B7280]">
                        {order.location}
                      </p>
                    </div>
                  </div>

                  {/* Actions: View Receipt + Reorder / Track */}
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setReceiptOrder(order)}
                      className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border border-black/10 bg-white text-[12px] font-bold text-[#111315] transition-colors hover:bg-[#F3F4F6] active:scale-95"
                    >
                      <ReceiptText className="h-3.5 w-3.5" />
                      <span>View Receipt</span>
                    </button>

                    {isLive ? (
                      <button
                        type="button"
                        onClick={() => setViewMode('live')}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#B7F000] text-[12px] font-extrabold text-[#111315] shadow-xs transition-transform active:scale-95"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>Track Live</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onReorder(order)}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#151618] text-[12px] font-bold text-[#B7F000] transition-transform hover:bg-black active:scale-95"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reorder</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        /* Live Order Tracking View */
        <>
          {/* Dark Mode City Map */}
          <div className="relative h-[44%] shrink-0 overflow-hidden bg-[#141517]">
            <svg
              viewBox="0 0 390 400"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="xMidYMid slice"
            >
              <rect width="390" height="400" fill="#141517" />
              <g stroke="#202328" strokeWidth="8" fill="none">
                <path d="M-20 75 L410 195" />
                <path d="M-20 180 L410 55" />
                <path d="M-20 290 L410 175" />
                <path d="M55 -10 L175 410" />
                <path d="M180 -10 L300 410" />
                <path d="M295 -10 L125 410" />
              </g>
              <g stroke="#1A1D21" strokeWidth="3" fill="none">
                <path d="M0 130 L390 250" />
                <path d="M0 235 L390 110" />
                <path d="M115 0 L240 400" />
              </g>

              <path
                d="M 86 128 L 106 154 L 68 186 L 172 292 L 280 186 L 304 206 L 320 172"
                fill="none"
                stroke="#B7F000"
                strokeWidth="10"
                strokeOpacity="0.22"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 86 128 L 106 154 L 68 186 L 172 292 L 280 186 L 304 206 L 320 172"
                fill="none"
                stroke="#B7F000"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 86 128 L 106 154 L 68 186 L 172 292 L 280 186 L 304 206 L 320 172"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="6 12"
                strokeOpacity="0.55"
                className="animate-route-dash"
              />
            </svg>

            {/* Overlay Header */}
            <div className="relative z-20 flex items-center justify-between px-4 pt-5">
              <button
                type="button"
                onClick={onBackHome}
                aria-label="Back to home"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/55 text-white backdrop-blur-md transition-transform hover:bg-black/75 active:scale-90"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3.5 py-1.5 text-[12.5px] font-semibold text-white backdrop-blur-md">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#B7F000]" />
                <span>
                  {stepIndex === 3 ? (
                    <strong className="text-[#B7F000]">Delivered!</strong>
                  ) : (
                    <>
                      Arriving in{' '}
                      <strong className="text-[#B7F000]">{etaMinutes} min</strong>
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* Restaurant Pin */}
            <div className="absolute left-[18%] top-[29%] flex flex-col items-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#1C1E22] text-[#B7F000] shadow-lg">
                <Utensils className="h-4 w-4" />
              </div>
            </div>

            {/* Courier Rider Pin */}
            <div
              className="absolute transition-all duration-1000 ease-out"
              style={{
                left: stepIndex === 3 ? '78%' : stepIndex === 2 ? '56%' : '26%',
                top: stepIndex === 3 ? '38%' : stepIndex === 2 ? '54%' : '44%',
              }}
            >
              <div className="flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#B7F000] bg-white text-[#111315] shadow-[0_0_20px_rgba(183,240,0,0.65)]">
                <Bike className="h-5 w-5" strokeWidth={2.3} />
              </div>
            </div>

            {/* Home Pin */}
            <div className="absolute right-[13%] top-[34%] flex flex-col items-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#111315] shadow-xl">
                <Home className="h-4 w-4" strokeWidth={2.4} />
              </div>
              <span className="mt-1 h-2 w-2 rounded-full bg-[#B7F000] ring-4 ring-[#B7F000]/25" />
            </div>
          </div>

          {/* White Bottom Tracking Sheet */}
          <div className="no-scrollbar relative -mt-5 flex-1 overflow-y-auto rounded-t-[30px] bg-white px-5 pt-3 pb-28 shadow-[0_-10px_30px_rgba(0,0,0,0.3)]">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#D1D5DB]" />

            {/* Mode Switcher Pill */}
            <div className="mb-3.5 grid grid-cols-2 rounded-full bg-[#F3F4F6] p-1">
              <button
                type="button"
                onClick={() => setViewMode('live')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B7F000] py-1.5 text-[12px] font-extrabold text-[#111315] shadow-xs"
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>Live Tracking</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('history')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-bold text-[#4B5563] transition-colors hover:text-[#111315]"
              >
                <History className="h-3.5 w-3.5" />
                <span>Past Orders ({orders.length})</span>
              </button>
            </div>

            <div className="flex items-start justify-between gap-2">
              <div>
                <h1 className="text-[20px] font-extrabold tracking-tight text-[#111315]">
                  {stepIndex === 3
                    ? 'Order delivered!'
                    : stepIndex === 2
                      ? 'On the way to you'
                      : 'Preparing your order'}
                </h1>
                <p className="mt-0.5 text-[12.5px] font-medium text-[#6B7280]">
                  {stepIndex === 3
                    ? 'Enjoy your meal • Left at front door'
                    : 'Estimated arrival 12:25 PM'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStepIndex((s) => (s + 1) % 4)}
                className="shrink-0 rounded-full bg-[#F3F4F6] px-2.5 py-1 text-[11px] font-semibold text-[#4B5563] transition-colors hover:bg-[#E5E7EB]"
                title="Simulate next delivery step"
              >
                Next step
              </button>
            </div>

            {/* 4-Step Progress Bar */}
            <div className="mt-4">
              <div className="relative flex items-center justify-between">
                <div className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#E5E7EB]" />
                <div
                  className="absolute left-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#B7F000] transition-all duration-500"
                  style={{ width: `${(stepIndex / 3) * 86}%` }}
                />

                {STEPS.map((label, idx) => {
                  const done = idx < stepIndex;
                  const active = idx === stepIndex;
                  return (
                    <div key={label} className="relative z-10 flex flex-col items-center">
                      <div
                        className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                          done || active
                            ? 'bg-[#B7F000] text-[#111315] shadow-[0_0_12px_rgba(183,240,0,0.55)]'
                            : 'bg-[#E5E7EB] text-[#9CA3AF]'
                        }`}
                      >
                        {done ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        ) : active ? (
                          <Clock className="h-3.5 w-3.5" strokeWidth={2.5} />
                        ) : (
                          <span className="h-2 w-2 rounded-full bg-white" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 grid grid-cols-4 text-center text-[11px]">
                {STEPS.map((label, idx) => (
                  <span
                    key={label}
                    className={
                      idx === stepIndex
                        ? 'font-bold text-[#111315]'
                        : idx < stepIndex
                          ? 'font-medium text-[#374151]'
                          : 'text-[#9CA3AF]'
                    }
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            {/* Courier Card */}
            <div className="mt-4 flex items-center justify-between rounded-[20px] bg-[#F6F7F9] p-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#151618] text-[#B7F000] ring-2 ring-white">
                  <Bike className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[14px] font-extrabold text-[#111315]">
                    Alex Rivera
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[12px] font-medium text-[#4B5563]">
                    <span className="font-bold text-[#111315]">4.9</span>
                    <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                    <span>Courier</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onShowToast('Calling courier Alex Rivera...')}
                  aria-label="Call courier"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#151618] text-white transition-transform active:scale-90"
                >
                  <Phone className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onShowToast('Opened live chat with Alex Rivera')}
                  aria-label="Message courier"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B7F000] text-[#111315] shadow-sm transition-transform active:scale-90"
                >
                  <MessageCircle className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Order Summary + Purchase Receipt Action */}
            {activeOrder && (
              <div className="mt-4 flex items-center justify-between rounded-[20px] border border-black/[0.06] bg-white p-3.5 shadow-[0_4px_14px_rgba(17,19,21,0.04)]">
                <div className="min-w-0 pr-2">
                  <p className="truncate text-[13px] font-extrabold text-[#111315]">
                    {formatOrderSummary(activeOrder)}
                  </p>
                  <p className="mt-0.5 text-[12px] font-medium text-[#6B7280]">
                    Order #{activeOrder.number} • ${activeOrder.total.toFixed(2)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setReceiptOrder(activeOrder)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#151618] px-3.5 py-2 text-[12px] font-bold text-[#B7F000] shadow-xs transition-transform hover:bg-black active:scale-95"
                >
                  <ReceiptText className="h-3.5 w-3.5" />
                  <span>View Receipt</span>
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Purchase Receipt / Ticket de Compra Modal (Works for any order!) */}
      {receiptOrder && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end bg-black/65 backdrop-blur-xs">
          <div className="flex max-h-[88%] flex-col overflow-hidden rounded-t-[30px] bg-[#F6F7F9] shadow-2xl">
            <div className="flex items-center justify-between border-b border-black/[0.06] bg-white px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B7F000] text-[#111315]">
                  <ReceiptText className="h-4.5 w-4.5" strokeWidth={2.3} />
                </div>
                <div>
                  <h2 className="text-[16px] font-extrabold tracking-tight text-[#111315]">
                    Purchase Receipt
                  </h2>
                  <p className="text-[11.5px] font-medium text-[#6B7280]">
                    Ticket #{receiptOrder.number} • {receiptOrder.createdAt}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                aria-label="Close receipt"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F3F4F6] text-[#111315] transition-colors hover:bg-[#E5E7EB]"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <div className="no-scrollbar flex-1 overflow-y-auto p-4">
              <div className="rounded-[24px] border border-black/[0.05] bg-white p-5 shadow-[0_6px_20px_rgba(17,19,21,0.06)]">
                <div className="text-center">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#B7F000]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#111315]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#15803D]" />
                    Paid Order
                  </span>
                  <h3 className="mt-2 text-[17px] font-extrabold text-[#111315]">
                    {BUSINESS_CONFIG.name}
                  </h3>
                  <p className="text-[12px] text-[#6B7280]">
                    {BUSINESS_CONFIG.addressPrefix} • {BUSINESS_CONFIG.phone}
                  </p>
                </div>

                <div className="my-4 space-y-2 border-y border-dashed border-[#D1D5DB] py-3 text-[12px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[#6B7280]">
                      <MapPin className="h-3.5 w-3.5 text-[#111315]" />
                      Deliver to
                    </span>
                    <span className="truncate font-semibold text-[#111315]">
                      {receiptOrder.location}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[#6B7280]">
                      <CreditCard className="h-3.5 w-3.5 text-[#111315]" />
                      Payment
                    </span>
                    <span className="font-semibold text-[#111315]">
                      {receiptOrder.paymentMethod}
                    </span>
                  </div>
                  {receiptOrder.deliveryNote && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#6B7280]">Note</span>
                      <span className="truncate font-medium text-[#111315]">
                        {receiptOrder.deliveryNote}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <p className="text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                    Order Details
                  </p>
                  {receiptOrder.items.map((item) => {
                    const extrasSum = item.selectedExtras.reduce(
                      (s, e) => s + e.price,
                      0
                    );
                    const lineTotal = (item.dish.price + extrasSum) * item.quantity;
                    return (
                      <div
                        key={item.cartKey}
                        className="flex items-start justify-between gap-3 text-[13px]"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-[#111315]">
                            {item.quantity}x {item.dish.name}
                          </p>
                          {item.selectedExtras.length > 0 && (
                            <p className="text-[11.5px] text-[#6B7280]">
                              + {item.selectedExtras.map((e) => e.name).join(', ')}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 font-bold text-[#111315]">
                          ${lineTotal.toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 space-y-1.5 border-t border-dashed border-[#D1D5DB] pt-3.5 text-[13px]">
                  <div className="flex justify-between text-[#6B7280]">
                    <span>Subtotal</span>
                    <span className="font-semibold text-[#111315]">
                      ${receiptOrder.subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#6B7280]">
                    <span>Delivery Fee</span>
                    <span
                      className={`font-semibold ${
                        receiptOrder.deliveryFee === 0
                          ? 'text-[#16A34A]'
                          : 'text-[#111315]'
                      }`}
                    >
                      {receiptOrder.deliveryFee === 0
                        ? 'Free'
                        : `$${receiptOrder.deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  {receiptOrder.tip > 0 && (
                    <div className="flex justify-between text-[#6B7280]">
                      <span>Courier Tip</span>
                      <span className="font-semibold text-[#111315]">
                        ${receiptOrder.tip.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between pt-1.5 text-[16px] font-extrabold text-[#111315]">
                    <span>Total Paid</span>
                    <span>${receiptOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 border-t border-black/[0.06] bg-white px-4 py-3.5">
              <button
                type="button"
                onClick={() => onShowToast(`Receipt #${receiptOrder.number} saved`)}
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-black/10 bg-[#F6F7F9] text-[13.5px] font-bold text-[#111315] transition-colors hover:bg-[#EBEEF2]"
              >
                <Printer className="h-4 w-4" />
                <span>Save Ticket</span>
              </button>
              <button
                type="button"
                onClick={() => setReceiptOrder(null)}
                className="h-11 flex-1 rounded-full bg-[#B7F000] text-[13.5px] font-extrabold text-[#111315] shadow-sm transition-transform active:scale-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
