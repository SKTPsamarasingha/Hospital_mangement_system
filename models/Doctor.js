import mongoose from 'mongoose';

const DoctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true },
    experience: { type: Number, required: true, min: 0 },
    image: { type: String, default: '' },
    description: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export default mongoose.models.Doctor || mongoose.model('Doctor', DoctorSchema);
