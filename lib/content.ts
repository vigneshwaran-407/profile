/**
 * Single source of truth for all site copy. Replace the placeholder values
 * below with real details — every page and widget reads from here.
 */

export type SocialKey = "github" | "linkedin" | "x" | "dribbble" | "instagram" | "email";

export const site = {
  url: "https://example.com",
  name: "Vigneshwaran",
};

export const profile = {
  name: "Vigneshwaran",
  fullName: "Vigneshwaran",
  initials: "V",
  role: "MBBS Student",
  institution: "Government Medical College, Namakkal",
  institutionShort: "GMC Namakkal",
  batch: { name: "Zhagaram", year: 2024 },
  year: "Pre-final year",
  yearShort: "III MBBS",
  tagline:
    "Pre-final year MBBS student at Government Medical College, Namakkal, learning both the science and the art of caring for people.",
  location: "Namakkal, Tamil Nadu",
  email: "r.vigneshwaran407@gmail.com",
  languages: "Tamil, English",
  photo: "/vignesh.jpg",
  bio: [
    "I'm Vigneshwaran, part of Zhagaram — the 2024 MBBS batch. To me, medicine is equal parts science and service.",
    "I want to understand how the body works, and learn how to show up for people when they need it most.",
    "Outside lectures and postings, I volunteer at health camps, sketch anatomy and help juniors find their footing.",
  ],
};


export const socials: { key: SocialKey; label: string; href: string; handle: string }[] = [
  { key: "instagram", label: "Instagram", href: "https://instagram.com/marvelous.dude", handle: "@marvelous.dude" },
];

export const stats = [
  { label: "Year of MBBS", value: "III", suffix: "" },
  { label: "Health camps", value: "5", suffix: "+" },
  { label: "People screened", value: "300", suffix: "+" },
  { label: "Students trained in CPR", value: "150", suffix: "+" },
];

export const values = [
  { title: "Patient first", body: "Every lesson eventually leads back to a person who needs care." },
  { title: "Learn every day", body: "Medicine rewards curiosity and quiet, daily consistency." },
  { title: "Kindness is clinical", body: "Listening well is the very first examination." },
];

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  year: string;
  role: string;
  category: "Academic" | "Community" | "Research" | "Creative";
  tags: string[];
  gradient: [string, string];
  metrics: { label: string; value: string }[];
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "community-health-camps",
    title: "Community Health Camps",
    summary: "Volunteering at screening camps across villages in Namakkal district.",
    description: [
      "Alongside batchmates and the Department of Community Medicine, I help run screening camps — checking blood pressure, blood sugar and haemoglobin, and talking with families about nutrition and hygiene.",
      "These camps are where textbook epidemiology becomes real people, real homes and real conversations.",
    ],
    year: "2025",
    role: "Volunteer",
    category: "Community",
    tags: ["Community Medicine", "Screening", "Outreach"],
    gradient: ["#0097b8", "#34d399"],
    metrics: [
      { label: "Camps attended", value: "5+" },
      { label: "Villages", value: "4" },
      { label: "People screened", value: "300+" },
    ],
    featured: true,
  },
  {
    slug: "anatomy-sketchbook",
    title: "Anatomy Sketchbook",
    summary: "Hand-drawn, colour-coded anatomy diagrams from first year.",
    description: [
      "Drawing helped me understand anatomy far better than reading alone. Through first year, I built a sketchbook of regions, nerve pathways and vascular supply — later shared with juniors as revision notes.",
    ],
    year: "2025",
    role: "Author & Illustrator",
    category: "Academic",
    tags: ["Anatomy", "Illustration", "Notes"],
    gradient: ["#6b47ff", "#f2547f"],
    metrics: [
      { label: "Diagrams", value: "120+" },
      { label: "Body regions", value: "8" },
      { label: "Shared with", value: "Juniors" },
    ],
    featured: true,
  },
  {
    slug: "zhagaram-batch",
    title: "Zhagaram Batch Initiatives",
    summary: "Events, celebrations and memories from the batch of 2024.",
    description: [
      "Zhagaram is more than a batch name — it's the people I'll grow into doctors with. I help organise batch events, cultural programmes and the small traditions that make college feel like home.",
    ],
    year: "2024",
    role: "Batch member",
    category: "Creative",
    tags: ["Zhagaram", "Events", "Community"],
    gradient: ["#a78bfa", "#f472b6"],
    metrics: [
      { label: "Batch", value: "2024" },
      { label: "Events", value: "6+" },
      { label: "Memories", value: "∞" },
    ],
    featured: true,
  },
  {
    slug: "first-aid-for-everyone",
    title: "First Aid for Everyone",
    summary: "Teaching CPR and basic first aid to school students.",
    description: [
      "A small awareness initiative teaching school students how to respond to emergencies — CPR, choking, bleeding and burns — in simple, hands-on sessions.",
    ],
    year: "2025",
    role: "Volunteer trainer",
    category: "Community",
    tags: ["BLS", "Awareness", "Schools"],
    gradient: ["#f59e0b", "#ef4444"],
    metrics: [
      { label: "Sessions", value: "3" },
      { label: "Students", value: "150+" },
      { label: "Skills taught", value: "5" },
    ],
  },
  {
    slug: "anaemia-awareness-study",
    title: "Anaemia Awareness Study",
    summary: "A proposed student research project on anaemia awareness in adolescents.",
    description: [
      "A short-term research proposal exploring awareness of anaemia and iron-rich diets among adolescent girls in rural Namakkal — my first step into research methodology.",
    ],
    year: "2026",
    role: "Student researcher",
    category: "Research",
    tags: ["Research", "Nutrition", "Public health"],
    gradient: ["#22c55e", "#0ea5e9"],
    metrics: [
      { label: "Stage", value: "Proposal" },
      { label: "Sample", value: "200" },
      { label: "Duration", value: "2 months" },
    ],
  },
  {
    slug: "revision-notes",
    title: "Revision Notes & Flashcards",
    summary: "Concise digital notes and spaced-repetition flashcards for exam revision.",
    description: [
      "Compact, exam-focused notes and spaced-repetition flashcards built for quick revision before tests — shared with batchmates and juniors.",
    ],
    year: "2026",
    role: "Author",
    category: "Academic",
    tags: ["Revision", "Flashcards", "Notes"],
    gradient: ["#6b47ff", "#00b4d8"],
    metrics: [
      { label: "Flashcards", value: "900+" },
      { label: "Shared with", value: "Batch" },
      { label: "Updated", value: "Weekly" },
    ],
  },
];

