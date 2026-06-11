import MessagesTable from '@/components/admin/MessagesTable';

export default function AdminMessagesPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Messages</h1>
      <p className="mt-1 text-sm text-slate-500">Contact form submissions from the website</p>
      <div className="mt-8">
        <MessagesTable />
      </div>
    </div>
  );
}
