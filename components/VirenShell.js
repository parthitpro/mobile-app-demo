import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Home,
  ShoppingBag,
  Package,
  Truck,
  LayoutGrid,
  Lock,
  Fingerprint,
} from 'lucide-react';
import { loadDB } from '../lib/storage';

const NAV = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/orders', label: 'Orders', icon: ShoppingBag },
  { href: '/packing', label: 'Packing', icon: Package },
  { href: '/deliveries', label: 'Deliver', icon: Truck },
  { href: '/more', label: 'More', icon: LayoutGrid },
];

export default function VirenShell({ title, subtitle, children }) {
  const router = useRouter();
  const [unlocked, setUnlocked] = useState(true);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const isAuth = sessionStorage.getItem('vk_unlocked') === '1';
      if (!isAuth) setUnlocked(false);
    }
  }, []);

  const handleDigit = (d) => {
    if (pinInput.length >= 4) return;
    const next = pinInput + d;
    setPinInput(next);
    setPinError(false);
    if (next.length === 4) {
      const db = loadDB();
      if (next === (db.pin || '1234')) {
        sessionStorage.setItem('vk_unlocked', '1');
        setUnlocked(true);
        setPinInput('');
      } else {
        setPinError(true);
        setTimeout(() => setPinInput(''), 400);
      }
    }
  };

  if (!unlocked) {
    return (
      <div className="min-h-screen bg-stone-100 text-gray-900 flex items-center justify-center p-4">
        <Head>
          <title>Unlock | Viren&apos;s Khakhra</title>
          <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        </Head>
        <div className="w-full max-w-xs bg-white border border-stone-200 rounded-3xl p-6 text-center space-y-6 shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">Viren&apos;s Khakhra</h1>
            <p className="text-xs text-gray-500 mt-1">Enter 4-digit PIN (default: 1234)</p>
          </div>

          <div className="flex justify-center gap-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-4 h-4 rounded-full border-2 transition ${
                  pinError
                    ? 'border-red-500 bg-red-500'
                    : pinInput.length > i
                    ? 'border-amber-500 bg-amber-500'
                    : 'border-gray-300'
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Bio', '0', '⌫'].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  if (k === '⌫') setPinInput(pinInput.slice(0, -1));
                  else if (k === 'Bio') {
                    sessionStorage.setItem('vk_unlocked', '1');
                    setUnlocked(true);
                  } else handleDigit(k);
                }}
                className="h-14 rounded-2xl bg-stone-100 hover:bg-stone-200 active:scale-95 text-lg font-bold text-gray-900 flex items-center justify-center transition"
              >
                {k === 'Bio' ? <Fingerprint className="w-6 h-6 text-amber-600" /> : k}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-200 text-gray-900 flex justify-center">
      <Head>
        <title>{title} | Viren&apos;s Khakhra</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      <div className="w-full max-w-md min-h-screen bg-stone-50 flex flex-col border-x border-stone-200 relative">
        <header className="px-4 pt-4 pb-3 bg-white/95 border-b border-stone-200 sticky top-0 z-20 backdrop-blur">
          <p className="text-[11px] uppercase tracking-wider text-amber-600 font-semibold">
            {subtitle || "Viren's Khakhra"}
          </p>
          <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">{title}</h1>
        </header>

        <main className="flex-1 p-4 pb-24 space-y-4 overflow-y-auto">{children}</main>

        <nav className="sticky bottom-0 w-full bg-white border-t border-stone-200 grid grid-cols-5 z-30">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = router.pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={`flex flex-col items-center justify-center py-2.5 text-[11px] font-semibold transition ${
                    active ? 'text-amber-600' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span>{item.label}</span>
                </a>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