export const experience = [
  {
    role: "MBBS — Pre-final year",
    period: "2026 — Present",
    summary: "Third year: longer clinical postings, bedside learning and community field visits — building the habits of a working clinician.",
    achievements: ["Clinical postings across wards and outpatient departments", "Case presentations and bedside teaching", "Community field visits and health camps"],
  },
  {
    role: "MBBS — Second year",
    period: "2025 — 2026",
    summary: "From how the body works to how it goes wrong, alongside the first regular ward postings.",
    achievements: ["Regular clinical postings begin", "Volunteering at screening camps", "Second professional examinations"],
  },
  {
    role: "MBBS — First year",
    period: "2024 — 2025",
    summary: "The foundation year — learning the structure and function of the human body.",
    achievements: ["Dissection hall and anatomy sketchbook", "Early clinical exposure", "First professional examinations"],
  },
  {
    role: "Joined medical school",
    period: "2024",
    summary: `Admitted to ${profile.institution} through NEET-UG and began the journey with the ${profile.batch.name} batch.`,
    achievements: ["Foundation course", "Met the people I'll become doctors with"],
  },
];

export const education = [
  { school: profile.institution, degree: "MBBS", period: `${profile.batch.year} — Present` },
];

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  body: string[];
  /** Margin notes, anchored to the end of paragraph `p` (0-based). */
  notes?: { p: number; text: string }[];
};

export const posts: Post[] = [
  {
    slug: "what-the-dissection-hall-taught-me",
    title: "What the dissection hall taught me",
    excerpt: "Gratitude, patience and humility — lessons from our first teachers.",
    date: "2026-11-18",
    readTime: "5 min",
    tag: "Reflection",
    body: [
      "Our first teacher in medical school never spoke a word. The cadaver in the anatomy hall taught us more than structure — it taught us gratitude for someone who gave their body so we could learn.",
      "Dissection is slow. It rewards patience, careful hands and humility. Somewhere between the brachial plexus and the coronary arteries, I stopped seeing it as a subject and started seeing it as a privilege.",
    ],
    notes: [
      { p: 0, text: "Body donors are often called our 'silent teachers'. Every session began with a moment of thanks." },
      { p: 1, text: "Five roots, three trunks, six divisions, three cords, five terminal branches — the plexus everyone draws a hundred times." },
    ],
  },
  {
    slug: "surviving-first-year-mbbs",
    title: "Surviving first year MBBS",
    excerpt: "Practical advice I wish someone had given me on day one.",
    date: "2026-09-02",
    readTime: "6 min",
    tag: "Advice",
    body: [
      "First year is overwhelming — new city, new friends and textbooks heavier than your bag. The trick isn't studying more hours; it's studying with a system.",
      "Attend dissections, draw everything, revise weekly and protect your sleep. And lean on your batch — nobody gets through MBBS alone.",
    ],
    notes: [{ p: 1, text: "Sleep is when memory consolidates. An all-nighter trades tomorrow's recall for tonight's reading." }],
  },
  {
    slug: "active-recall-for-medicos",
    title: "Active recall for medicos",
    excerpt: "How flashcards and spaced repetition changed the way I study.",
    date: "2026-06-21",
    readTime: "4 min",
    tag: "Study",
    body: [
      "Re-reading feels productive but rarely sticks. Testing yourself — with flashcards, past questions or explaining a topic to a friend — is what turns information into memory.",
    ],
  },
  {
    slug: "why-community-medicine-matters",
    title: "Why community medicine matters",
    excerpt: "What health camps taught me about medicine outside the hospital.",
    date: "2026-03-10",
    readTime: "5 min",
    tag: "Public health",
    body: [
      "Most health is decided long before anyone reaches a hospital — by water, food, sanitation and awareness. Health camps showed me that prevention is quiet, unglamorous and enormously powerful.",
    ],
  },
];

export const goals = [
  { label: "Clear pre-final exams", progress: 62 },
  { label: "Complete clinical case logbook", progress: 45 },
  { label: "BLS certification", progress: 80 },
  { label: "Volunteer at 8 camps", progress: 63 },
];
