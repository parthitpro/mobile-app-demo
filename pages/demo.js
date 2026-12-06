import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const ADDRESSES = [
  'Home · Edgbaston, Birmingham',
  'Office · City Centre, Birmingham',
  'Gym · Five Ways, Birmingham',
];

const CATEGORIES = [
  { name: 'Restaurants', emoji: '🍽️', bg: 'bg-amber-50' },
  { name: 'Beverages', emoji: '🍹', bg: 'bg-rose-50' },
  { name: 'Groceries', emoji: '🥗', bg: 'bg-emerald-50' },
  { name: 'Send a Parcel', emoji: '📦', bg: 'bg-sky-50' },
];

const STORES = [
  {
    id: 1,
    name: 'Pizza House',
    category: 'Restaurants',
    rating: '4.8',
    reviews: '2.1k',
    time: '20–30 min',
    emoji: '🍕',
    menu: [
      { id: 'p1', name: 'Margherita Pizza', price: 9.99 },
      { id: 'p2', name: 'Pepperoni Feast', price: 12.49 },
    ],
  },
  {
    id: 2,
    name: 'Noodle Corner',
    category: 'Restaurants',
    rating: '4.7',
    reviews: '1.3k',
    time: '15–25 min',
    emoji: '🍜',
    menu: [
      { id: 'n1', name: 'Spicy Ramen Bowl', price: 10.50 },
      { id: 'n2', name: 'Pad Thai', price: 11.00 },
    ],
  },
  {
    id: 3,
    name: 'Fresh Juice Bar',
    category: 'Beverages',
    rating: '4.9',
    reviews: '890',
    time: '10–15 min',
    emoji: '🥤',
    menu: [
      { id: 'b1', name: 'Mango Smoothie', price: 4.99 },
      { id: 'b2', name: 'Iced Matcha Latte', price: 4.50 },
    ],
  },
  {
    id: 4,
    name: 'Green Mart',
    category: 'Groceries',
    rating: '4.6',
    reviews: '640',
    time: '25–35 min',
    emoji: '🥬',
    menu: [
      { id: 'g1', name: 'Organic Fruit Box', price: 14.00 },
      { id: 'g2', name: 'Fresh Sourdough', price: 3.50 },
    ],
  },
  {
    id: 5,
    name: 'Swift Parcel',
    category: 'Send a Parcel',
    rating: '4.9',
    reviews: '1.1k',
    time: '15–20 min',
    emoji: '📦',
    menu: [
      { id: 's1', name: 'Same-Day Local Drop', price: 5.99 },
      { id: 's2', name: 'Express Document', price: 7.99 },
    ],
  },
];

