import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    icon: { type: String, default: 'heart' },
  },
  { timestamps: true },
);

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);
