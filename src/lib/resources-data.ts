export interface LearningResource {
  id: string;
  title: string;
  titleHi: string;
  titlePa: string;
  type: 'video' | 'course' | 'textbook' | 'practice' | 'article' | 'tool';
  url: string;
  platform: string;
  description: string;
  descriptionHi: string;
  descriptionPa: string;
  free: boolean;
  language: string[];
  subject: string;
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'internship' | 'full-time' | 'part-time' | 'scholarship' | 'competition';
  stipend: string;
  deadline: string;
  url: string;
  description: string;
  requirements: string[];
  subjects: string[];
  deadlineDate: Date;
}

export const LEARNING_RESOURCES: LearningResource[] = [
  // MATHEMATICS
  {
    id: 'math-ncert-9', title: 'NCERT Class 9 Mathematics', titleHi: 'NCERT कक्षा 9 गणित', titlePa: 'NCERT ਜਮਾਤ 9 ਗਣਿਤ',
    type: 'textbook', url: 'https://ncert.nic.in/textbook.php?jemh1=0', platform: 'NCERT',
    description: 'Complete NCERT Class 9 Mathematics textbook with solutions', descriptionHi: 'NCERT कक्षा 9 गणित पाठ्यपुस्तक समाधान सहित', descriptionPa: 'NCERT ਜਮਾਤ 9 ਗਣਿਤ ਪਾਠ ਪੁਸਤਕ ਹੱਲਾਂ ਸਮੇਤ',
    free: true, language: ['en', 'hi'], subject: 'mathematics', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'math-ncert-10', title: 'NCERT Class 10 Mathematics', titleHi: 'NCERT कक्षा 10 गणित', titlePa: 'NCERT ਜਮਾਤ 10 ਗਣਿਤ',
    type: 'textbook', url: 'https://ncert.nic.in/textbook.php?jemh2=0', platform: 'NCERT',
    description: 'Complete NCERT Class 10 Mathematics with all chapters', descriptionHi: 'NCERT कक्षा 10 गणित सभी अध्याय', descriptionPa: 'NCERT ਜਮਾਤ 10 ਗਣਿਤ ਸਾਰੇ ਅਧਿਆਅ',
    free: true, language: ['en', 'hi'], subject: 'mathematics', topic: 'all', difficulty: 'intermediate'
  },
  {
    id: 'math-khan-algebra', title: 'Khan Academy Algebra', titleHi: 'खान अकादमी बीजगणित', titlePa: 'ਖਾਨ ਅਕਾਡਮੀ ਬੀਜਗਣਿਤ',
    type: 'course', url: 'https://www.khanacademy.org/math/algebra', platform: 'Khan Academy',
    description: 'Interactive algebra lessons with practice exercises', descriptionHi: 'इंटरैक्टिव बीजगणित पाठ अभ्यास के साथ', descriptionPa: 'ਇੰਟਰੈਕਟਿਵ ਬੀਜਗਣਿਤ ਪਾਠ ਅਭਿਆਸ ਨਾਲ',
    free: true, language: ['en', 'hi'], subject: 'mathematics', topic: 'algebra', difficulty: 'beginner'
  },
  {
    id: 'math-khan-geometry', title: 'Khan Academy Geometry', titleHi: 'खान अकादमी ज्यामिति', titlePa: 'ਖਾਨ ਅਕਾਡਮੀ ਜਿਓਮੈਟ੍ਰੀ',
    type: 'course', url: 'https://www.khanacademy.org/math/geometry', platform: 'Khan Academy',
    description: 'Geometry from basics to advanced with visual explanations', descriptionHi: 'ज्यामिति बुनियादी से उन्नत तक', descriptionPa: 'ਜਿਓਮੈਟ੍ਰੀ ਮੂਲ ਤੋਂ ਉੱਨਤ ਤੱਕ',
    free: true, language: ['en'], subject: 'mathematics', topic: 'geometry', difficulty: 'beginner'
  },
  {
    id: 'math-khan-statistics', title: 'Khan Academy Statistics', titleHi: 'खान अकादमी सांख्यिकी', titlePa: 'ਖਾਨ ਅਕਾਡਮੀ ਅੰਕੜਾ ਸ਼ਾਸਤਰ',
    type: 'course', url: 'https://www.khanacademy.org/math/statistics-probability', platform: 'Khan Academy',
    description: 'Statistics and probability — mean, median, mode, and more', descriptionHi: 'सांख्यिकी और प्रायिकता', descriptionPa: 'ਅੰਕੜਾ ਸ਼ਾਸਤਰ ਅਤੇ ਸੰਭਾਵਨਾ',
    free: true, language: ['en'], subject: 'mathematics', topic: 'statistics', difficulty: 'beginner'
  },
  {
    id: 'math-mathsisfun', title: 'Math is Fun', titleHi: 'गणित मज़ेदार है', titlePa: 'ਗਣਿਤ ਮਜ਼ੇਦਾਰ ਹੈ',
    type: 'practice', url: 'https://www.mathsisfun.com/', platform: 'Math is Fun',
    description: 'Easy-to-understand math lessons with interactive games', descriptionHi: 'सरल गणित पाठ इंटरैक्टिव खेलों के साथ', descriptionPa: 'ਸਰਲ ਗਣਿਤ ਪਾਠ ਇੰਟਰੈਕਟਿਵ ਖੇਡਾਂ ਨਾਲ',
    free: true, language: ['en'], subject: 'mathematics', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'math-doubtnut', title: 'Doubtnut Math Videos', titleHi: 'डाउटनट गणित वीडियो', titlePa: 'ਡਾਊਟਨੱਟ ਗਣਿਤ ਵੀਡੀਓ',
    type: 'video', url: 'https://www.youtube.com/@Doubtnut', platform: 'YouTube',
    description: 'Free Hindi math videos for CBSE classes 9-12', descriptionHi: 'CBSE कक्षा 9-12 के लिए मुफ्त हिंदी गणित वीडियो', descriptionPa: 'CBSE ਜਮਾਤ 9-12 ਲਈ ਮੁਫ਼ਤ ਹਿੰਦੀ ਗਣਿਤ ਵੀਡੀਓ',
    free: true, language: ['hi'], subject: 'mathematics', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'math-pi84', title: 'Physics Wallah Math', titleHi: 'पीडब्ल्यू गणित', titlePa: 'ਪੀਡਬਲਯੂ ਗਣਿਤ',
    type: 'video', url: 'https://www.youtube.com/@PhysicsWallah', platform: 'YouTube',
    description: 'Free comprehensive math lectures for boards + competitive exams', descriptionHi: 'बोर्ड + प्रतियोगी परीक्षाओं के लिए मुफ्त गणित व्याख्यान', descriptionPa: 'ਬੋਰਡ + ਪ੍ਰਤੀਸਪਰਧੀ ਪਰੀਖਿਆਵਾਂ ਲਈ ਮੁਫ਼ਤ ਗਣਿਤ ਲੈਕਚਰ',
    free: true, language: ['hi'], subject: 'mathematics', topic: 'all', difficulty: 'intermediate'
  },

  // SCIENCE
  {
    id: 'sci-ncert-9', title: 'NCERT Class 9 Science', titleHi: 'NCERT कक्षा 9 विज्ञान', titlePa: 'NCERT ਜਮਾਤ 9 ਵਿਗਿਆਨ',
    type: 'textbook', url: 'https://ncert.nic.in/textbook.php?jesc1=0', platform: 'NCERT',
    description: 'Complete NCERT Class 9 Science textbook', descriptionHi: 'NCERT कक्षा 9 विज्ञान पाठ्यपुस्तक', descriptionPa: 'NCERT ਜਮਾਤ 9 ਵਿਗਿਆਨ ਪਾਠ ਪੁਸਤਕ',
    free: true, language: ['en', 'hi'], subject: 'science', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'sci-ncert-10', title: 'NCERT Class 10 Science', titleHi: 'NCERT कक्षा 10 विज्ञान', titlePa: 'NCERT ਜਮਾਤ 10 ਵਿਗਿਆਨ',
    type: 'textbook', url: 'https://ncert.nic.in/textbook.php?jesc2=0', platform: 'NCERT',
    description: 'Complete NCERT Class 10 Science', descriptionHi: 'NCERT कक्षा 10 विज्ञान', descriptionPa: 'NCERT ਜਮਾਤ 10 ਵਿਗਿਆਨ',
    free: true, language: ['en', 'hi'], subject: 'science', topic: 'all', difficulty: 'intermediate'
  },
  {
    id: 'sci-crashcourse', title: 'CrashCourse Biology', titleHi: 'क्रैशकोर्स जीव विज्ञान', titlePa: 'ਕ੍ਰੈਸ਼ਕੋਰਸ ਜੀਵ ਵਿਗਿਆਨ',
    type: 'video', url: 'https://www.youtube.com/@CrashCourse', platform: 'YouTube',
    description: 'Engaging biology, chemistry, physics videos in English', descriptionHi: 'जीव विज्ञान, रसायन, भौतिकी के मनोरंजक वीडियो', descriptionPa: 'ਜੀਵ ਵਿਗਿਆਨ, ਰਸਾਇਣ, ਭੌਤਿਕੀ ਦੇ ਮਨੋਰੰਜਕ ਵੀਡੀਓ',
    free: true, language: ['en'], subject: 'science', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'sci-amazing-bio', title: 'Amoeba Sisters Biology', titleHi: 'अमीबा सिस्टर्स जीव विज्ञान', titlePa: 'ਅਮੀਬਾ ਸਿਸਟਰਜ਼ ਜੀਵ ਵਿਗਿਆਨ',
    type: 'video', url: 'https://www.youtube.com/@AmoebaSisters', platform: 'YouTube',
    description: 'Fun animated biology videos for beginners', descriptionHi: 'शुरुआती लोगों के लिए मज़ेदार एनिमेटेड जीव विज्ञान', descriptionPa: 'ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ ਮਜ਼ੇਦਾਰ ਐਨੀਮੇਟਿਡ ਜੀਵ ਵਿਗਿਆਨ',
    free: true, language: ['en'], subject: 'science', topic: 'biology', difficulty: 'beginner'
  },
  {
    id: 'sci-khan-physics', title: 'Khan Academy Physics', titleHi: 'खान अकादमी भौतिकी', titlePa: 'ਖਾਨ ਅਕਾਡਮੀ ਭੌਤਿਕੀ',
    type: 'course', url: 'https://www.khanacademy.org/science/physics', platform: 'Khan Academy',
    description: 'Interactive physics lessons — forces, energy, waves', descriptionHi: 'बल, ऊर्जा, तरंगों पर इंटरैक्टिव भौतिकी', descriptionPa: 'ਬਲ, ਊਰਜਾ, ਤਰੰਗਾਂ ਤੇ ਇੰਟਰੈਕਟਿਵ ਭੌਤਿਕੀ',
    free: true, language: ['en'], subject: 'science', topic: 'physics', difficulty: 'beginner'
  },
  {
    id: 'sci-vedantu', title: 'Vedantu Science', titleHi: 'वेदांतु विज्ञान', titlePa: 'ਵੇਦਾਂਤੁ ਵਿਗਿਆਨ',
    type: 'video', url: 'https://www.youtube.com/@Vedantu', platform: 'YouTube',
    description: 'Free live classes and recorded science lectures in Hindi', descriptionHi: 'हिंदी में मुफ्त लाइव क्लास और विज्ञान व्याख्यान', descriptionPa: 'ਹਿੰਦੀ ਵਿੱਚ ਮੁਫ਼ਤ ਲਾਈਵ ਕਲਾਸਾਂ ਅਤੇ ਵਿਗਿਆਨ ਲੈਕਚਰ',
    free: true, language: ['hi'], subject: 'science', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'sci-phET', title: 'PhET Simulations', titleHi: 'PhET सिमुलेशन', titlePa: 'PhET ਸਿਮੂਲੇਸ਼ਨ',
    type: 'tool', url: 'https://phet.colorado.edu/', platform: 'PhET',
    description: 'Free interactive science simulations from University of Colorado', descriptionHi: 'कोलोरैडो विश्वविद्यालय से मुफ्त इंटरैक्टिव विज्ञान सिमुलेशन', descriptionPa: 'ਕੋਲੋਰਾਡੋ ਯੂਨੀਵਰਸਿਟੀ ਤੋਂ ਮੁਫ਼ਤ ਇੰਟਰੈਕਟਿਵ ਵਿਗਿਆਨ ਸਿਮੂਲੇਸ਼ਨ',
    free: true, language: ['en'], subject: 'science', topic: 'all', difficulty: 'beginner'
  },

  // ENGLISH
  {
    id: 'eng-ncert-9', title: 'NCERT Beehive English', titleHi: 'NCERT बीहाइव अंग्रेज़ी', titlePa: 'NCERT ਬੀਹਾਇਵ ਅੰਗਰੇਜ਼ੀ',
    type: 'textbook', url: 'https://ncert.nic.in/textbook.php?jefh1=0', platform: 'NCERT',
    description: 'NCERT Class 9 English literature and grammar', descriptionHi: 'NCERT कक्षा 9 अंग्रेज़ी साहित्य और व्याकरण', descriptionPa: 'NCERT ਜਮਾਤ 9 ਅੰਗਰੇਜ਼ੀ ਸਾਹਿਤ ਅਤੇ ਵਿਆਕਰਣ',
    free: true, language: ['en'], subject: 'english', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'eng-khan-grammar', title: 'Khan Academy Grammar', titleHi: 'खान अकादमी व्याकरण', titlePa: 'ਖਾਨ ਅਕਾਡਮੀ ਵਿਆਕਰਣ',
    type: 'course', url: 'https://www.khanacademy.org/humanities/grammar', platform: 'Khan Academy',
    description: 'Interactive grammar lessons with practice', descriptionHi: 'अभ्यास के साथ इंटरैक्टिव व्याकरण', descriptionPa: 'ਅਭਿਆਸ ਨਾਲ ਇੰਟਰੈਕਟਿਵ ਵਿਆਕਰਣ',
    free: true, language: ['en'], subject: 'english', topic: 'grammar', difficulty: 'beginner'
  },
  {
    id: 'eng-bbc-learning', title: 'BBC Learning English', titleHi: 'बीबीसी लर्निंग अंग्रेज़ी', titlePa: 'ਬੀਬੀਸੀ ਲਰਨਿੰਗ ਅੰਗਰੇਜ਼ੀ',
    type: 'course', url: 'https://www.bbc.co.uk/learningenglish', platform: 'BBC',
    description: 'Free English courses from beginner to advanced', descriptionHi: 'शुरुआती से उन्नत तक मुफ्त अंग्रेज़ी पाठ्यक्रम', descriptionPa: 'ਸ਼ੁਰੂਆਤੀ ਤੋਂ ਉੱਨਤ ਤੱਕ ਮੁਫ਼ਤ ਅੰਗਰੇਜ਼ੀ ਕੋਰਸ',
    free: true, language: ['en'], subject: 'english', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'eng-cornell-notebook', title: 'English Grammar Guide', titleHi: 'अंग्रेज़ी व्याकरण मार्गदर्शक', titlePa: 'ਅੰਗਰੇਜ਼ੀ ਵਿਆਕਰਣ ਗਾਈਡ',
    type: 'article', url: 'https://www.grammarly.com/blog/essential-english-grammar-rules/', platform: 'Grammarly',
    description: 'Essential English grammar rules explained simply', descriptionHi: 'सरल शब्दों में अंग्रेज़ी व्याकरण के नियम', descriptionPa: 'ਸਰਲ ਸ਼ਬਦਾਂ ਵਿੱਚ ਅੰਗਰੇਜ਼ੀ ਵਿਆਕਰਣ ਦੇ ਨਿਯਮ',
    free: true, language: ['en'], subject: 'english', topic: 'grammar', difficulty: 'beginner'
  },

  // HINDI
  {
    id: 'hin-ncert', title: 'NCERT Hindi Grammar', titleHi: 'NCERT हिंदी व्याकरण', titlePa: 'NCERT ਹਿੰਦੀ ਵਿਆਕਰਣ',
    type: 'textbook', url: 'https://ncert.nic.in/textbook.php?jehh1=0', platform: 'NCERT',
    description: 'NCERT Class 9 Hindi textbook — Kshitij', descriptionHi: 'NCERT कक्षा 9 हिंदी पाठ्यपुस्तक — क्षितिज', descriptionPa: 'NCERT ਜਮਾਤ 9 ਹਿੰਦੀ ਪਾਠ ਪੁਸਤਕ — ਕ੍ਸ਼ਿਤੀਜ',
    free: true, language: ['hi'], subject: 'hindi', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'hin-hindi-academy', title: 'Hindi Vyakaran playlist', titleHi: 'हिंदी व्याकरण प्लेलिस्ट', titlePa: 'ਹਿੰਦੀ ਵਿਆਕਰਣ ਪਲੇਲਿਸਟ',
    type: 'video', url: 'https://www.youtube.com/playlist?list=PLZjFHUuUKnJdWU4N85UhVr3C3PDrEDhR5', platform: 'YouTube',
    description: 'Complete Hindi grammar video series', descriptionHi: 'हिंदी व्याकरण की पूरी वीडियो श्रृंखला', descriptionPa: 'ਹਿੰਦੀ ਵਿਆਕਰਣ ਦੀ ਪੂਰੀ ਵੀਡੀਓ ਸੀਰੀਜ਼',
    free: true, language: ['hi'], subject: 'hindi', topic: 'grammar', difficulty: 'beginner'
  },

  // SOCIAL STUDIES
  {
    id: 'ss-ncert-9', title: 'NCERT Social Science', titleHi: 'NCERT सामाजिक विज्ञान', titlePa: 'NCERT ਸਮਾਜਿਕ ਵਿਗਿਆਨ',
    type: 'textbook', url: 'https://ncert.nic.in/textbook.php?jess1=0', platform: 'NCERT',
    description: 'NCERT Class 9 Social Science — History, Geography, Civics, Economics', descriptionHi: 'NCERT कक्षा 9 सामाजिक विज्ञान — इतिहास, भूगोल, राजनीतिक विज्ञान', descriptionPa: 'NCERT ਜਮਾਤ 9 ਸਮਾਜਿਕ ਵਿਗਿਆਨ',
    free: true, language: ['en', 'hi'], subject: 'social-studies', topic: 'all', difficulty: 'beginner'
  },
  {
    id: 'ss-crashcourse-history', title: 'CrashCourse World History', titleHi: 'क्रैशकोर्स विश्व इतिहास', titlePa: 'ਕ੍ਰੈਸ਼ਕੋਰਸ ਸੰਸਾਰ ਇਤਿਹਾਸ',
    type: 'video', url: 'https://www.youtube.com/@CrashCourse', platform: 'YouTube',
    description: 'Engaging world history and Indian history videos', descriptionHi: 'विश्व इतिहास और भारतीय इतिहास के मनोरंजक वीडियो', descriptionPa: 'ਸੰਸਾਰ ਇਤਿਹਾਸ ਅਤੇ ਭਾਰਤੀ ਇਤਿਹਾਸ ਦੇ ਮਨੋਰੰਜਕ ਵੀਡੀਓ',
    free: true, language: ['en'], subject: 'social-studies', topic: 'history', difficulty: 'beginner'
  },
  {
    id: 'ss-un-academy', title: 'Unacademy Social Studies', titleHi: 'अनअकादमी सामाजिक विज्ञान', titlePa: 'ਅਨਅਕਾਡਮੀ ਸਮਾਜਿਕ ਵਿਗਿਆਨ',
    type: 'video', url: 'https://www.youtube.com/@Unacademy', platform: 'YouTube',
    description: 'Free social studies lectures for Indian students', descriptionHi: 'भारतीय छात्रों के लिए मुफ्त सामाजिक विज्ञान व्याख्यान', descriptionPa: 'ਭਾਰਤੀ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਮੁਫ਼ਤ ਸਮਾਜਿਕ ਵਿਗਿਆਨ ਲੈਕਚਰ',
    free: true, language: ['hi'], subject: 'social-studies', topic: 'all', difficulty: 'beginner'
  },

  // CODING / DIGITAL SKILLS (Bonus)
  {
    id: 'code-scratch', title: 'Scratch Programming', titleHi: 'स्क्रैच प्रोग्रामिंग', titlePa: 'ਸਕ੍ਰੈਚ ਪ੍ਰੋਗਰਾਮਿੰਗ',
    type: 'course', url: 'https://scratch.mit.edu/', platform: 'MIT',
    description: 'Free visual programming for beginners — build games & animations', descriptionHi: 'शुरुआती लोगों के लिए मुफ्त विज़ुअल प्रोग्रामिंग', descriptionPa: 'ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ ਮੁਫ਼ਤ ਵਿਜ਼ੂਅਲ ਪ੍ਰੋਗਰਾਮਿੰਗ',
    free: true, language: ['en'], subject: 'coding', topic: 'programming', difficulty: 'beginner'
  },
  {
    id: 'code-cs50', title: 'Harvard CS50', titleHi: 'हार्वर्ड CS50', titlePa: 'ਹਾਰਵਰਡ CS50',
    type: 'course', url: 'https://cs50.harvard.edu/x/', platform: 'Harvard',
    description: 'The most popular free computer science course in the world', descriptionHi: 'दुनिया का सबसे लोकप्रिय मुफ्त कंप्यूटर विज्ञान पाठ्यक्रम', descriptionPa: 'ਸੰਸਾਰ ਦਾ ਸਭ ਤੋਂ ਮਸ਼ਹੂਰ ਮੁਫ਼ਤ ਕੰਪਿਊਟਰ ਵਿਗਿਆਨ ਕੋਰਸ',
    free: true, language: ['en'], subject: 'coding', topic: 'programming', difficulty: 'intermediate'
  },
  {
    id: 'code-python-kids', title: 'Python for Beginners', titleHi: 'शुरुआतीओं के लिए पाइथन', titlePa: 'ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ ਪਾਇਥਨ',
    type: 'video', url: 'https://www.youtube.com/watch?v=kqtD5dpn9C8', platform: 'YouTube',
    description: 'Free Python programming tutorial for absolute beginners', descriptionHi: 'बिल्कुल शुरुआती लोगों के लिए मुफ्त पाइथन ट्यूटोरियल', descriptionPa: 'ਬਿਲਕੁਲ ਸ਼ੁਰੂਆਤੀਆਂ ਲਈ ਮੁਫ਼ਤ ਪਾਇਥਨ ਟਿਊਟੋਰੀਅਲ',
    free: true, language: ['en'], subject: 'coding', topic: 'python', difficulty: 'beginner'
  },
  {
    id: 'code-google-digital', title: 'Google Digital Garage', titleHi: 'गूगल डिजिटल गैरेज', titlePa: 'ਗੂਗਲ ਡਿਜੀਟਲ ਗੈਰੇਜ',
    type: 'course', url: 'https://learndigital.withgoogle.com/digitalgarage', platform: 'Google',
    description: 'Free digital skills and marketing courses with certificates', descriptionHi: 'प्रमाणपत्र के साथ मुफ्त डिजिटल कौशल पाठ्यक्रम', descriptionPa: 'ਸਰਟੀਫਿਕੇਟ ਨਾਲ ਮੁਫ਼ਤ ਡਿਜੀਟਲ ਹੁਨਰ ਕੋਰਸ',
    free: true, language: ['en'], subject: 'coding', topic: 'digital', difficulty: 'beginner'
  },
  {
    id: 'code-swabhav', title: 'SWAYAM Free Courses', titleHi: 'स्वयं मुफ्त पाठ्यक्रम', titlePa: 'ਸਵੈਅਮ ਮੁਫ਼ਤ ਕੋਰਸ',
    type: 'course', url: 'https://swayam.gov.in/', platform: 'Government of India',
    description: 'Free online courses by IIT/IISc professors — certificates included', descriptionHi: 'IIT/IISc प्रोफेसरों द्वारा मुफ्त ऑनलाइन पाठ्यक्रम', descriptionPa: 'IIT/IISc ਪ੍ਰੋਫੈਸਰਾਂ ਦੁਆਰਾ ਮੁਫ਼ਤ ਔਨਲਾਈਨ ਕੋਰਸ',
    free: true, language: ['en', 'hi'], subject: 'coding', topic: 'all', difficulty: 'intermediate'
  },
];

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'intern-1',
    title: 'Google Summer of Code (GSoC)',
    company: 'Google',
    location: 'Remote (Global)',
    type: 'internship',
    stipend: '₹3,00,000 - ₹12,00,000',
    deadline: '2026-02-15',
    url: 'https://summerofcode.withgoogle.com/',
    description: 'Work on open-source projects with top developers worldwide. Perfect for students passionate about technology.',
    requirements: ['Must be 18+', 'Student or recent graduate', 'Basic programming skills', 'Passion for open source'],
    subjects: ['coding', 'mathematics'],
    deadlineDate: new Date('2026-02-15'),
  },
  {
    id: 'intern-2',
    title: 'Tata Imagination Challenge',
    company: 'Tata Group',
    location: 'India (Pan-India)',
    type: 'competition',
    stipend: 'Prizes worth ₹5,00,000',
    deadline: '2026-03-01',
    url: 'https://imagination.tata.com/',
    description: 'Innovation challenge for Indian students. Solve real-world problems and win prizes.',
    requirements: ['Indian student', 'Class 9-12 or college', 'Team of 2-4', 'Innovative thinking'],
    subjects: ['science', 'mathematics', 'coding'],
    deadlineDate: new Date('2026-03-01'),
  },
  {
    id: 'scholar-1',
    title: 'National Merit Scholarship',
    company: 'Government of India',
    location: 'India',
    type: 'scholarship',
    stipend: '₹12,000/year',
    deadline: '2026-01-31',
    url: 'https://scholarships.gov.in/',
    description: 'Merit-based scholarship for Class 10 passed students from rural areas.',
    requirements: ['Class 10 passed', 'Rural area resident', 'Family income < ₹6L/year', 'Good academic record'],
    subjects: ['mathematics', 'science', 'english'],
    deadlineDate: new Date('2026-01-31'),
  },
  {
    id: 'intern-3',
    title: 'Microsoft Learn Student Ambassadors',
    company: 'Microsoft',
    location: 'Remote (India)',
    type: 'internship',
    stipend: '₹50,000/year + Swag + Certificates',
    deadline: '2026-04-01',
    url: 'https://studentambassadors.microsoft.com/',
    description: 'Represent Microsoft on your campus. Learn cloud, AI, and web development skills.',
    requirements: ['College student', 'Basic tech skills', 'Community leadership', 'Passion for technology'],
    subjects: ['coding', 'science'],
    deadlineDate: new Date('2026-04-01'),
  },
  {
    id: 'comp-1',
    title: 'NTSE Scholarship',
    company: 'NCERT / Government of India',
    location: 'India',
    type: 'scholarship',
    stipend: '₹36,000/year for 4 years',
    deadline: '2026-06-01',
    url: 'https://ncert.nic.in/scholarship.php',
    description: 'National Talent Search Examination scholarship for Class 10 students. Covers tuition + living.',
    requirements: ['Class 10 student', 'Indian citizen', 'Clear NTSE exam', 'Strong academics'],
    subjects: ['mathematics', 'science', 'social-studies'],
    deadlineDate: new Date('2026-06-01'),
  },
  {
    id: 'intern-4',
    title: 'Internshala Student Scholar Program',
    company: 'Internshala',
    location: 'Remote (India)',
    type: 'internship',
    stipend: '₹5,000 - ₹25,000/month',
    deadline: '2026-12-31',
    url: 'https://internshala.com/scholarship',
    description: 'Paid internships for students across tech, marketing, design, and more.',
    requirements: ['Any student', 'Basic skills in chosen field', 'Willingness to learn', '10-20 hours/week'],
    subjects: ['coding', 'english'],
    deadlineDate: new Date('2026-12-31'),
  },
  {
    id: 'comp-2',
    title: 'Smart India Hackathon (SIH)',
    company: 'Government of India',
    location: 'India (Various Cities)',
    type: 'competition',
    stipend: '₹1,00,000 - ₹5,00,000',
    deadline: '2026-08-01',
    url: 'https://sih.gov.in/',
    description: 'India\'s biggest hackathon. Build solutions for real government problems. Teams of 6.',
    requirements: ['College student', 'Team of 6', 'Problem-solving skills', 'Basic coding/design'],
    subjects: ['coding', 'science', 'mathematics'],
    deadlineDate: new Date('2026-08-01'),
  },
  {
    id: 'job-1',
    title: 'PM YUVA Mentoring Scheme',
    company: 'Government of India',
    location: 'Remote',
    type: 'scholarship',
    stipend: '₹50,000',
    deadline: '2026-05-15',
    url: 'https://pmyuva.gov.in/',
    description: 'Young mentors help build content for Indian knowledge systems.',
    requirements: ['Age 18-30', 'Graduate or pursuing degree', 'Knowledge of Indian culture', 'Content creation skills'],
    subjects: ['hindi', 'social-studies', 'english'],
    deadlineDate: new Date('2026-05-15'),
  },
];

