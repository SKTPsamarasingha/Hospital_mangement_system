import ServicesList from '@/components/ServicesList';

export default function ServicesPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold text-slate-900">Medical Services</h1>
      <p className="mt-2 text-slate-600">Comprehensive care across multiple specialties.</p>
      <div className="mt-8">
        <ServicesList />
      </div>
    </div>
  );
}
