import { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { TIERS } from '../lib/catalog';
import { loadDB, saveDB } from '../lib/storage';

export default function CatalogPage() {
  const [db, setDb] = useState(null);
  const [tier, setTier] = useState('Wholesale');
  const [newFlavor, setNewFlavor] = useState('');
  const [newRate, setNewRate] = useState('');

  useEffect(() => {
    setDb(loadDB());
  }, []);

  if (!db) return <VirenShell title="Master Price List">Loading...</VirenShell>;

  const updateRate = (prodId, val) => {
    const num = Number(val) || 0;
    const nextProds = db.products.map((p) =>
      p.id === prodId ? { ...p, rates: { ...p.rates, [tier]: num } } : p
    );
    const nextDb = { ...db, products: nextProds };
    setDb(nextDb);
    saveDB(nextDb);
  };

  const addFlavor = (e) => {
    e.preventDefault();
    const r = Number(newRate) || 300;
    if (!newFlavor.trim()) return;
    const prod = {
      id: 'cust_' + Date.now(),
      name: newFlavor.trim(),
      category: 'Custom & Millet',
      unit: 'kg',
      rates: { Wholesale: r, Liluah: r, Retailer: r },
    };
    const nextDb = { ...db, products: [...db.products, prod] };
    setDb(nextDb);
    saveDB(nextDb);
    setNewFlavor('');
    setNewRate('');
  };

  const shareMenu = () => {
    const lines = db.products.map((p, i) => `${i + 1}. ${p.name} — ₹${p.rates[tier]}/${p.unit}`).join('\n');
    const msg = `*VIREN'S KHAKHRA — ${tier} Menu Card*\n\n${lines}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <VirenShell title="Master Price List" subtitle="3-Tier Menu Cards">
      <div className="grid grid-cols-3 gap-2">
        {TIERS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTier(t)}
            className={`py-2 rounded-xl text-xs font-bold ${
              tier === t ? 'bg-amber-500 text-gray-950' : 'bg-gray-900 text-gray-300 border border-gray-800'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={shareMenu}
        className="w-full bg-emerald-600 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2"
      >
        <Send className="w-4 h-4" /> Share {tier} Menu on WhatsApp
      </button>

      <form onSubmit={addFlavor} className="bg-gray-900 border border-gray-800 rounded-2xl p-3 flex gap-2">
        <input
          type="text"
          value={newFlavor}
          onChange={(e) => setNewFlavor(e.target.value)}
          placeholder="New flavor name..."
          className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white"
        />
        <input
          type="number"
          value={newRate}
          onChange={(e) => setNewRate(e.target.value)}
          placeholder="₹/kg"
          className="w-20 bg-gray-950 border border-gray-800 rounded-xl px-2 py-2 text-xs text-white"
        />
        <button type="submit" className="bg-amber-500 text-gray-950 font-bold text-xs px-3 rounded-xl">
          Add
        </button>
      </form>

      <div className="space-y-2">
        {db.products.map((p) => (
          <div key={p.id} className="bg-gray-900 border border-gray-800 rounded-xl p-3 flex items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-white">{p.name}</p>
              <p className="text-[10px] text-gray-400">{p.category}</p>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-400">₹</span>
              <input
                type="number"
                value={p.rates[tier]}
                onChange={(e) => updateRate(p.id, e.target.value)}
                className="w-20 bg-gray-950 border border-gray-800 rounded-lg px-2 py-1 text-xs text-amber-400 font-bold text-right"
              />
              <span className="text-[10px] text-gray-400">/{p.unit}</span>
            </div>
          </div>
        ))}
      </div>
    </VirenShell>
  );
}
