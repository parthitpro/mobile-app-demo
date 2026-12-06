import { useState, useEffect } from 'react';
import VirenShell from '../components/VirenShell';
import { loadDB, todayStr, getCustomerBalance } from '../lib/storage';

export default function AnalyticsPage() {
  const [db, setDb] = useState(null);
  const [range, setRange] = useState('All');

  useEffect(() => {
    setDb(loadDB());
  }, []);

  if (!db) return <VirenShell title="Analytics">Loading...</VirenShell>;

  const today = todayStr();
  const deliveries = range === 'Today' ? db.deliveries.filter((d) => d.date === today) : db.deliveries;
  const payments = range === 'Today' ? db.payments.filter((p) => p.date === today) : db.payments;
  const expenses = range === 'Today' ? db.expenses.filter((e) => e.date === today) : db.expenses;

  const totalKg = deliveries.reduce((s, d) => s + (d.totalWeightKg || 0), 0);
  const totalRev = deliveries.reduce((s, d) => s + (d.totalBill || 0), 0);
  const totalExp = expenses.reduce((s, e) => s + (e.amount || 0), 0);
  const totalMarketBal = db.customers.reduce((s, c) => s + Math.max(0, getCustomerBalance(db, c.id)), 0);

  const byMode = (m) => payments.filter((p) => p.mode === m).reduce((s, p) => s + p.amount, 0);

  return (
    <VirenShell title="Analytics" subtitle="Business Performance">
      <div className="grid grid-cols-2 gap-2">
        {['Today', 'All'].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={`py-2 rounded-xl text-xs font-bold ${
              range === r ? 'bg-amber-500 text-gray-950' : 'bg-gray-900 text-gray-300 border border-gray-800'
            }`}
          >
            {r === 'Today' ? 'Today' : 'All Time'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Sales Volume</p>
          <p className="text-2xl font-extrabold text-white mt-1">{totalKg.toFixed(2)} kg</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Billed Revenue</p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-1">₹{totalRev.toLocaleString()}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Expenses</p>
          <p className="text-xl font-bold text-rose-400 mt-1">₹{totalExp.toLocaleString()}</p>
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5">
          <p className="text-xs text-gray-400">Market Pay-Later</p>
          <p className="text-xl font-bold text-amber-400 mt-1">₹{totalMarketBal.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 space-y-2 text-xs">
        <p className="font-bold text-gray-300">Collections Breakdown</p>
        <div className="flex justify-between"><span>Cash</span><span className="font-bold">₹{byMode('Cash').toLocaleString()}</span></div>
        <div className="flex justify-between"><span>UPI</span><span className="font-bold">₹{byMode('UPI').toLocaleString()}</span></div>
        <div className="flex justify-between"><span>Cheque</span><span className="font-bold">₹{byMode('Cheque').toLocaleString()}</span></div>
      </div>
    </VirenShell>
  );
}
