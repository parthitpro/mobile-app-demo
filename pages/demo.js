import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const CATEGORIES = [
  { name: 'Restaurants', emoji: '🍽️', bg: 'bg-amber-50' },
  { name: 'Beverages', emoji: '🍹', bg: 'bg-rose-50' },
  { name: 'Groceries', emoji: '🥗', bg: 'bg-emerald-50' },
  { name: 'Send a Parcel', emoji: '📦', bg: 'bg-sky-50' },
];

const POPULAR = [
  { id: 1, name: 'Pizza House', rating: '4.8', reviews: '2.1k', time: '20–30 min', emoji: '🍕' },
  { id: 2, name: 'Noodle Corner', rating: '4.7', reviews: '1.3k', time: '15–25 min', emoji: '🍜' },
  { id: 3, name: 'Burger Lab', rating: '4.9', reviews: '3.4k', time: '15–20 min', emoji: '🍔' },
];

export default function DeliveryLayoutDemo() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('Home');

  const filtered = POPULAR.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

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
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-gray-500">Good evening</p>
              <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Hi, Tega</h1>
            </div>
            <button
              type="button"
              className="w-10 h-10 rounded-full bg-white border border-orange-100 shadow-sm flex items-center justify-center text-base"
              aria-label="Notifications"
            >
              🔔
            </button>
          </div>

          {/* Location Pill */}
          <div
            className="flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-medium text-gray-800"
            style={{ backgroundColor: '#FCECE6' }}
          >
            <span className="flex items-center gap-2">
              <span>📍</span>
              <span>Home · Edgbaston, Birmingham</span>
            </span>
            <span className="text-gray-500">▾</span>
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
                className="bg-white text-gray-900 text-xs font-bold px-4 py-2 rounded-full shadow-sm"
              >
                Order now
              </button>
            </div>
            <div className="text-6xl select-none">🍔</div>
          </div>

          {/* Categories */}
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                type="button"
                className="bg-white rounded-2xl p-2 shadow-sm border border-orange-50 flex flex-col items-center gap-1.5 hover:shadow transition"
              >
                <div className={`w-full h-12 ${cat.bg} rounded-xl flex items-center justify-center text-2xl`}>
                  {cat.emoji}
                </div>
                <span className="text-[10px] font-semibold text-gray-800 text-center leading-tight">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>

          {/* Popular Near You */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">Popular Near You</h2>
              <span className="text-xs font-semibold" style={{ color: '#C93B2B' }}>
                See all →
              </span>
            </div>

            <div className="space-y-2.5">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-2.5 shadow-sm border border-orange-50 flex items-center justify-between"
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
                  <button
                    type="button"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: '#FCECE6', color: '#C93B2B' }}
                  >
                    →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating Live Order Bar */}
        <div className="absolute bottom-20 left-4 right-4">
          <div
            className="rounded-2xl px-3.5 py-2.5 text-white flex items-center justify-between shadow-lg"
            style={{ backgroundColor: '#C93B2B' }}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-lg">🕒</span>
              <div>
                <p className="text-xs font-bold">Order #FD28463 · On the way</p>
                <p className="text-[11px] opacity-85">Arriving in 12 min</p>
              </div>
            </div>
            <button
              type="button"
              className="bg-white text-gray-900 text-xs font-bold px-3.5 py-1.5 rounded-full"
            >
              Track
            </button>
          </div>
        </div>

        {/* Floating Pill Bottom Nav */}
        <div className="absolute bottom-3 left-4 right-4 bg-white rounded-full shadow-xl border border-orange-100 p-1.5 flex items-center justify-between">
          {[
            { name: 'Home', icon: '🏠', href: '/demo' },
            { name: 'Tasks', icon: '📋', href: '/tasks' },
            { name: 'Wallet', icon: '✈️', href: '/wallet' },
            { name: 'Profile', icon: '👤', href: '/settings' },
          ].map((tab) => {
            const isActive = activeTab === tab.name;
            return (
              <Link key={tab.name} href={tab.href}>
                <a
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${
                    isActive ? 'text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
                  }`}
                  style={isActive ? { backgroundColor: '#C93B2B' } : undefined}
                >
                  <span>{tab.icon}</span>
                  {isActive && <span>{tab.name}</span>}
                </a>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
