/**
 * Seed script: creates default admin, 3 doctors, and 4 services.
 * Run: npm run seed (requires .env.local with MONGODB_URI)
 */
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { readFileSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, '../.env.local');

if (existsSync(envPath)) {
  const envFile = readFileSync(envPath, 'utf8');
  envFile.split('\n').forEach((line) => {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) {
      const key = match[1].trim();
      const value = match[2].trim().replace(/^["']|["']$/g, '');
      if (!process.env[key]) process.env[key] = value;
    }
  });
}

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error('MONGODB_URI is not set. Add it to .env.local');
  process.exit(1);
}

const AdminSchema = new mongoose.Schema(
  { email: String, password: String },
  { timestamps: true },
);
const DoctorSchema = new mongoose.Schema(
  {
    name: String,
    specialization: String,
    experience: Number,
    image: String,
    description: String,
  },
  { timestamps: true },
);
const ServiceSchema = new mongoose.Schema(
  { title: String, description: String, icon: String },
  { timestamps: true },
);

const Admin = mongoose.models.Admin || mongoose.model('Admin', AdminSchema);
const Doctor = mongoose.models.Doctor || mongoose.model('Doctor', DoctorSchema);
const Service = mongoose.models.Service || mongoose.model('Service', ServiceSchema);

const doctors = [
  {
    name: 'Dr. Sarah Mitchell',
    specialization: 'Cardiology',
    experience: 15,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
    description: 'Board-certified cardiologist specializing in preventive heart care and interventional procedures.',
  },
  {
    name: 'Dr. James Chen',
    specialization: 'Neurology',
    experience: 12,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400',
    description: 'Expert in stroke management, epilepsy, and neurodegenerative disorders.',
  },
  {
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrics',
    experience: 10,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400',
    description: 'Dedicated pediatrician focused on child wellness, vaccinations, and developmental health.',
  },
];

const services = [
  {
    title: 'Emergency Care',
    description: '24/7 emergency department with trauma specialists and rapid response teams.',
    icon: 'heart',
  },
  {
    title: 'Cardiology',
    description: 'Advanced diagnostics, cardiac surgery, and rehabilitation programs.',
    icon: 'heart',
  },
  {
    title: 'Neurology',
    description: 'Comprehensive brain and nervous system care including imaging and surgery.',
    icon: 'brain',
  },
  {
    title: 'Pediatrics',
    description: 'Child-focused care from infancy through adolescence in a family-friendly environment.',
    icon: 'baby',
  },
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  const hashedPassword = await bcrypt.hash('Admin123!', 10);
  await Admin.findOneAndUpdate(
    { email: 'admin@hospital.com' },
    { email: 'admin@hospital.com', password: hashedPassword },
    { upsert: true, new: true },
  );
  console.log('Admin user ready: admin@hospital.com / Admin123!');

  await Doctor.deleteMany({});
  await Doctor.insertMany(doctors);
  console.log(`Inserted ${doctors.length} doctors`);

  await Service.deleteMany({});
  await Service.insertMany(services);
  console.log(`Inserted ${services.length} services`);

  await mongoose.disconnect();
  console.log('Seed completed successfully');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
