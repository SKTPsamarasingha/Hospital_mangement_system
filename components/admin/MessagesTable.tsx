'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Table, THead, TBody, TR, TH, TD } from '@/components/ui/Table';
import Button from '@/components/ui/Button';

type Message = {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
};

export default function MessagesTable() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadMessages() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/messages');
      const data = await res.json();
      if (data.success) setMessages(data.data);
    } catch {
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMessages();
  }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this message?')) return;

    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.message || 'Delete failed');
        return;
      }
      toast.success('Message deleted');
      setMessages((prev) => prev.filter((m) => m._id !== id));
    } catch {
      toast.error('Delete failed');
    }
  }

  if (loading) {
    return <p className="text-slate-500">Loading messages...</p>;
  }

  if (messages.length === 0) {
    return <p className="text-slate-500">No contact messages yet.</p>;
  }

  return (
    <Table>
      <THead>
        <TR>
          <TH>Name</TH>
          <TH>Email</TH>
          <TH>Phone</TH>
          <TH>Subject</TH>
          <TH>Date</TH>
          <TH className="text-right">Actions</TH>
        </TR>
      </THead>
      <TBody>
        {messages.map((msg) => (
          <TR key={msg._id}>
            <TD>{msg.fullName}</TD>
            <TD>{msg.email}</TD>
            <TD>{msg.phone}</TD>
            <TD>
              <div>
                <p className="font-medium">{msg.subject}</p>
                <p className="mt-1 max-w-xs truncate text-xs text-slate-500" title={msg.message}>
                  {msg.message}
                </p>
              </div>
            </TD>
            <TD className="whitespace-nowrap text-xs text-slate-500">
              {new Date(msg.createdAt).toLocaleDateString()}
            </TD>
            <TD className="text-right">
              <Button variant="ghost" size="sm" onClick={() => handleDelete(msg._id)} className="text-red-600">
                Delete
              </Button>
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
