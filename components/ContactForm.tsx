'use client';

import { FormEvent, useState } from 'react';
import toast from 'react-hot-toast';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

type Errors = Record<string, string>;

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      fullName: formData.get('fullName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
          toast.error('Please fix the form errors');
        } else {
          toast.error(data.message || 'Failed to send message');
        }
        return;
      }

      toast.success('Message sent successfully!');
      form.reset();
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Full Name" name="fullName" required error={errors.fullName} />
        <Input label="Email" name="email" type="email" required error={errors.email} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Phone" name="phone" type="tel" required error={errors.phone} />
        <Input label="Subject" name="subject" required error={errors.subject} />
      </div>
      <div className="space-y-1">
        <label className="block text-xs font-medium text-slate-700">
          Message
          <textarea
            name="message"
            rows={5}
            required
            className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          />
        </label>
        {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
      </div>
      <Button type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send Message'}
      </Button>
    </form>
  );
}
