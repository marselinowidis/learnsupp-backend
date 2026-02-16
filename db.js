import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/learning-platform';
    await mongoose.connect(mongoUri);
    console.log('Learnsupp MongoDB connected successfully');
  } catch (error) {
    console.error('Learnsupp MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;
