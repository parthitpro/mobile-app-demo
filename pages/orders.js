import { useState, useEffect } from 'react';
import { Plus, Send, AlertTriangle, UserPlus, Trash2 } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { TIERS, PACKET_SIZES, calcLineTotal, calcWeightKg } from '../lib/catalog';
import { loadDB, saveDB, todayStr, addDaysStr, formatDisplayDate, getReadyStockMap } from '../lib/storage';

export default function OrdersPage() {
  const [db, setDb] = useState(null);
  const [customerId, setCustomerId] = useState('');
  const [custSearch, setCustSearch] = useState('');
  const [showNewCust, setShowNewCust] = useState(false);
  const [newCust, setNewCust] = useState({ name: '', phone: '', tier: 'Wholesale' });
  const [deliveryDate, setDeliveryDate] = useState(todayStr());
  const [selectedProdId, setSelectedProdId] = useState('masala');
  const [packetSize, setPacketSize] = useState(0.25);
  const [cart, setCart] = useState([]);
  const [savedOrder, setSavedOrder] = useState(null);

  useEffect(() => {
    const data = loadDB();
    setDb(data);
    if (data.customers.length > 0) setCustomerId(data.customers[0].id);
  }, []);

  if (!db) return <VirenShell title="New Order">Loading...</VirenShell>;

  const customer = db.customers.find((c) => c.id === customerId);
  const tier = customer?.tier || 'Wholesale';
  const stockMap = getReadyStockMap(db);

  const filteredCustomers = db.customers.filter(
    (c) =>
      c.name.toLowerCase().includes(custSearch.toLowerCase()) ||
      c.phone.includes(custSearch)
  );

  const addCustomer = (e) => {
    e.preventDefault();
    if (!newCust.name.trim()) return;
    const c = { id: 'c_' + Date.now(), ...newCust, name: newCust.name.trim() };
    const nextDb = { ...db, customers: [c, ...db.customers] };
    setDb(nextDb);
    saveDB(nextDb);
    setCustomerId(c.id);
    setNewCust({ name: '', phone: '', tier: 'Wholesale' });
    setShowNewCust(false);
  };

  const addQtyKg = (kgDelta) => {
    const prod = db.products.find((p) => p.id === selectedProdId);
    if (!prod) return;
    const size = prod.unit === 'pc' ? 1 : packetSize;
    const packetsToAdd = prod.unit === 'pc' ? kgDelta : Math.round(kgDelta / size);
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === prod.id && i.packetSize === size);
      if (idx >= 0) {
        const updated = [...prev];
        const nextPkts = Math.max(0, updated[idx].packets + packetsToAdd);
        if (nextPkts === 0) return prev.filter((_, i) => i !== idx);
        updated[idx] = { ...updated[idx], packets: nextPkts };
        return updated;
      }
      if (packetsToAdd <= 0) return prev;
      return [...prev, { productId: prod.id, name: prod.name, unit: prod.unit, packetSize: size, packets: packetsToAdd }];
    });
  };

  const saveOrder = () => {
    if (!customer || cart.length === 0) return;
    const items = cart.map((it) => {
      const prod = db.products.find((p) => p.id === it.productId);
      const rate = prod.rates[tier] || 0;
      const lineTotal = calcLineTotal({ ...prod, tier }, it.packetSize, it.packets);
      const weightKg = calcWeightKg(prod, it.packetSize, it.packets);
      return { ...it, rate, lineTotal, weightKg, deliveredPackets: 0 };
    });
    const totalWeightKg = items.reduce((s, i) => s + i.weightKg, 0);
    const totalAmount = items.reduce((s, i) => s + i.lineTotal, 0);
    const order = {
      id: 'ord_' + Date.now(),
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      tier,
      orderDate: todayStr(),
      deliveryDate,
      status: 'Pending',
      items,
      totalWeightKg: Number(totalWeightKg.toFixed(2)),
      totalAmount: Math.round(totalAmount),
    };
    const nextDb = { ...db, orders: [order, ...db.orders] };
    setDb(nextDb);
    saveDB(nextDb);
    setSavedOrder(order);
    setCart([]);
  };

  const sendWhatsAppOrder = (ord) => {
    const lines = ord.items
      .map((i, idx) => `${idx + 1}. ${i.name} (${i.unit === 'pc' ? `${i.packets} pcs` : `${i.packetSize} kg x ${i.packets} pcs = ${i.weightKg} kg`}) — ₹${i.lineTotal}`)
      .join('\n');
    const msg = `*VIREN'S KHAKHRA — Order Confirmation*\nCustomer: ${ord.customerName} (${ord.tier})\nDelivery Date: ${formatDisplayDate(ord.deliveryDate)}\n\n*Items:*\n${lines}\n\nTotal Weight: ${ord.totalWeightKg} kg\n*Estimated Bill: ₹${ord.totalAmount}*`;
    const phone = (ord.customerPhone || '').replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <VirenShell title="New Order" subtitle="Custom Order Entry">
      {/* Customer Selection */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-300">Customer ({tier} Tier)</span>
          <button
            type="button"
            onClick={() => setShowNewCust(!showNewCust)}
            className="text-xs font-bold text-amber-400 flex items-center gap-1"
          >
            <UserPlus className="w-3.5 h-3.5" /> Quick Add
          </button>
        </div>

        <input
          type="text"
          value={custSearch}
          onChange={(e) => setCustSearch(e.target.value)}
          placeholder="Search customer name or phone..."
          className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white"
        />

        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2.5 text-sm text-white font-semibold"
        >
          <option value="">-- Select Customer --</option>
          {filteredCustomers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.tier})
            </option>
          ))}
        </select>

        {showNewCust && (
          <form onSubmit={addCustomer} className="pt-2 border-t border-gray-800 space-y-2">
            <input
              type="text"
              value={newCust.name}
              onChange={(e) => setNewCust({ ...newCust, name: e.target.value })}
              placeholder="Customer Name"
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={newCust.phone}
                onChange={(e) => setNewCust({ ...newCust, phone: e.target.value })}
                placeholder="WhatsApp (91...)"
                className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs"
              />
              <select
                value={newCust.tier}
                onChange={(e) => setNewCust({ ...newCust, tier: e.target.value })}
                className="bg-gray-950 border border-gray-800 rounded-xl px-2.5 py-2 text-xs"
              >
                {TIERS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="w-full bg-amber-500 text-gray-950 font-bold text-xs py-2 rounded-xl">
              Save Customer
            </button>
          </form>
        )}
      </div>

      {/* Delivery Date */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-2">
        <span className="text-xs font-bold text-gray-300">Delivery Date</span>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Today', val: todayStr() },
            { label: 'Tomorrow', val: addDaysStr(1) },
            { label: 'Day After', val: addDaysStr(2) },
          ].map((d) => (
            <button
              key={d.label}
              type="button"
              onClick={() => setDeliveryDate(d.val)}
              className={`py-2 rounded-xl text-xs font-bold ${
                deliveryDate === d.val ? 'bg-amber-500 text-gray-950' : 'bg-gray-950 text-gray-300 border border-gray-800'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>
        <input
          type="date"
          value={deliveryDate}
          onChange={(e) => setDeliveryDate(e.target.value)}
          className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white"
        />
      </div>

      {/* Product & Quick-Tap Quantity */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-3">
        <select
          value={selectedProdId}
          onChange={(e) => setSelectedProdId(e.target.value)}
          className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2.5 text-sm text-white font-semibold"
        >
          {db.products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} — ₹{p.rates[tier]}/{p.unit}
            </option>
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

        <div className="grid grid-cols-5 gap-1.5">
          {[1, 2, 5, 10].map((kg) => (
            <button
              key={kg}
              type="button"
              onClick={() => addQtyKg(kg)}
              className="bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 py-2.5 rounded-xl text-xs font-bold"
            >
              +{kg}kg
            </button>
          ))}
          <button
            type="button"
            onClick={() => addQtyKg(-1)}
            className="bg-red-600/20 text-red-400 border border-red-500/30 py-2.5 rounded-xl text-xs font-bold"
          >
            -1
          </button>
        </div>
      </div>

      {/* Cart */}
      {cart.length > 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-2.5">
          <p className="text-xs font-bold text-gray-300">Order Items</p>
          {cart.map((it, idx) => {
            const readyPkts = stockMap[`${it.productId}__${it.packetSize}`] || 0;
            const needToPack = it.packets > readyPkts;
            return (
              <div key={idx} className="flex items-center justify-between text-xs bg-gray-950 p-2.5 rounded-xl">
                <div>
                  <p className="font-bold text-white">{it.name}</p>
                  <p className="text-gray-400">
                    {it.packetSize} kg × {it.packets} pcs ({(it.packetSize * it.packets).toFixed(2)} kg)
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {needToPack && (
                    <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Need to Pack
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setCart(cart.filter((_, i) => i !== idx))}
                    className="text-red-500 hover:text-red-400 p-1.5 rounded-lg"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
          <button
            type="button"
            onClick={saveOrder}
            className="w-full bg-amber-500 text-gray-950 font-extrabold py-3 rounded-xl text-sm flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" /> Save Order
          </button>
        </div>
      )}

      {savedOrder && (
        <div className="bg-emerald-950/60 border border-emerald-700 rounded-2xl p-4 space-y-2.5">
          <p className="text-xs font-bold text-emerald-400">Order Saved! ({savedOrder.totalWeightKg} kg · ₹{savedOrder.totalAmount})</p>
          <button
            type="button"
            onClick={() => sendWhatsAppOrder(savedOrder)}
            className="w-full bg-emerald-600 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" /> Send Order Confirmation on WhatsApp
          </button>
        </div>
      )}
    </VirenShell>
  );
}
