import mongoose, { Document, Schema } from 'mongoose';

export interface IBusiness extends Document {
  name: string;
  description: string;
  contactNumber: string;
  whatsappNumber: string;
  photos: string[];
  chat: string;
  websiteUrl?: string;
}

const businessSchema = new Schema<IBusiness>({
  name: { type: String}, //required: true },
  description: { type: String},// required: true },
  contactNumber: { type: String},// required: true },
  whatsappNumber: { type: String},//required: true },
  photos: [String],
  chat: { type: String}, // required: true },
  websiteUrl: String,
});

export default mongoose.model<IBusiness>('Business', businessSchema);
