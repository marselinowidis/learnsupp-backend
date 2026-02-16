import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a course title'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    instructor: {
      type: String,
      required: [true, 'Please provide instructor name'],
    },
    price: {
      type: Number,
      default: 0,
    },
    currency: {
      type: String,
      default: 'USD',
    },
    category: {
      type: String,
      required: [true, 'Please provide a category'],
    },
    deliveryMode: {
      type: String,
      enum: ['Online', 'Classroom', 'Hybrid'],
      default: 'Online',
    },
    language: {
      type: String,
      default: 'English',
    },
    duration: {
      type: Number, // in hours
      required: true,
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 4.5,
    },
    reviews: {
      type: Number,
      default: 0,
    },
    image: {
      type: String, // URL to course image
      default: 'https://via.placeholder.com/400x300?text=Course+Thumbnail',
    },
    enrollmentCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Course', courseSchema);
