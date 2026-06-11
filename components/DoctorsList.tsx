'use client';

import { useEffect, useMemo, useState } from 'react';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';

type Doctor = {
  _id: string;
  name: string;
  specialization: string;
  experience: number;
  image?: string;
  description: string;
};

export default function DoctorsList() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [search, setSearch] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/doctors')
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setDoctors(data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  const specializations = useMemo(() => {
    const set = new Set(doctors.map((d) => d.specialization));
    return Array.from(set).sort();
  }, [doctors]);

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchesSearch =
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.specialization.toLowerCase().includes(search.toLowerCase());
      const matchesSpec = !specialization || d.specialization === specialization;
      return matchesSearch && matchesSpec;
    });
  }, [doctors, search, specialization]);

  if (loading) {
    return <p className="text-center text-slate-500">Loading doctors...</p>;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          label="Search"
          placeholder="Search by name or specialization"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="space-y-1">
          <label className="block text-xs font-medium text-slate-700">
            Specialization
            <select
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              <option value="">All specializations</option>
              {specializations.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-slate-500">No doctors found. Run npm run seed to add sample data.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((doctor) => (
            <Card key={doctor._id}>
              {doctor.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={doctor.image} alt={doctor.name} className="mb-4 h-40 w-full rounded-lg object-cover" />
              ) : (
                <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-primary-50 text-4xl text-primary-600">
                  👨‍⚕️
                </div>
              )}
              <h3 className="font-semibold text-slate-900">{doctor.name}</h3>
              <p className="text-sm text-primary-600">{doctor.specialization}</p>
              <p className="mt-1 text-xs text-slate-500">{doctor.experience} years experience</p>
              <p className="mt-3 text-sm text-slate-600 line-clamp-3">{doctor.description}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
