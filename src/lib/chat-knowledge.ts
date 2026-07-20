export interface ChatEntry {
  patterns: string[];
  response: string;
  responseHi: string;
  responsePa: string;
}

export const CHAT_KNOWLEDGE: ChatEntry[] = [
  {
    patterns: ['hello', 'hi', 'hey', 'namaste', 'sat sri akal'],
    response: 'Hello! I am your AI tutor. Ask me anything about Mathematics, Science, English, Hindi, or Social Studies!',
    responseHi: 'नमस्ते! मैं आपका AI शिक्षक हूँ। मुझसे गणित, विज्ञान, अंग्रेज़ी, हिंदी या सामाजिक विज्ञान के बारे में कुछ भी पूछें!',
    responsePa: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ AI ਅਧਿਆਪਕ ਹਾਂ। ਮੈਨੂੰ ਗਣਿਤ, ਵਿਗਿਆਨ, ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਜਾਂ ਸਮਾਜਿਕ ਵਿਗਿਆਨ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ!',
  },
  {
    patterns: ['what is prime number', 'prime number', 'prime numbers', 'abhajya sankhya', 'mool ank'],
    response: 'A **Prime Number** is a number greater than 1 that has no divisors other than 1 and itself.\n\n**Examples:** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29\n\n**Key Facts:**\n- 2 is the only even prime number\n- 1 is NOT a prime number\n- To check if a number is prime, try dividing it by all numbers from 2 to √n',
    responseHi: '**अभाज्य संख्या** वह संख्या है जो 1 से बड़ी हो और जिसके 1 और स्वयं के अलावा कोई विभाजक न हों।\n\n**उदाहरण:** 2, 3, 5, 7, 11, 13, 17, 19\n\n**मुख्य तथ्य:**\n- 2 एकमात्र सम अभाज्य संख्या है\n- 1 अभाज्य संख्या नहीं है',
    responsePa: '**ਮੂਲ ਅੰਕ** ਉਹ ਅੰਕ ਹੈ ਜੋ 1 ਤੋਂ ਵੱਡਾ ਹੋਵੇ ਅਤੇ ਜਿਸ ਦੇ 1 ਤੋਂ ਬਾਹਰ ਕੋਈ ਵੰਡਕ ਨਾ ਹੋਣ।\n\n**ਉਦਾਹਰਨ:** 2, 3, 5, 7, 11, 13, 17, 19\n\n**ਮੁੱਖ ਤੱਥ:**\n- 2 ਇੱਕੱਲਾ ਸਮ ਮੂਲ ਅੰਕ ਹੈ\n- 1 ਮੂਲ ਅੰਕ ਨਹੀਂ ਹੈ',
  },
  {
    patterns: ['photosynthesis', 'prakashiyan', 'prakash sanshleshan', 'how do plants make food'],
    response: '**Photosynthesis** is the process by which plants make their own food using sunlight.\n\n**Equation:**\n6CO₂ + 6H₂O + Sunlight → C₆H₁₂O₆ + 6O₂\n\n**Steps:**\n1. Chlorophyll in leaves absorbs sunlight\n2. Water from roots and CO₂ from air combine\n3. Glucose (food) is produced\n4. Oxygen is released as a by-product\n\n**Importance:**\n- Produces food for plants\n- Releases oxygen we breathe\n- Foundation of most food chains',
    responseHi: '**प्रकाश संश्लेषण** वह प्रक्रिया है जिससे पौधे सूर्य के प्रकाश का उपयोग करके अपना भोजन बनाते हैं।\n\n**समीकरण:**\n6CO₂ + 6H₂O + सूर्य प्रकाश → C₆H₁₂O₆ + 6O₂\n\n**चरण:**\n1. पत्तियों में क्लोरोफिल सूर्य के प्रकाश को अवशोषित करता है\n2. जड़ों से पानी और हवा से CO₂ मिलते हैं\n3. ग्लूकोज (भोजन) का निर्माण होता है\n4. ऑक्सीजन उपउत्पाद के रूप में छोड़ी जाती है',
    responsePa: '**ਪ੍ਰਕਾਸ਼ ਸੰਸ਼ਲੇਸ਼ਣ** ਉਹ ਪ੍ਰਕਿਰਿਆ ਹੈ ਜਿਸ ਨਾਲ ਬੂਟੇ ਸੂਰਜ ਦੀ ਰੌਸ਼ਨੀ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਆਪਣਾ ਭੋਜਨ ਬਣਾਉਂਦੇ ਹਨ।\n\n**ਸਮੀਕਰਨ:**\n6CO₂ + 6H₂O + ਸੂਰਜ ਦੀ ਰੌਸ਼ਨੀ → C₆H₁₂O₆ + 6O₂\n\n**ਕਦਮ:**\n1. ਪੱਤਿਆਂ ਵਿੱਚ ਕਲੋਰੋਫਿਲ ਸੂਰਜ ਦੀ ਰੌਸ਼ਨੀ ਨੂੰ ਸੋਖਦਾ ਹੈ\n2. ਜੜ੍ਹਾਂ ਤੋਂ ਪਾਣੀ ਅਤੇ ਹਵਾ ਤੋਂ CO₂ ਮਿਲਦੇ ਹਨ\n3. ਗਲੂਕੋਜ਼ (ਭੋਜਨ) ਦਾ ਨਿਰਮਾਣ ਹੁੰਦਾ ਹੈ',
  },
  {
    patterns: ['newton', 'newton law', 'newton first law', 'inertia', 'jadata', 'gati ke niyam'],
    response: "**Newton's Laws of Motion:**\n\n**1st Law (Law of Inertia):**\nAn object at rest stays at rest, and an object in motion stays in motion, unless acted upon by an external force.\n\n**2nd Law:**\nF = ma (Force = mass × acceleration)\n\n**3rd Law:**\nEvery action has an equal and opposite reaction.\n\n**Example of 3rd Law:** When you push a wall, the wall pushes you back with equal force.",
    responseHi: "**न्यूटन के गति के नियम:**\n\n**पहला नियम (जड़ता का नियम):**\nविश्राम में वस्तु विश्राम में रहती है, और गतिमान वस्तु गति में रहती है, जब तक बाहरी बल न लगे।\n\n**दूसरा नियम:**\nF = ma (बल = द्रव्यमान × त्वरण)\n\n**तीसरा नियम:**\nहर क्रिया की समान और विपरीत प्रतिक्रिया होती है।",
    responsePa: "**ਨਿਊਟਨ ਦੇ ਗਤੀ ਦੇ ਨਿਯਮ:**\n\n**ਪਹਿਲਾ ਨਿਯਮ (ਜੜਤਾ ਦਾ ਨਿਯਮ):**\nਆਰਾਮ ਵਿੱਚ ਵਸਤੂ ਆਰਾਮ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ, ਅਤੇ ਗਤੀਸ਼ੀਲ ਵਸਤੂ ਗਤੀ ਵਿੱਚ ਰਹਿੰਦੀ ਹੈ, ਜਦੋਂ ਤੱਕ ਬਾਹਰੀ ਬਲ ਨਾ ਲੱਗੇ।\n\n**ਦੂਜਾ ਨਿਯਮ:**\nF = ma (ਬਲ = ਦ੍ਰੈਵਿਕਤਾ × ਤੇਜ਼ੀ)\n\n**ਤੀਜਾ ਨਿਯਮ:**\nਹਰ ਕਿਰਿਆ ਦੀ ਸਮਾਨ ਅਤੇ ਉਲਟ ਪ੍ਰਤੀਕ੍ਰਿਆ ਹੁੰਦੀ ਹੈ।",
  },
  {
    patterns: ['pythagoras', 'pythagorean theorem', 'tthagoras pramey', 'pitagoras', 'right triangle'],
    response: '**Pythagorean Theorem:**\n\nIn a right-angled triangle:\n\n**a² + b² = c²**\n\nWhere c is the hypotenuse (longest side).\n\n**Example:**\nIf a = 3 and b = 4, then:\nc² = 9 + 16 = 25\nc = 5\n\n**Common triples:** (3,4,5), (5,12,13), (8,15,17)',
    responseHi: '**पाइथागोरस प्रमेय:**\n\nसमकोण त्रिभुज में:\n\n**a² + b² = c²**\n\nजहाँ c कर्ण (सबसे लंबी भुजा) है।\n\n**उदाहरण:**\nyदि a = 3 और b = 4, तो:\nc² = 9 + 16 = 25\nc = 5',
    responsePa: '**ਪਾਈਥਾਗੋਰਸ ਪ੍ਰਮੇ:**\n\nਸਮਕੋਣ ਤਿਕੋਣ ਵਿੱਚ:\n\n**a² + b² = c²**\n\nਜਿੱਥੇ c ਕਰਨ (ਸਭ ਤੋਂ ਲੰਮੀ ਭੁਜਾ) ਹੈ।',
  },
  {
    patterns: ['cell', 'cell kya hai', 'cells', 'koshika', 'sel'],
    response: '**Cell** is the basic unit of life!\n\n**Types:**\n- **Prokaryotic** (no nucleus): Bacteria\n- **Eukaryotic** (has nucleus): Plants, Animals\n\n**Plant vs Animal Cells:**\n| Feature | Plant Cell | Animal Cell |\n|---------|-----------|-------------|\n| Cell Wall | Yes | No |\n| Chloroplast | Yes | No |\n| Vacuole | Large | Small |\n\n**Organelles:**\n- Nucleus: Controls the cell\n- Mitochondria: Powerhouse\n- Ribosome: Makes proteins',
    responseHi: '**कोशिका** जीवन की बुनियादी इकाई है!\n\n**प्रकार:**\n- प्रोकैरियोटिक (नाभिक नहीं): बैक्टीरिया\n- यूकैरियोटिक (नाभिक है): पौधे, जानवर\n\n**पौधे बनाम जानवर कोशिका:**\n- पौधे की कोशिका में कोशिका भित्ति होती है\n- पौधे की कोशिका में क्लोरोप्लास्ट होता है',
    responsePa: '**ਸੈੱਲ** ਜੀਵਨ ਦੀ ਮੂਲ ਇਕਾਈ ਹੈ!\n\n**ਕਿਸਮਾਂ:**\n- ਪ੍ਰੋਕੈਰੀਓਟਿਕ (ਨਾਭਿਕ ਨਹੀਂ): ਬੈਕਟੀਰੀਆ\n- ਯੂਕੈਰੀਓਟਿਕ (ਨਾਭਿਕ ਹੈ): ਬੂਟੇ, ਜਾਨਵਰ',
  },
  {
    patterns: ['fraction', 'bhinn', 'fraction kya hai', 'what is fraction'],
    response: '**Fraction** represents a part of a whole.\n\n**Format:** Numerator / Denominator\n\n**Types:**\n- Proper: Numerator < Denominator (3/5)\n- Improper: Numerator > Denominator (7/4)\n- Mixed: Whole number + fraction (1 3/4)\n\n**Operations:**\n- Addition: 1/3 + 1/4 = 4/12 + 3/12 = 7/12\n- Multiply: 2/3 × 3/4 = 6/12 = 1/2',
    responseHi: '**भिन्न** एक पूर्ण का भाग दर्शाती है।\n\n**प्रारूप:** अंश / हर\n\n**प्रकार:**\n- सही भिन्न: अंश < हर (3/5)\n- अशुद्ध भिन्न: अंश > हर (7/4)\n- मिश्रित: पूर्ण संख्या + भिन्न (1 3/4)',
    responsePa: '**ਭਿੰਨ** ਇੱਕ ਪੂਰਨ ਦਾ ਹਿੱਸਾ ਦਰਸਾਉਂਦੀ ਹੈ।\n\n**ਫਾਰਮੈਟ:** ਅੰਸ਼ / ਹਰ\n\n**ਕਿਸਮਾਂ:**\n- ਸਹੀ ਭਿੰਨ: ਅੰਸ਼ < ਹਰ (3/5)',
  },
  {
    patterns: ['tenses', 'kaal', 'what are tenses', 'verb tense', 'kriya kaal'],
    response: '**Tenses in English:**\n\n**Present Tense:**\n- Simple: I eat (रोज़ का काम)\n- Continuous: I am eating (अभी हो रहा है)\n- Perfect: I have eaten (हो चुका है)\n\n**Past Tense:**\n- Simple: I ate (हो गया)\n- Continuous: I was eating (हो रहा था)\n- Perfect: I had eaten (हो चुका था)\n\n**Future Tense:**\n- Simple: I will eat (होगा)\n- Continuous: I will be eating (होता रहेगा)\n- Perfect: I will have eaten (हो चुका होगा)',
    responseHi: '**अंग्रेज़ी में काल:**\n\n**वर्तमान काल:**\n- सामान्य: I eat\n- अपूर्ण: I am eating\n- पूर्ण: I have eaten\n\n**भूतकाल:**\n- सामान्य: I ate\n- अपूर्ण: I was eating\n- पूर्ण: I had eaten\n\n**भविष्यकाल:**\n- सामान्य: I will eat\n- अपूर्ण: I will be eating\n- पूर्ण: I will have eaten',
    responsePa: '**ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਕਾਲ:**\n\n**ਵਰਤਮਾਨ ਕਾਲ:**\n- ਸਾਧਾਰਣ: I eat\n- ਅਪੂਰਨ: I am eating\n- ਪੂਰਨ: I have eaten\n\n**ਭੂਤਕਾਲ:**\n- ਸਾਧਾਰਣ: I ate\n- ਅਪੂਰਨ: I was eating\n\n**ਭਵਿੱਖਕਾਲ:**\n- ਸਾਧਾਰਣ: I will eat',
  },
  {
    patterns: ['area of circle', 'circle area', 'vritt ka kshetrafal', 'gole da kshetrafal'],
    response: '**Area of a Circle:**\n\n**Formula: A = πr²**\n\nWhere:\n- π (pi) ≈ 3.14159\n- r = radius of the circle\n\n**Example:**\nIf r = 7 cm:\nA = π × 7² = π × 49 ≈ 153.94 cm²\n\n**Circumference:** C = 2πr',
    responseHi: '**वृत्त का क्षेत्रफल:**\n\n**सूत्र: A = πr²**\n\nजहाँ:\n- π (पाई) ≈ 3.14159\n- r = वृत्त की त्रिज्या\n\n**उदाहरण:**\nyदि r = 7 सेमी:\nA = π × 7² = π × 49 ≈ 153.94 सेमी²',
    responsePa: '**ਗੋਲੇ ਦਾ ਖੇਤਰਫਲ:**\n\n**ਸੂਤਰ: A = πr²**\n\nਜਿੱਥੇ:\n- π (ਪਾਈ) ≈ 3.14159\n- r = ਗੋਲੇ ਦੀ ਤ੍ਰਿਜਿਆ',
  },
  {
    patterns: ['solar system', 'solar', 'planets', 'saur mandal', 'graha'],
    response: '**Solar System:**\n\n8 Planets (in order from Sun):\n1. Mercury (बुध)\n2. Venus (शुक्र)\n3. Earth (पृथ्वी) - Our home!\n4. Mars (मंगल) - The Red Planet\n5. Jupiter (बृहस्पति) - Largest planet\n6. Saturn (शनि) - Has rings\n7. Uranus (अरुण)\n8. Neptune (वरुण)\n\n**Dwarf Planet:** Pluto\n**Star:** Sun\n**Natural Satellite of Earth:** Moon',
    responseHi: '**सौर मंडल:**\n\n8 ग्रह (सूर्य से क्रम में):\n1. बुध\n2. शुक्र\n3. पृथ्वी - हमारा घर!\n4. मंगल - लाल ग्रह\n5. बृहस्पति - सबसे बड़ा ग्रह\n6. शनि - वलय हैं\n7. अरुण\n8. वरुण\n\n**कुल ग्रह:** 8\n**तारा:** सूर्य',
    responsePa: '**ਸੂਰਜੀ ਮੰਡਲ:**\n\n8 ਗ੍ਰਹ (ਸੂਰਜ ਤੋਂ ਕ੍ਰਮ ਵਿੱਚ):\n1. ਬੁੱਧ\n2. ਸ਼ੁੱਕਰ\n3. ਧਰਤੀ - ਸਾਡਾ ਘਰ!\n4. ਮੰਗਲ - ਲਾਲ ਗ੍ਰਹ\n5. ਬ੍ਰਹਸਪਤੀ - ਸਭ ਤੋਂ ਵੱਡਾ ਗ੍ਰਹ\n6. ਸ਼ਨੀ - ਵਲਿਆਂ ਹਨ',
  },
  {
    patterns: ['how are you', 'kaise ho', 'kya haal hai', 'how are you doing'],
    response: "I'm doing great, thank you for asking! I'm here to help you learn. What subject would you like to study today?",
    responseHi: 'मैं ठीक हूँ, पूछने के लिए धन्यवाद! मैं आपकी पढ़ाई में मदद के लिए यहाँ हूँ। आज आप कौन सा विषय पढ़ना चाहेंगे?',
    responsePa: 'ਮੈਂ ਠੀਕ ਹਾਂ, ਪੁੱਛਣ ਲਈ ਧੰਨਵਾਦ! ਮੈਂ ਤੁਹਾਡੀ ਪੜ੍ਹਾਈ ਵਿੱਚ ਮਦਦ ਲਈ ਇੱਥੇ ਹਾਂ। ਅੱਜ ਤੁਸੀਂ ਕਿਹੜਾ ਵਿਸ਼ਾ ਪੜ੍ਹਨਾ ਚਾਹੁੰਦੇ ਹੋ?',
  },
  {
    patterns: ['thank you', 'dhanyavad', 'shukriya', 'thanks', 'meherbani'],
    response: 'You are welcome! Keep learning and asking questions. That is how you grow! 🎓',
    responseHi: 'स्वागत है! सीखते रहें और सवाल पूछते रहें। इसी तरह आप बढ़ते हैं!',
    responsePa: 'ਜੀ ਆਇਆਂ ਨੂੰ! ਸਿੱਖਦੇ ਰਹੋ ਅਤੇ ਸਵਾਲ ਪੁੱਛਦੇ ਰਹੋ। ਇਸੇ ਤਰ੍ਹਾਂ ਤੁਸੀਂ ਵਧਦੇ ਹੋ!',
  },
  {
    patterns: ['who are you', 'tumhara naam kya hai', 'your name', 'kaun ho'],
    response: 'I am **ShikshaBot**, your AI tutor on the ShikshaPath platform! I can help you with Mathematics, Science, English, Hindi, and Social Studies. Ask me anything!',
    responseHi: 'मैं **ShikshaBot** हूँ, ShikshaPath प्लेटफॉर्म पर आपका AI शिक्षक! मैं गणित, विज्ञान, अंग्रेज़ी, हिंदी और सामाजिक विज्ञान में आपकी मदद कर सकता हूँ। कुछ भी पूछें!',
    responsePa: 'ਮੈਂ **ShikshaBot** ਹਾਂ, ShikshaPath ਪਲੇਟਫਾਰਮ ਤੇ ਤੁਹਾਡਾ AI ਅਧਿਆਪਕ! ਮੈਂ ਗਣਿਤ, ਵਿਗਿਆਨ, ਅੰਗਰੇਜ਼ੀ, ਹਿੰਦੀ ਅਤੇ ਸਮਾਜਿਕ ਵਿਗਿਆਨ ਵਿੱਚ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ। ਕੁਝ ਵੀ ਪੁੱਛੋ!',
  },
];