export default function DeliveryLayoutDemo() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [address, setAddress] = useState(ADDRESSES[0]);
  const [showAddressMenu, setShowAddressMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [showTracker, setShowTracker] = useState(false);
  const [cart, setCart] = useState([]);
  const [activeOrder, setActiveOrder] = useState({
    id: 'FD28463',
    status: 'On the way',
    eta: 'Arriving in 12 min',
  });

  const filtered = STORES.filter((s) => {
    const matchesCat = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    const newId = 'FD' + Math.floor(10000 + Math.random() * 90000);
    setActiveOrder({
      id: newId,
      status: 'Preparing',
      eta: 'Arriving in 18 min',
    });
    setCart([]);
    setSelectedStore(null);
    setShowTracker(true);
  };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-0 sm:p-4">
      <Head>
        <title>Food &amp; Delivery App</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      <div
        className="w-full max-w-sm min-h-screen sm:min-h-0 sm:h-[780px] sm:rounded-[36px] shadow-2xl overflow-hidden border-4 border-gray-900 flex flex-col relative"
        style={{ backgroundColor: '#FFF8F5' }}
      >
        <div className="flex-1 overflow-y-auto px-5 pt-6 pb-28 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between relative">
            <div>
              <p className="text-xs text-gray-500">Good evening</p>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Hi, Tega</h1>
            </div>
            <button
              type="button"
              onClick={() => setShowNotifications(!showNotifications)}
              className="w-10 h-10 rounded-full bg-white border border-orange-100 shadow-sm flex items-center justify-center text-base relative"
              aria-label="Notifications"
            >
              🔔
              <span className="w-2 h-2 rounded-full bg-red-500 absolute top-2 right-2.5" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 top-12 w-64 bg-white rounded-2xl shadow-xl border border-orange-100 p-3 z-20 text-xs space-y-2">
                <p className="font-bold text-gray-900">Notifications</p>
                <p className="text-gray-600 bg-orange-50 p-2 rounded-xl">
                  🛵 Order #{activeOrder.id} is {activeOrder.status.toLowerCase()}.
                </p>
                <p className="text-gray-600 bg-gray-50 p-2 rounded-xl">
                  🎉 100% free delivery unlocked on your first order!
                </p>
              </div>
            )}
          </div>

          {/* Location Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowAddressMenu(!showAddressMenu)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium text-gray-800"
              style={{ backgroundColor: '#FCECE6' }}
            >
              <span className="flex items-center gap-2">
                <span>📍</span>
                <span>{address}</span>
              </span>
              <span className="text-gray-500">▾</span>
            </button>
            {showAddressMenu && (
              <div className="absolute left-0 right-0 mt-1 bg-white rounded-2xl shadow-lg border border-orange-100 p-1.5 z-20">
                {ADDRESSES.map((addr) => (
                  <button
                    key={addr}
                    type="button"
                    onClick={() => {
                      setAddress(addr);
                      setShowAddressMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs ${
                      address === addr ? 'bg-orange-50 font-bold text-gray-900' : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {addr}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div className="flex items-center gap-2.5 bg-white px-4 py-3 rounded-2xl shadow-sm border border-orange-100">
            <span className="text-gray-400 text-sm">🔍</span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search food, stores, or send a parcel"
              className="w-full text-xs text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent"
            />
          </div>

          {/* Promo Banner */}
          <div
            className="rounded-3xl p-4 text-white flex items-center justify-between shadow-md"
            style={{ backgroundColor: '#C93B2B' }}
          >
            <div className="space-y-2.5">
              <p className="text-base font-bold leading-snug">
                Free delivery on your
                <br />
                first order
              </p>
              <button
                type="button"
                onClick={() => setSelectedStore(STORES[0])}
                className="bg-white text-gray-900 text-xs font-bold px-4 py-2 rounded-full shadow-sm"
              >
                Order now
              </button>
            </div>
            <div className="text-6xl select-none">🍔</div>
          </div>

          {/* Categories */}
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(active ? 'All' : cat.name)}
                  className={`rounded-2xl p-2 shadow-sm border flex flex-col items-center gap-1.5 transition ${
                    active ? 'bg-orange-50 border-red-400' : 'bg-white border-orange-50 hover:shadow'
                  }`}
                >
                  <div className={`w-full h-12 ${cat.bg} rounded-xl flex items-center justify-center text-2xl`}>
                    {cat.emoji}
                  </div>
                  <span className="text-[10px] font-semibold text-gray-800 text-center leading-tight">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Popular Near You */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">
                {selectedCategory === 'All' ? 'Popular Near You' : selectedCategory}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearch('');
                }}
                className="text-xs font-semibold"
                style={{ color: '#C93B2B' }}
              >
                See all →
              </button>
            </div>

            <div className="space-y-2.5">
              {filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedStore(item)}
                  className="w-full text-left bg-white rounded-2xl p-2.5 shadow-sm border border-orange-50 flex items-center justify-between hover:shadow transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-orange-50 flex items-center justify-center text-3xl">
                      {item.emoji}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        ⭐ <span className="font-semibold text-gray-800">{item.rating}</span> ({item.reviews}) · {item.time}
                      </p>
                    </div>
                  </div>
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: '#FCECE6', color: '#C93B2B' }}
                  >
                    →
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Store Menu Modal */}
        {selectedStore && (
          <div className="absolute inset-0 bg-black/40 z-30 flex items-end">
            <div className="w-full bg-white rounded-t-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="text-3xl">{selectedStore.emoji}</span>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">{selectedStore.name}</h3>
                    <p className="text-xs text-gray-500">{selectedStore.time}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStore(null)}
                  className="text-gray-400 text-sm font-bold px-2 py-1"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-2">
                {selectedStore.menu.map((m) => (
                  <div key={m.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                    <div>
                      <p className="text-xs font-bold text-gray-900">{m.name}</p>
                      <p className="text-xs text-gray-500">£{m.price.toFixed(2)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(m)}
                      className="text-xs font-bold text-white px-3 py-1.5 rounded-full"
                      style={{ backgroundColor: '#C93B2B' }}
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>

              {cart.length > 0 && (
                <button
                  type="button"
                  onClick={placeOrder}
                  className="w-full py-3 rounded-2xl text-white text-xs font-bold shadow"
                  style={{ backgroundColor: '#C93B2B' }}
                >
                  Place Order ({cart.length} items · £
                  {cart.reduce((sum, i) => sum + i.price, 0).toFixed(2)})
                </button>
              )}
            </div>
          </div>
        )}

        {/* Live Order Tracker Modal */}
        {showTracker && (
          <div className="absolute inset-0 bg-black/40 z-30 flex items-end">
            <div className="w-full bg-white rounded-t-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-gray-900">Order #{activeOrder.id}</h3>
                <button
                  type="button"
                  onClick={() => setShowTracker(false)}
                  className="text-gray-400 text-sm font-bold"
                >
                  ✕
                </button>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center gap-2 text-green-600 font-semibold">
                  <span>✓</span> <span>Order Confirmed</span>
                </div>
                <div className="flex items-center gap-2 text-green-600 font-semibold">
                  <span>✓</span> <span>Preparing your items</span>
                </div>
                <div className="flex items-center gap-2 font-bold" style={{ color: '#C93B2B' }}>
                  <span>🛵</span> <span>{activeOrder.status} · {activeOrder.eta}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Floating Live Order Bar */}
        <div className="absolute bottom-20 left-4 right-4">
          <div
            className="rounded-2xl px-3.5 py-2.5 text-white flex items-center justify-between shadow-lg"
            style={{ backgroundColor: '#C93B2B' }}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-lg">🕒</span>
              <div>
                <p className="text-xs font-bold">Order #{activeOrder.id} · {activeOrder.status}</p>
                <p className="text-[11px] opacity-85">{activeOrder.eta}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowTracker(true)}
              className="bg-white text-gray-900 text-xs font-bold px-3.5 py-1.5 rounded-full"
            >
              Track
            </button>
          </div>
        </div>

        {/* Floating Pill Bottom Nav */}
        <div className="absolute bottom-3 left-4 right-4 bg-white rounded-full shadow-xl border border-orange-100 p-1.5 flex items-center justify-between">
          {[
            { name: 'Home', icon: '🏠', href: '/demo', active: true },
            { name: 'Tasks', icon: '📋', href: '/tasks', active: false },
            { name: 'Wallet', icon: '✈️', href: '/wallet', active: false },
            { name: 'Profile', icon: '👤', href: '/settings', active: false },
          ].map((tab) => (
            <Link key={tab.name} href={tab.href}>
              <a
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${
                  tab.active ? 'text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
                }`}
                style={tab.active ? { backgroundColor: '#C93B2B' } : undefined}
              >
                <span>{tab.icon}</span>
                {tab.active && <span>{tab.name}</span>}
              </a>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
