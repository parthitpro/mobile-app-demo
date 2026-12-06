import { useState, useEffect } from 'react';
import { CheckCircle2, RotateCcw, Send, Printer } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { loadDB, saveDB, todayStr, formatDisplayDate, getCustomerBalance } from '../lib/storage';

export default function DeliveriesPage() {
  const [db, setDb] = useState(null);
  const [activeOrder, setActiveOrder] = useState(null);
  const [payMode, setPayMode] = useState('Cash');
  const [paidAmount, setPaidAmount] = useState('');
  const [lastDelivery, setLastDelivery] = useState(null);

  // Return modal
  const [showReturn, setShowReturn] = useState(false);
  const [retCustId, setRetCustId] = useState('');
  const [retProdId, setRetProdId] = useState('masala');
  const [retSize, setRetSize] = useState(0.25);
  const [retPkts, setRetPkts] = useState('1');
  const [retRes, setRetRes] = useState('deduct');

  useEffect(() => {
    const data = loadDB();
    setDb(data);
    if (data.customers.length > 0) setRetCustId(data.customers[0].id);
  }, []);

  if (!db) return <VirenShell title="Deliveries">Loading...</VirenShell>;

  const pending = db.orders.filter((o) => o.status === 'Pending' || o.status === 'Partially Delivered');

  const openDeliverModal = (ord) => {
    setActiveOrder(ord);
    setPaidAmount(String(ord.totalAmount));
    setPayMode('Cash');
  };

  const completeDelivery = (e) => {
    e.preventDefault();
    if (!activeOrder) return;
    const paid = payMode === 'Pay Later' ? 0 : Number(paidAmount) || 0;
    const prevBal = getCustomerBalance(db, activeOrder.customerId);

    const delivery = {
      id: 'del_' + Date.now(),
      date: todayStr(),
      orderId: activeOrder.id,
      customerId: activeOrder.customerId,
      customerName: activeOrder.customerName,
      customerPhone: activeOrder.customerPhone,
      tier: activeOrder.tier,
      items: activeOrder.items,
      totalWeightKg: activeOrder.totalWeightKg,
      totalBill: activeOrder.totalAmount,
      paidToday: paid,
      payMode,
      prevBalance: prevBal,
    };

    const nextOrders = db.orders.map((o) =>
      o.id === activeOrder.id ? { ...o, status: 'Completed' } : o
    );
    const nextPayments =
      paid > 0
        ? [
            {
              id: 'pay_' + Date.now(),
              date: todayStr(),
              customerId: activeOrder.customerId,
              customerName: activeOrder.customerName,
              amount: paid,
              mode: payMode,
            },
            ...db.payments,
          ]
        : db.payments;

    const nextDb = {
      ...db,
      orders: nextOrders,
      deliveries: [delivery, ...db.deliveries],
      payments: nextPayments,
    };
    setDb(nextDb);
    saveDB(nextDb);
    setLastDelivery(delivery);
    setActiveOrder(null);
  };

  const submitReturn = (e) => {
    e.preventDefault();
    const cust = db.customers.find((c) => c.id === retCustId);
    const prod = db.products.find((p) => p.id === retProdId);
    const pkts = parseInt(retPkts, 10) || 0;
    if (!cust || !prod || pkts <= 0) return;

    const rate = prod.rates[cust.tier] || 0;
    const deductAmount = retRes === 'deduct' ? Math.round(pkts * retSize * rate) : 0;

    const ret = {
      id: 'ret_' + Date.now(),
      date: todayStr(),
      customerId: cust.id,
      customerName: cust.name,
      productId: prod.id,
      productName: prod.name,
      packetSize: retSize,
      packets: pkts,
      resolution: retRes,
      deductAmount,
    };
    const nextDb = { ...db, returns: [ret, ...db.returns] };
    setDb(nextDb);
    saveDB(nextDb);
    setShowReturn(false);
  };

  const shareTextReceipt = (del) => {
    const lines = del.items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.name} (${i.packetSize} kg x ${i.packets} pcs = ${i.weightKg} kg) @ ₹${i.rate}/kg = ₹${i.lineTotal}`
      )
      .join('\n');
    const net = del.prevBalance + del.totalBill - del.paidToday;
    const msg = `*VIREN'S KHAKHRA — Delivery Receipt*\nDate: ${formatDisplayDate(del.date)}\nCustomer: ${del.customerName} (${del.tier})\n\n*Items Delivered:*\n${lines}\nTotal Weight: ${del.totalWeightKg} kg\n\nToday's Bill: ₹${del.totalBill}\nReturns Deducted: ₹0\nPaid Today: ₹${del.paidToday} (${del.payMode})\nPrevious Balance: ₹${del.prevBalance}\n*Net Payable Balance: ₹${net}*\n\nThank you for your business!`;
    const phone = (del.customerPhone || '').replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <VirenShell title="Deliveries" subtitle="Aaj Ka Maal Gaya">
      <button
        type="button"
        onClick={() => setShowReturn(!showReturn)}
        className="w-full bg-gray-900 border border-gray-800 text-amber-400 font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-2"
      >
        <RotateCcw className="w-4 h-4" /> Log Damaged / Unsold Return
      </button>

      {showReturn && (
        <form onSubmit={submitReturn} className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-2.5">
          <p className="text-xs font-bold text-white">Damaged / Unsold Return</p>
          <select value={retCustId} onChange={(e) => setRetCustId(e.target.value)} className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs">
            {db.customers.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.tier})</option>
            ))}
          </select>
          <div className="flex gap-2">
            <select value={retProdId} onChange={(e) => setRetProdId(e.target.value)} className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-2 py-2 text-xs">
              {db.products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <select value={retSize} onChange={(e) => setRetSize(Number(e.target.value))} className="bg-gray-950 border border-gray-800 rounded-xl px-2 py-2 text-xs">
              <option value={0.25}>0.25 kg</option>
              <option value={0.5}>0.5 kg</option>
              <option value={1}>1 kg</option>
            </select>
            <input type="number" value={retPkts} onChange={(e) => setRetPkts(e.target.value)} className="w-16 bg-gray-950 border border-gray-800 rounded-xl px-2 py-2 text-xs" />
          </div>
          <select value={retRes} onChange={(e) => setRetRes(e.target.value)} className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs">
            <option value="deduct">Deduct from Bill / Khata (Scrap)</option>
            <option value="replacement">Give Free Replacement Packet</option>
          </select>
          <button type="submit" className="w-full bg-amber-500 text-gray-950 font-bold text-xs py-2.5 rounded-xl">
            Save Return
          </button>
        </form>
      )}

      {lastDelivery && (
        <div className="bg-emerald-950/60 border border-emerald-700 rounded-2xl p-3.5 space-y-2">
          <p className="text-xs font-bold text-emerald-400">
            Delivered to {lastDelivery.customerName} — ₹{lastDelivery.totalBill}
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => shareTextReceipt(lastDelivery)}
              className="bg-emerald-600 text-white text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1"
            >
              <Send className="w-3.5 h-3.5" /> WhatsApp Text
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="bg-gray-800 text-white text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1"
            >
              <Printer className="w-3.5 h-3.5" /> Print / PDF
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {pending.length === 0 && <p className="text-xs text-gray-500 text-center py-6">No pending deliveries.</p>}
        {pending.map((ord) => (
          <div key={ord.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-2">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-bold text-white">{ord.customerName}</p>
                <p className="text-[11px] text-gray-400">{ord.tier} · Due {formatDisplayDate(ord.deliveryDate)}</p>
              </div>
              <span className="text-sm font-extrabold text-amber-400">₹{ord.totalAmount}</span>
            </div>
            <p className="text-xs text-gray-300">{ord.totalWeightKg} kg ({ord.items.length} items)</p>
            <button
              type="button"
              onClick={() => openDeliverModal(ord)}
              className="w-full bg-emerald-600 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" /> Mark Delivered &amp; Collect Payment
            </button>
          </div>
        ))}
      </div>

      {activeOrder && (
        <div className="fixed inset-0 bg-black/70 z-40 flex items-end justify-center p-4">
          <form onSubmit={completeDelivery} className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-3xl p-5 space-y-3">
            <p className="text-sm font-bold text-white">Complete Delivery — {activeOrder.customerName}</p>
            <p className="text-xs text-gray-400">Bill: ₹{activeOrder.totalAmount}</p>
            <div className="grid grid-cols-4 gap-1.5">
              {['Cash', 'UPI', 'Cheque', 'Pay Later'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayMode(m)}
                  className={`py-2 rounded-xl text-[11px] font-bold ${
                    payMode === m ? 'bg-amber-500 text-gray-950' : 'bg-gray-950 text-gray-300 border border-gray-800'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            {payMode !== 'Pay Later' && (
              <input
                type="number"
                value={paidAmount}
                onChange={(e) => setPaidAmount(e.target.value)}
                placeholder="Amount Paid (₹)"
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2.5 text-sm text-white"
              />
            )}
            <div className="flex gap-2">
              <button type="button" onClick={() => setActiveOrder(null)} className="flex-1 bg-gray-800 text-gray-300 py-2.5 rounded-xl text-xs font-bold">
                Cancel
              </button>
              <button type="submit" className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-xs font-bold">
                Confirm
              </button>
            </div>
          </form>
        </div>
      )}
    </VirenShell>
  );
}