export const TYPE_LABELS: Record<string, Record<string, string>> = {
  en: { video: 'Video', course: 'Course', textbook: 'Textbook', practice: 'Practice', article: 'Article', tool: 'Interactive Tool', internship: 'Internship', 'full-time': 'Full-time', 'part-time': 'Part-time', scholarship: 'Scholarship', competition: 'Competition' },
  hi: { video: 'वीडियो', course: 'पाठ्यक्रम', textbook: 'पाठ्यपुस्तक', practice: 'अभ्यास', article: 'लेख', tool: 'इंटरैक्टिव टूल', internship: 'इंटर्नशिप', 'full-time': 'पूर्णकालिक', 'part-time': 'अंशकालिक', scholarship: 'छात्रवृत्ति', competition: 'प्रतियोगिता' },
  pa: { video: 'ਵੀਡੀਓ', course: 'ਕੋਰਸ', textbook: 'ਪਾਠ ਪੁਸਤਕ', practice: 'ਅਭਿਆਸ', article: 'ਲੇਖ', tool: 'ਇੰਟਰੈਕਟਿਵ ਟੂਲ', internship: 'ਇੰਟਰਨਸ਼ਿਪ', 'full-time': 'ਪੂਰਨ ਸਮਾਂ', 'part-time': 'ਅੰਸ਼ ਸਮਾਂ', scholarship: 'ਛਾਤਰਵ੃ਤੀ', competition: 'ਮੁਕਾਬਲਾ' },
};

export const PLATFORM_ICONS: Record<string, string> = {
  'YouTube': '▶️',
  'Khan Academy': '🎓',
  'NCERT': '📖',
  'Math is Fun': '🧮',
  'PhET': '🔬',
  'BBC': '📺',
  'Grammarly': '✍️',
  'MIT': '🏛️',
  'Harvard': '🎓',
  'Google': '🔍',
  'Government of India': '🇮🇳',
  'Vedantu': '📚',
  'Doubtnut': '❓',
  'Physics Wallah': '⚡',
  'CrashCourse': '💥',
  'AmoebaSisters': '🦠',
  'Unacademy': '📖',
};
