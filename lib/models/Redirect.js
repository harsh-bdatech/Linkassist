import mongoose from 'mongoose';

const RedirectSchema = new mongoose.Schema({
  from: {
    type: String,
    required: [true, 'Source URL is required'],
    unique: true,
    trim: true,
  },
  to: {
    type: String,
    required: [true, 'Destination URL is required'],
    trim: true,
  },
  type: {
    type: Number,
    enum: [301, 302],
    default: 301,
  },
  active: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Redirect || mongoose.model('Redirect', RedirectSchema);
