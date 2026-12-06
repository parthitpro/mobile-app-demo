import { useState, useEffect } from 'react';
import DemoShell from '../components/DemoShell';

const INITIAL_TX = [
  { id: 1, title: 'Client Payment', amount: 5000, type: 'income' },
  { id: 2, title: 'Cloud Hosting', amount: 450, type: 'expense' },
];

export default function WalletPage() {
  const [txs, setTxs] = useState(INITIAL_TX);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');

  useEffect(() => {
    const saved = localStorage.getItem('demo_wallet_v1');
    if (saved) setTxs(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('demo_wallet_v1', JSON.stringify(txs));
  }, [txs]);

  const balance = txs.reduce(
    (acc, t) => (t.type === 'income' ? acc + t.amount : acc - t.amount),
    0
  );

  const addTx = (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!title.trim() || !num || num <= 0) return;
    setTxs([{ id: Date.now(), title: title.trim(), amount: num, type }, ...txs]);
    setTitle('');
    setAmount('');
  };

  return (
    <DemoShell title="Wallet" subtitle="Expense & Income Tracker">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-2xl shadow">
        <p className="text-xs opacity-80 uppercase">Current Balance</p>
        <p className="text-3xl font-bold mt-1" data-testid="wallet-balance">
          ₹{balance.toLocaleString()}
        </p>
      </div>

      <form onSubmit={addTx} className="bg-white p-3 rounded-2xl border border-gray-200 space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Description..."
            className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm"
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="₹"
            className="w-24 border border-gray-200 rounded-xl px-3 py-2 text-sm"
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border border-gray-200 rounded-xl px-2.5 py-1.5 text-xs bg-gray-50"
          >
            <option value="expense">Expense (-)</option>
            <option value="income">Income (+)</option>
          </select>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-1.5 rounded-xl text-xs font-semibold"
          >
            Add Entry
          </button>
        </div>
      </form>

      <ul className="space-y-2">
        {txs.map((t) => (
          <li
            key={t.id}
            className="bg-white flex items-center justify-between p-3 rounded-xl border border-gray-200"
          >
            <span className="text-sm font-medium text-gray-800">{t.title}</span>
            <span
              className={`text-sm font-bold ${
                t.type === 'income' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {t.type === 'income' ? '+' : '-'}₹{t.amount}
            </span>
          </li>
        ))}
      </ul>
    </DemoShell>
  );
}
