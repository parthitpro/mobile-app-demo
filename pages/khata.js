import { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { loadDB, saveDB, todayStr, getCustomerBalance } from '../lib/storage';

export default function KhataPage() {
  const [db, setDb] = useState(null);
  const [selectedCustId, setSelectedCustId] = useState('');
  const [amount, setAmount] = useState('');
  const [mode, setMode] = useState('UPI');

  useEffect(() => {
    const data = loadDB();
    setDb(data);
    if (data.customers.length > 0) setSelectedCustId(data.customers[0].id);
  }, []);

  if (!db) return <VirenShell title="Customer Khata">Loading...</VirenShell>;

  const recordPayment = (e) => {
    e.preventDefault();
    const amt = Number(amount);
    const cust = db.customers.find((c) => c.id === selectedCustId);
    if (!cust || !amt || amt <= 0) return;

    const payment = {
      id: 'pay_' + Date.now(),
      date: todayStr(),
      customerId: cust.id,
      customerName: cust.name,
      amount: amt,
      mode,
    };
    const nextDb = { ...db, payments: [payment, ...db.payments] };
    setDb(nextDb);
    saveDB(nextDb);
    setAmount('');
  };

  const sendReminder = (cust, bal) => {
    const msg = `Namaste ${cust.name} ji,\nThis is a friendly reminder from *Viren's Khakhra*.\nYour current pending Khata balance is *₹${bal.toLocaleString()}*.\nThank you!`;
    const phone = (cust.phone || '').replace(/\D/g, '');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <VirenShell title="Customer Khata" subtitle="Running Ledger & Payments">
      <form onSubmit={recordPayment} className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-2.5">
        <p className="text-xs font-bold text-gray-300">Record Lump-Sum Payment</p>
        <select
          value={selectedCustId}
          onChange={(e) => setSelectedCustId(e.target.value)}
          className="w-full bg-gray-950 border border-gray-800 rounded-xl px-3 py-2.5 text-sm text-white"
        >
          <option value="">-- Select Customer --</option>
          {db.customers.map((c) => (
            <option key={c.id} value={c.id}>{c.name} ({c.tier})</option>
          ))}
        </select>
        <div className="flex gap-2">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount (₹)"
            className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-sm text-white"
          />
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="bg-gray-950 border border-gray-800 rounded-xl px-3 py-2 text-xs text-white"
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Cheque">Cheque</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-emerald-600 text-white font-bold text-xs py-2.5 rounded-xl">
          Record Payment
        </button>
      </form>

      <div className="space-y-2">
        {db.customers.map((c) => {
          const bal = getCustomerBalance(db, c.id);
          return (
            <div key={c.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-white">{c.name}</p>
                <p className="text-[11px] text-gray-400">{c.tier}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <span className={`text-sm font-extrabold ${bal > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
                  ₹{bal.toLocaleString()}
                </span>
                {bal > 0 && (
                  <button
                    type="button"
                    onClick={() => sendReminder(c, bal)}
                    className="bg-emerald-600/20 text-emerald-400 p-2 rounded-xl"
                    title="Send WhatsApp Reminder"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </VirenShell>
  );
}
