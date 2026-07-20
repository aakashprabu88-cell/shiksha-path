export interface ChatEntry {
  patterns: string[];
  response: string;
  responseHi: string;
  responsePa: string;
  subject?: string;
}

export const CHAT_KNOWLEDGE: ChatEntry[] = [
  // GREETINGS
  { patterns: ['hello', 'hi', 'hey', 'namaste', 'sat sri akal', 'good morning', 'good evening'],
    response: 'Hello! 👋 I am **AakashBot**, your AI tutor. Ask me about Mathematics, Science, English, Hindi, or Social Studies!',
    responseHi: 'नमस्ते! 👋 मैं **AakashBot** हूँ, आपका AI शिक्षक। गणित, विज्ञान, अंग्रेज़ी, हिंदी या सामाजिक विज्ञान के बारे में कुछ भी पूछें!',
    responsePa: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! 👋 ਮੈਂ **AakashBot** ਹਾਂ, ਤੁਹਾਡਾ AI ਅਧਿਆਪਕ। ਗਣਿਤ, ਵਿਗਿਆਨ, ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਜਾਂ ਸਮਾਜਿਕ ਵਿਗਿਆਨ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ!' },
  { patterns: ['how are you', 'kaise ho', 'kya haal hai'],
    response: "I'm doing great! 😊 Ready to help you learn. What subject would you like to study today?",
    responseHi: 'मैं बढ़िया हूँ! 😊 आपकी पढ़ाई में मदद के लिए तैयार। आज कौन सा विषय पढ़ना चाहेंगे?',
    responsePa: 'ਮੈਂ ਵਧੀਆ ਹਾਂ! 😊 ਤੁਹਾਡੀ ਪੜ੍ਹਾਈ ਵਿੱਚ ਮਦਦ ਲਈ ਤਿਆਰ। ਅੱਜ ਕਿਹੜਾ ਵਿਸ਼ਾ ਪੜ੍ਹਨਾ ਚਾਹੁੰਦੇ ਹੋ?' },
  { patterns: ['who are you', 'tumhara naam', 'your name', 'kaun ho'],
    response: "I am **AakashBot** — your personal AI tutor on aakash.app! 🤖 I can help you with:\n\n- 📐 Mathematics\n- 🔬 Science\n- 📚 English\n- 📝 Hindi\n- 🌍 Social Studies\n\nAsk me anything!",
    responseHi: 'मैं **AakashBot** हूँ — aakash.app पर आपका व्यक्तिगत AI शिक्षक! 🤖 मैं इनमें मदद कर सकता हूँ:\n\n- 📐 गणित\n- 🔬 विज्ञान\n- 📚 अंग्रेज़ी\n- 📝 हिंदी\n- 🌍 सामाजिक विज्ञान\n\nकुछ भी पूछें!',
    responsePa: 'ਮੈਂ **AakashBot** ਹਾਂ — aakash.app ਤੇ ਤੁਹਾਡਾ ਨਿੱਜੀ AI ਅਧਿਆਪਕ! 🤖 ਮੈਂ ਇਨ੍ਹਾਂ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ:\n\n- 📐 ਗਣਿਤ\n- 🔬 ਵਿਗਿਆਨ\n- 📚 ਅੰਗਰੇਜ਼ੀ\n- 📝 ਹਿੰਦੀ\n- 🌍 ਸਮਾਜਿਕ ਵਿਗਿਆਨ\n\nਕੁਝ ਵੀ ਪੁੱਛੋ!' },
  { patterns: ['thank you', 'dhanyavad', 'shukriya', 'thanks'],
    response: "You're welcome! 🌟 Keep learning and asking questions — that's how you grow! Don't hesitate to come back anytime.",
    responseHi: 'स्वागत है! 🌟 सीखते रहें और सवाल पूछते रहें — इसी तरह आप बढ़ते हैं! कभी भी वापस आ सकते हैं।',
    responsePa: 'ਜੀ ਆਇਆਂ ਨੂੰ! 🌟 ਸਿੱਖਦੇ ਰਹੋ ਅਤੇ ਸਵਾਲ ਪੁੱਛਦੇ ਰਹੋ — ਇਸੇ ਤਰ੍ਹਾਂ ਤੁਸੀਂ ਵਧਦੇ ਹੋ!' },

  // MATHEMATICS - Numbers
  { patterns: ['prime number', 'prime numbers', 'abhajya sankhya', 'mool ank', 'what is prime'],
    response: "**Prime Number** 🔢\n\nA number greater than 1 that is only divisible by 1 and itself.\n\n**Examples:** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31\n\n**Key Facts:**\n- 2 is the ONLY even prime number\n- 1 is NOT prime\n- To check: divide by 2 to √n. If none divide evenly → it's prime!\n\n💡 **Try:** Is 97 prime? (Hint: √97 ≈ 9.8, check 2,3,5,7)",
    responseHi: "**अभाज्य संख्या** 🔢\n\nवह संख्या जो 1 से बड़ी हो और केवल 1 और स्वयं से विभाज्य हो।\n\n**उदाहरण:** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29\n\n**मुख्य तथ्य:**\n- 2 एकमात्र सम अभाज्य संख्या है\n- 1 अभाज्य नहीं है\n- जाँचने का तरीका: 2 से √n तक भाग दें\n\n💡 **कोशिश करें:** क्या 97 अभाज्य है?",
    responsePa: "**ਮੂਲ ਅੰਕ** 🔢\n\nਉਹ ਅੰਕ ਜੋ 1 ਤੋਂ ਵੱਡਾ ਹੋਵੇ ਅਤੇ ਸਿਰਫ਼ 1 ਅਤੇ ਆਪਣੇ ਆਪ ਨਾਲ ਵੰਡਿਆ ਜਾ ਸਕੇ।\n\n**ਉਦਾਹਰਨ:** 2, 3, 5, 7, 11, 13, 17, 19\n\n**ਮੁੱਖ ਤੱਥ:**\n- 2 ਇੱਕੱਲਾ ਸਮ ਮੂਲ ਅੰਕ ਹੈ\n- 1 ਮੂਲ ਅੰਕ ਨਹੀਂ ਹੈ",
    subject: 'mathematics' },
  { patterns: ['fraction', 'bhinn', 'what is fraction', 'fractions'],
    response: "**Fractions** 🍰\n\nA fraction = Part / Whole\n\n**Types:**\n- Proper: top < bottom (3/5, 7/9)\n- Improper: top > bottom (7/4, 9/3)\n- Mixed: whole + fraction (2 1/3)\n\n**Operations:**\n- Add same denominator: 1/5 + 3/5 = 4/5\n- Add different denominators: 1/3 + 1/4 = 4/12 + 3/12 = 7/12\n- Multiply: 2/3 × 3/5 = 6/15 = 2/5\n- Divide: 1/2 ÷ 1/4 = 1/2 × 4/1 = 2",
    responseHi: "**भिन्न** 🍰\n\nभिन्न = भाग / पूर्ण\n\n**प्रकार:**\n- सही भिन्न: अंश < हर (3/5)\n- अशुद्ध भिन्न: अंश > हर (7/4)\n- मिश्रित: पूर्ण + भिन्न (2 1/3)\n\n**संक्रियाएं:**\n- जोड़: 1/3 + 1/4 = 7/12\n- गुणा: 2/3 × 3/5 = 2/5\n- भाग: 1/2 ÷ 1/4 = 2",
    responsePa: "**ਭਿੰਨ** 🍰\n\nਭਿੰਨ = ਹਿੱਸਾ / ਕੁੱਲ\n\n**ਕਿਸਮਾਂ:**\n- ਸਹੀ ਭਿੰਨ: ਅੰਸ਼ < ਹਰ (3/5)\n- ਅਸ਼ੁੱਧ ਭਿੰਨ: ਅੰਸ਼ > ਹਰ (7/4)\n\n**ਸੰਕਿਰਿਆਵਾਂ:**\n- ਜੋੜ: 1/3 + 1/4 = 7/12\n- ਗੁਣਾ: 2/3 × 3/5 = 2/5",
    subject: 'mathematics' },
  { patterns: ['percentage', 'percent', 'pratishat', 'centage', 'how to calculate percent'],
    response: "**Percentages** %\n\nPercentage = (Part / Total) × 100\n\n**Common calculations:**\n- 50% of 200 = 0.5 × 200 = 100\n- 25% of 80 = 0.25 × 80 = 20\n- 15% of 300 = 0.15 × 300 = 45\n\n**Quick tricks:**\n- 10% = divide by 10\n- 1% = divide by 100\n- 50% = divide by 2\n- 25% = divide by 4\n- To increase by 20%: multiply by 1.2",
    responseHi: "**प्रतिशत** %\n\nप्रतिशत = (भाग / कुल) × 100\n\n**सामान्य गणना:**\n- 200 का 50% = 100\n- 80 का 25% = 20\n- 300 का 15% = 45\n\n**त्वरित तरीके:**\n- 10% = 10 से भाग\n- 50% = 2 से भाग\n- 25% = 4 से भाग",
    responsePa: "**ਪ੍ਰਤੀਸ਼ਤ** %\n\nਪ੍ਰਤੀਸ਼ਤ = (ਹਿੱਸਾ / ਕੁੱਲ) × 100\n\n**ਆਮ ਗਣਨਾ:**\n- 200 ਦਾ 50% = 100\n- 80 ਦਾ 25% = 20\n- 300 ਦਾ 15% = 45\n\n**ਤੇਜ਼ ਤਰੀਕੇ:**\n- 10% = 10 ਨਾਲ ਭਾਗ\n- 50% = 2 ਨਾਲ ਭਾਗ",
    subject: 'mathematics' },
  { patterns: ['algebra', 'beejganit', 'equation', 'solve equation', 'x value'],
    response: "**Algebra Basics** 📐\n\n**Variables:** x, y, z = unknown values\n**Constants:** fixed numbers like 5, 10\n\n**Solving equations:**\n- 2x + 5 = 15 → 2x = 10 → x = 5\n- 3x - 7 = 8 → 3x = 15 → x = 5\n\n**Key formulas:**\n- (a+b)² = a² + 2ab + b²\n- (a-b)² = a² - 2ab + b²\n- a² - b² = (a+b)(a-b)\n- (a+b)(a-b) = a² - b²",
    responseHi: "**बीजगणित** 📐\n\n**चर:** x, y, z = अज्ञात मान\n**स्थिर:** निश्चित संख्या\n\n**समीकरण:**\n- 2x + 5 = 15 → x = 5\n- 3x - 7 = 8 → x = 5\n\n**सूत्र:**\n- (a+b)² = a² + 2ab + b²\n- a² - b² = (a+b)(a-b)",
    responsePa: "**ਬੀਜਗਣਿਤ** 📐\n\n**ਚਰ:** x, y, z = ਅਣਜਾਣ ਮੁੱਲ\n**ਸਥਿਰ:** ਨਿਸ਼ਚਿਤ ਅੰਕ\n\n**ਸਮੀਕਰਨ:**\n- 2x + 5 = 15 → x = 5\n\n**ਸੂਤਰ:**\n- (a+b)² = a² + 2ab + b²",
    subject: 'mathematics' },
  { patterns: ['pythagoras', 'pythagorean', 'tthagoras pramey', 'right triangle formula'],
    response: "**Pythagorean Theorem** 📐\n\nIn a right-angled triangle:\n\n**a² + b² = c²**\n\nwhere c = hypotenuse (longest side)\n\n**Example:**\nIf a = 5, b = 12:\nc² = 25 + 144 = 169\nc = 13\n\n**Common Pythagorean triples:**\n(3,4,5) (5,12,13) (8,15,17) (7,24,25)",
    responseHi: "**पाइथागोरस प्रमेय** 📐\n\nसमकोण त्रिभुज में:\n\n**a² + b² = c²**\n\nजहाँ c = कर्ण (सबसे लंबी भुजा)\n\n**उदाहरण:**\nयदि a = 5, b = 12:\nc² = 25 + 144 = 169\nc = 13",
    responsePa: "**ਪਾਈਥਾਗੋਰਸ ਪ੍ਰਮੇ** 📐\n\nਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ:\n\n**a² + b² = c²**\n\nਜਿੱਥੇ c = ਕਰਨ\n\n**ਉਦਾਹਰਨ:**\nਜੇ a = 5, b = 12:\nc² = 25 + 144 = 169\nc = 13",
    subject: 'mathematics' },
  { patterns: ['area of circle', 'circle area', 'vritt kshetrafal', 'circumference'],
    response: "**Circle Formulas** ⭕\n\n**Area = πr²**\n**Circumference = 2πr = πd**\n\nwhere r = radius, d = diameter, π ≈ 3.14159\n\n**Example:**\nr = 7 cm\nArea = π × 7² = π × 49 ≈ 153.94 cm²\nCircumference = 2 × π × 7 ≈ 43.98 cm",
    responseHi: "**वृत्त के सूत्र** ⭕\n\n**क्षेत्रफल = πr²**\n**परिधि = 2πr = πd**\n\nजहाँ r = त्रिज्या, d = व्यास\n\n**उदाहरण:**\nr = 7 सेमी\nक्षेत्रफल = π × 49 ≈ 153.94 सेमी²",
    responsePa: "**ਗੋਲੇ ਦੇ ਸੂਤਰ** ⭕\n\n**ਖੇਤਰਫਲ = πr²**\n**ਪਰਿਧੀ = 2πr = πd**\n\nਜਿੱਥੇ r = ਤ੍ਰਿਜਿਆ\n\n**ਉਦਾਹਰਨ:**\nr = 7 ਸੈਮੀ\nਖੇਤਰਫਲ = π × 49 ≈ 153.94 ਸੈਮੀ²",
    subject: 'mathematics' },
  { patterns: ['mean median mode', 'average', 'statistics', 'maths average', 'madhyak'],
    response: "**Statistics: Mean, Median, Mode** 📊\n\n**Mean (Average):**\nSum of all values ÷ Number of values\nExample: 2,4,6,8 → (2+4+6+8)/4 = 5\n\n**Median (Middle value):**\nArrange in order, pick middle.\nExample: 3,5,7,9,11 → median = 7\n\n**Mode (Most frequent):**\nExample: 2,3,3,5,7 → mode = 3",
    responseHi: "**सांख्यिकी: माध्य, माध्यिका, बहुलक** 📊\n\n**माध्य (औसत):**\nसभी मानों का योग ÷ मानों की संख्या\nउदाहरण: 2,4,6,8 → (2+4+6+8)/4 = 5\n\n**माध्यिका (बीच का मान):**\nक्रम में रखें, बीच वाला लें\n\n**बहुलक (सबसे बार आने वाला):**\n2,3,3,5,7 → बहुलक = 3",
    responsePa: "**ਅੰਕੜਾ ਸ਼ਾਸਤਰ: ਮੱਧ, ਮੱਧਿਕਾ, ਬਹੁਲਕ** 📊\n\n**ਮੱਧ (ਔਸਤ):**\nਸਾਰੇ ਮੁੱਲਾਂ ਦਾ ਜੋੜ ÷ ਮੁੱਲਾਂ ਦੀ ਗਿਣਤੀ\n\n**ਮੱਧਿਕਾ (ਵਿਚਕਾਰਲਾ ਮੁੱਲ):**\nਕ੍ਰਮ ਵਿੱਚ ਰੱਖੋ, ਵਿਚਕਾਰਲਾ ਲਓ\n\n**ਬਹੁਲਕ (ਸਭ ਤੋਂ ਵੱਧ ਆਉਣ ਵਾਲਾ):**\n2,3,3,5,7 → ਬਹੁਲਕ = 3",
    subject: 'mathematics' },
  { patterns: ['square root', 'cube root', 'sqrt', 'vargmool', 'ghanmool'],
    response: "**Square & Cube Roots** √\n\n**Square Root (√):**\n√144 = 12 (because 12×12 = 144)\n√25 = 5, √100 = 10, √1 = 1\n\n**Perfect Squares:** 1, 4, 9, 16, 25, 36, 49, 64, 81, 100\n\n**Cube Root (∛):**\n∛27 = 3 (because 3×3×3 = 27)\n∛64 = 4, ∛125 = 5",
    responseHi: "**वर्गमूल और घनमूल** √\n\n**वर्गमूल (√):**\n√144 = 12 (क्योंकि 12×12 = 144)\n√25 = 5, √100 = 10\n\n**पूर्ण वर्ग:** 1, 4, 9, 16, 25, 36, 49, 64, 81, 100\n\n**घनमूल (∛):**\n∛27 = 3 (क्योंकि 3×3×3 = 27)",
    responsePa: "**ਵਰਗਮੂਲ ਅਤੇ ਘਨਮੂਲ** √\n\n**ਵਰਗਮੂਲ (√):**\n√144 = 12 (ਕਿਉਂਕਿ 12×12 = 144)\n√25 = 5, √100 = 10\n\n**ਪੂਰਨ ਵਰਗ:** 1, 4, 9, 16, 25, 36, 49\n\n**ਘਨਮੂਲ (∛):**\n∛27 = 3 (ਕਿਉਂਕਿ 3×3×3 = 27)",
    subject: 'mathematics' },

  // MATHEMATICS - Geometry
  { patterns: ['area of triangle', 'triangle area', 'triangle formula', 'area triangle'],
    response: "**Area of a Triangle** 🔺\n\n**Formula:** Area = ½ × base × height\n\n**Example:**\nbase = 10 cm, height = 6 cm\nArea = ½ × 10 × 6 = 30 cm²\n\n**Other formulas:**\n- Equilateral triangle: (√3/4) × side²\n- Heron's formula: √[s(s-a)(s-b)(s-c)]\n  where s = (a+b+c)/2",
    responseHi: "**त्रिभुज का क्षेत्रफल** 🔺\n\n**सूत्र:** क्षेत्रफल = ½ × आधार × ऊँचाई\n\n**उदाहरण:**\nआधार = 10 सेमी, ऊँचाई = 6 सेमी\nक्षेत्रफल = ½ × 10 × 6 = 30 सेमी²",
    responsePa: "**ਤਿਕੋਣ ਦਾ ਖੇਤਰਫਲ** 🔺\n\n**ਸੂਤਰ:** ਖੇਤਰਫਲ = ½ × ਅਧਾਰ × ਉਚਾਈ\n\n**ਉਦਾਹਰਨ:**\nਅਧਾਰ = 10 ਸੈਮੀ, ਉਚਾਈ = 6 ਸੈਮੀ\nਖੇਤਰਫਲ = ½ × 10 × 6 = 30 ਸੈਮੀ²",
    subject: 'mathematics' },
  { patterns: ['volume', 'aayatan', 'volume of cube', 'volume of cylinder', 'volume of sphere'],
    response: "**3D Volume Formulas** 📦\n\n**Cube:** V = a³\n**Cuboid:** V = l × b × h\n**Cylinder:** V = πr²h\n**Sphere:** V = (4/3)πr³\n**Cone:** V = (1/3)πr²h\n**Cone:** V = (1/3)πr²h\n\n**Example:**\nSphere with r = 3:\nV = (4/3) × π × 27 = 36π ≈ 113.1 cm³",
    responseHi: "**आयतन के सूत्र** 📦\n\n**घन:** V = a³\n**घनाभ:** V = ल × च × ऊ\n**बेलन:** V = πr²h\n**गोला:** V = (4/3)πr³\n**शंकु:** V = (1/3)πr²h\n\n**उदाहरण:**\nगोला r = 3:\nV = (4/3) × π × 27 ≈ 113.1 सेमी³",
    responsePa: "**ਆਯਤਨ ਦੇ ਸੂਤਰ** 📦\n\n**ਘਨ:** V = a³\n**ਘਨਾਭ:** V = ਲ × ਚ × ਊ\n**ਬੇਲਨ:** V = πr²h\n**ਗੋਲਾ:** V = (4/3)πr³\n**ਸ਼ੰਕੁ:** V = (1/3)πr²h",
    subject: 'mathematics' },

  // SCIENCE
  { patterns: ['photosynthesis', 'prakashiyan', 'how do plants make food', 'plant food'],
    response: "**Photosynthesis** 🌱\n\nPlants make food using sunlight!\n\n**Equation:**\n6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂\n\n**Steps:**\n1. 🍃 Chlorophyll absorbs sunlight\n2. 💧 Water from roots + CO₂ from air\n3. 🍬 Glucose (food) is produced\n4. 🫁 Oxygen released (what we breathe!)\n\n**Where:** Chloroplasts in leaf cells\n**Why it matters:** Produces all food + oxygen on Earth!",
    responseHi: "**प्रकाश संश्लेषण** 🌱\n\nपौधे सूर्य के प्रकाश से भोजन बनाते हैं!\n\n**समीकरण:**\n6CO₂ + 6H₂O + सूर्य प्रकाश → C₆H₁₂O₆ + 6O₂\n\n**चरण:**\n1. 🍃 क्लोरोफिल सूर्य प्रकाश सोखता है\n2. 💧 जड़ों से पानी + हवा से CO₂\n3. 🍬 ग्लूकोज़ बनता है\n4. 🫁 ऑक्सीजन छोड़ी जाती है",
    responsePa: "**ਪ੍ਰਕਾਸ਼ ਸੰਸ਼ਲੇਸ਼ਣ** 🌱\n\nਬੂਟੇ ਸੂਰਜ ਦੀ ਰੌਸ਼ਨੀ ਨਾਲ ਭੋਜਨ ਬਣਾਉਂਦੇ ਹਨ!\n\n**ਸਮੀਕਰਨ:**\n6CO₂ + 6H₂O + ਸੂਰਜ → C₆H₁₂O₆ + 6O₂\n\n**ਕਦਮ:**\n1. 🍃 ਕਲੋਰੋਫਿਲ ਰੌਸ਼ਨੀ ਸੋਖਦਾ ਹੈ\n2. 💧 ਜੜ੍ਹਾਂ ਤੋਂ ਪਾਣੀ + ਹਵਾ ਤੋਂ CO₂\n3. 🍬 ਗਲੂਕੋਜ਼ ਬਣਦਾ ਹੈ",
    subject: 'science' },
  { patterns: ['cell', 'cell kya hai', 'koshika', 'sel', 'what is cell', 'types of cell'],
    response: "**Cell — Unit of Life** 🔬\n\nThe cell is the smallest unit of life!\n\n**Types:**\n| Feature | Prokaryotic | Eukaryotic |\n|---------|------------|------------|\n| Nucleus | No | Yes |\n| Size | Small (1-10μm) | Large (10-100μm) |\n| Example | Bacteria | Plants, Animals |\n\n**Organelles:**\n- 🧬 Nucleus: Controls cell activities\n- ⚡ Mitochondria: Powerhouse (ATP)\n- 🔧 Ribosome: Makes proteins\n- 🫧 Vacuole: Storage\n\n**Plant vs Animal:**\n- Plant: Cell wall ✓, Chloroplast ✓, Large vacuole\n- Animal: No cell wall, No chloroplast, Small vacuole",
    responseHi: "**कोशिका — जीवन की इकाई** 🔬\n\nकोशिका जीवन की सबसे छोटी इकाई है!\n\n**प्रकार:**\n| विशेषता | प्रोकैरियोटिक | यूकैरियोटिक |\n|---------|------------|------------|\n| नाभिक | नहीं | हाँ |\n| आकार | छोटा | बड़ा |\n| उदाहरण | बैक्टीरिया | पौधे, जानवर |\n\n**अंगांश:**\n- 🧬 नाभिक: कोशिका गतिविधियाँ नियंत्रित\n- ⚡ माइटोकॉन्ड्रिया: ऊर्जा केंद्र\n- 🔧 राइबोसोम: प्रोटीन बनाता है",
    responsePa: "**ਸੈੱਲ — ਜੀਵਨ ਦੀ ਇਕਾਈ** 🔬\n\nਸੈੱਲ ਜੀਵਨ ਦੀ ਸਭ ਤੋਂ ਛੋਟੀ ਇਕਾਈ ਹੈ!\n\n**ਕਿਸਮਾਂ:**\n- ਪ੍ਰੋਕੈਰੀਓਟਿਕ: ਨਾਭਿਕ ਨਹੀਂ (ਬੈਕਟੀਰੀਆ)\n- ਯੂਕੈਰੀਓਟਿਕ: ਨਾਭਿਕ ਹੈ (ਬੂਟੇ, ਜਾਨਵਰ)\n\n**ਅੰਗਾਂਸ਼:**\n- 🧬 ਨਾਭਿਕ: ਸੈੱਲ ਗਤੀਵਿਧੀਆਂ ਕੰਟਰੋਲ\n- ⚡ ਮਾਈਟੋਕੌਂਡ੍ਰੀਆ: ਊਰਜਾ ਕੇਂਦਰ",
    subject: 'science' },
  { patterns: ['newton', 'newton law', 'newton first law', 'inertia', 'gati ke niyam', 'laws of motion'],
    response: "**Newton's Laws of Motion** 🍎\n\n**1st Law (Inertia):**\nAn object stays at rest or in motion unless a force acts on it.\n👉 A ball on the ground won't move until you kick it!\n\n**2nd Law:**\n**F = ma** (Force = mass × acceleration)\n👉 Heavier objects need more force to accelerate.\n\n**3rd Law:**\nEvery action has an equal and opposite reaction.\n👉 When you jump, Earth pushes you up!\n\n**Remember:** FRICTION is why stopped objects stay stopped!",
    responseHi: "**न्यूटन के गति के नियम** 🍎\n\n**पहला नियम (जड़ता):**\nवस्तु विश्राम या गति में रहती है जब तक बल न लगे।\n👉 ज़मीन पर गेंद तब तक नहीं हिलेगी जब तक आप किक न मारें!\n\n**दूसरा नियम:**\n**F = ma** (बल = द्रव्यमान × त्वरण)\n\n**तीसरा नियम:**\nहर क्रिया की समान और विपरीत प्रतिक्रिया होती है।",
    responsePa: "**ਨਿਊਟਨ ਦੇ ਗਤੀ ਦੇ ਨਿਯਮ** 🍎\n\n**ਪਹਿਲਾ ਨਿਯਮ (ਜੜਤਾ):**\nਵਸਤੂ ਆਰਾਮ ਜਾਂ ਗਤੀ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ ਜਦੋਂ ਤੱਕ ਬਲ ਨਾ ਲੱਗੇ।\n\n**ਦੂਜਾ ਨਿਯम:**\n**F = ma** (ਬਲ = ਦ੍ਰੈਵਿਕਤਾ × ਤੇਜ਼ੀ)\n\n**ਤੀਜਾ ਨਿਯਮ:**\nਹਰ ਕਿਰਿਆ ਦੀ ਸਮਾਨ ਅਤੇ ਉਲਟ ਪ੍ਰਤੀਕ੍ਰਿਆ ਹੁੰਦੀ ਹੈ।",
    subject: 'science' },
  { patterns: ['periodic table', 'elements', 'element', 'elements list', 'dhata', ' metals nonmetals'],
    response: "**Periodic Table Basics** ⚗️\n\n118 elements organized by atomic number!\n\n**3 Main Groups:**\n- 🔵 Metals (left): Fe, Cu, Al, Na, K, Au\n- 🟡 Non-metals (right): O, N, C, S, H, Cl\n- 🟢 Metalloids: Si, Ge, As\n\n**Key elements to know:**\n- H (1) — Hydrogen, most abundant\n- C (6) — Carbon, basis of life\n- O (8) — Oxygen, we breathe it!\n- Fe (26) — Iron, blood needs it\n- Au (79) — Gold, precious metal\n\n**Periods** = rows (1-7)\n**Groups** = columns (1-18)",
    responseHi: "**आवर्त सारणी** ⚗️\n\nपरमाणु संख्या के अनुसार 118 तत्व!\n\n**3 मुख्य समूह:**\n- 🔵 धातुएं (बाएं): Fe, Cu, Al, Na\n- 🟡 अधातुएं (दाएं): O, N, C, S, H\n- 🟢 उपधातुएं: Si, Ge\n\n**महत्वपूर्ण तत्व:**\n- H (1) — हाइड्रोजन\n- C (6) — कार्बन, जीवन का आधार\n- O (8) — ऑक्सीजन, सांस लेते हैं\n- Fe (26) — लोहा, खून को चाहिए",
    responsePa: "**ਆਵਰਤ ਸਾਰਣੀ** ⚗️\n\nਪਰਮਾਣੂ ਸੰਖਿਆ ਅਨੁਸਾਰ 118 ਤੱਤ!\n\n**3 ਮੁੱਖ ਸਮੂਹ:**\n- 🔵 ਧਾਤਾਂ (ਖੱਬੇ): Fe, Cu, Al, Na\n- 🟡 ਅਧਾਤਾਂ (ਸੱਜੇ): O, N, C, S, H\n- 🟢 ਉਪਧਾਤਾਂ: Si, Ge\n\n**ਮਹੱਤਵਪੂਰਨ ਤੱਤ:**\n- H — ਹਾਈਡ੍ਰੋਜਨ\n- C — ਕਾਰਬਨ, ਜੀਵਨ ਦਾ ਅਧਾਰ\n- O — ਑ਕਸੀਜਨ, ਸਾਹ ਲੈਂਦੇ ਹਾਂ",
    subject: 'science' },
  { patterns: ['gravity', 'gravitational', 'gurutvakarshan', 'why do things fall'],
    response: "**Gravity** 🌍\n\n**What is it?**\nThe force that pulls objects toward each other!\n\n**Key facts:**\n- Earth's gravity: 9.8 m/s² (g)\n- **F = GMm/r²** (Newton's law)\n- Moon's gravity = 1/6 of Earth's\n- On Jupiter = 2.5× Earth's\n\n**Why we don't float:**\nGravity pulls us toward Earth's center!\n\n**Fun fact:** All objects fall at the same speed in vacuum (no air resistance)! Galileo proved this!",
    responseHi: "**गुरुत्वाकर्षण** 🌍\n\n**यह क्या है?**\nवह बल जो वस्तुओं को एक-दूसरे की ओर खींचता है!\n\n**मुख्य तथ्य:**\n- पृथ्वी का गुरुत्व: 9.8 m/s²\n- चंद्रमा का गुरुत्व = पृथ्वी का 1/6\n- बृहस्पति पर = पृथ्वी का 2.5 गुना\n\n**मज़ेदार तथ्य:**\nवैक्यूम में सभी वस्तुएं एक ही गति से गिरती हैं!",
    responsePa: "**ਗੁਰੂਤਾਕਰਸ਼ਣ** 🌍\n\n**ਇਹ ਕੀ ਹੈ?**\nਉਹ ਬਲ ਜੋ ਵਸਤੂਆਂ ਨੂੰ ਇੱਕ-ਦੂਜੇ ਵੱਲ ਖਿੱਚਦਾ ਹੈ!\n\n**ਮੁੱਖ ਤੱਥ:**\n- ਧਰਤੀ ਦਾ ਗੁਰੂਤਾਕਰਸ਼ਣ: 9.8 m/s²\n- ਚੰਦਰਮਾ ਦਾ = ਧਰਤੀ ਦਾ 1/6\n- ਬ੍ਰਹਸਪਤੀ ਤੇ = ਧਰਤੀ ਦਾ 2.5 ਗੁਣਾ",
    subject: 'science' },
  { patterns: ['electricity', 'electric current', 'voltage', 'resistance', 'vidyut'],
    response: "**Electricity Basics** ⚡\n\n**Key terms:**\n- **Current (I):** Flow of electrons (Amperes)\n- **Voltage (V):** Push that moves electrons (Volts)\n- **Resistance (R):** Opposition to flow (Ohms)\n\n**Ohm's Law:** V = I × R\n\n**Circuit types:**\n- Series: One path → current same everywhere\n- Parallel: Multiple paths → voltage same\n\n**Safety:**\n- Water + Electricity = DANGEROUS! ⚠️\n- Never touch switches with wet hands",
    responseHi: "**बिजली की बुनियादी बातें** ⚡\n\n**महत्वपूर्ण शब्द:**\n- **धारा (I):** इलेक्ट्रॉनों का प्रवाह (अम्पियर)\n- **वोल्टता (V):** इलेक्ट्रॉनों को धक्का (वोल्ट)\n- **प्रतिरोध (R):** प्रवाह में बाधा (ओम)\n\n**ओम का नियम:** V = I × R\n\n**⚠️ सावधानी:**\nपानी + बिजली = खतरनाक!",
    responsePa: "**ਬਿਜਲੀ ਦੀਆਂ ਮੂਲ ਗੱਲਾਂ** ⚡\n\n**ਮਹੱਤਵਪੂਰਨ ਸ਼ਬਦ:**\n- **ਧਾਰਾ (I):** ਇਲੈਕਟ੍ਰਾਨਾਂ ਦਾ ਪ੍ਰਵਾਹ (ਐਂਪੀਅਰ)\n- **ਵੋਲਟੇਜ (V):** ਇਲੈਕਟ੍ਰਾਨਾਂ ਨੂੰ ਧੱਕਾ (ਵੋਲਟ)\n- **ਰੋਕ (R):** ਪ੍ਰਵਾਹ ਵਿੱਚ ਰੁਕਾਵਟ (ਓਮ)\n\n**ਓਮ ਦਾ ਨਿਯਮ:** V = I × R\n\n**⚠️ ਸਾਵਧਾਨ:**\nਪਾਣੀ + ਬਿਜਲੀ = ਖ਼ਤਰਨਾਕ!",
    subject: 'science' },
  { patterns: ['solar system', 'planets', 'saur mandal', 'graha', 'how many planets'],
    response: "**Our Solar System** 🪐\n\n**8 Planets from the Sun:**\n1. ☿ Mercury (बुध) — smallest, no atmosphere\n2. ♀ Venus (शुक्र) — hottest! (462°C)\n3. 🌍 Earth (पृथ्वी) — our home! 🏠\n4. ♂ Mars (मंगल) — the Red Planet\n5. ♃ Jupiter (बृहस्पति) — LARGEST\n6. ♄ Saturn (शनि) — beautiful rings! 💍\n7. ♅ Uranus (अरुण) — tilts sideways\n8. ♆ Neptune (वरुण) — farthest, coldest\n\n**Dwarf planet:** Pluto 💜\n**Star:** Sun ☀️ (99.86% of system mass!)\n**Earth's moon:** Luna 🌙",
    responseHi: "**हमारा सौर मंडल** 🪐\n\n**सूर्य से 8 ग्रह:**\n1. ☿ बुध — सबसे छोटा\n2. ♀ शुक्र — सबसे गर्म! (462°C)\n3. 🌍 पृथ्वी — हमारा घर! 🏠\n4. ♂ मंगल — लाल ग्रह\n5. ♃ बृहस्पति — सबसे बड़ा\n6. ♄ शनि — सुंदर वलय! 💍\n7. ♅ अरुण\n8. ♆ वरुण\n\n**तारा:** सूर्य ☀️\n**पृथ्वी का चंद्रमा:** चाँद 🌙",
    responsePa: "**ਸਾਡਾ ਸੂਰਜੀ ਮੰਡਲ** 🪐\n\n**ਸੂਰਜ ਤੋਂ 8 ਗ੍ਰਹ:**\n1. ☿ ਬੁੱਧ — ਸਭ ਤੋਂ ਛੋਟਾ\n2. ♀ ਸ਼ੁੱਕਰ — ਸਭ ਤੋਂ ਗਰਮ! (462°C)\n3. 🌍 ਧਰਤੀ — ਸਾਡਾ ਘਰ! 🏠\n4. ♂ ਮੰਗਲ — ਲਾਲ ਗ੍ਰਹ\n5. ♃ ਬ੍ਰਹਸਪਤੀ — ਸਭ ਤੋਂ ਵੱਡਾ\n6. ♄ ਸ਼ਨੀ — ਸੁੰਦਰ ਵਲਿਆਂ!\n7. ♅ ਅਰੁਣ\n8. ♆ ਵਰੁਣ\n\n**ਤਾਰਾ:** ਸੂਰਜ ☀️",
    subject: 'science' },
  { patterns: ['human body', 'body parts', 'organs', 'organ system', 'shareer'],
    response: "**Human Body Systems** 🧬\n\n**Major systems:**\n- ❤️ **Circulatory:** Heart + blood + vessels\n- 🫁 **Respiratory:** Lungs + airways\n- 🧠 **Nervous:** Brain + nerves + spinal cord\n- 🍽️ **Digestive:** Mouth → stomach → intestines\n- 💪 **Skeletal:** 206 bones!\n- 🏃 **Muscular:** 600+ muscles\n\n**Fun facts:**\n- Heart beats 100,000 times/day\n- Brain has 86 billion neurons\n- Blood vessels = 100,000 km (2.5× around Earth!)\n- Stomach acid can dissolve metal!",
    responseHi: "**मानव शरीर प्रणालियाँ** 🧬\n\n**प्रमुख प्रणालियाँ:**\n- ❤️ **परिसंचरण:** हृदय + रक्त + रक्तवाहिकाएं\n- 🫁 **श्वसन:** फेफड़े + श्वासनाल\n- 🧠 **स्नायविक:** मस्तिष्क + नसें + रीढ़\n- 🍽️ **पाचन:** मुँह → पेट → आंत\n- 💪 **अस्थि प्रणाली:** 206 हड्डियाँ!\n\n**मज़ेदार तथ्य:**\n- दिल दिन में 1,00,000 बार धड़कता है\n- मस्तिष्क में 86 अरब न्यूरॉन\n- रक्तवाहिकाएं 1,00,000 किमी लंबी!",
    responsePa: "**ਮਨੁੱਖੀ ਸਰੀਰ ਪ੍ਰਣਾਲੀਆਂ** 🧬\n\n**ਮੁੱਖ ਪ੍ਰਣਾਲੀਆਂ:**\n- ❤️ **ਪਰਿਸੰਚਰਨ:** ਦਿਲ + ਖੂਨ + ਨਸਾਂ\n- 🫁 **ਸਾਹ ਦੀ ਪ੍ਰਣਾਲੀ:** ਫੇਫੜੇ\n- 🧠 **ਸਨੈਵਿਕ:** ਦਿਮਾਗ + ਨਸਾਂ\n- 🍽️ **ਪਾਚਨ:** ਮੂੰਹ → ਪੇਟ → ਅੰਦਾ\n- 💪 **ਹੱਡੀ ਪ੍ਰਣਾਲੀ:** 206 ਹੱਡੀਆਂ!\n\n**ਮਜ਼ੇਦਾਰ ਤੱਥ:**\n- ਦਿਲ ਦਿਨ ਵਿੱਚ 1,00,000 ਵਾਰ ਧੜਕਦਾ ਹੈ",
    subject: 'science' },
  { patterns: ['force', 'friction', 'bal', 'types of force', 'what is force'],
    response: "**Forces** 💪\n\n**What is force?**\nA push or pull that changes motion!\n\n**Types of forces:**\n- 🌍 **Gravitational:** Pulls objects down\n- 🤏 **Friction:** Opposes motion (matches + box)\n- 🧲 **Magnetic:** Attracts/repels metals\n- ⚡ **Electrostatic:** Between charged objects\n- 🌀 **Normal:** Surface pushing up\n- 💨 **Air resistance:** Slows things in air\n\n**Key concept:** Net force = sum of all forces\n- If balanced → no movement change\n- If unbalanced → object accelerates!",
    responseHi: "**बल** 💪\n\n**बल क्या है?**\nगति बदलने वाला धक्का या खींच!\n\n**बलों के प्रकार:**\n- 🌍 **गुरुत्वाकर्षण बल:** नीचे खींचता है\n- 🤏 **घर्षण बल:** गति का विरोध\n- 🧲 **चुंबकीय बल:** धातुओं को आकर्षित\n- ⚡ **विद्युत आवेशित बल**",
    responsePa: "**ਬਲ** 💪\n\n**ਬਲ ਕੀ ਹੈ?**\nਗਤੀ ਬਦਲਣ ਵਾਲਾ ਧੱਕਾ ਜਾਂ ਖਿੱਚ!\n\n**ਬਲਾਂ ਦੀਆਂ ਕਿਸਮਾਂ:**\n- 🌍 **ਗੁਰੂਤਾਕਰਸ਼ਣ ਬਲ:** ਹੇਠਾਂ ਖਿੱਚਦਾ ਹੈ\n- 🤏 **ਘਰਸ਼ਣ ਬਲ:** ਗਤੀ ਦਾ ਵਿਰੋਧ\n- 🧲 **ਚੁੰਬਕੀ ਬਲ:** ਧਾਤਾਂ ਨੂੰ ਆਕਰਸ਼ਿਤ",
    subject: 'science' },

  // ENGLISH
  { patterns: ['tenses', 'kaal', 'what are tenses', 'verb tense', 'kriya kaal', 'english tenses'],
    response: "**English Tenses** 📝\n\n**12 Tenses in 3 times:**\n\n| Time | Simple | Continuous | Perfect |\n|------|--------|------------|----------|\n| Present | I eat | I am eating | I have eaten |\n| Past | I ate | I was eating | I had eaten |\n| Future | I will eat | I will be eating | I will have eaten |\n\n**When to use:**\n- Simple: Habitual/regular actions\n- Continuous: Happening right now\n- Perfect: Completed with result\n\n**Example:**\n- I study every day (simple present)\n- I am studying now (present continuous)\n- I have studied chapter 3 (present perfect)",
    responseHi: "**अंग्रेज़ी के काल** 📝\n\n**3 समय में 12 काल:**\n\n| समय | सामान्य | अपूर्ण | पूर्ण |\n|------|--------|------------|----------|\n| वर्तमान | I eat | I am eating | I have eaten |\n| भूत | I ate | I was eating | I had eaten |\n| भविष्य | I will eat | I will be eating | I will have eaten |\n\n**कब प्रयोग करें:**\n- सामान्य: रोज़ का काम\n- अपूर्ण: अभी हो रहा है\n- पूर्ण: हो चुका है",
    responsePa: "**ਅੰਗਰੇਜ਼ੀ ਦੇ ਕਾਲ** 📝\n\n**3 ਸਮਾਂਵਾਂ ਵਿੱਚ 12 ਕਾਲ:**\n\n| ਸਮਾਂ | ਸਾਧਾਰਣ | ਅਪੂਰਨ | ਪੂਰਨ |\n|------|--------|------------|----------|\n| ਵਰਤਮਾਨ | I eat | I am eating | I have eaten |\n| ਭੂਤ | I ate | I was eating | I had eaten |\n| ਭਵਿੱਖ | I will eat | I will be eating | I will have eaten |",
    subject: 'english' },
  { patterns: ['parts of speech', 'noun', 'verb', 'adjective', 'adverb', 'pronoun', 'preposition', 'shabd bhed'],
    response: "**Parts of Speech** 📖\n\n**8 Types:**\n\n1. **Noun** — Name of person/place/thing\n   → Ram, school, happiness\n2. **Pronoun** — Replaces a noun\n   → he, she, they, it\n3. **Verb** — Action word\n   → run, eat, think, is\n4. **Adjective** — Describes noun\n   → beautiful, tall, red\n5. **Adverb** — Describes verb\n   → quickly, slowly, very\n6. **Preposition** — Shows position\n   → in, on, under, between\n7. **Conjunction** — Joins words\n   → and, but, or, because\n8. **Interjection** — Exclamation\n   → Wow! Oh! Hurrah!",
    responseHi: "**शब्द भेद** 📖\n\n**8 प्रकार:**\n\n1. **संज्ञा** — व्यक्ति/स्थान/वस्तु का नाम\n   → राम, स्कूल, खुशी\n2. **सर्वनाम** — संज्ञा की जगह\n   → वह, यह, वे, यह\n3. **क्रिया** — कार्य वाचक\n   → भागना, खाना, सोचना\n4. **विशेषण** — संज्ञा का वर्णन\n   → सुंदर, लंबा, लाल\n5. **क्रिया विशेषण** — क्रिया का वर्णन\n   → जल्दी से, धीरे से\n6. **संबंधबोधक** — स्थिति दर्शाता है\n   → में, पर, के नीचे\n7. **समुच्चय बोधक** — जोड़ता है\n   → और, लेकिन, या\n8. **विस्मयादिबोधक** — आश्चर्य\n   → वाह! अरे!",
    responsePa: "**ਸ਼ਬਦ ਭੇਦ** 📖\n\n**8 ਕਿਸਮਾਂ:**\n\n1. **ਸੰਜਞਾ** — ਵਿਅਕਤੀ/ਥਾਂ/ਚੀਜ਼ ਦਾ ਨਾਮ\n2. **ਸਰਵਨਾਮ** — ਸੰਜਞਾ ਦੀ ਥਾਂ\n3. **ਕਿਰਿਆ** — ਕੰਮ ਵਾਲਾ ਸ਼ਬਦ\n4. **ਵਿਸ਼ੇਸ਼ਣ** — ਸੰਜਞਾ ਦਾ ਵਰਣਨ\n5. **ਕਿਰਿਆ ਵਿਸ਼ੇਸ਼ਣ** — ਕਿਰਿਆ ਦਾ ਵਰਣਨ\n6. **ਸੰਬੰਧਬੋਧਕ** — ਸਥਿਤੀ ਦਰਸਾਉਂਦਾ ਹੈ\n7. **ਸਮੁੱਚਯ ਬੋਧਕ** — ਜੋੜਦਾ ਹੈ\n8. **ਵਿਸਮਿਆਦਿਬੋਧਕ** — ਆਸ਼ਚਰਿਆ",
    subject: 'english' },
  { patterns: ['active passive', 'active voice', 'passive voice', 'sakarmak', 'akarmak'],
    response: "**Active & Passive Voice** ✍️\n\n**Active:** Subject does the action\n→ Ravi **writes** a letter.\n\n**Passive:** Action is done TO the subject\n→ A letter **is written** by Ravi.\n\n**Formula:**\n- Active: S + V + O\n- Passive: O + to be + V3 + by + S\n\n**Tense changes:**\n| Active | Passive |\n|--------|----------|\n| He writes | A letter is written |\n| She ate | Food was eaten |\n| They will make | It will be made |\n| I have done | It has been done |",
    responseHi: "**कर्तृवाच्य और कर्मवाच्य** ✍️\n\n**कर्तृवाच्य (Active):** कर्ता कार्य करता है\n→ राम **पत्र लिखता** है।\n\n**कर्मवाच्य (Passive):** कर्ता पर कार्य होता है\n→ पत्र राम **द्वारा लिखा जाता** है।\n\n**सूत्र:**\n- Active: S + V + O\n- Passive: O + to be + V3 + by + S",
    responsePa: "**ਕਰਤ੍ਰਵਾਚਕ ਅਤੇ ਕਰਮਵਾਚਕ** ✍️\n\n**ਕਰਤ੍ਰਵਾਚਕ (Active):** ਕਰਤਾ ਕੰਮ ਕਰਦਾ ਹੈ\n→ ਰਾਮ **ਪੱਤਰ ਲਿਖਦਾ** ਹੈ।\n\n**ਕਰਮਵਾਚਕ (Passive):** ਕਰਤਾ ਤੇ ਕੰਮ ਹੁੰਦਾ ਹੈ\n→ ਪੱਤਰ ਰਾਮ **ਦੁਆਰਾ ਲਿਖਿਆ ਜਾਂਦਾ** ਹੈ।",
    subject: 'english' },

  // HINDI
  { patterns: ['muahavare', 'muhavare', 'kahavate', 'idiom hindi', 'hindi idioms'],
    response: "**हिंदी मुहावरे** 📚\n\n**Common idioms:**\n\n1. **मुंह में घी-शक्कर** = बहुत खुश होना\n2. **आँखें खोल देना** = सबक सिखाना\n3. **नाक में दम करना** = परेशान करना\n4. **हाथ-पाँव फूल जाना** = घबरा जाना\n5. **दिल जीत लेना** = प्रशंसा पाना\n6. **आसमान सिर पर उठाना** = बहुत गुस्सा करना\n7. **दाल में कुछ काला होना** = कुछ गड़बड़ होना\n8. **घर की मुर्गी दाल बराबर** = अपनी कीमत बाहर पता चलना",
    responseHi: "**हिंदी मुहावरे** 📚\n\n**आम मुहावरे:**\n\n1. **मुंह में घी-शक्कर** = बहुत खुश होना\n2. **आँखें खोल देना** = सबक सिखाना\n3. **नाक में दम करना** = परेशान करना\n4. **हाथ-पाँव फूल जाना** = घबरा जाना\n5. **दिल जीत लेना** = प्रशंसा पाना\n6. **आसमान सिर पर उठाना** = बहुत गुस्सा करना\n7. **दाल में कुछ काला** = कुछ गड़बड़\n8. **घर की मुर्गी दाल बराबर** = अपनी कीमत बाहर पता चलना",
    responsePa: "**ਹਿੰਦੀ ਮੁਹਾਵਰੇ** 📚\n\n**ਆਮ ਮੁਹਾਵਰੇ:**\n\n1. **ਮੂੰਹ ਵਿੱਚ ਘੀ-ਸ਼ੱਕਰ** = ਬਹੁਤ ਖੁਸ਼ ਹੋਣਾ\n2. **ਅੱਖਾਂ ਖੋਲ੍ਹ ਦੇਣਾ** = ਸਬਕ ਸਿਖਾਉਣਾ\n3. **ਨੱਕ ਵਿੱਚ ਦਮ ਕਰਨਾ** = ਪਰੇਸ਼ਾਨ ਕਰਨਾ\n4. **ਹੱਥ-ਪੈਰ ਫੁੱਲ ਜਾਣਾ** = ਘਬਰਾ ਜਾਣਾ\n5. **ਦਿਲ ਜਿੱਤ ਲੈਣਾ** = ਪ੍ਰਸ਼ੰਸਾ ਪਾਉਣਾ",
    subject: 'hindi' },
  { patterns: ['sangya', 'sarvanam', 'visheshan', 'kriya', 'hindi grammar', 'hindi vyakaran', 'ling', 'vachan'],
    response: "**हिंदी व्याकरण** 📝\n\n**संज्ञा (Noun):** व्यक्ति/वस्तु/भाव का नाम\n→ लड़का, किताब, प्यार\n\n**सर्वनाम (Pronoun):** संज्ञा की जगह\n→ मैं, तुम, वह, यह, हम\n\n**विशेषण (Adjective):** संज्ञा का वर्णन\n→ लंबा, सुंदर, अच्छा\n\n**क्रिया (Verb):** कार्य\n→ जाना, खाना, पढ़ना, करना\n\n**लिंग:**\n- पुल्लिंग: लड़का, पेड़\n- स्त्रीलिंग: लड़की, पेड़\n- उभयलिंग: सांप, मोर\n\n**वचन:**\n- एकवचन: लड़का, किताब\n- बहुवचन: लड़के, किताबें",
    responseHi: "**हिंदी व्याकरण** 📝\n\n**संज्ञा:** व्यक्ति/वस्तु/भाव का नाम\n→ लड़का, किताब, प्यार\n\n**सर्वनाम:** संज्ञा की जगह\n→ मैं, तुम, वह, यह, हम\n\n**विशेषण:** संज्ञा का वर्णन\n→ लंबा, सुंदर, अच्छा\n\n**क्रिया:** कार्य\n→ जाना, खाना, पढ़ना\n\n**लिंग:**\n- पुल्लिंग: लड़का\n- स्त्रीलिंग: लड़की\n- उभयलिंग: सांप\n\n**वचन:**\n- एकवचन: लड़का\n- बहुवचन: लड़के",
    responsePa: "**ਹਿੰਦੀ ਵਿਆਕਰਣ** 📝\n\n**ਸੰਜਞਾ:** ਵਿਅਕਤੀ/ਵਸਤੂ/ਭਾਵ ਦਾ ਨਾਮ\n→ ਲੜਕਾ, ਕਿਤਾਬ, ਪਿਆਰ\n\n**ਸਰਵਨਾਮ:** ਸੰਜਞਾ ਦੀ ਥਾਂ\n→ ਮੈਂ, ਤੁਸੀਂ, ਉਹ, ਇਹ\n\n**ਵਿਸ਼ੇਸ਼ਣ:** ਸੰਜਞਾ ਦਾ ਵਰਣਨ\n→ ਲੰਬਾ, ਸੁੰਦਰ, ਚੰਗਾ\n\n**ਕਿਰਿਆ:** ਕੰਮ\n→ ਜਾਣਾ, ਖਾਣਾ, ਪੜ੍ਹਨਾ\n\n**ਲਿੰਗ:**\n- ਪੁੱਲਿੰਗ: ਲੜਕਾ\n- ਸਤ੍ਰੀਲਿੰਗ: ਲੜਕੀ\n\n**ਵਚਨ:**\n- ਏਕਵਚਨ: ਲੜਕਾ\n- ਬਹੁਵਚਨ: ਲੜਕੇ",
    subject: 'hindi' },

  // SOCIAL STUDIES
  { patterns: ['states of india', 'indian states', 'rajya', 'states and capitals', 'bharat ke rajya'],
    response: "**Indian States & Capitals** 🇮🇳\n\n**Major states:**\n| State | Capital |\n|-------|----------|\n| Andhra Pradesh | Amaravati |\n| Bihar | Patna |\n| Delhi | New Delhi |\n| Gujarat | Gandhinagar |\n| Karnataka | Bengaluru |\n| Kerala | Thiruvananthapuram |\n| Maharashtra | Mumbai |\n| Punjab | Chandigarh |\n| Rajasthan | Jaipur |\n| Tamil Nadu | Chennai |\n| Uttar Pradesh | Lucknow |\n| West Bengal | Kolkata |\n\n**Total: 28 states + 8 UTs**\n**Largest: Rajasthan (area)**\n**Most populous: Uttar Pradesh**",
    responseHi: "**भारत के राज्य और राजधानियाँ** 🇮🇳\n\n**प्रमुख राज्य:**\n| राज्य | राजधानी |\n|-------|----------|\n| बिहार | पटना |\n| दिल्ली | नई दिल्ली |\n| गुजरात | गांधीनगर |\n| कर्नाटक | बेंगलुरु |\n| केरल | तिरुवनंतपुरम |\n| महाराष्ट्र | मुंबई |\n| पंजाब | चंडीगढ़ |\n| राजस्थान | जयपुर |\n| तमिलनाडु | चेन्नई |\n| उत्तर प्रदेश | लखनऊ |\n| पश्चिम बंगाल | कोलकाता |\n\n**कुल: 28 राज्य + 8 केंद्र शासित प्रदेश**",
    responsePa: "**ਭਾਰਤ ਦੇ ਰਾਜ ਅਤੇ ਰਾਜਧਾਨੀਆਂ** 🇮🇳\n\n**ਪ੍ਰਮੁੱਖ ਰਾਜ:**\n| ਰਾਜ | ਰਾਜਧਾਨੀ |\n|-------|----------|\n| ਬਿਹਾਰ | ਪਟਨਾ |\n| ਦਿੱਲੀ | ਨਵੀਂ ਦਿੱਲੀ |\n| ਗੁਜਰਾਤ | ਗਾਂਧੀਨਗਰ |\n| ਕਰਨਾਟਕ | ਬੈਂਗਲੂਰੁ |\n| ਕੇਰਲ | ਤਿਰੁਵਨੰਤਪੁਰਮ |\n| ਮਹਾਰਾਸ਼ਟਰ | ਮੁੰਬਈ |\n| ਪੰਜਾਬ | ਚੰਡੀਗੜ੍ਹ |\n| ਰਾਜਸਥਾਨ | ਜੈਪੁਰ |\n| ਤਾਮਿਲਨਾਡੂ | ਚੇਨਈ |\n| ਉੱਤਰ ਪ੍ਰਦੇਸ਼ | ਲਖਨਊ |\n| ਪੱਛਮੀ ਬੰਗਾਲ | ਕੋਲਕਾਤਾ |\n\n**ਕੁੱਲ: 28 ਰਾਜ + 8 ਕੇਂਦਰ ਸ਼ਾਸਿਤ ਪ੍ਰਦੇਸ਼**",
    subject: 'social-studies' },
  { patterns: ['freedom fighters', 'independence', 'azadi', 'gandhi', 'nehru', 'bhagat singh', 'subhash', 'bharat Ratna'],
    response: "**Indian Freedom Fighters** 🇮🇳\n\n**Key leaders:**\n- 🕊️ **Mahatma Gandhi** — Father of Nation, non-violence\n- 📢 **Jawaharlal Nehru** — First PM, Tryst with Destiny\n- 🦁 **Subhas Chandra Bose** — INA, \"Give me blood\"\n- ⚔️ **Bhagat Singh** — Revolutionary martyr\n- 🔥 **Rani Lakshmibai** — Jhansi ki Rani\n- ✊ **B.R. Ambedkar** — Constitution architect\n- 📚 **Maulana Azad** — Education minister\n\n**Key events:**\n- 1857: First War of Independence\n- 1919: Jallianwala Bagh\n- 1930: Dandi March (Salt Satyagraha)\n- 1942: Quit India Movement\n- **15 August 1947: Independence!**",
    responseHi: "**भारतीय स्वतंत्रता सेनानी** 🇮🇳\n\n**प्रमुख नेता:**\n- 🕊️ **महात्मा गांधी** — राष्ट्रपिता, अहिंसा\n- 📢 **जवाहरलाल नेहरू** — पहले PM\n- 🦁 **सुभाष चंद्र बोस** — INA\n- ⚔️ **भगत सिंह** — क्रांतिकारी\n- 🔥 **रानी लक्ष्मीबाई** — झांसी की रानी\n- ✊ **बी.आर. अंबेडकर** — संविधान निर्माता\n\n**प्रमुख घटनाएं:**\n- 1857: प्रथम स्वतंत्रता संग्राम\n- 1919: जलियांवाला बाग\n- 1930: दांडी मार्च\n- 1942: भारत छोड़ो आंदोलन\n- **15 अगस्त 1947: स्वतंत्रता!**",
    responsePa: "**ਭਾਰਤੀ ਸੁਤੰਤਰਤਾ ਸੈਨਾਨੀ** 🇮🇳\n\n**ਮੁੱਖ ਨੇਤਾ:**\n- 🕊️ **ਮਹਾਤਮਾ ਗਾਂਧੀ** — ਰਾਸ਼ਟਰਪਿਤਾ, ਅਹਿੰਸਾ\n- 📢 **ਜਵਾਹਰਲਾਲ ਨਹਿਰੂ** — ਪਹਿਲੇ PM\n- 🦁 **ਸੁਭਾਸ਼ ਚੰਦਰ ਬੋਸ** — INA\n- ⚔️ **ਭਗਤ ਸਿੰਘ** — ਕ੍ਰਾਂਤਿਕਾਰੀ\n- 🔥 **ਰਾਨੀ ਲਕਸ਼ਮੀਬਾਈ** — ਝਾਂਸੀ ਦੀ ਰਾਨੀ\n- ✊ **ਬੀ.ਆਰ. ਅੰਬੇਡਕਰ** — ਸੰਵਿਧਾਨ ਨਿਰਮਾਤਾ\n\n**ਮੁੱਖ ਘਟਨਾਵਾਂ:**\n- 1857: ਪਹਿਲੀ ਸੁਤੰਤਰਤਾ ਲਹਿਰ\n- 1919: ਜਲੀਆਂਵਾਲਾ ਬਾਗ\n- 15 ਅਗਸਤ 1947: ਸੁਤੰਤਰਤਾ!",
    subject: 'social-studies' },
  { patterns: ['parliament', 'sansad', 'lok sabha', 'rajya sabha', 'judiciary', 'supreme court', 'democracy'],
    response: "**Indian Democracy** 🏛️\n\n**Three branches:**\n\n1. **Legislative (संसद):**\n   - Lok Sabha (545 seats) — People's house\n   - Rajya Sabha (250 seats) — States' house\n   - PM leads the government\n\n2. **Executive (कार्यपालिका):**\n   - President — Head of State\n   - PM — Head of Government\n   - Cabinet Ministers\n\n3. **Judiciary (न्यायपालिका):**\n   - Supreme Court (top court)\n   - High Courts (state level)\n   - District Courts\n\n**Fundamental Rights:**\nRight to Equality, Freedom, Education, Religion, Constitutional Remedies",
    responseHi: "**भारतीय लोकतंत्र** 🏛️\n\n**तीन अंग:**\n\n1. **विधायिका (संसद):**\n   - लोक सभा (545 सीटें)\n   - राज्य सभा (250 सीटें)\n\n2. **कार्यपालिका:**\n   - राष्ट्रपति — राष्ट्र प्रमुख\n   - प्रधानमंत्री — सरकार प्रमुख\n\n3. **न्यायपालिका:**\n   - सर्वोच्च न्यायालय\n   - उच्च न्यायालय\n   - जिला न्यायालय\n\n**मौलिक अधिकार:**\nसमानता का अधिकार, स्वतंत्रता का अधिकार, शिक्षा का अधिकार",
    responsePa: "**ਭਾਰਤੀ ਲੋਕਤੰਤਰ** 🏛️\n\n**ਤਿੰਨ ਅੰਗ:**\n\n1. **ਵਿਧਾਇਕਾ (ਸੰਸਦ):**\n   - ਲੋਕ ਸਭਾ (545 ਸੀਟਾਂ)\n   - ਰਾਜ ਸਭਾ (250 ਸੀਟਾਂ)\n\n2. **ਕਾਰਜਪਾਲਿਕਾ:**\n   - ਰਾਸ਼ਟਰਪਤੀ — ਰਾਸ਼ਟਰ ਪ੍ਰਮੁੱਖ\n   - ਪ੍ਰਧਾਨ ਮੰਤਰੀ — ਸਰਕਾਰ ਪ੍ਰਮੁੱਖ\n\n3. **ਨਿਆਇਪਾਲਿਕਾ:**\n   - ਸਰਵੋਚੱਚ ਅਦਾਲਤ\n   - ਉੱਚ ਅਦਾਲਤਾਂ",
    subject: 'social-studies' },

  // HELPERS
  { patterns: ['what can you do', 'help me', 'kya kar sakte ho', 'topics', 'kya padhaye'],
    response: "I can help you with these subjects! 🎓\n\n📐 **Mathematics:** Numbers, Algebra, Geometry, Statistics, Fractions, Percentages\n🔬 **Science:** Biology, Physics, Chemistry, Human Body, Solar System\n📚 **English:** Grammar, Tenses, Parts of Speech, Active/Passive Voice\n📝 **Hindi:** व्याकरण, मुहावरे, संज्ञा/सर्वनाम/क्रिया\n🌍 **Social Studies:** Indian States, Freedom Fighters, Democracy, Geography\n\nJust ask your question in any language! 🌐",
    responseHi: 'मैं इन विषयों में मदद कर सकता हूँ! 🎓\n\n📐 **गणित:** संख्याएं, बीजगणित, ज्यामिति, सांख्यिकी\n🔬 **विज्ञान:** जीव विज्ञान, भौतिकी, रसायन, मानव शरीर\n📚 **अंग्रेज़ी:** व्याकरण, काल, शब्द भेद\n📝 **हिंदी:** व्याकरण, मुहावरे\n🌍 **सामाजिक विज्ञान:** भारत के राज्य, स्वतंत्रता सेनानी\n\nकिसी भी भाषा में सवाल पूछें!',
    responsePa: 'ਮੈਂ ਇਨ੍ਹਾਂ ਵਿਸ਼ਿਆਂ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ! 🎓\n\n📐 **ਗਣਿਤ:** ਅੰਕ, ਬੀਜਗਣਿਤ, ਜਿਓਮੈਟ੍ਰੀ\n🔬 **ਵਿਗਿਆਨ:** ਜੀਵ ਵਿਗਿਆਨ, ਭੌਤਿਕ ਵਿਗਿਆਨ\n📚 **ਅੰਗਰੇਜ਼ੀ:** ਵਿਆਕਰਣ, ਕਾਲ\n📝 **ਹਿੰਦੀ:** ਵਿਆਕਰਣ, ਮੁਹਾਵਰੇ\n🌍 **ਸਮਾਜਿਕ ਵਿਗਿਆਨ:** ਭਾਰਤ ਦੇ ਰਾਜ\n\nਕਿਸੇ ਵੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਵਾਲ ਪੁੱਛੋ!' },
];

export function detectSubject(input: string): string {
  const lower = input.toLowerCase();
  const mathKeywords = ['number', 'math', 'algebra', 'geometry', 'fraction', 'percent', 'area', 'volume', 'square', 'root', 'equation', 'triangle', 'circle', 'prime', 'average', 'mean', 'median', 'mode', 'statistics', 'pythagoras', 'formula', 'sankhya', 'ganit', 'beejganit', 'jyamiti', 'ank'];
  const scienceKeywords = ['science', 'cell', 'photosynthesis', 'newton', 'force', 'gravity', 'electricity', 'planet', 'solar', 'body', 'organ', 'periodic', 'element', 'chemistry', 'physics', 'biology', 'vigyan', 'koshika', 'bal', 'vidyut', 'graha'];
  const englishKeywords = ['english', 'grammar', 'tense', 'noun', 'verb', 'adjective', 'active', 'passive', 'voice', 'speech', 'spelling', 'writing', 'reading'];
  const hindiKeywords = ['hindi', 'sangya', 'sarvanam', 'visheshan', 'kriya', 'ling', 'vachan', 'muhavare', 'muahavare', 'vyakaran', 'kahavat'];
  const socialKeywords = ['social', 'history', 'geography', 'democracy', 'parliament', 'states', 'capital', 'freedom', 'independence', 'gandhi', 'india', 'map', 'country'];

  const matches = (keywords: string[]) => keywords.some(k => lower.includes(k));
  if (matches(mathKeywords)) return 'mathematics';
  if (matches(scienceKeywords)) return 'science';
  if (matches(englishKeywords)) return 'english';
  if (matches(hindiKeywords)) return 'hindi';
  if (matches(socialKeywords)) return 'social-studies';
  return 'general';
}

export function getAIResponse(input: string, language: string = 'en'): string {
  const lowerInput = input.toLowerCase().trim();

  for (const entry of CHAT_KNOWLEDGE) {
    for (const pattern of entry.patterns) {
      if (lowerInput.includes(pattern.toLowerCase())) {
        return language === 'hi' ? entry.responseHi : language === 'pa' ? entry.responsePa : entry.response;
      }
    }
  }

  const subject = detectSubject(input);
  const subjectNames: Record<string, Record<string, string>> = {
    mathematics: { en: 'Mathematics', hi: 'गणित', pa: 'ਗਣਿਤ' },
    science: { en: 'Science', hi: 'विज्ञान', pa: 'ਵਿਗਿਆਨ' },
    english: { en: 'English', hi: 'अंग्रेज़ी', pa: 'ਅੰਗਰੇਜ਼ੀ' },
    hindi: { en: 'Hindi', hi: 'हिंदी', pa: 'ਹਿੰਦੀ' },
    'social-studies': { en: 'Social Studies', hi: 'सामाजिक विज्ञान', pa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ' },
  };

  const fallbacks: Record<string, string> = {
    en: subject !== 'general'
      ? `That sounds like a **${subjectNames[subject]?.en || subject}** question! 🤔\n\nI can help with that subject. Try asking about a specific topic like:\n- A formula or concept\n- A definition\n- An example\n\nWhat specifically would you like to know?`
      : "Great question! 🤔\n\nI can help with:\n\n📐 **Mathematics** — Numbers, Algebra, Geometry, Statistics\n🔬 **Science** — Biology, Physics, Chemistry\n📚 **English** — Grammar, Tenses, Parts of Speech\n📝 **Hindi** — व्याकरण, मुहावरे\n🌍 **Social Studies** — Indian States, Democracy\n\nTry asking about a specific topic!",
    hi: subject !== 'general'
      ? `यह एक **${subjectNames[subject]?.hi || subject}** का सवाल लगता है! 🤔\n\nमैं उस विषय में मदद कर सकता हूँ। किसी विशेष विषय के बारे में पूछें।`
      : "बढ़िया सवाल! 🤔\n\nमैं इनमें मदद कर सकता हूँ:\n\n📐 **गणित** — संख्याएं, बीजगणित, ज्यामिति\n🔬 **विज्ञान** — जीव विज्ञान, भौतिकी\n📚 **अंग्रेज़ी** — व्याकरण, काल\n📝 **हिंदी** — व्याकरण, मुहावरे\n🌍 **सामाजिक विज्ञान**\n\nकिसी विशेष विषय के बारे में पूछें!",
    pa: subject !== 'general'
      ? `ਇਹ **${subjectNames[subject]?.pa || subject}** ਦਾ ਸਵਾਲ ਲੱਗਦਾ ਹੈ! 🤔\n\nਮੈਂ ਉਸ ਵਿਸ਼ੇ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।`
      : "ਵਧੀਆ ਸਵਾਲ! 🤔\n\nਮੈਂ ਇਨ੍ਹਾਂ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ:\n\n📐 **ਗਣਿਤ** — ਅੰਕ, ਬੀਜਗਣਿਤ, ਜਿਓਮੈਟ੍ਰੀ\n🔬 **ਵਿਗਿਆਨ** — ਜੀਵ ਵਿਗਿਆਨ, ਭੌਤਿਕੀ\n📚 **ਅੰਗਰੇਜ਼ੀ** — ਵਿਆਕਰਣ, ਕਾਲ\n📝 **ਹਿੰਦੀ** — ਵਿਆਕਰਣ, ਮੁਹਾਵਰੇ\n🌍 **ਸਮਾਜਿਕ ਵਿਗਿਆਨ**\n\nਕਿਸੇ ਖਾਸ ਵਿਸ਼ੇ ਬਾਰੇ ਪੁੱਛੋ!",
  };

  return fallbacks[language] || fallbacks.en;
}
