'use client';

import { FormEvent, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/Table';

type Doctor = {
  _id: string;
  name: string;
  specialization: string;
  experience: number;
  image?: string;
  description: string;
};

const emptyForm = { name: '', specialization: '', experience: '', image: '', description: '' };

export default function AdminDoctorsManager() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadDoctors() {
    const res = await fetch('/api/doctors');
    const data = await res.json();
    if (data.success) setDoctors(data.data);
  }

  useEffect(() => {
    loadDoctors();
  }, []);

  function startEdit(doctor: Doctor) {
    setEditingId(doctor._id);
    setForm({
      name: doctor.name,
      specialization: doctor.specialization,
      experience: String(doctor.experience),
      image: doctor.image || '',
      description: doctor.description,
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...form,
      experience: Number(form.experience),
    };

    try {
      const url = editingId ? `/api/doctors/${editingId}` : '/api/doctors';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Save failed');
        return;
      }

      toast.success(editingId ? 'Doctor updated' : 'Doctor added');
      resetForm();
      loadDoctors();
    } catch {
      toast.error('Save failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this doctor?')) return;
    const res = await fetch(`/api/doctors/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.message || 'Delete failed');
      return;
    }
    toast.success('Doctor deleted');
    loadDoctors();
  }

  return (
    <div className="space-y-8">
      <Card>
        <h2 className="font-semibold text-slate-900">{editingId ? 'Edit Doctor' : 'Add Doctor'}</h2>
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input
            label="Specialization"
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            required
          />
          <Input
            label="Experience (years)"
            type="number"
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
            required
          />
          <Input
            label="Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <div className="md:col-span-2 space-y-1">
            <label className="block text-xs font-medium text-slate-700">
              Description
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
                rows={3}
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <div className="flex gap-2 md:col-span-2">
            <Button type="submit" disabled={loading}>
              {editingId ? 'Update' : 'Add'} Doctor
            </Button>
            {editingId && (
              <Button type="button" variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </form>
      </Card>

      <Table>
        <THead>
          <TR>
            <TH>Name</TH>
            <TH>Specialization</TH>
            <TH>Experience</TH>
            <TH className="text-right">Actions</TH>
          </TR>
        </THead>
        <TBody>
          {doctors.map((d) => (
            <TR key={d._id}>
              <TD>{d.name}</TD>
              <TD>{d.specialization}</TD>
              <TD>{d.experience} yrs</TD>
              <TD className="space-x-2 text-right">
                <Button variant="ghost" size="sm" onClick={() => startEdit(d)}>
                  Edit
                </Button>
                <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDelete(d._id)}>
                  Delete
                </Button>
              </TD>
            </TR>
          ))}
        </TBody>
      </Table>
    </div>
  );
}
