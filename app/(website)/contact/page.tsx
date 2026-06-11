import Card from '@/components/ui/Card';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
        <p className="mt-2 text-slate-600">We typically respond within 24 hours.</p>
        <Card className="mt-8">
          <ContactForm />
        </Card>
        <div className="mt-8 grid gap-4 text-sm text-slate-600 md:grid-cols-3">
          <div>
            <p className="font-semibold text-slate-900">Address</p>
            <p>123 Health Avenue, Medical District</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Phone</p>
            <p>+1 (555) 123-4567</p>
          </div>
          <div>
            <p className="font-semibold text-slate-900">Email</p>
            <p>info@citycarehospital.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
