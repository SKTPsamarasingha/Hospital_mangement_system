export const dynamic = 'force-dynamic';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { connectDB } from '@/lib/db';
import Service from '@/models/Service';

async function getFeaturedServices() {
  try {
    await connectDB();
    return Service.find().sort({ createdAt: -1 }).limit(3).lean();
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const services = await getFeaturedServices();

  return (
    <>
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:py-24">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-100">
              Welcome to CityCare
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Compassionate care, advanced medicine, close to home.
            </h1>
            <p className="text-primary-100">
              Our hospital combines expert physicians, modern facilities, and
              patient-first service for your entire family.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-primary-700 text-white hover:bg-primary-500"
                >
                  Book an Appointment
                </Button>
              </Link>
              <Link href="/doctors">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white bg-blue-950 hover:bg-white/10"
                >
                  Meet Our Doctors
                </Button>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Beds", value: "250+" },
              { label: "Doctors", value: "80+" },
              { label: "Departments", value: "25+" },
              { label: "Patients / year", value: "50k+" },
            ].map((stat) => (
              <Card
                key={stat.label}
                className="bg-white/10 text-white backdrop-blur"
              >
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-primary-100">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Featured Services
          </h2>
          <p className="mt-2 text-slate-600">
            Comprehensive care across key specialties
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {services.length > 0 ? (
            services.map((service) => (
              <Card key={String(service._id)}>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                  {service.icon || "❤"}
                </div>
                <h3 className="font-semibold text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                  {service.description}
                </p>
              </Card>
            ))
          ) : (
            <p className="col-span-full text-center text-slate-500">
              Run npm run seed to load sample services.
            </p>
          )}
        </div>
        <div className="mt-8 text-center">
          <Link href="/services">
            <Button variant="outline">View All Services</Button>
          </Link>
        </div>
      </section>

      <section className="bg-primary-50">
        <div className="container flex flex-col items-center justify-between gap-6 py-12 md:flex-row">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Need medical assistance?
            </h2>
            <p className="mt-2 text-slate-600">
              Contact us 24/7 for emergencies or general inquiries.
            </p>
          </div>
          <Link href="/contact">
            <Button size="lg">Contact Us Today</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
