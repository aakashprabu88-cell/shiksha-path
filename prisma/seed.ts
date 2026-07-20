import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const teacherPassword = await bcrypt.hash('teacher123', 10);
  const studentPassword = await bcrypt.hash('student123', 10);

  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@shiksha.app' },
    update: {},
    create: {
      email: 'teacher@shiksha.app',
      password: teacherPassword,
      name: 'Priya Sharma',
      role: 'TEACHER',
      language: 'hi',
    },
  });

  const students = [
    { email: 'rahul@shiksha.app', name: 'Rahul Kumar', xp: 350, level: 3, streak: 5 },
    { email: 'priya@shiksha.app', name: 'Priya Singh', xp: 520, level: 5, streak: 12 },
    { email: 'amit@shiksha.app', name: 'Amit Patel', xp: 180, level: 2, streak: 3 },
    { email: 'sneha@shiksha.app', name: 'Sneha Reddy', xp: 720, level: 7, streak: 20 },
    { email: 'arjun@shiksha.app', name: 'Arjun Singh', xp: 90, level: 1, streak: 1 },
  ];

  for (const s of students) {
    await prisma.user.upsert({
      where: { email: s.email },
      update: { xp: s.xp, level: s.level, streak: s.streak },
      create: {
        email: s.email,
        password: studentPassword,
        name: s.name,
        role: 'STUDENT',
        xp: s.xp,
        level: s.level,
        streak: s.streak,
      },
    });
  }

  const subjectData = [
    { id: 'mathematics', name: 'Mathematics', nameHi: 'गणित', namePa: 'ਗਣਿਤ', icon: 'Calculator', color: '#3B82F6', order: 1 },
    { id: 'science', name: 'Science', nameHi: 'विज्ञान', namePa: 'ਵਿਗਿਆਨ', icon: 'FlaskConical', color: '#10B981', order: 2 },
    { id: 'english', name: 'English', nameHi: 'अंग्रेज़ी', namePa: 'ਅੰਗਰੇਜ਼ੀ', icon: 'BookOpen', color: '#8B5CF6', order: 3 },
    { id: 'hindi', name: 'Hindi', nameHi: 'हिंदी', namePa: 'ਹਿੰਦੀ', icon: 'Languages', color: '#F59E0B', order: 4 },
    { id: 'social-studies', name: 'Social Studies', nameHi: 'सामाजिक विज्ञान', namePa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ', icon: 'Globe', color: '#EF4444', order: 5 },
  ];

  for (const s of subjectData) {
    await prisma.subject.upsert({
      where: { id: s.id },
      update: {},
      create: s,
    });
  }

  const badges = [
    { id: 'first-lesson', name: 'First Step', nameHi: 'पहला कदम', namePa: 'ਪਹਿਲਾ ਕਦਮ', description: 'Complete your first lesson', icon: '🎒', requirement: JSON.stringify({ lessons: 1 }) },
    { id: 'quiz-master', name: 'Quiz Master', nameHi: 'प्रश्नोत्तर मास्टर', namePa: 'ਸਵਾਲ ਮਾਸਟਰ', description: 'Score 100% on 5 quizzes', icon: '🏆', requirement: JSON.stringify({ perfectQuizzes: 5 }) },
    { id: 'streak-7', name: '7-Day Streak', nameHi: '7 दिन की लकीर', namePa: '7 ਦਿਨ ਦੀ ਲਕੀਰ', description: 'Study for 7 consecutive days', icon: '🔥', requirement: JSON.stringify({ streak: 7 }) },
    { id: 'streak-30', name: '30-Day Champion', nameHi: '30 दिन का चैंपियन', namePa: '30 ਦਿਨ ਦਾ ਚੈਂਪੀਅਨ', description: 'Study for 30 consecutive days', icon: '👑', requirement: JSON.stringify({ streak: 30 }) },
    { id: 'level-5', name: 'Rising Star', nameHi: 'उभरता सितारा', namePa: 'ਉੱਭਦਾ ਤਾਰਾ', description: 'Reach level 5', icon: '⭐', requirement: JSON.stringify({ level: 5 }) },
    { id: 'math-champion', name: 'Math Champion', nameHi: 'गणित चैंपियन', namePa: 'ਗਣਿਤ ਚੈਂਪੀਅਨ', description: 'Complete all math lessons', icon: '🧮', requirement: JSON.stringify({ subject: 'mathematics', allLessons: true }) },
    { id: 'science-explorer', name: 'Science Explorer', nameHi: 'विज्ञान खोजकर्ता', namePa: 'ਵਿਗਿਆਨ ਖੋਜਕਾਰਾ', description: 'Complete all science lessons', icon: '🔬', requirement: JSON.stringify({ subject: 'science', allLessons: true }) },
    { id: 'word-wizard', name: 'Word Wizard', nameHi: 'शब्द जादूगर', namePa: 'ਸ਼ਬਦ ਜਾਦੂਗਰ', description: 'Complete all English lessons', icon: '📚', requirement: JSON.stringify({ subject: 'english', allLessons: true }) },
  ];

  for (const b of badges) {
    await prisma.badge.upsert({
      where: { id: b.id },
      update: {},
      create: b,
    });
  }

  console.log('Seed complete! Created:');
  console.log('- 1 teacher (teacher@shiksha.app / teacher123)');
  console.log('- 5 students (*@shiksha.app / student123)');
  console.log('- 5 subjects');
  console.log('- 8 badges');
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
