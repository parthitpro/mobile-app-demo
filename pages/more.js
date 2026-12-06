import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Wallet, Receipt, Send, BarChart3, Tag, Download, FileSpreadsheet } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { loadDB, downloadJSONBackup, downloadCSV } from '../lib/storage';

export default function MorePage() {
  const [db, setDb] = useState(null);

  useEffect(() => {
    setDb(loadDB());
  }, []);

  if (!db) return <VirenShell title="More">Loading...</VirenShell>;

  const exportOrdersCSV = () => {
    const rows = [
      ['Order ID', 'Date', 'Delivery Date', 'Customer', 'Tier', 'Weight (kg)', 'Bill (INR)', 'Status'],
      ...db.orders.map((o) => [o.id, o.orderDate, o.deliveryDate, o.customerName, o.tier, o.totalWeightKg, o.totalAmount, o.status]),
    ];
    downloadCSV('virens-khakhra-orders.csv', rows);
  };

  return (
    <VirenShell title="More & Backup" subtitle="Tools & Settings">
      <div className="grid grid-cols-2 gap-3">
        {[
          { href: '/khata', label: 'Customer Khata', icon: Wallet, color: 'text-sky-400' },
          { href: '/expenses', label: 'Kharcha & Galla', icon: Receipt, color: 'text-rose-400' },
          { href: '/report', label: "Father's Report", icon: Send, color: 'text-emerald-400' },
          { href: '/analytics', label: 'Analytics', icon: BarChart3, color: 'text-amber-400' },
          { href: '/catalog', label: '3-Tier Price List', icon: Tag, color: 'text-purple-400' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href}>
              <a className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex flex-col gap-2">
                <Icon className={`w-6 h-6 ${item.color}`} />
                <span className="text-sm font-bold text-white">{item.label}</span>
              </a>
            </Link>
          );
        })}
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 space-y-2.5">
        <p className="text-xs font-bold text-gray-300">Data Backup &amp; Export</p>
        <button
          type="button"
          onClick={() => downloadJSONBackup(db)}
          className="w-full bg-amber-500 text-gray-950 font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" /> 1-Tap Full JSON Backup
        </button>
        <button
          type="button"
          onClick={exportOrdersCSV}
          className="w-full bg-gray-800 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2"
        >
          <FileSpreadsheet className="w-4 h-4" /> Export Orders to Excel / CSV
        </button>
      </div>
    </VirenShell>
  );
}
