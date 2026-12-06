import { useState, useEffect } from 'react';
import VirenShell from '../components/VirenShell';
import { loadDB, saveDB, todayStr, getGallaForDate } from '../lib/storage';

export default function ExpensesPage() {
  const [db, setDb] = useState(null);
  const [category, setCategory] = useState('Atta (Flour)');
  const [amount, setAmount] = useState('');
  const [mode, setMode] = useState('Cash');
  const [date, setDate] = useState(todayStr());
  const [customCat, setCustomCat] = useState('');

  useEffect(() => {
    setDb(loadDB());
  }, []);

  if (!db) return <VirenShell title="Kharcha & Galla">Loading...</VirenShell>;

  const gallaToday = getGallaForDate(db, date);

  const addExpense = (e) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) return;
    const exp = {
      id: 'exp_' + Date.now(),
      date,
      category,
      amount: amt,
      mode,
    };
    const nextDb = { ...db, expenses: [exp, ...db.expenses] };
    setDb(nextDb);
    saveDB(nextDb);
    setAmount('');
  };

  const addCustomCategory = () => {
    const c = customCat.trim();
    if (!c || db.expenseCategories.includes(c)) return;
    const nextDb = { ...db, expenseCategories: [...db.expenseCategories, c] };
    setDb(nextDb);
    saveDB(nextDb);
    setCategory(c);
    setCustomCat('');
  };

  return (
    <VirenShell title="Kharcha & Galla" subtitle="Purchases & Cash-in-Hand">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center justify-between">
        <div>
          <p className="text-xs text-gray-400">Net Cash in Hand (Galla)</p>
          <p className="text-2xl font-extrabold text-emerald-400 mt-0.5">₹{gallaToday.toLocaleString()}</p>
        </div>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="bg-gray-950 border border-gray-800 rounded-xl px-2.5 py-1.5 text-xs text-white"
        />
      </div>

      <form onSubmit={addExpense} className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 space-y-3">
        <div className="flex flex-wrap gap-1.5">
          {db.expenseCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold ${
                category === cat ? 'bg-amber-500 text-gray-950' : 'bg-gray-950 text-gray-300 border border-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={customCat}
            onChange={(e) => setCustomCat(e.target.value)}
            placeholder="+ Custom category..."
            className="flex-1 bg-gray-950 border border-gray-800 rounded-xl px-3 py-1.5 text-xs text-white"
          />
          <button type="button" onClick={addCustomCategory} className="bg-gray-800 text-xs font-bold px-3 rounded-xl">
            Add
          </button>
        </div>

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
            <option value="Cash">Cash (Galla)</option>
            <option value="UPI">UPI / Bank</option>
          </select>
        </div>

        <button type="submit" className="w-full bg-rose-600 text-white font-bold text-xs py-2.5 rounded-xl">
          Log Expense
        </button>
      </form>

      <div className="space-y-2">
        {db.expenses
          .filter((e) => e.date === date)
          .map((e) => (
            <div key={e.id} className="bg-gray-900 border border-gray-800 rounded-xl p-3 flex justify-between text-xs">
              <div>
                <p className="font-bold text-white">{e.category}</p>
                <p className="text-gray-400">{e.mode}</p>
              </div>
              <span className="font-bold text-rose-400">-₹{e.amount}</span>
            </div>
          ))}
      </div>
    </VirenShell>
  );
}
