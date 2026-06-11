import DoctorsList from '@/components/DoctorsList';

export default function DoctorsPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold text-slate-900">Our Doctors</h1>
      <p className="mt-2 text-slate-600">Meet our team of experienced specialists.</p>
      <div className="mt-8">
        <DoctorsList />
      </div>
    </div>
  );
}