export function getAIResponse(input: string, language: string = 'en'): string {
  const lowerInput = input.toLowerCase().trim();

  for (const entry of CHAT_KNOWLEDGE) {
    for (const pattern of entry.patterns) {
      if (lowerInput.includes(pattern.toLowerCase())) {
        return language === 'hi' ? entry.responseHi : language === 'pa' ? entry.responsePa : entry.response;
      }
    }
  }

  const fallbacks: Record<string, string> = {
    en: "That's a great question! I can help with:\n\n- **Mathematics** (Numbers, Algebra, Geometry)\n- **Science** (Life, Matter, Forces)\n- **English** (Grammar, Reading)\n- **Hindi** (व्याकरण)\n- **Social Studies** (Geography)\n\nTry asking about a specific topic!",
    hi: "यह एक बढ़िया सवाल है! मैं इन विषयों में मदद कर सकता हूँ:\n\n- **गणित** (संख्या, बीजगणित, ज्यामिति)\n- **विज्ञान** (जीवन, पदार्थ, बल)\n- **अंग्रेज़ी** (व्याकरण, पठन)\n- **हिंदी** (व्याकरण)\n- **सामाजिक विज्ञान** (भूगोल)\n\nकिसी विशेष विषय के बारे में पूछें!",
    pa: "ਇਹ ਇੱਕ ਵਧੀਆ ਸਵਾਲ ਹੈ! ਮੈਂ ਇਨ੍ਹਾਂ ਵਿਸ਼ਿਆਂ ਵਿੱਚ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ:\n\n- **ਗਣਿਤ** (ਅੰਕ, ਬੀਜਗਣਿਤ, ਜਿਓਮੈਟ੍ਰੀ)\n- **ਵਿਗਿਆਨ** (ਜੀਵਨ, ਪਦਾਰਥ, ਬਲ)\n- **ਅੰਗਰੇਜ਼ੀ** (ਵਿਆਕਰਣ, ਪੜ੍ਹਾਈ)\n- **ਹਿੰਦੀ** (ਵਿਆਕਰਣ)\n- **ਸਮਾਜਿਕ ਵਿਗਿਆਨ** (ਭੂਗੋਲ)\n\nਕਿਸੇ ਖਾਸ ਵਿਸ਼ੇ ਬਾਰੇ ਪੁੱਛੋ!",
  };

  return fallbacks[language] || fallbacks.en;
}
