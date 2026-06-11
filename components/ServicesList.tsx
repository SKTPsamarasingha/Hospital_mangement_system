'use client';

import { useEffect, useState } from 'react';
import Card from '@/components/ui/Card';

type Service = {
  _id: string;
  title: string;
  description: string;
  icon?: string;
};

const iconMap: Record<string, string> = {
  heart: '❤️',
  brain: '🧠',
  bone: '🦴',
  baby: '👶',
  default: '🏥',
};

export default function ServicesList() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setServices(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-center text-slate-500">Loading services...</p>;
  }

  if (services.length === 0) {
    return <p className="text-center text-slate-500">No services found. Run npm run seed to add sample data.</p>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
      {services.map((service) => (
        <Card key={service._id} className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-50 text-2xl">
            {iconMap[service.icon || ''] || iconMap.default}
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{service.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{service.description}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
