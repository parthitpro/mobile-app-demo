import { useState, useEffect } from 'react';
import { Send, Copy, Printer } from 'lucide-react';
import VirenShell from '../components/VirenShell';
import { FATHER_WHATSAPP } from '../lib/catalog';
import { loadDB, todayStr, addDaysStr, formatDisplayDate, getGallaForDate, getReadyStockMap } from '../lib/storage';

export default function ReportPage() {
  const [db, setDb] = useState(null);
  const [date, setDate] = useState(todayStr());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setDb(loadDB());
  }, []);

  if (!db) return <VirenShell title="Daily Report">Loading...</VirenShell>;

  const newOrders = db.orders.filter((o) => o.orderDate === date);
  const packed = db.packingLogs.filter((p) => p.date === date);
  const delivered = db.deliveries.filter((d) => d.date === date);
  const returns = db.returns.filter((r) => r.date === date);
  const payments = db.payments.filter((p) => p.date === date);
  const expenses = db.expenses.filter((e) => e.date === date);
  const galla = getGallaForDate(db, date);
  const stockMap = getReadyStockMap(db);
  const tomorrow = addDaysStr(1);
  const tomorrowOrders = db.orders.filter((o) => o.deliveryDate === tomorrow && o.status !== 'Completed');

  const dayName = new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short' });

  const sumByMode = (m) => payments.filter((p) => p.mode === m).reduce((s, p) => s + p.amount, 0);
  const namesByMode = (m) => payments.filter((p) => p.mode === m).map((p) => p.customerName).join(', ') || 'None';

  const fmtRs = (n) => (n < 0 ? `-₹${Math.abs(n).toLocaleString()}` : `₹${n.toLocaleString()}`);

  const totalReadyKg = db.products.reduce((sum, p) => {
    if (p.unit === 'pc') return sum;
    return (
      sum +
      (stockMap[`${p.id}__0.25`] || 0) * 0.25 +
      (stockMap[`${p.id}__0.5`] || 0) * 0.5 +
      (stockMap[`${p.id}__1`] || 0) * 1
    );
  }, 0);

  const tomorrowBreakdown = {};
  tomorrowOrders.forEach((o) => {
    (o.items || []).forEach((it) => {
      const k = `${it.name} (${it.packetSize} kg)`;
      tomorrowBreakdown[k] = (tomorrowBreakdown[k] || 0) + it.packets;
    });
  });

  const reportText = `*VIREN'S KHAKHRA — END-OF-DAY REPORT*
Date: ${formatDisplayDate(date)} (${dayName})

*1. NEW ORDERS RECEIVED TODAY*
Total Orders: ${newOrders.length} Customers | Total Weight: ${newOrders.reduce((s, o) => s + o.totalWeightKg, 0).toFixed(2)} kg
${newOrders.map((o) => `- ${o.customerName}: ${o.totalWeightKg} kg (For ${formatDisplayDate(o.deliveryDate)})`).join('\n') || '- None'}

*2. PACKING DONE TODAY*
Total Packed: ${packed.reduce((s, p) => s + p.weightKg, 0).toFixed(2)} kg (${packed.reduce((s, p) => s + p.packets, 0)} Packets)
${packed.map((p) => `- ${p.productName}: ${p.packetSize} kg x ${p.packets} pcs (${p.weightKg} kg)`).join('\n') || '- None'}

*3. DELIVERIES COMPLETED TODAY*
Total Delivered: ${delivered.reduce((s, d) => s + d.totalWeightKg, 0).toFixed(2)} kg | Total Billed: ${fmtRs(delivered.reduce((s, d) => s + d.totalBill, 0))}
${delivered.map((d) => {
  const itemStr = (d.items || []).map((i) => `${i.name} ${i.weightKg} kg`).join(', ');
  return `- ${d.customerName} (${d.tier}): ${itemStr || `${d.totalWeightKg} kg`} — ${fmtRs(d.totalBill)} (${d.payMode})`;
}).join('\n') || '- None'}

*4. RETURNS & REPLACEMENTS TODAY*
${returns.map((r) => `- ${r.customerName}: ${r.productName} ${r.packetSize} kg x ${r.packets} — ${r.resolution === 'deduct' ? `Deducted ${fmtRs(r.deductAmount)} from Bill` : 'Free Replacement Given'}`).join('\n') || '- None'}

*5. PAYMENTS COLLECTED TODAY*
Total Collected: ${fmtRs(payments.reduce((s, p) => s + p.amount, 0))}
- Cash: ${fmtRs(sumByMode('Cash'))} (${namesByMode('Cash')})
- UPI: ${fmtRs(sumByMode('UPI'))} (${namesByMode('UPI')})
- Cheque: ${fmtRs(sumByMode('Cheque'))} (${namesByMode('Cheque')})

*6. PURCHASES & EXPENSES TODAY*
Total Spent: ${fmtRs(expenses.reduce((s, e) => s + e.amount, 0))}
${expenses.map((e) => `- ${e.category}: ${fmtRs(e.amount)} (${e.mode})`).join('\n') || '- None'}
*Net Cash in Hand (Galla): ${fmtRs(galla)}*

*7. CLOSING READY STOCK LEFT*
Total Ready Stock: ${totalReadyKg.toFixed(2)} kg
${db.products.map((p) => {
  const p25 = stockMap[`${p.id}__0.25`] || 0;
  const p50 = stockMap[`${p.id}__0.5`] || 0;
  const p1 = stockMap[`${p.id}__1`] || 0;
  const kg = p25 * 0.25 + p50 * 0.5 + p1 * 1;
  if (kg <= 0) return null;
  const parts = [];
  if (p25 > 0) parts.push(`0.25kg x ${p25}`);
  if (p50 > 0) parts.push(`0.5kg x ${p50}`);
  if (p1 > 0) parts.push(`1kg x ${p1}`);
  return `- ${p.name}: ${parts.join(' | ')} = ${kg.toFixed(2)} kg`;
}).filter(Boolean).join('\n') || '- 0.00 kg'}

*8. TOMORROW'S SCHEDULED PENDING ORDERS*
Total Needed Tomorrow: ${tomorrowOrders.reduce((s, o) => s + o.totalWeightKg, 0).toFixed(2)} kg (${tomorrowOrders.length} Customers)
${Object.entries(tomorrowBreakdown).map(([k, pkts]) => `- ${k}: ${pkts} pcs`).join('\n') || '- None'}`;

  const sendToFather = () => {
    window.open(`https://wa.me/${FATHER_WHATSAPP}?text=${encodeURIComponent(reportText)}`, '_blank');
  };

  const copyReport = () => {
    navigator.clipboard.writeText(reportText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <VirenShell title="Father's Daily Report" subtitle="End-of-Day Summary">
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-full bg-gray-900 border border-gray-800 rounded-xl px-3 py-2.5 text-xs text-white"
      />

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={sendToFather}
          className="bg-emerald-600 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1"
        >
          <Send className="w-3.5 h-3.5" /> WhatsApp
        </button>
        <button
          type="button"
          onClick={copyReport}
          className="bg-gray-800 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1"
        >
          <Copy className="w-3.5 h-3.5" /> {copied ? 'Copied!' : 'Copy'}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="bg-amber-500 text-gray-950 font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1"
        >
          <Printer className="w-3.5 h-3.5" /> PDF
        </button>
      </div>

      {/* Table-Formatted Report (for viewing & PDF printing) */}
      <div className="bg-white border border-stone-200 rounded-2xl p-4 space-y-4 text-xs">
        <div className="border-b border-stone-200 pb-2">
          <h2 className="text-sm font-extrabold text-gray-900">VIREN&apos;S KHAKHRA — END-OF-DAY REPORT</h2>
          <p className="text-gray-500">{formatDisplayDate(date)} ({dayName})</p>
        </div>

        <div>
          <p className="font-bold text-gray-800 mb-1">1. Deliveries Completed ({delivered.reduce((s, d) => s + d.totalWeightKg, 0).toFixed(2)} kg)</p>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 text-gray-500">
                <th className="py-1">Customer</th>
                <th className="py-1">Weight</th>
                <th className="py-1 text-right">Bill</th>
              </tr>
            </thead>
            <tbody>
              {delivered.map((d) => (
                <tr key={d.id} className="border-b border-stone-100">
                  <td className="py-1 font-medium">{d.customerName}</td>
                  <td className="py-1">{d.totalWeightKg} kg</td>
                  <td className="py-1 text-right font-bold">{fmtRs(d.totalBill)}</td>
                </tr>
              ))}
              {delivered.length === 0 && (
                <tr><td colSpan={3} className="py-1 text-gray-400">None</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-2 gap-2 bg-stone-50 p-2.5 rounded-xl">
          <div>
            <p className="text-gray-500">Collected</p>
            <p className="font-bold text-emerald-600">{fmtRs(payments.reduce((s, p) => s + p.amount, 0))}</p>
          </div>
          <div>
            <p className="text-gray-500">Net Galla</p>
            <p className="font-bold text-gray-900">{fmtRs(galla)}</p>
          </div>
        </div>
      </div>

      <pre className="bg-gray-900 border border-gray-800 rounded-2xl p-3.5 text-[11px] text-gray-200 whitespace-pre-wrap font-mono leading-relaxed">
        {reportText}
      </pre>
    </VirenShell>
  );
}
