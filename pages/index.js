import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, Package, Truck, Send, Wallet, Receipt, BarChart3 } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { loadDB, todayStr, getGallaForDate, getReadyStockMap } from '../lib/storage';

export default function HomePage() {
  const [db, setDb] = useState(null);
  const today = todayStr();

  useEffect(() => {
    setDb(loadDB());
  }, []);

  if (!db) return <VirenShell title="Dashboard">Loading...</VirenShell>;

  const pendingOrders = db.orders.filter((o) => o.status === 'Pending' || o.status === 'Partially Delivered');
  const packedTodayKg = db.packingLogs
    .filter((p) => p.date === today)
    .reduce((s, p) => s + (p.weightKg || 0), 0);
  const deliveredToday = db.deliveries.filter((d) => d.date === today);
  const deliveredTodayKg = deliveredToday.reduce((s, d) => s + (d.totalWeightKg || 0), 0);
  const gallaToday = getGallaForDate(db, today);
  const stockMap = getReadyStockMap(db);
  const totalReadyKg = db.products.reduce((sum, prod) => {
    if (prod.unit === 'pc') return sum;
    return (
      sum +
      (stockMap[`${prod.id}__0.25`] || 0) * 0.25 +
      (stockMap[`${prod.id}__0.5`] || 0) * 0.5 +
      (stockMap[`${prod.id}__1`] || 0) * 1
    );
  }, 0);

  return (
    <VirenShell title="Viren's Khakhra" subtitle="Daily Operations">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Pending Orders</p>
          <p className="text-2xl font-extrabold text-amber-400 mt-1">{pendingOrders.length}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Cash in Hand (Galla)</p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1">₹{gallaToday.toLocaleString()}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Packed Today</p>
          <p className="text-xl font-bold text-white mt-1">{packedTodayKg.toFixed(2)} kg</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Delivered Today</p>
          <p className="text-xl font-bold text-white mt-1">{deliveredTodayKg.toFixed(2)} kg</p>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400">Total Ready Stock</p>
          <p className="text-2xl font-extrabold text-white mt-0.5">{totalReadyKg.toFixed(2)} kg</p>
        </div>
        <Link href="/packing">
          <a className="bg-amber-500 text-gray-950 font-bold text-xs px-4 py-2.5 rounded-xl">
            + Log Packing
          </a>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link href="/orders">
          <a className="bg-gray-900 border border-gray-800 hover:border-amber-500/50 rounded-2xl p-4 flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-amber-400" />
            <span className="text-sm font-bold">New Order</span>
          </a>
        </Link>
        <Link href="/deliveries">
          <a className="bg-gray-900 border border-gray-800 hover:border-emerald-500/50 rounded-2xl p-4 flex items-center gap-3">
            <Truck className="w-6 h-6 text-emerald-400" />
            <span className="text-sm font-bold">Deliveries</span>
          </a>
        </Link>
        <Link href="/khata">
          <a className="bg-gray-900 border border-gray-800 hover:border-sky-500/50 rounded-2xl p-4 flex items-center gap-3">
            <Wallet className="w-6 h-6 text-sky-400" />
            <span className="text-sm font-bold">Khata</span>
          </a>
        </Link>
        <Link href="/expenses">
          <a className="bg-gray-900 border border-gray-800 hover:border-rose-500/50 rounded-2xl p-4 flex items-center gap-3">
            <Receipt className="w-6 h-6 text-rose-400" />
            <span className="text-sm font-bold">Kharcha</span>
          </a>
        </Link>
      </div>

      <Link href="/report">
        <a className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg">
          <Send className="w-5 h-5" />
          <span>Send Father&apos;s EOD Report on WhatsApp</span>
        </a>
      </Link>

      <Link href="/analytics">
        <a className="w-full bg-gray-900 border border-gray-800 text-gray-200 font-semibold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 text-sm">
          <BarChart3 className="w-4 h-4 text-amber-400" />
          <span>View Business Analytics</span>
        </a>
      </Link>
    </VirenShell>
  );
}
