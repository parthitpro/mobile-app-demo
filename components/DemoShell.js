import Link from 'next/link';
import { useRouter } from 'next/router';
import Head from 'next/head';

const NAV_ITEMS = [
  { href: '/demo', label: 'Home', icon: '⌂' },
  { href: '/tasks', label: 'Tasks', icon: '✓' },
  { href: '/wallet', label: 'Wallet', icon: '₹' },
  { href: '/settings', label: 'Settings', icon: '⚙' },
];

export default function DemoShell({ title, subtitle, children }) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-0 sm:p-4">
      <Head>
        <title>{title} | Mobile App</title>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      <div className="w-full max-w-sm min-h-screen sm:min-h-0 sm:h-[760px] bg-white sm:rounded-3xl shadow-2xl overflow-hidden border border-gray-200 flex flex-col">
        <header className="bg-indigo-600 text-white px-5 pt-5 pb-4 shrink-0">
          <p className="text-[11px] uppercase tracking-wider opacity-80">{subtitle || 'Cloud APK Ready'}</p>
          <h1 className="text-xl font-bold mt-0.5">{title}</h1>
        </header>

        <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {children}
        </main>

        <nav className="bg-white border-t border-gray-200 grid grid-cols-4 shrink-0">
          {NAV_ITEMS.map((item) => {
            const active = router.pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <a
                  className={`flex flex-col items-center justify-center py-2.5 text-xs font-medium transition-colors ${
                    active ? 'text-indigo-600 font-semibold' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <span className="text-base leading-none mb-1">{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
