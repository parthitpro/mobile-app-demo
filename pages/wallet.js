import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

const INITIAL_ACTIVITY = [
  { id: 1, title: 'Chiamaka Obi', sub: 'Transfer in · Today, 2:39 PM', amount: 450.0, type: 'in', badge: 'CO', bg: 'bg-emerald-100 text-emerald-700' },
  { id: 2, title: 'Electricity', sub: 'Bill payment · Today, 9:12 AM', amount: 86.5, type: 'out', badge: '⚡', bg: 'bg-amber-100 text-amber-700' },
  { id: 3, title: 'Netflix', sub: 'Subscription · Yesterday', amount: 15.99, type: 'out', badge: '▶', bg: 'bg-rose-100 text-rose-700' },
  { id: 4, title: 'Airtime top-up', sub: 'Mobile · Yesterday', amount: 20.0, type: 'out', badge: '📱', bg: 'bg-blue-100 text-blue-700' },
  { id: 5, title: 'Grocery store', sub: 'Card payment · Mon, 6:45 PM', amount: 64.2, type: 'out', badge: '🛍️', bg: 'bg-orange-100 text-orange-700' },
];

export default function PaymentWalletPage() {
  const [balance, setBalance] = useState(12480.5);
  const [activity, setActivity] = useState(INITIAL_ACTIVITY);
  const [copied, setCopied] = useState(false);
  const [modal, setModal] = useState(null); // 'send' | 'receive' | 'cards' | 'bills'
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  const copyAccount = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('2034 5578 21').catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleTransaction = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!recipient.trim() || !num || num <= 0) return;
    const isReceive = modal === 'receive';
    setBalance((prev) => (isReceive ? prev + num : Math.max(0, prev - num)));
    setActivity([
      {
        id: Date.now(),
        title: recipient.trim(),
        sub: `${isReceive ? 'Transfer in' : modal === 'bills' ? 'Bill payment' : 'Transfer out'} · Just now`,
        amount: num,
        type: isReceive ? 'in' : 'out',
        badge: isReceive ? '↙' : '↗',
        bg: isReceive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700',
      },
      ...activity,
    ]);
    setRecipient('');
    setAmount('');
    setModal(null);
  };

  const whole = Math.floor(balance).toLocaleString();
  const cents = (balance % 1).toFixed(2).substring(1);

  return (
    <div className="min-h-screen bg-stone-200 flex items-center justify-center p-0 sm:p-4">
      <Head>
        <title>Wallet &amp; Payments</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      <div className="w-full max-w-sm min-h-screen sm:min-h-0 sm:h-[780px] bg-stone-50 sm:rounded-[36px] shadow-2xl overflow-hidden border-4 border-gray-900 flex flex-col relative">
        <div className="flex-1 overflow-y-auto pb-24">
          {/* Dark Header */}
          <div className="bg-neutral-900 text-white px-5 pt-6 pb-14 rounded-b-3xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-200 text-neutral-900 font-bold flex items-center justify-center">
                  T
                </div>
                <div>
                  <p className="text-[11px] text-neutral-400">Welcome back</p>
                  <p className="text-sm font-bold">Tega</p>
                </div>
              </div>
              <button
                type="button"
                className="w-9 h-9 rounded-full bg-neutral-800 flex items-center justify-center text-sm relative"
              >
                🔔
                <span className="w-2 h-2 rounded-full bg-red-500 absolute top-2 right-2" />
              </button>
            </div>

            <div>
              <p className="text-xs text-neutral-400">Total balance</p>
              <p className="text-4xl font-extrabold tracking-tight mt-1">
                ${whole}
                <span className="text-neutral-500">{cents}</span>
              </p>
            </div>

            <div className="border border-dashed border-neutral-700 rounded-2xl px-3.5 py-2.5 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-neutral-400">USD account · Tega</p>
                <p className="text-xs font-bold tracking-wider mt-0.5">2034 5578 21</p>
              </div>
              <button
                type="button"
                onClick={copyAccount}
                className="bg-amber-400 text-neutral-900 text-xs font-bold px-3 py-1.5 rounded-xl"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Overlapping Quick Actions Card */}
          <div className="px-5 -mt-8">
            <div className="bg-white rounded-3xl shadow-md p-4 grid grid-cols-4 gap-2">
              {[
                { id: 'send', label: 'Send', icon: '↗' },
                { id: 'receive', label: 'Receive', icon: '↙' },
                { id: 'cards', label: 'Cards', icon: '💳' },
                { id: 'bills', label: 'Bills', icon: '⚡' },
              ].map((act) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => setModal(act.id)}
                  className="flex flex-col items-center gap-1.5 focus:outline-none"
                >
                  <span className="w-11 h-11 rounded-full bg-neutral-900 text-white flex items-center justify-center text-sm font-bold shadow-sm">
                    {act.icon}
                  </span>
                  <span className="text-[11px] font-semibold text-gray-800">{act.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="px-5 mt-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-900">Recent activity</h2>
              <span className="text-xs text-gray-500 font-medium">See all</span>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-stone-100 divide-y divide-stone-100">
              {activity.map((item) => (
                <div key={item.id} className="flex items-center justify-between p-3.5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-bold ${item.bg}`}>
                      {item.badge}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-900">{item.title}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      item.type === 'in' ? 'text-emerald-600' : 'text-red-500'
                    }`}
                  >
                    {item.type === 'in' ? '+' : '-'}${item.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action Modal */}
        {modal && (
          <div className="absolute inset-0 bg-black/40 z-30 flex items-end">
            <div className="w-full bg-white rounded-t-3xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-gray-900 capitalize">{modal}</h3>
                <button
                  type="button"
                  onClick={() => setModal(null)}
                  className="text-gray-400 text-sm font-bold"
                >
                  ✕
                </button>
              </div>

              {modal === 'cards' ? (
                <div className="bg-neutral-900 text-white p-5 rounded-2xl space-y-4">
                  <p className="text-xs text-neutral-400">Virtual USD Card</p>
                  <p className="text-lg font-mono tracking-widest">4532 •••• •••• 8821</p>
                  <div className="flex justify-between text-xs text-neutral-400">
                    <span>TEGA</span>
                    <span>EXP 09/28</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleTransaction} className="space-y-3">
                  <input
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    placeholder={modal === 'bills' ? 'Biller name (e.g. Internet)' : 'Name or account'}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs"
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Amount ($)"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="w-full bg-neutral-900 text-white py-3 rounded-2xl text-xs font-bold"
                  >
                    Confirm {modal}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Floating Pill Bottom Nav */}
        <div className="absolute bottom-3 left-4 right-4 bg-white rounded-full shadow-xl border border-stone-200 p-1.5 flex items-center justify-between">
          {[
            { name: 'Home', icon: '🏠', href: '/demo', active: false },
            { name: 'Cards', icon: '💳', href: '/wallet', active: true },
            { name: 'Tasks', icon: '📈', href: '/tasks', active: false },
            { name: 'Me', icon: '👤', href: '/settings', active: false },
          ].map((tab) => (
            <Link key={tab.name} href={tab.href}>
              <a
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${
                  tab.active ? 'bg-neutral-900 text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <span>{tab.icon}</span>
                {tab.active && <span>{tab.name}</span>}
              </a>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
