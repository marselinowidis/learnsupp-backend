import express from 'express';
import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';
import Enrollment from '../models/Enrollment.js';
import User from '../models/User.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// Get all courses with search and filters
router.get('/', async (req, res) => {
  try {
    const { search, category, deliveryMode, sort } = req.query;
    let filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    if (deliveryMode) {
      filter.deliveryMode = deliveryMode;
    }

    let query = Course.find(filter);

    // Sorting
    if (sort === 'recent') {
      query = query.sort({ createdAt: -1 });
    } else if (sort === 'rating') {
      query = query.sort({ rating: -1 });
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const courses = await query;
    res.status(200).json({ courses });
  } catch (error) {
    console.error('Learnsupp Get courses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single course by ID
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.status(200).json({ course });
  } catch (error) {
    console.error('Learnsupp Get course error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get lessons for a course
router.get('/:courseId/lessons', async (req, res) => {
  try {
    const lessons = await Lesson.find({ courseId: req.params.courseId }).sort('order');
    res.status(200).json({ lessons });
  } catch (error) {
    console.error('Learnsupp Get lessons error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Enroll in a course
router.post('/:courseId/enroll', verifyToken, async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.userId;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      userId,
      courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    // Create enrollment
    const enrollment = new Enrollment({
      userId,
      courseId,
    });

    await enrollment.save();

    // Update user's enrolled courses
    await User.findByIdAndUpdate(userId, {
      $push: { enrolledCourses: courseId },
    });

    // Increment course enrollment count
    course.enrollmentCount += 1;
    await course.save();

    res.status(201).json({
      message: 'Enrolled successfully',
      enrollment,
    });
  } catch (error) {
    console.error('Learnsupp Enroll error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's enrolled courses
router.get('/user/enrolled', verifyToken, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ userId: req.userId }).populate('courseId');
    const courses = enrollments.map((e) => e.courseId);
    res.status(200).json({ courses });
  } catch (error) {
    console.error('Learnsupp Get enrolled courses error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
