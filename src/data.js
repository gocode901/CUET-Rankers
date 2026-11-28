// CUET (UG) structure as commonly published by NTA. Subject lists change between
// years, so the UI tells students to confirm on the official NTA / exam site.

export const languages = [
  // Section IA – 13 languages
  ...['English', 'Hindi', 'Assamese', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Marathi', 'Odia', 'Punjabi', 'Tamil', 'Telugu', 'Urdu'].map(
    (name) => ({ name, icon: '🗣️', cat: 'Section IA' }),
  ),
  // Section IB – other languages
  ...['Arabic', 'Bodo', 'Chinese', 'Dogri', 'French', 'German', 'Italian', 'Japanese', 'Kashmiri', 'Konkani', 'Maithili', 'Manipuri', 'Nepali', 'Persian', 'Russian', 'Santhali', 'Sindhi', 'Spanish', 'Tibetan', 'Sanskrit'].map(
    (name) => ({ name, icon: '🌐', cat: 'Section IB' }),
  ),
]

export const domain = [
  { name: 'Physics', icon: '⚛️', cat: 'Science' },
  { name: 'Chemistry', icon: '⚗️', cat: 'Science' },
  { name: 'Biology / Biotechnology', icon: '🧬', cat: 'Science' },
  { name: 'Mathematics / Applied Maths', icon: '📐', cat: 'Science' },
  { name: 'Computer Science / Informatics Practices', icon: '💻', cat: 'Science' },
  { name: 'Environmental Science', icon: '🌱', cat: 'Science' },
  { name: 'Agriculture', icon: '🌾', cat: 'Science' },
  { name: 'Engineering Graphics', icon: '📏', cat: 'Science' },
  { name: 'Accountancy / Book Keeping', icon: '🧾', cat: 'Commerce' },
  { name: 'Business Studies', icon: '💼', cat: 'Commerce' },
  { name: 'Economics / Business Economics', icon: '📈', cat: 'Commerce' },
  { name: 'Entrepreneurship', icon: '🚀', cat: 'Commerce' },
  { name: 'History', icon: '🏛️', cat: 'Humanities' },
  { name: 'Political Science', icon: '🗳️', cat: 'Humanities' },
  { name: 'Geography / Geology', icon: '🗺️', cat: 'Humanities' },
  { name: 'Sociology', icon: '👥', cat: 'Humanities' },
  { name: 'Psychology', icon: '🧠', cat: 'Humanities' },
  { name: 'Anthropology', icon: '🦴', cat: 'Humanities' },
  { name: 'Legal Studies', icon: '⚖️', cat: 'Humanities' },
  { name: 'Teaching Aptitude', icon: '🍎', cat: 'Humanities' },
  { name: 'Mass Media / Mass Communication', icon: '🎙️', cat: 'Humanities' },
  { name: 'Home Science', icon: '🏠', cat: 'Other' },
  { name: 'Physical Education / Yoga', icon: '🧘', cat: 'Other' },
  { name: 'Fine Arts / Visual Arts', icon: '🎨', cat: 'Other' },
  { name: 'Performing Arts', icon: '🎭', cat: 'Other' },
  { name: 'Knowledge Tradition & Practices of India', icon: '📜', cat: 'Other' },
  { name: 'Sanskrit (Domain)', icon: '🕉️', cat: 'Other' },
]

export const generalTest = [
  { name: 'General Test', icon: '🧩', cat: 'Section III' },
]

export const tabs = [
  { id: 'lang', label: 'Languages', sub: 'Section I', list: languages },
  { id: 'domain', label: 'Domain Subjects', sub: 'Section II', list: domain },
  { id: 'gt', label: 'General Test', sub: 'Section III', list: generalTest },
]

export const examFacts = [
  { big: '+5 / −1', label: 'Marking per question' },
  { big: 'CBT', label: 'Computer-based test' },
  { big: '≤ 5', label: 'Subjects you can pick' },
  { big: '~60 min', label: 'Per subject paper' },
]

export const sections = [
  {
    tag: 'Section I',
    title: 'Languages',
    icon: '🗣️',
    color: 'var(--pink)',
    text: 'Reading comprehension, verbal ability and vocabulary in English, Hindi and many regional or foreign languages.',
    points: ['13 languages in IA', '20 more in IB', 'Passages + grammar'],
  },
  {
    tag: 'Section II',
    title: 'Domain Subjects',
    icon: '🔬',
    color: 'var(--primary)',
    text: 'Subject papers based on the Class 12 NCERT syllabus. Choose the ones your target course and university ask for.',
    points: ['Science · Commerce · Humanities', 'NCERT-based', 'Pick as per course'],
  },
  {
    tag: 'Section III',
    title: 'General Test',
    icon: '🧩',
    color: 'var(--accent)',
    text: 'General knowledge, current affairs, numerical ability, quantitative reasoning and logical & analytical reasoning.',
    points: ['GK & current affairs', 'Quant + reasoning', 'Needed for many courses'],
  },
]

