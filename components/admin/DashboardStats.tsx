'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';

type Stats = { messages: number; doctors: number; services: number };

export default function DashboardStats() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setStats(data.data);
      });
  }, []);

  const items = [
    { label: 'Total Messages', value: stats?.messages ?? '—', color: 'text-blue-600' },
    { label: 'Total Doctors', value: stats?.doctors ?? '—', color: 'text-emerald-600' },
    { label: 'Total Services', value: stats?.services ?? '—', color: 'text-violet-600' },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {items.map((item) => (
        <Card key={item.label}>
          <p className="text-sm text-slate-500">{item.label}</p>
          <p className={`mt-2 text-3xl font-bold ${item.color}`}>{item.value}</p>
        </Card>
      ))}
    </div>
  );
}
