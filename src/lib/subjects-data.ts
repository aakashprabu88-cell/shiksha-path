export const SUBJECTS = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    nameHi: 'गणित',
    namePa: 'ਗਣਿਤ',
    icon: 'Calculator',
    color: '#3B82F6',
    order: 1,
    lessons: [
      { id: 'math-1', title: 'Number Systems', titleHi: 'संख्या प्रणाली', titlePa: 'ਅੰਕ ਪ੍ਰਣਾਲੀ', content: getMathLesson1(), contentHi: getMathLesson1Hi(), contentPa: getMathLesson1Pa(), order: 1, duration: 15, xpReward: 50 },
      { id: 'math-2', title: 'Algebra Basics', titleHi: 'बीजगणित की मूल बातें', titlePa: 'ਬੀਜਗਣਿਤ ਦੀਆਂ ਮੂਲ ਗੱਲਾਂ', content: getMathLesson2(), contentHi: getMathLesson2Hi(), contentPa: getMathLesson2Pa(), order: 2, duration: 20, xpReward: 75 },
      { id: 'math-3', title: 'Geometry Fundamentals', titleHi: 'ज्यामिति की बुनियादी बातें', titlePa: 'ਜਿਓਮੈਟ੍ਰੀ ਦੇ ਮੂਲ ਤੱਤ', content: getMathLesson3(), contentHi: getMathLesson3Hi(), contentPa: getMathLesson3Pa(), order: 3, duration: 20, xpReward: 75 },
    ],
    quizzes: [
      { lessonId: 'math-1', question: 'What is the value of √144?', questionHi: '√144 का मान क्या है?', questionPa: '√144 ਦਾ ਮੁੱਲ ਕੀ ਹੈ?', options: JSON.stringify(['10', '11', '12', '14']), correctAnswer: 2, explanation: '√144 = 12 because 12 × 12 = 144', explanationHi: '√144 = 12 क्योंकि 12 × 12 = 144', explanationPa: '√144 = 12 ਕਿਉਂਕਿ 12 × 12 = 144' },
      { lessonId: 'math-1', question: 'Which is a prime number?', questionHi: 'कौन सी एक अभाज्य संख्या है?', questionPa: 'ਕਿਹੜੀ ਇੱਕ ਮੂਲ ਅੰਕ ਹੈ?', options: JSON.stringify(['15', '21', '29', '33']), correctAnswer: 2, explanation: '29 is only divisible by 1 and itself', explanationHi: '29 केवल 1 और स्वयं से विभाज्य है', explanationPa: '29 ਸਿਰਫ਼ 1 ਅਤੇ ਆਪਣੇ ਆਪ ਨਾਲ ਵੰਡਿਆ ਜਾ ਸਕਦਾ ਹੈ' },
      { lessonId: 'math-1', question: 'What is 15% of 200?', questionHi: '200 का 15% क्या है?', questionPa: '200 ਦਾ 15% ਕੀ ਹੈ?', options: JSON.stringify(['25', '30', '35', '40']), correctAnswer: 1, explanation: '15% of 200 = (15/100) × 200 = 30', explanationHi: '200 का 15% = (15/100) × 200 = 30', explanationPa: '200 ਦਾ 15% = (15/100) × 200 = 30' },
      { lessonId: 'math-2', question: 'Solve: 2x + 5 = 15. What is x?', questionHi: 'हल करें: 2x + 5 = 15। x क्या है?', questionPa: 'ਹੱਲ ਕਰੋ: 2x + 5 = 15। x ਕੀ ਹੈ?', options: JSON.stringify(['3', '5', '7', '10']), correctAnswer: 1, explanation: '2x + 5 = 15 → 2x = 10 → x = 5', explanationHi: '2x + 5 = 15 → 2x = 10 → x = 5', explanationPa: '2x + 5 = 15 → 2x = 10 → x = 5' },
      { lessonId: 'math-2', question: 'What is the value of 3² + 4²?', questionHi: '3² + 4² का मान क्या है?', questionPa: '3² + 4² ਦਾ ਮੁੱਲ ਕੀ ਹੈ?', options: JSON.stringify(['12', '24', '25', '49']), correctAnswer: 2, explanation: '9 + 16 = 25', explanationHi: '9 + 16 = 25', explanationPa: '9 + 16 = 25' },
      { lessonId: 'math-3', question: 'What is the sum of angles in a triangle?', questionHi: 'त्रिभुज के कोणों का योग क्या है?', questionPa: 'ਤਿਕੋਣ ਦੇ ਕੋਣਾਂ ਦਾ ਜੋੜ ਕੀ ਹੈ?', options: JSON.stringify(['90°', '180°', '270°', '360°']), correctAnswer: 1, explanation: 'Sum of angles in a triangle is always 180°', explanationHi: 'त्रिभुज के कोणों का योग हमेशा 180° होता है', explanationPa: 'ਤਿਕੋਣ ਦੇ ਕੋਣਾਂ ਦਾ ਜੋੜ ਹਮੇਸ਼ਾ 180° ਹੁੰਦਾ ਹੈ' },
      { lessonId: 'math-3', question: 'Area of a circle is calculated by?', questionHi: 'वृत्त का क्षेत्रफल कैसे निकालते हैं?', questionPa: 'ਗੋਲੇ ਦਾ ਖੇਤਰਫਲ ਕਿਵੇਂ ਕੱਢਦੇ ਹਾਂ?', options: JSON.stringify(['2πr', 'πr²', 'πd', '2πr²']), correctAnswer: 1, explanation: 'Area = πr² where r is the radius', explanationHi: 'क्षेत्रफल = πr² जहाँ r त्रिज्या है', explanationPa: 'ਖੇਤਰਫਲ = πr² ਜਿੱਥੇ r ਤ੍ਰਿਜਿਆ ਹੈ' },
    ],
  },
  {
    id: 'science',
    name: 'Science',
    nameHi: 'विज्ञान',
    namePa: 'ਵਿਗਿਆਨ',
    icon: 'FlaskConical',
    color: '#10B981',
    order: 2,
    lessons: [
      { id: 'sci-1', title: 'The Living World', titleHi: 'जीवंत दुनिया', titlePa: 'ਜੀਵਿਤ ਦੁਨੀਆ', content: getSciLesson1(), contentHi: getSciLesson1Hi(), contentPa: getSciLesson1Pa(), order: 1, duration: 15, xpReward: 50 },
      { id: 'sci-2', title: 'Materials & Matter', titleHi: 'पदार्थ और द्रव्य', titlePa: 'ਪਦਾਰਥ ਅਤੇ ਦ੍ਰੱਵ', content: getSciLesson2(), contentHi: getSciLesson2Hi(), contentPa: getSciLesson2Pa(), order: 2, duration: 20, xpReward: 75 },
      { id: 'sci-3', title: 'Forces & Motion', titleHi: 'बल और गति', titlePa: 'ਬਲ ਅਤੇ ਗਤੀ', content: getSciLesson3(), contentHi: getSciLesson3Hi(), contentPa: getSciLesson3Pa(), order: 3, duration: 20, xpReward: 75 },
    ],
    quizzes: [
      { lessonId: 'sci-1', question: 'What is the basic unit of life?', questionHi: 'जीवन की बुनियादी इकाई क्या है?', questionPa: 'ਜੀਵਨ ਦੀ ਮੂਲ ਇਕਾਈ ਕੀ ਹੈ?', options: JSON.stringify(['Atom', 'Cell', 'Molecule', 'Tissue']), correctAnswer: 1, explanation: 'Cell is the basic unit of life', explanationHi: 'कोशिका जीवन की बुनियादी इकाई है', explanationPa: 'ਸੈੱਲ ਜੀਵਨ ਦੀ ਮੂਲ ਇਕਾਈ ਹੈ' },
      { lessonId: 'sci-1', question: 'Which organ pumps blood in the body?', questionHi: 'शरीर में रक्त कौन सा अंग पंप करता है?', questionPa: 'ਸਰੀਰ ਵਿੱਚ ਖੂਨ ਕਿਹੜਾ ਅੰਗ ਪੰਪ ਕਰਦਾ ਹੈ?', options: JSON.stringify(['Lungs', 'Liver', 'Heart', 'Brain']), correctAnswer: 2, explanation: 'The heart pumps blood throughout the body', explanationHi: 'हृदय शरीर में रक्त पंप करता है', explanationPa: 'ਦਿਲ ਸਰੀਰ ਵਿੱਚ ਖੂਨ ਨੂੰ ਪੰਪ ਕਰਦਾ ਹੈ' },
      { lessonId: 'sci-2', question: 'What is H₂O commonly known as?', questionHi: 'H₂O को आमतौर पर क्या कहते हैं?', questionPa: 'H₂O ਨੂੰ ਆਮ ਤੌਰ ਤੇ ਕੀ ਕਹਿੰਦੇ ਹਨ?', options: JSON.stringify(['Salt', 'Sugar', 'Water', 'Air']), correctAnswer: 2, explanation: 'H₂O is the chemical formula for water', explanationHi: 'H₂O पानी का रासायनिक सूत्र है', explanationPa: 'H₂O ਪਾਣੀ ਦਾ ਰਸਾਇਣਿਕ ਸੂਤਰ ਹੈ' },
      { lessonId: 'sci-2', question: 'Which state of matter has a fixed shape?', questionHi: 'पदार्थ की कौन सी अवस्था में निश्चित आकार होता है?', questionPa: 'ਪਦਾਰਥ ਦੀ ਕਿਹੜੀ ਅਵਸਥਾ ਵਿੱਚ ਨਿਸ਼ਚਿਤ ਆਕਾਰ ਹੁੰਦਾ ਹੈ?', options: JSON.stringify(['Gas', 'Liquid', 'Solid', 'Plasma']), correctAnswer: 2, explanation: 'Solids have a fixed shape', explanationHi: 'ठोस पदार्थ का निश्चित आकार होता है', explanationPa: 'ਠੋਸ ਪਦਾਰਥ ਦਾ ਨਿਸ਼ਚਿਤ ਆਕਾਰ ਹੁੰਦਾ ਹੈ' },
      { lessonId: 'sci-3', question: 'What is the SI unit of force?', questionHi: 'बल की SI इकाई क्या है?', questionPa: 'ਬਲ ਦੀ SI ਇਕਾਈ ਕੀ ਹੈ?', options: JSON.stringify(['Joule', 'Watt', 'Newton', 'Pascal']), correctAnswer: 2, explanation: 'Newton is the SI unit of force', explanationHi: 'न्यूटन बल की SI इकाई है', explanationPa: 'ਨਿਊਟਨ ਬਲ ਦੀ SI ਇਕਾਈ ਹੈ' },
      { lessonId: 'sci-3', question: 'An object at rest stays at rest due to:', questionHi: 'विश्राम में वस्तु किस कारण विश्राम में रहती है?', questionPa: 'ਆਰਾਮ ਵਿੱਚ ਵਸਤੂ ਕਿਸ ਕਾਰਨ ਆਰਾਮ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ?', options: JSON.stringify(['Friction', 'Inertia', 'Gravity', 'Momentum']), correctAnswer: 1, explanation: 'Inertia keeps objects at rest', explanationHi: 'जड़ता वस्तुओं को विश्राम में रखती है', explanationPa: 'ਜੜਤਾ ਵਸਤੂਆਂ ਨੂੰ ਆਰਾਮ ਵਿੱਚ ਰੱਖਦੀ ਹੈ' },
    ],
  },
  {
    id: 'english',
    name: 'English',
    nameHi: 'अंग्रेज़ी',
    namePa: 'ਅੰਗਰੇਜ਼ੀ',
    icon: 'BookOpen',
    color: '#8B5CF6',
    order: 3,
    lessons: [
      { id: 'eng-1', title: 'Grammar Essentials', titleHi: 'व्याकरण की बुनियादी बातें', titlePa: 'ਵ्यਾਕਰਣ ਦੀਆਂ ਮੂਲ ਗੱਲਾਂ', content: getEngLesson1(), contentHi: getEngLesson1Hi(), contentPa: getEngLesson1Pa(), order: 1, duration: 15, xpReward: 50 },
      { id: 'eng-2', title: 'Reading Comprehension', titleHi: 'पठन बोध', titlePa: 'ਪੜ੍ਹਾਈ ਸਮਝ', content: getEngLesson2(), contentHi: getEngLesson2Hi(), contentPa: getEngLesson2Pa(), order: 2, duration: 20, xpReward: 75 },
    ],
    quizzes: [
      { lessonId: 'eng-1', question: 'Which is a noun?', questionHi: 'कौन सा संज्ञा है?', questionPa: 'ਕਿਹੜਾ ਸੰਜਞਾ ਹੈ?', options: JSON.stringify(['Run', 'Beautiful', 'Happiness', 'Quickly']), correctAnswer: 2, explanation: 'Happiness is a noun (naming word)', explanationHi: 'Happiness एक संज्ञा (नाम वाला शब्द) है', explanationPa: 'Happiness ਇੱਕ ਸੰਜਞਾ (ਨਾਮ ਵਾਲਾ ਸ਼ਬਦ) ਹੈ' },
      { lessonId: 'eng-1', question: 'What is the past tense of "go"?', questionHi: '"go" का भूतकाल क्या है?', questionPa: '"go" ਦਾ ਭੂਤਕਾਲ ਕੀ ਹੈ?', options: JSON.stringify(['Goed', 'Gone', 'Went', 'Going']), correctAnswer: 2, explanation: 'The past tense of "go" is "went"', explanationHi: '"go" का भूतकाल "went" है', explanationPa: '"go" ਦਾ ਭੂਤਕਾਲ "went" ਹੈ' },
      { lessonId: 'eng-1', question: 'Identify the adjective: "The sky is blue."', questionHi: 'विशेषण पहचानें: "The sky is blue."', questionPa: 'ਵਿਸ਼ੇਸ਼ਣ ਪਛਾਣੋ: "The sky is blue."', options: JSON.stringify(['Sky', 'Is', 'Blue', 'The']), correctAnswer: 2, explanation: '"Blue" is the adjective describing the sky', explanationHi: '"Blue" विशेषण है जो आसमान का वर्णन करता है', explanationPa: '"Blue" ਵਿਸ਼ੇਸ਼ਣ ਹੈ ਜੋ ਅਸਮਾਨ ਦਾ ਵਰਣਨ ਕਰਦਾ ਹੈ' },
      { lessonId: 'eng-2', question: 'Main idea of a passage is also called:', questionHi: 'गद्यांश का मुख्य विचार किसे कहते हैं?', questionPa: 'ਪੈਰੇ ਦਾ ਮੁੱਖ ਵਿਚਾਰ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?', options: JSON.stringify(['Detail', 'Theme', 'Character', 'Setting']), correctAnswer: 1, explanation: 'The main idea is also called the theme', explanationHi: 'मुख्य विचार को विषयवस्तु भी कहते हैं', explanationPa: 'ਮੁੱਖ ਵਿਚਾਰ ਨੂੰ ਵਿਸ਼ਾ ਵੀ ਕਹਿੰਦੇ ਹਨ' },
    ],
  },
  {
    id: 'hindi',
    name: 'Hindi',
    nameHi: 'हिंदी',
    namePa: 'ਹਿੰਦੀ',
    icon: 'Languages',
    color: '#F59E0B',
    order: 4,
    lessons: [
      { id: 'hin-1', title: 'हिंदी व्याकरण', titleHi: 'हिंदी व्याकरण', titlePa: 'ਹਿੰਦੀ ਵਿਆਕਰਣ', content: getHindiLesson1(), contentHi: getHindiLesson1Hi(), contentPa: getHindiLesson1Pa(), order: 1, duration: 15, xpReward: 50 },
    ],
    quizzes: [
      { lessonId: 'hin-1', question: '"मैं स्कूल ___ जाता हूँ।" सही विकल्प चुनें।', questionHi: '"मैं स्कूल ___ जाता हूँ।" सही विकल्प चुनें।', questionPa: '"ਮੈਂ ਸਕੂਲ ___ ਜਾਂਦਾ ਹਾਂ।" ਸਹੀ ਵਿਕਲਪ ਚੁਣੋ।', options: JSON.stringify(['में', 'को', 'से', 'पर']), correctAnswer: 0, explanation: '"मैं स्कूल में जाता हूँ" - सही संबोधन', explanationHi: '"मैं स्कूल में जाता हूँ" - सही संबोधन', explanationPa: '"ਮੈਂ ਸਕੂਲ ਵਿੱਚ ਜਾਂਦਾ ਹਾਂ" - ਸਹੀ ਸੰਬੋਧਨ' },
      { lessonId: 'hin-1', question: '"बहन" शब्द का बहुवचन क्या है?', questionHi: '"बहन" शब्द का बहुवचन क्या है?', questionPa: '"ਬਹਿਣ" ਸ਼ਬਦ ਦਾ ਬਹੁਵਚਨ ਕੀ ਹੈ?', options: JSON.stringify(['बहन', 'बहनें', 'बहना', 'बहनों']), correctAnswer: 1, explanation: '"बहन" का बहुवचन "बहनें" है', explanationHi: '"बहन" का बहुवचन "बहनें" है', explanationPa: '"ਬਹਿਣ" ਦਾ ਬਹੁਵਚਨ "ਬਹਿਣਾਂ" ਹੈ' },
    ],
  },
  {
    id: 'social-studies',
    name: 'Social Studies',
    nameHi: 'सामाजिक विज्ञान',
    namePa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ',
    icon: 'Globe',
    color: '#EF4444',
    order: 5,
    lessons: [
      { id: 'ss-1', title: 'Indian Geography', titleHi: 'भारत का भूगोल', titlePa: 'ਭਾਰਤ ਦਾ ਭੂਗੋਲ', content: getSSLesson1(), contentHi: getSSLesson1Hi(), contentPa: getSSLesson1Pa(), order: 1, duration: 15, xpReward: 50 },
    ],
    quizzes: [
      { lessonId: 'ss-1', question: 'Which is the longest river in India?', questionHi: 'भारत की सबसे लंबी नदी कौन सी है?', questionPa: 'ਭਾਰਤ ਦੀ ਸਭ ਤੋਂ ਲੰਮੀ ਦਰਿਆ ਕਿਹੜੀ ਹੈ?', options: JSON.stringify(['Yamuna', 'Ganga', 'Brahmaputra', 'Godavari']), correctAnswer: 1, explanation: 'Ganga is the longest river in India', explanationHi: 'गंगा भारत की सबसे लंबी नदी है', explanationPa: 'ਗੰਗਾ ਭਾਰਤ ਦੀ ਸਭ ਤੋਂ ਲੰਮੀ ਦਰਿਆ ਹੈ' },
      { lessonId: 'ss-1', question: 'How many states are there in India?', questionHi: 'भारत में कितने राज्य हैं?', questionPa: 'ਭਾਰਤ ਵਿੱਚ ਕਿੰਨੇ ਰਾਜ ਹਨ?', options: JSON.stringify(['27', '28', '29', '30']), correctAnswer: 1, explanation: 'India has 28 states', explanationHi: 'भारत में 28 राज्य हैं', explanationPa: 'ਭਾਰਤ ਵਿੱਚ 28 ਰਾਜ ਹਨ' },
    ],
  },
];

