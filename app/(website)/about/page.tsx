import Card from '@/components/ui/Card';

export default function AboutPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl font-bold text-slate-900">About CityCare Hospital</h1>
        <p className="mt-4 text-slate-600">
          CityCare Hospital has served our community for over 30 years with a mission to deliver accessible,
          high-quality healthcare with compassion and integrity.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Our Mission</h2>
          <p className="mt-3 text-sm text-slate-600">
            To improve the health and well-being of every patient through excellence in clinical care, education,
            and research while treating each person with dignity and respect.
          </p>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Our Vision</h2>
          <p className="mt-3 text-sm text-slate-600">
            To be the most trusted healthcare provider in the region, known for innovation, safety, and
            patient-centered outcomes.
          </p>
        </Card>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Years of Service', value: '30+' },
          { label: 'Specialists', value: '80+' },
          { label: 'Annual Surgeries', value: '12k+' },
          { label: 'Patient Satisfaction', value: '98%' },
        ].map((stat) => (
          <Card key={stat.label} className="text-center">
            <p className="text-3xl font-bold text-primary-600">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
