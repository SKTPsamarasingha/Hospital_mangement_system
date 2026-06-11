'use client';

import { FormEvent, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/Table';

type Service = {
  _id: string;
  title: string;
  description: string;
  icon?: string;
};

const emptyForm = { title: '', description: '', icon: 'heart' };

export default function AdminServicesManager() {
  const [services, setServices] = useState<Service[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadServices() {
    const res = await fetch('/api/services');
    const data = await res.json();
    if (data.success) setServices(data.data);
  }

  useEffect(() => {
    loadServices();
  }, []);

  function startEdit(service: Service) {
    setEditingId(service._id);
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon || 'heart',
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editingId ? `/api/services/${editingId}` : '/api/services';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || 'Save failed');
        return;
      }

      toast.success(editingId ? 'Service updated' : 'Service added');
      resetForm();
      loadServices();
    } catch {
      toast.error('Save failed');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this service?')) return;
    const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) {
      toast.error(data.message || 'Delete failed');
      return;
    }
    toast.success('Service deleted');
    loadServices();
  }

  return (
    <div className="space-y-8">
      <Card>
        <h2 className="font-semibold text-slate-900">{editingId ? 'Edit Service' : 'Add Service'}</h2>
        <form onSubmit={handleSubmit} className="mt-4 grid gap-4 md:grid-cols-2">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Input label="Icon key" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="heart, brain, bone, baby" />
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
              {editingId ? 'Update' : 'Add'} Service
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
            <TH>Title</TH>
            <TH>Icon</TH>
            <TH className="text-right">Actions</TH>
          </TR>
        </THead>
        <TBody>
          {services.map((s) => (
            <TR key={s._id}>
              <TD>
                <p className="font-medium">{s.title}</p>
                <p className="text-xs text-slate-500 line-clamp-2">{s.description}</p>
              </TD>
              <TD>{s.icon}</TD>
              <TD className="space-x-2 text-right">
                <Button variant="ghost" size="sm" onClick={() => startEdit(s)}>
                  Edit
                </Button>
                <Button variant="ghost" size="sm" className="text-red-600" onClick={() => handleDelete(s._id)}>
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
