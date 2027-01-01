'use client';

import { useState } from 'react';
import { metrics, quarterWeek, review, weeks } from '@/lib/marketing/friday';

export function FridayReview({ ukDay, objective }: { ukDay: string; objective: string | null }) {
  const active = quarterWeek(ukDay);
  const [week, select] = useState(active ?? 0);
  const [counts, setCounts] = useState<string[]>([]);
  const [date, title, ai, owner] = weeks[week];
  const brief = [
    'JP Workbench • Q1 2027 • ' + date + ' • ' + title,
    'Private rehearsal only. Check permissions separately. Never send, publish or spend.',
    'ChatGPT draft task • ' + ai,
    'Owner review • ' + owner,
    'Prepare one short draft, its audience, channel, evidence gap and test. Avoid unverified claims.',
    review(counts),
  ].join('\n');
  return <section className="space-y-4 rounded-3xl border bg-white p-6 text-slate-900">
    <h2 className="text-xl font-semibold">JP Workbench · Friday marketing review</h2>
    <p>{active === null ? 'Outside Q1 2027 · reference only' : 'Private planning only'} · No automatic outreach or data sync.</p>
    <p>Director objective · {objective ?? 'No current plan available'}</p>
    <label className="block">Review week
      <select className="block w-full rounded-xl border p-3" value={week} onChange={e => select(Number(e.target.value))}>
        {weeks.map(([d,t],i) => <option key={d} value={i}>{d} · {t}</option>)}
      </select>
    </label>
    <p><strong>ChatGPT prepares</strong> · {ai}</p>
    <p><strong>Your decision or action</strong> · {owner}</p>
    <p>Use cumulative Q1 totals for distinct independent practices. Exclude free pilots and rehearsals. Count commitments only with written price, quantity and start. Blank means unknown. Entries clear on reload.</p>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((m,i) => <label key={m} className="text-sm">{m}
        <input className="block w-full rounded-lg border p-2" type="number" min="0" step={i === 6 ? '0.01' : '1'}
          value={counts[i] ?? ''} onChange={e => setCounts(metrics.map((_,j) => j === i ? e.target.value : counts[j] ?? ''))}/>
      </label>)}
    </div>
    <label className="block">Private brief · copy into your Friday review if needed
      <textarea readOnly rows={12} className="block w-full rounded-xl border p-3 text-sm" value={brief}/>
    </label>
  </section>;
}