export const questions = [
  {
    id: 1, subject: 'Chemistry',
    q: 'Which quantum number determines the shape of an orbital?',
    options: ['Principal quantum number (n)', 'Azimuthal quantum number (l)', 'Magnetic quantum number (m)', 'Spin quantum number (s)'],
    answer: 1,
    why: 'The azimuthal (angular momentum) quantum number l defines the subshell shape: s, p, d, f.',
  },
  {
    id: 2, subject: 'Physics',
    q: 'A body of mass 2 kg accelerates at 3 m/s². What is the net force acting on it?',
    options: ['1.5 N', '5 N', '6 N', '9 N'],
    answer: 2,
    why: 'F = m × a = 2 × 3 = 6 N (Newton’s second law).',
  },
  {
    id: 3, subject: 'Mathematics',
    q: 'What is the value of d/dx (x²) at x = 3?',
    options: ['3', '6', '9', '12'],
    answer: 1,
    why: 'd/dx (x²) = 2x, so at x = 3 the value is 6.',
  },
  {
    id: 4, subject: 'Economics',
    q: 'A sustained rise in the general price level of goods and services is called:',
    options: ['Deflation', 'Inflation', 'Fiscal deficit', 'Disinvestment'],
    answer: 1,
    why: 'Inflation is the sustained increase in the general price level over time.',
  },
  {
    id: 5, subject: 'General Test',
    q: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
    options: ['36', '40', '42', '48'],
    answer: 2,
    why: 'Differences are 4, 6, 8, 10, so the next difference is 12: 30 + 12 = 42.',
  },
  {
    id: 6, subject: 'English',
    q: 'Choose the word closest in meaning to “ABUNDANT”.',
    options: ['Scarce', 'Plentiful', 'Fragile', 'Hidden'],
    answer: 1,
    why: 'Abundant means existing in large quantities — plentiful.',
  },
  {
    id: 7, subject: 'History',
    q: 'Who founded the Maurya Empire?',
    options: ['Ashoka', 'Bindusara', 'Chandragupta Maurya', 'Harshavardhana'],
    answer: 2,
    why: 'Chandragupta Maurya founded the empire around 321 BCE with the help of Chanakya.',
  },
  {
    id: 8, subject: 'Political Science',
    q: 'In which Part of the Indian Constitution are the Fundamental Rights given?',
    options: ['Part II', 'Part III', 'Part IV', 'Part V'],
    answer: 1,
    why: 'Part III (Articles 12–35) contains the Fundamental Rights.',
  },
]

export const features = [
  { icon: '🧭', title: 'Personal study path', text: 'Pick your subjects and get a day-by-day plan that adapts to your pace.', size: 'wide' },
  { icon: '📝', title: 'NTA-style mocks', text: 'Real exam interface with palette, review marks and negative marking.', size: '' },
  { icon: '🔥', title: 'Streaks & XP', text: 'Small daily wins that keep you consistent.', size: '' },
  { icon: '📚', title: 'Notes & PYQs', text: 'Chapter-wise notes and previous-year practice in one tap.', size: '' },
  { icon: '📊', title: 'Smart analytics', text: 'See weak chapters, time per question and accuracy trends — then fix them.', size: 'wide' },
  { icon: '▶️', title: 'Video lessons', text: 'Short concept videos, right next to practice.', size: '' },
]

export const faqs = [
  { q: 'What is CUET?', a: 'The Common University Entrance Test (CUET UG) is conducted by the National Testing Agency (NTA) for admission to undergraduate programmes in central universities and many state, deemed and private universities in India.' },
  { q: 'Which subjects can I choose?', a: 'You choose from languages (Section I), domain subjects (Section II) and the General Test (Section III). Which ones you need depends on the course and university you are targeting — always check their eligibility criteria.' },
  { q: 'Is the exam pattern shown here final?', a: 'No. The pattern, number of subjects, durations and marking can change every year. CUET Rankers keeps the basics handy, but always confirm details on the official NTA CUET website and the information bulletin.' },
  { q: 'When will the app launch?', a: 'We are building the mobile app now. This website is a preview of the experience. Join the waitlist and be the first to try it.' },
  { q: 'Is it free?', a: 'The early version will have a generous free tier. Pricing for advanced features will be announced closer to launch.' },
]
