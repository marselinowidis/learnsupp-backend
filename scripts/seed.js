import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/learning-platform');
    console.log('Learnsupp MongoDB connected for seeding');
  } catch (error) {
    console.error('Learnsupp Database connection error:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    // Clear existing data
    await Course.deleteMany({});
    await Lesson.deleteMany({});

    const coursesData = [
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Matematika',
        description: 'Rangkuman konsep, latihan soal, dan pembahasan untuk materi Matematika kelas 12 SMA/SMK. Fokus pada aljabar, kalkulus dasar, dan statistika.',
        instructor: 'Bapak Dimas Prasetyo, S.Pd.',
        price: 0,
        category: 'Matematika',
        deliveryMode: 'Online',
        language: 'Bahasa Indonesia',
        duration: 6,
        rating: 4.7,
        reviews: 328,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGRZq07Svw0wqG_WdxEXp_oQor2Cr7t8sLvA&s',
      },
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Bahasa Indonesia',
        description: 'Latihan membaca cepat, analisis teks, kaidah kebahasaan, dan penulisan esai untuk ujian akhir kelas 12.',
        instructor: 'Ibu Rina Putri, S.Pd.',
        price: 0,
        category: 'Bahasa Indonesia',
        deliveryMode: 'Online',
        language: 'Bahasa Indonesia',
        duration: 4.5,
        rating: 4.6,
        reviews: 275,
        image: 'https://jurnalpost.com/wp-content/uploads/2022/06/Bahasa-Indonesia.jpg',
      },
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Bahasa Inggris',
        description: 'Penguatan reading comprehension, tenses penting, dan latihan soal pilihan ganda sesuai materi kelas 12.',
        instructor: 'Ms. Anisa Hartono, S.Pd.',
        price: 0,
        category: 'Bahasa Inggris',
        deliveryMode: 'Online',
        language: 'Bahasa Indonesia',
        duration: 5,
        rating: 4.5,
        reviews: 241,
        image: 'https://binus.ac.id/wp-content/uploads/2021/09/222-0-Kompasiana-768x480.jpg',
      },
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Fisika',
        description: 'Konsep inti fisika kelas 12, latihan soal HOTS, dan pembahasan lengkap untuk persiapan ujian akhir.',
        instructor: 'Bapak Arif Nugroho, M.Pd.',
        price: 0,
        category: 'Fisika',
        deliveryMode: 'Hybrid',
        language: 'Bahasa Indonesia',
        duration: 5.5,
        rating: 4.6,
        reviews: 198,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDBDv4d779PLY5lrPmWv1yYscPXd7_oPLO9A&s',
      },
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Kimia',
        description: 'Pembahasan reaksi kimia, kesetimbangan, dan elektrokimia dengan latihan soal bertahap.',
        instructor: 'Ibu Sari Wulandari, S.Pd.',
        price: 0,
        category: 'Kimia',
        deliveryMode: 'Online',
        language: 'Bahasa Indonesia',
        duration: 5,
        rating: 4.4,
        reviews: 176,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRluOiFiiwDd0j0AvMtZfAjnQtcIhhja7nXGA&s',
      },
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Biologi',
        description: 'Materi sistem tubuh, genetika, dan evolusi beserta latihan soal dan ringkasan cepat.',
        instructor: 'Ibu Maya Lestari, S.Pd.',
        price: 0,
        category: 'Biologi',
        deliveryMode: 'Online',
        language: 'Bahasa Indonesia',
        duration: 4.5,
        rating: 4.5,
        reviews: 162,
        image: 'https://www.shutterstock.com/image-vector/biology-hand-drawn-chalk-sketches-600nw-2600893235.jpg',
      },
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Ekonomi',
        description: 'Konsep ekonomi makro dan mikro, akuntansi dasar, serta latihan soal ujian akhir.',
        instructor: 'Bapak Fajar Santoso, S.Pd.',
        price: 0,
        category: 'Ekonomi',
        deliveryMode: 'Classroom',
        language: 'Bahasa Indonesia',
        duration: 4,
        rating: 4.3,
        reviews: 143,
        image: 'https://awsimages.detik.net.id/visual/2025/05/05/ekonomi-indonesia-q1-2025-1746445744650_169.png?w=1200',
      },
      {
        title: 'Persiapan Ujian Akhir Kelas 12: Sejarah Indonesia',
        description: 'Rangkuman periode sejarah, analisis peristiwa penting, dan latihan soal pilihan ganda.',
        instructor: 'Ibu Nia Kartika, S.Pd.',
        price: 0,
        category: 'Sejarah',
        deliveryMode: 'Online',
        language: 'Bahasa Indonesia',
        duration: 4,
        rating: 4.6,
        reviews: 189,
        image: 'https://store.penerbitwidina.com/wp-content/uploads/2025/06/WhatsApp-Image-2025-06-16-at-15.47.03_3649bc7d.jpg',
      },
    ];

    const courses = await Course.insertMany(coursesData);
    console.log(`Learnsupp Created ${courses.length} courses`);

    // Create lessons for each course
    const lessonsData = [];
    for (const course of courses) {
      for (let i = 1; i <= 5; i++) {
        lessonsData.push({
          courseId: course._id,
          title: `${course.title} - Lesson ${i}`,
          description: `This is lesson ${i} for ${course.title}`,
          order: i,
          version: 1,
          modifiedBy: 'Admin',
          modifiedDate: new Date(),
          content: `<h2>Lesson ${i}: ${course.title}</h2><p>This is the content for lesson ${i}. In a real application, this could contain video links, text, images, or interactive elements.</p>`,
        });
      }
    }

    await Lesson.insertMany(lessonsData);
    console.log(`Learnsupp Created ${lessonsData.length} lessons`);

    console.log('Learnsupp Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Learnsupp Seeding error:', error);
    process.exit(1);
  }
};

await connectDB();
await seedDatabase();
