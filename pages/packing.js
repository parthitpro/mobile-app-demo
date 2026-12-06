import { useState, useEffect } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { PACKET_SIZES } from '../lib/catalog';
import { loadDB, saveDB, todayStr, getReadyStockMap } from '../lib/storage';

export default function PackingPage() {
  const [db, setDb] = useState(null);
  const [prodId, setProdId] = useState('plain');
  const [packetSize, setPacketSize] = useState(0.25);
  const [date, setDate] = useState(todayStr());
  const [showAdjust, setShowAdjust] = useState(false);
  const [adjustDelta, setAdjustDelta] = useState('');

  useEffect(() => {
    setDb(loadDB());
  }, []);

  if (!db) return <VirenShell title="Packing & Stock">Loading...</VirenShell>;

  const stockMap = getReadyStockMap(db);
  const prod = db.products.find((p) => p.id === prodId);

  const logPackingKg = (kg) => {
    const size = prod.unit === 'pc' ? 1 : packetSize;
    const packets = prod.unit === 'pc' ? kg : Math.round(kg / size);
    const entry = {
      id: 'pk_' + Date.now(),
      date,
      productId: prod.id,
      productName: prod.name,
      packetSize: size,
      packets,
      weightKg: prod.unit === 'pc' ? 0 : Number((packets * size).toFixed(2)),
    };
    const nextDb = { ...db, packingLogs: [entry, ...db.packingLogs] };
    setDb(nextDb);
    saveDB(nextDb);
  };

  const handleAdjust = (e) => {
    e.preventDefault();
    const delta = parseInt(adjustDelta, 10);
    if (!delta) return;
    const size = prod.unit === 'pc' ? 1 : packetSize;
    const adj = {
      id: 'adj_' + Date.now(),
      date: todayStr(),
      productId: prod.id,
      packetSize: size,
      deltaPackets: delta,
    };
    const nextDb = { ...db, stockAdjustments: [adj, ...db.stockAdjustments] };
    setDb(nextDb);
    saveDB(nextDb);
    setAdjustDelta('');
    setShowAdjust(false);
  };

  // Pending demand vs packed today
  const pendingDemand = {};
  db.orders
    .filter((o) => o.status === 'Pending' || o.status === 'Partially Delivered')
    .forEach((o) => {
      o.items.forEach((it) => {
        const remPkts = it.packets - (it.deliveredPackets || 0);
        if (remPkts > 0) {
          const k = `${it.name} (${it.packetSize} kg)`;
          pendingDemand[k] = (pendingDemand[k] || 0) + remPkts;
        }
      });
    });

  return (
    <VirenShell title="Packing & Stock" subtitle="Aaj Kya Pack Hua">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-300">Fast Floor Packing</span>
          <button
            type="button"
            onClick={() => setShowAdjust(!showAdjust)}
            className="text-xs font-bold text-amber-400 flex items-center gap-1"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Adjust Stock
          </button>
        </div>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white"
        />

        <select
          value={prodId}
          onChange={(e) => setProdId(e.target.value)}
          className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2.5 text-sm text-white font-semibold"
        >
          {db.products.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>

        <div className="grid grid-cols-3 gap-2">
          {PACKET_SIZES.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setPacketSize(s.value)}
              className={`py-2 rounded-xl text-xs font-bold ${
                packetSize === s.value ? 'bg-amber-500 text-gray-950' : 'bg-gray-950 text-gray-300 border border-gray-800'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 5, 10].map((kg) => (
            <button
              key={kg}
              type="button"
              onClick={() => logPackingKg(kg)}
              className="bg-emerald-600 hover:bg-emerald-500 text-white py-3 rounded-xl text-xs font-extrabold"
            >
              +{kg} kg
            </button>
          ))}
        </div>

        {showAdjust && (
          <form onSubmit={handleAdjust} className="pt-2 border-t border-gray-800 flex gap-2">
            <input
              type="number"
              value={adjustDelta}
              onChange={(e) => setAdjustDelta(e.target.value)}
              placeholder="+/- packets (e.g. -4 or 10)"
              className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs"
            />
            <button type="submit" className="bg-amber-500 text-gray-950 font-bold text-xs px-4 rounded-xl">
              Apply
            </button>
          </form>
        )}
      </div>

      {Object.keys(pendingDemand).length > 0 && (
        <div className="bg-amber-950/30 border border-amber-800/50 rounded-2xl p-3.5 space-y-1.5">
          <p className="text-xs font-bold text-amber-400">Pending Order Demand</p>
          {Object.entries(pendingDemand).map(([label, pkts]) => (
            <p key={label} className="text-xs text-gray-300 flex justify-between">
              <span>{label}</span>
              <span className="font-bold">{pkts} pkts needed</span>
            </p>
          ))}
        </div>
      )}

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-2">
        <p className="text-xs font-bold text-gray-300">Live Ready Stock</p>
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {db.products.map((p) => {
            const p25 = stockMap[`${p.id}__0.25`] || 0;
            const p50 = stockMap[`${p.id}__0.5`] || 0;
            const p1 = stockMap[`${p.id}__1`] || 0;
            const totalKg = p25 * 0.25 + p50 * 0.5 + p1 * 1;
            if (totalKg === 0) return null;
            return (
              <div key={p.id} className="bg-gray-950 p-2.5 rounded-xl text-xs flex justify-between items-center">
                <div>
                  <p className="font-bold text-white">{p.name}</p>
                  <p className="text-[11px] text-gray-400">
                    250g: {p25} | 500g: {p50} | 1kg: {p1}
                  </p>
                </div>
                <span className="font-extrabold text-emerald-400">{totalKg.toFixed(2)} kg</span>
              </div>
            );
          })}
        </div>
      </div>
    </VirenShell>
  );
}
