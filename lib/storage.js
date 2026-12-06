import { INITIAL_PRODUCTS } from './catalog';

const STORAGE_KEY = 'virens_khakhra_db_v1';

export function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function addDaysStr(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function formatDisplayDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function defaultState() {
  return {
    pin: '1234',
    products: INITIAL_PRODUCTS,
    customers: [],
    orders: [],
    packingLogs: [],
    stockAdjustments: [],
    deliveries: [],
    returns: [],
    payments: [],
    expenses: [],
    expenseCategories: [
      'Atta (Flour)',
      'Masala',
      'Chilli',
      'Oil',
      'Ghee',
      'Packaging Pouches',
      'Petrol / Fuel',
      'Miscellaneous',
    ],
  };
}

export function loadDB() {
  if (typeof window === 'undefined') return defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

export function saveDB(db) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

export function getReadyStockMap(db) {
  // Key: `${productId}__${packetSize}` -> packet count
  const stock = {};
  const add = (pid, size, qty) => {
    const k = `${pid}__${size}`;
    stock[k] = (stock[k] || 0) + qty;
  };
  (db.packingLogs || []).forEach((p) => add(p.productId, p.packetSize, p.packets));
  (db.deliveries || []).forEach((d) => {
    (d.items || []).forEach((it) => add(it.productId, it.packetSize, -it.packets));
  });
  (db.returns || []).forEach((r) => {
    if (r.resolution === 'replacement') {
      add(r.productId, r.packetSize, -r.packets);
    }
  });
  (db.stockAdjustments || []).forEach((a) => add(a.productId, a.packetSize, a.deltaPackets));
  return stock;
}

export function getCustomerBalance(db, customerId) {
  let bal = 0;
  (db.deliveries || []).forEach((d) => {
    if (d.customerId === customerId) bal += d.totalBill || 0;
  });
  (db.returns || []).forEach((r) => {
    if (r.customerId === customerId && r.resolution === 'deduct') {
      bal -= r.deductAmount || 0;
    }
  });
  (db.payments || []).forEach((p) => {
    if (p.customerId === customerId) bal -= p.amount || 0;
  });
  return Math.round(bal);
}

export function getGallaForDate(db, dateStr) {
  const cashIn = (db.payments || [])
    .filter((p) => p.date === dateStr && p.mode === 'Cash')
    .reduce((s, p) => s + (p.amount || 0), 0);
  const cashOut = (db.expenses || [])
    .filter((e) => e.date === dateStr && e.mode === 'Cash')
    .reduce((s, e) => s + (e.amount || 0), 0);
  return cashIn - cashOut;
}

export function downloadJSONBackup(db) {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `virens-khakhra-backup-${todayStr()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadCSV(filename, rows) {
  const csv = rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
