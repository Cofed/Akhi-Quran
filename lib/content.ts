// All editable content lives here — a single file that admins can update
// without touching components.

export const site = {
  name: "Quran with Akhi",
  tagline: "Learn the Quran with Confidence.",
  description:
    "Live online Quran classes focused on Quran reading, Tajweed, and memorization in a welcoming and supportive environment.",
  phone: "725-315-1011",
  phoneTel: "+17253151011",
  email: "akhiammar7@gmail.com",
  cashApp: "$AkhiAmmar",
  price: "$15",
  priceInterval: "Month",
  trial: "One Week Free Trial",
};

// Update this field before every class session. It drives the Zoom CTA.
export const zoom = {
  heading: "Live Zoom Classes",
  // Replace with the current session link; leave "" to show an "Updating soon" state.
  joinUrl: "",
  label: "Join Current Zoom Class",
  note: "The Zoom link is updated before each scheduled class.",
};

export type ScheduleDay = {
  day: string;
  time?: string; // if omitted, shows as Break
  note?: string;
};

export const schedule: ScheduleDay[] = [
  { day: "Monday", time: "4:00 PM – 6:00 PM" },
  { day: "Tuesday", time: "4:00 PM – 6:00 PM" },
  { day: "Wednesday", time: "4:00 PM – 6:00 PM" },
  { day: "Thursday", note: "Break" },
  { day: "Friday", note: "Break" },
  { day: "Saturday", time: "11:30 AM – 1:00 PM" },
  { day: "Sunday", time: "11:30 AM – 1:00 PM" },
];

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Classes", href: "#classes" },
  { label: "Schedule", href: "#schedule" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const aboutPillars = [
  {
    title: "Quran Reading",
    text: "Read the Arabic Quran with fluency, clarity, and confidence.",
  },
  {
    title: "Tajweed",
    text: "Master the rules of recitation, from makhārij to ghunnah, with patient correction.",
  },
  {
    title: "Memorization (Hifz)",
    text: "Build a structured, sustainable memorization plan tailored to your level.",
  },
  {
    title: "Correct Pronunciation",
    text: "Refine every letter so your recitation sounds clear and accurate.",
  },
  {
    title: "Building Consistency",
    text: "Cultivate a daily relationship with the Quran through small, consistent steps.",
  },
  {
    title: "Islamic Manners",
    text: "Learn the adab of recitation and how to approach the Book of Allah with respect.",
  },
];

export const reminders = [
  {
    text: "The best among you are those who learn the Qur'an and teach it.",
    source: "Sahih al-Bukhari",
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
  },
  {
    text: "Indeed, this Qur'an guides to that which is most suitable.",
    source: "The Noble Qur'an — al-Isrā' 17:9",
    arabic: "إِنَّ هَٰذَا الْقُرْآنَ يَهْدِي لِلَّتِي هِيَ أَقْوَمُ",
  },
  {
    text: "Whoever reads a letter from the Book of Allah will have a reward, and that reward is multiplied tenfold.",
    source: "Jami' at-Tirmidhi (authentic)",
    arabic:
      "مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالْحَسَنَةُ بِعَشْرِ أَمْثَالِهَا",
  },
];

export const features = [
  { icon: "BookOpen", title: "Quran Reading", text: "From alphabet to fluent recitation." },
  { icon: "Moon", title: "Tajweed", text: "Precise rules, gentle correction." },
  { icon: "Mosque", title: "Memorization (Hifz)", text: "Structured revision and new lesson plans." },
  { icon: "Target", title: "Beginner Friendly", text: "No experience required — start with the basics." },
  { icon: "Laptop", title: "Online Zoom Classes", text: "Learn live from anywhere in the world." },
  { icon: "Users", title: "Live Instruction", text: "Real-time feedback from a qualified teacher." },
  { icon: "Calendar", title: "Weekly Schedule", text: "Consistent, predictable class times." },
  { icon: "Trophy", title: "Progress Tracking", text: "Clear milestones for reading and hifz." },
  { icon: "TrendingUp", title: "Personal Improvement", text: "Goals tailored to your pace and level." },
  { icon: "Mic", title: "Recitation Practice", text: "Confident, repeated recitation drills." },
];

export const pricingBenefits = [
  "Unlimited weekly classes",
  "Live Zoom sessions",
  "Beginner friendly",
  "Tajweed support",
  "Memorization guidance",
  "Progress tracking",
  "Community support",
];

export const testimonials = [
  {
    name: "Aisha R.",
    role: "Student — Beginner",
    quote:
      "I used to be nervous about reciting out loud. The classes are patient, structured, and I finally feel progress every week.",
  },
  {
    name: "Yusuf K.",
    role: "Student — Hifz",
    quote:
      "The memorization plan is realistic. Alhamdulillah, I have retained more in three months than in years of trying alone.",
  },
  {
    name: "Maryam H.",
    role: "Parent",
    quote:
      "My son looks forward to every class. The teacher is kind, consistent, and genuinely invested in his learning.",
  },
  {
    name: "Ibrahim T.",
    role: "Student — Tajweed",
    quote:
      "Small corrections that completely changed my recitation. Professional, respectful, and encouraging.",
  },
  {
    name: "Fatima S.",
    role: "Student — Working professional",
    quote:
      "The schedule fits my life. The sessions are focused, efficient, and the guidance feels sincere. Highly recommend.",
  },
  {
    name: "Omar D.",
    role: "Student — Intermediate",
    quote:
      "A premium learning experience without any pressure. Everything is organized and the feedback is always constructive.",
  },
];

export const faq = [
  {
    q: "Do I need any experience before joining?",
    a: "No. Absolute beginners are welcome — classes are structured to take you from your very first letters to confident recitation.",
  },
  {
    q: "What age groups are accepted?",
    a: "We welcome students of all ages, including children (with a parent/guardian) and adults. You're never too young or too old to connect with the Quran.",
  },
  {
    q: "How are classes taught?",
    a: "Classes are taught live over Zoom with real-time feedback, recitation practice, correction, and structured homework or revision.",
  },
  {
    q: "What do I need before joining?",
    a: "A reliable internet connection, a device that can run Zoom, a notebook, and a copy of the Quran (physical or digital). A quiet space helps too.",
  },
  {
    q: "How do payments work?",
    a: "You start with a free one-week trial. After that, tuition is $15/month. Accepted payment methods are listed on this page and may expand over time.",
  },
  {
    q: "How do I join the Zoom class?",
    a: "Use the “Join Current Zoom Class” button at class time. The link is refreshed before every session — check back a few minutes before class begins.",
  },
];
