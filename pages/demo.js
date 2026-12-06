import { useState } from 'react';
import Link from 'next/link';
import DemoShell from '../components/DemoShell';

const WEEKLY_DATA = [
  { day: 'M', val: 45 },
  { day: 'T', val: 72 },
  { day: 'W', val: 60 },
  { day: 'T', val: 90 },
  { day: 'F', val: 84 },
  { day: 'S', val: 50 },
  { day: 'S', val: 95 },
];

export default function DashboardPage() {
  const [selectedDay, setSelectedDay] = useState(6);

  return (
    <DemoShell title="Dashboard" subtitle="Overview & Analytics">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500">Active Tasks</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">12</p>
          <p className="text-[11px] text-green-600 font-medium mt-1">+3 this week</p>
        </div>
        <div className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500">Focus Score</p>
          <p className="text-2xl font-bold text-indigo-600 mt-1">{WEEKLY_DATA[selectedDay].val}%</p>
          <p className="text-[11px] text-gray-400 mt-1">Tap bar to inspect</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-gray-800">Weekly Activity</h2>
          <span className="text-xs text-indigo-600 font-medium">
            {WEEKLY_DATA[selectedDay].val}%
          </span>
        </div>
        <div className="flex items-end justify-between h-28 gap-2 pt-2">
          {WEEKLY_DATA.map((d, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedDay(idx)}
              className="flex-1 flex flex-col items-center gap-1.5 focus:outline-none"
            >
              <div className="w-full bg-gray-100 rounded-t-lg h-20 flex items-end overflow-hidden">
                <div
                  style={{ height: `${d.val}%` }}
                  className={`w-full rounded-t-lg transition-all ${
                    selectedDay === idx ? 'bg-indigo-600' : 'bg-indigo-300'
                  }`}
                />
              </div>
              <span className="text-[11px] text-gray-500 font-medium">{d.day}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2.5">
        <h2 className="text-sm font-semibold text-gray-800">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-2">
          <Link href="/tasks">
            <a className="bg-indigo-50 text-indigo-700 font-semibold text-xs py-2.5 px-3 rounded-xl text-center hover:bg-indigo-100">
              + New Task
            </a>
          </Link>
          <Link href="/wallet">
            <a className="bg-emerald-50 text-emerald-700 font-semibold text-xs py-2.5 px-3 rounded-xl text-center hover:bg-emerald-100">
              + Log Expense
            </a>
          </Link>
        </div>
      </div>
    </DemoShell>
  );
}