// Lesson content generators
function getMathLesson1() { return `# Number Systems\n\n## Natural Numbers\nNatural numbers are counting numbers starting from 1: 1, 2, 3, 4, 5...\n\n## Whole Numbers\nWhole numbers include 0 and all natural numbers: 0, 1, 2, 3, 4...\n\n## Integers\nIntegers include negative numbers, zero, and positive numbers: ...-3, -2, -1, 0, 1, 2, 3...\n\n## Prime Numbers\nA prime number is divisible only by 1 and itself. Examples: 2, 3, 5, 7, 11, 13\n\n## Key Points\n- 2 is the only even prime number\n- 1 is NOT a prime number\n- Every composite number can be written as a product of primes (Prime Factorization)\n\n## Practice\nFind the prime factors of 60.\nAnswer: 60 = 2 × 2 × 3 × 5 = 2² × 3 × 5`; }
function getMathLesson1Hi() { return `# संख्या प्रणाली\n\n## प्राकृतिक संख्या\nप्राकृतिक संख्या गिनती की संख्या हैं जो 1 से शुरू होती हैं: 1, 2, 3, 4, 5...\n\n## पूर्ण संख्या\nपूर्ण संख्या में 0 और सभी प्राकृतिक संख्या शामिल हैं: 0, 1, 2, 3, 4...\n\n## पूर्णांक\nपूर्णांक में ऋणात्मक संख्या, शून्य और धनात्मक संख्या शामिल हैं: ...-3, -2, -1, 0, 1, 2, 3...\n\n## अभाज्य संख्या\nअभाज्य संख्या केवल 1 और स्वयं से विभाज्य होती है। उदाहरण: 2, 3, 5, 7, 11, 13\n\n## मुख्य बिंदु\n- 2 एकमात्र सम अभाज्य संख्या है\n- 1 अभाज्य संख्या नहीं है\n- हर भाज्य संख्या को अभाज्य गुणनखंडों के गुणनफल के रूप में लिखा जा सकता है`; }
function getMathLesson1Pa() { return `# ਅੰਕ ਪ੍ਰਣਾਲੀ\n\n## ਕੁਦਰਤੀ ਅੰਕ\nਕੁਦਰਤੀ ਅੰਕ ਗਿਣਤੀ ਦੇ ਅੰਕ ਹਨ ਜੋ 1 ਤੋਂ ਸ਼ੁਰੂ ਹੁੰਦੇ ਹਨ: 1, 2, 3, 4, 5...\n\n## ਪੂਰਨ ਅੰਕ\nਪੂਰਨ ਅੰਕ ਵਿੱਚ 0 ਅਤੇ ਸਾਰੇ ਕੁਦਰਤੀ ਅੰਕ ਸ਼ਾਮਲ ਹਨ: 0, 1, 2, 3, 4...\n\n## ਪੂਰਨਾਂਕ\nਪੂਰਨਾਂਕ ਵਿੱਚ ਋ਣਾਤਮਕ ਅੰਕ, ਸਿਫ਼ਰ ਅਤੇ ਧਨਾਤਮਕ ਅੰਕ ਸ਼ਾਮਲ ਹਨ: ...-3, -2, -1, 0, 1, 2, 3...\n\n## ਮੂਲ ਅੰਕ\nਮੂਲ ਅੰਕ ਸਿਰਫ਼ 1 ਅਤੇ ਆਪਣੇ ਆਪ ਨਾਲ ਵੰਡੇ ਜਾ ਸਕਦੇ ਹਨ। ਉਦਾਹਰਨ: 2, 3, 5, 7, 11, 13\n\n## ਮੁੱਖ ਨੁਕਤੇ\n- 2 ਇੱਕੱਲਾ ਸਮ ਮੂਲ ਅੰਕ ਹੈ\n- 1 ਮੂਲ ਅੰਕ ਨਹੀਂ ਹੈ`; }
function getMathLesson2() { return `# Algebra Basics\n\n## What is Algebra?\nAlgebra uses letters (variables) to represent unknown numbers.\n\n## Variables and Constants\n- Variable: A symbol (like x, y, z) that represents an unknown value\n- Constant: A fixed value (like 5, 10, -3)\n\n## Simple Equations\nIf x + 5 = 12, then x = 12 - 5 = 7\n\n## Exponents\n- 2³ = 2 × 2 × 2 = 8\n- 5² = 5 × 5 = 25\n\n## Key Formulas\n- (a + b)² = a² + 2ab + b²\n- (a - b)² = a² - 2ab + b²\n- a² - b² = (a + b)(a - b)`; }
function getMathLesson2Hi() { return `# बीजगणित की मूल बातें\n\n## बीजगणित क्या है?\nबीजगणित अज्ञात संख्याओं को दर्शाने के लिए अक्षरों (चर) का उपयोग करता है।\n\n## चर और स्थिर\n- चर: एक प्रतीक (जैसे x, y, z) जो अज्ञात मान को दर्शाता है\n- स्थिर: एक निश्चित मान (जैसे 5, 10, -3)\n\n## सरल समीकरण\nयदि x + 5 = 12, तो x = 12 - 5 = 7\n\n## घात\n- 2³ = 2 × 2 × 2 = 8\n- 5² = 5 × 5 = 25`; }
function getMathLesson2Pa() { return `# ਬੀਜਗਣਿਤ ਦੀਆਂ ਮੂਲ ਗੱਲਾਂ\n\n## ਬੀਜਗਣਿਤ ਕੀ ਹੈ?\nਬੀਜਗਣਿਤ ਅਣਜਾਣ ਅੰਕਾਂ ਨੂੰ ਦਰਸਾਉਣ ਲਈ ਅੱਖਰਾਂ (ਚਰ) ਦੀ ਵਰਤੋਂ ਕਰਦਾ ਹੈ।\n\n## ਚਰ ਅਤੇ ਸਥਿਰ\n- ਚਰ: ਇੱਕ ਪ੍ਰਤੀਕ (ਜਿਵੇਂ x, y, z) ਜੋ ਅਣਜਾਣ ਮੁੱਲ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ\n- ਸਥਿਰ: ਇੱਕ ਨਿਸ਼ਚਿਤ ਮੁੱਲ (ਜਿਵੇਂ 5, 10, -3)\n\n## ਸਰਲ ਸਮੀਕਰਨ\nਜੇ x + 5 = 12, ਤਾਂ x = 12 - 5 = 7`; }
function getMathLesson3() { return `# Geometry Fundamentals\n\n## Points, Lines, and Angles\n- A point has no size, only position\n- A line extends infinitely in both directions\n- An angle is formed when two lines meet\n\n## Types of Angles\n- Acute: Less than 90°\n- Right: Exactly 90°\n- Obtuse: Between 90° and 180°\n- Straight: Exactly 180°\n\n## Triangles\n- Sum of all angles = 180°\n- Equilateral: All sides equal (all angles 60°)\n- Isosceles: Two sides equal\n- Scalene: No sides equal\n\n## Area Formulas\n- Rectangle: l × b\n- Circle: πr²\n- Triangle: ½ × base × height`; }
function getMathLesson3Hi() { return `# ज्यामिति की बुनियादी बातें\n\n## बिंदु, रेखा और कोण\n- बिंदु का कोई आकार नहीं होता, केवल स्थिति होती है\n- रेखा दोनों दिशाओं में अनंत तक फैलती है\n- कोण दो रेखाओं के मिलने पर बनता है\n\n## कोणों के प्रकार\n- न्यून कोण: 90° से कम\n- समकोण: ठीक 90°\n- अधिक कोण: 90° और 180° के बीच\n- सरल कोण: ठीक 180°\n\n## त्रिभुज\n- सभी कोणों का योग = 180°\n- समबाहु: सभी भुजाएं बराबर\n- समद्विबाहु: दो भुजाएं बराबर\n- विषमबाहु: कोई भुजा बराबर नहीं`; }
function getMathLesson3Pa() { return `# ਜਿਓਮੈਟ੍ਰੀ ਦੇ ਮੂਲ ਤੱਤ\n\n## ਬਿੰਦੂ, ਰੇਖਾ ਅਤੇ ਕੋਣ\n- ਬਿੰਦੂ ਦਾ ਕੋਈ ਆਕਾਰ ਨਹੀਂ ਹੁੰਦਾ, ਸਿਰਫ਼ ਸਥਿਤੀ ਹੁੰਦੀ ਹੈ\n- ਰੇਖਾ ਦੋਵੇਂ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਅਨੰਤ ਤੱਕ ਫੈਲਦੀ ਹੈ\n- ਕੋਣ ਦੋ ਰੇਖਾਵਾਂ ਦੇ ਮਿਲਣ ਤੇ ਬਣਦਾ ਹੈ\n\n## ਕੋਣਾਂ ਦੀਆਂ ਕਿਸਮਾਂ\n- ਨਿਊਨ ਕੋਣ: 90° ਤੋਂ ਘੱਟ\n- ਸਮਕੋਣ: ਠੀਕ 90°\n- ਅਧਿਕ ਕੋਣ: 90° ਅਤੇ 180° ਵਿਚਕਾਰ\n- ਸਰਲ ਕੋਣ: ਠੀਕ 180°\n\n## ਤਿਕੋਣ\n- ਸਾਰੇ ਕੋਣਾਂ ਦਾ ਜੋੜ = 180°\n- ਸਮਬਾਹੁ: ਸਾਰੀਆਂ ਭੁਜਾਵਾਂ ਬਰਾਬਰ\n- ਸਮਦ੍ਵਿਬਾਹੁ: ਦੋ ਭੁਜਾਵਾਂ ਬਰਾਬਰ`; }
function getSciLesson1() { return `# The Living World\n\n## What is Life?\nLiving things share key characteristics: Growth, Reproduction, Response to stimuli, Nutrition, Excretion, and Metabolism.\n\n## Cells\n- The cell is the basic unit of life\n- Two types: Prokaryotic (no nucleus) and Eukaryotic (has nucleus)\n- Plant cells have cell walls, animal cells don't\n\n## Human Body Systems\n- Circulatory System: Heart pumps blood\n- Respiratory System: Lungs help us breathe\n- Nervous System: Brain controls the body\n- Digestive System: Converts food to energy\n\n## Classification of Living Things\n- Kingdom: Animalia, Plantae, Fungi, Monera, Protista\n- Five Kingdom Classification by Whittaker`; }
function getSciLesson1Hi() { return `# जीवंत दुनिया\n\n## जीवन क्या है?\nजीवित चीजों में साझा विशेषताएं होती हैं: वृद्धि, प्रजनन, उत्तेजना के प्रति प्रतिक्रिया, पोषण, उत्सर्जन और चयापचय।\n\n## कोशिका\n- कोशिका जीवन की बुनियादी इकाई है\n- दो प्रकार: प्रोकैरियोटिक (कोई नाभिक नहीं) और यूकैरियोटिक (नाभिक है)\n- पौधों की कोशिकाओं में कोशिका भित्ति होती है`; }
function getSciLesson1Pa() { return `# ਜੀਵਿਤ ਦੁਨੀਆ\n\n## ਜੀਵਨ ਕੀ ਹੈ?\nਜੀਵਿਤ ਚੀਜ਼ਾਂ ਵਿੱਚ ਸਾਂਝੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਹੁੰਦੀਆਂ ਹਨ: ਵਾਧਾ, ਪ੍ਰਜਣਨ, ਉਤੇਜਨਾ ਦੇ ਜਵਾਬ ਵਿੱਚ ਪ੍ਰਤੀਕ੍ਰਿਆ।\n\n## ਸੈੱਲ\n- ਸੈੱਲ ਜੀਵਨ ਦੀ ਮੂਲ ਇਕਾਈ ਹੈ\n- ਦੋ ਕਿਸਮਾਂ: ਪ੍ਰੋਕੈਰੀਓਟਿਕ (ਕੋਈ ਨਾਭਿਕ ਨਹੀਂ) ਅਤੇ ਯੂਕੈਰੀਓਟਿਕ (ਨਾਭਿਕ ਹੈ)`; }
function getSciLesson2() { return `# Materials & Matter\n\n## States of Matter\n- Solid: Fixed shape and volume\n- Liquid: Fixed volume, no fixed shape\n- Gas: No fixed shape or volume\n\n## Atoms and Molecules\n- Atom: Smallest unit of an element\n- Molecule: Two or more atoms bonded together\n- Compound: Different elements chemically combined\n\n## Chemical Changes\n- Rusting of iron\n- Burning of wood\n- Cooking food`; }
function getSciLesson2Hi() { return `# पदार्थ और द्रव्य\n\n## पदार्थ की अवस्थाएं\n- ठोस: निश्चित आकार और आयतन\n- द्रव: निश्चित आयतन, कोई निश्चित आकार नहीं\n- गैस: कोई निश्चित आकार या आयतन नहीं`; }
function getSciLesson2Pa() { return `# ਪਦਾਰਥ ਅਤੇ ਦ੍ਰੱਵ\n\n## ਪਦਾਰਥ ਦੀਆਂ ਅਵਸਥਾਵਾਂ\n- ਠੋਸ: ਨਿਸ਼ਚਿਤ ਆਕਾਰ ਅਤੇ ਆਯਤਨ\n- ਤਰਲ: ਨਿਸ਼ਚਿਤ ਆਯਤਨ, ਕੋਈ ਨਿਸ਼ਚਿਤ ਆਕਾਰ ਨਹੀਂ\n- ਗੈਸ: ਕੋਈ ਨਿਸ਼ਚਿਤ ਆਕਾਰ ਜਾਂ ਆਯਤਨ ਨਹੀਂ`; }
function getSciLesson3() { return `# Forces & Motion\n\n## What is Force?\nA push or pull on an object. Measured in Newtons (N).\n\n## Newton's Laws of Motion\n1. An object at rest stays at rest (unless acted upon by a force)\n2. F = ma (Force = mass × acceleration)\n3. Every action has an equal and opposite reaction\n\n## Types of Forces\n- Gravitational: Attraction between masses\n- Friction: Opposes motion between surfaces\n- Magnetic: Attraction/repulsion between magnets\n- Electrostatic: Between charged particles`; }
function getSciLesson3Hi() { return `# बल और गति\n\n## बल क्या है?\nवस्तु पर धक्का या खींच। न्यूटन (N) में मापा जाता है।\n\n## न्यूटन के गति के नियम\n1. विश्राम में वस्तु विश्राम में रहती है\n2. F = ma (बल = द्रव्यमान × त्वरण)\n3. हर क्रिया की समान और विपरीत प्रतिक्रिया होती है`; }
function getSciLesson3Pa() { return `# ਬਲ ਅਤੇ ਗਤੀ\n\n## ਬਲ ਕੀ ਹੈ?\nਵਸਤੂ ਤੇ ਧੱਕਾ ਜਾਂ ਖਿੱਚ। ਨਿਊਟਨ (N) ਵਿੱਚ ਮਾਪਿਆ ਜਾਂਦਾ ਹੈ।\n\n## ਨਿਊਟਨ ਦੇ ਗਤੀ ਦੇ ਨਿਯਮ\n1. ਆਰਾਮ ਵਿੱਚ ਵਸਤੂ ਆਰਾਮ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ\n2. F = ma (ਬਲ = ਦ੍ਰੈਵਿਕਤਾ × ਤੇਜ਼ੀ)\n3. ਹਰ ਕਿਰਿਆ ਦੀ ਸਮਾਨ ਅਤੇ ਉਲਟ ਪ੍ਰਤੀਕ੍ਰਿਆ ਹੁੰਦੀ ਹੈ`; }
function getEngLesson1() { return `# Grammar Essentials\n\n## Parts of Speech\n1. **Noun** - Name of a person, place, or thing (e.g., school, Ram, Delhi)\n2. **Pronoun** - Word used instead of a noun (e.g., he, she, they)\n3. **Verb** - Action word (e.g., run, eat, write)\n4. **Adjective** - Describes a noun (e.g., beautiful, tall, red)\n5. **Adverb** - Describes a verb (e.g., quickly, slowly)\n\n## Tenses\n- Present: I eat / I am eating\n- Past: I ate / I was eating\n- Future: I will eat / I will be eating\n\n## Subject-Verb Agreement\n- Singular subject → singular verb: He **plays**\n- Plural subject → plural verb: They **play**`; }
function getEngLesson1Hi() { return `# व्याकरण की बुनियादी बातें\n\n## शब्द भेद\n1. **संज्ञा** - व्यक्ति, स्थान या वस्तु का नाम\n2. **सर्वनाम** - संज्ञा के स्थान पर प्रयुक्त शब्द\n3. **क्रिया** - कार्य वाचक शब्द\n4. **विशेषण** - संज्ञा का वर्णन करता है\n5. **क्रिया विशेषण** - क्रिया का वर्णन करता है\n\n## काल\n- वर्तमान: मैं खाता हूँ\n- भूतकाल: मैंने खाया\n- भविष्यकाल: मैं खाऊँगा`; }
function getEngLesson1Pa() { return `# ਵਿਆਕਰਣ ਦੀਆਂ ਮੂਲ ਗੱਲਾਂ\n\n## ਸ਼ਬਦ ਭੇਦ\n1. **ਸੰਜਞਾ** - ਵਿਅਕਤੀ, ਥਾਂ ਜਾਂ ਚੀਜ਼ ਦਾ ਨਾਮ\n2. **ਸਰਵਨਾਮ** - ਸੰਜਞਾ ਦੀ ਥਾਂ ਤੇ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸ਼ਬਦ\n3. **ਕਿਰਿਆ** - ਕੰਮ ਵਾਲਾ ਸ਼ਬਦ\n4. **ਵਿਸ਼ੇਸ਼ਣ** - ਸੰਜਞਾ ਦਾ ਵਰਣਨ ਕਰਦਾ ਹੈ\n\n## ਕਾਲ\n- ਵਰਤਮਾਨ: ਮੈਂ ਖਾਂਦਾ ਹਾਂ\n- ਭੂਤਕਾਲ: ਮੈਂ ਖਾਇਆ\n- ਭਵਿੱਖਕਾਲ: ਮੈਂ ਖਾਵਾਂਗਾ`; }
function getEngLesson2() { return `# Reading Comprehension\n\n## What is Reading Comprehension?\nUnderstanding and interpreting what you read.\n\n## Steps to Improve\n1. **Skim** the passage first for main ideas\n2. **Read** carefully for details\n3. **Identify** the main idea (theme)\n4. **Look for** supporting details\n5. **Draw conclusions** from the text\n\n## Types of Questions\n- Literal: Directly stated in the text\n- Inferential: What can you figure out?\n- Vocabulary: What do words mean in context?`; }
function getEngLesson2Hi() { return `# पठन बोध\n\n## पठन बोध क्या है?\nजो आप पढ़ते हैं उसे समझना और व्याख्या करना।\n\n## सुधार के कदम\n1. पहले गद्यांश को देखें\n2. विवरण के लिए ध्यान से पढ़ें\n3. मुख्य विचार पहचानें\n4. सहायक विवरण खोजें\n5. पाठ से निष्कर्ष निकालें`; }
function getEngLesson2Pa() { return `# ਪੜ੍ਹਾਈ ਸਮਝ\n\n## ਪੜ੍ਹਾਈ ਸਮਝ ਕੀ ਹੈ?\nਜੋ ਤੁਸੀਂ ਪੜ੍ਹਦੇ ਹੋ ਉਸਨੂੰ ਸਮਝਣਾ ਅਤੇ ਵਿਆਖਿਆ ਕਰਨਾ।\n\n## ਸੁਧਾਰ ਦੇ ਕਦਮ\n1. ਪਹਿਲਾਂ ਪੈਰੇ ਨੂੰ ਦੇਖੋ\n2. ਵੇਰਵਿਆਂ ਲਈ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ\n3. ਮੁੱਖ ਵਿਚਾਰ ਪਛਾਣੋ\n4. ਸਹਾਇਕ ਵੇਰਵੇ ਲੱਭੋ`; }
function getHindiLesson1() { return `# हिंदी व्याकरण\n\n## वर्ण\nहिंदी में 11 स्वर और 33 व्यंजन हैं।\n\n## संज्ञा\nव्यक्ति, वस्तु, स्थान या भाव का नाम।\n\n## सर्वनाम\nसंज्ञा के स्थान पर प्रयुक्त शब्द।\n\n## क्रिया\nकार्य या अवस्था व्यक्त करने वाला शब्द।\n\n## लिंग\n- पुल्लिंग: लड़का, घर, फूल\n- स्त्रीलिंग: लड़की, घर, फूल\n- उभयलिंग: सांप, मोर, शिशु\n\n## वचन\n- एकवचन: लड़का, पेड़\n- बहुवचन: लड़के, पेड़`; }
function getHindiLesson1Hi() { return `# हिंदी व्याकरण\n\n## वर्ण\nहिंदी में 11 स्वर और 33 व्यंजन हैं।\n\n## संज्ञा\nव्यक्ति, वस्तु, स्थान या भाव का नाम। जैसे: राम, किताब, दिल्ली\n\n## सर्वनाम\nसंज्ञा के स्थान पर प्रयुक्त शब्द। जैसे: वह, यह, मैं, तुम\n\n## क्रिया\nकार्य या अवस्था व्यक्त करने वाला शब्द। जैसे: जाना, खाना, पढ़ना`; }
function getHindiLesson1Pa() { return `# ਹਿੰਦੀ ਵਿਆਕਰਣ\n\n## ਵਰਨ\nਹਿੰਦੀ ਵਿੱਚ 11 ਸਵਰ ਅਤੇ 33 ਵਿੰਜਨ ਹਨ।\n\n## ਸੰਜਞਾ\nਵਿਅਕਤੀ, ਵਸਤੂ, ਥਾਂ ਜਾਂ ਭਾਵ ਦਾ ਨਾਮ। ਜਿਵੇਂ: ਰਾਮ, ਕਿਤਾਬ, ਦਿੱਲੀ\n\n## ਸਰਵਨਾਮ\nਸੰਜਞਾ ਦੀ ਥਾਂ ਤੇ ਵਰਤਿਆ ਜਾਣ ਵਾਲਾ ਸ਼ਬਦ। ਜਿਵੇਂ: ਉਹ, ਇਹ, ਮੈਂ, ਤੁਸੀਂ`; }
function getSSLesson1() { return `# Indian Geography\n\n## Location\nIndia is in South Asia, between 8°4'N to 37°6'N latitude.\n\n## Major Rivers\n- Ganga: 2525 km (longest in India)\n- Godavari: 1465 km\n- Krishna: 1400 km\n\n## Mountain Ranges\n- Himalayas: Northern border\n- Western Ghats: Western coast\n- Eastern Ghats: Eastern coast\n\n## Climate Zones\n- Tropical: South India\n- Subtropical: Central India\n- Alpine: Himalayan region\n\n## Natural Resources\nIndia has coal, iron, manganese, mica, and bauxite deposits.`; }
function getSSLesson1Hi() { return `# भारत का भूगोल\n\n## स्थिति\nभारत दक्षिण एशिया में है।\n\n## प्रमुख नदियाँ\n- गंगा: 2525 किमी (भारत की सबसे लंबी)\n- गोदावरी: 1465 किमी\n- कृष्णा: 1400 किमी\n\n## पर्वत श्रृंखलाएं\n- हिमालय: उत्तरी सीमा\n- पश्चिमी घाट: पश्चिमी तट\n- पूर्वी घाट: पूर्वी तट`; }
function getSSLesson1Pa() { return `# ਭਾਰਤ ਦਾ ਭੂਗੋਲ\n\n## ਸਥਿਤੀ\nਭਾਰਤ ਦੱਖਣ ਏਸ਼ੀਆ ਵਿੱਚ ਹੈ।\n\n## ਮੁੱਖ ਦਰਿਆਵਾਂ\n- ਗੰਗਾ: 2525 ਕਿਮੀ (ਭਾਰਤ ਦੀ ਸਭ ਤੋਂ ਲੰਮੀ)\n- ਗੋਦਾਵਰੀ: 1465 ਕਿਮੀ\n- ਕ੍ਰਿਸ਼ਨਾ: 1400 ਕਿਮੀ\n\n## ਪਹਾੜੀ ਲੜੀਆਂ\n- ਹਿਮਾਲਿਆ: ਉੱਤਰੀ ਸੀਮਾ\n- ਪੱਛਮੀ ਘਾਟ: ਪੱਛਮੀ ਕਿਨਾਰਾ`; }
