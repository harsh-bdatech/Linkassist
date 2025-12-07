import mongoose from 'mongoose';

const MediaSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true,
  },
  url: {
    type: String, // S3 URL
    required: true,
  },
  customUrl: {
    type: String, // Custom slug/path
    default: '',
  },
  s3Key: {
    type: String,
    required: true,
  },
  
  // Metadata
  alt: {
    type: String,
    default: '',
  },
  title: {
    type: String,
    default: '',
  },
  caption: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  
  // File info
  mimeType: {
    type: String,
    default: '',
  },
  size: {
    type: Number, // bytes
    default: 0,
  },
  width: {
    type: Number,
    default: 0,
  },
  height: {
    type: Number,
    default: 0,
  },
  
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

export default mongoose.models.Media || mongoose.model('Media', MediaSchema);
