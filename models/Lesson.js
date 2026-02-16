import mongoose from 'mongoose';

const lessonSchema = new mongoose.Schema(
  {
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide a lesson title'],
    },
    description: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
    },
    version: {
      type: Number,
      default: 1,
    },
    modifiedBy: {
      type: String,
      default: 'Admin',
    },
    modifiedDate: {
      type: Date,
      default: Date.now,
    },
    content: {
      type: String,
      required: true, // Can be HTML, markdown, or URL to video
    },
  },
  { timestamps: true }
);

export default mongoose.model('Lesson', lessonSchema);
