import { useState } from 'react';
import DemoShell from '../components/DemoShell';

export default function SettingsPage() {
  const [name, setName] = useState('Developer');
  const [notifications, setNotifications] = useState(true);
  const [savedMsg, setSavedMsg] = useState('');

  const resetDemoData = () => {
    localStorage.removeItem('demo_tasks_v1');
    localStorage.removeItem('demo_wallet_v1');
    setSavedMsg('Demo data reset!');
    setTimeout(() => setSavedMsg(''), 2000);
  };

  return (
    <DemoShell title="Settings" subtitle="App & Device">
      <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-3">
        <label className="block">
          <span className="text-xs font-semibold text-gray-600">Display Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full border border-gray-200 rounded-xl px-3 py-2 text-sm"
          />
        </label>

        <div className="flex items-center justify-between pt-2">
          <span className="text-sm text-gray-700">Push Notifications</span>
          <button
            type="button"
            onClick={() => setNotifications(!notifications)}
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              notifications ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
            }`}
          >
            {notifications ? 'Enabled' : 'Off'}
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-gray-200 space-y-2">
        <p className="text-xs font-semibold text-gray-600 uppercase">Build Info</p>
        <p className="text-xs text-gray-500">Target: Web + Capacitor Android APK</p>
        <p className="text-xs text-gray-500">CI: GitHub Actions Cloud Build</p>
      </div>

      <button
        type="button"
        onClick={resetDemoData}
        className="w-full bg-red-50 text-red-600 font-semibold text-xs py-3 rounded-xl border border-red-200"
      >
        Reset Saved Demo Data
      </button>

      {savedMsg && <p className="text-center text-xs text-green-600 font-medium">{savedMsg}</p>}
    </DemoShell>
  );
}
