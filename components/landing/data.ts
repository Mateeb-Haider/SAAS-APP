export interface LandingCompanion {
  id: string;
  name: string;
  subject: string;
  topic: string;
  duration: number;
}

export interface SubjectShowcase {
  key: string;
  label: string;
  tutor: string;
  topic: string;
  opener: string;
  color: string;
  accent: string;
}

// Example content for the landing page only. Real companions come from Supabase.
export const subjectShowcase: SubjectShowcase[] = [
  {
    key: "maths",
    label: "Maths",
    tutor: "Countsy, the Number Wizard",
    topic: "Derivatives & Integrals",
    opener:
      "Let's start with a picture: a derivative is just the slope of a curve at one exact moment.",
    color: "#FFE4B8",
    accent: "#B45309",
  },
  {
    key: "coding",
    label: "Coding",
    tutor: "Codey, the Logic Hacker",
    topic: "If / Else & Control Flow",
    opener:
      "Imagine your program standing at a fork in the road. An if-statement decides which path it takes.",
    color: "#E7DBFF",
    accent: "#6D28D9",
  },
  {
    key: "science",
    label: "Science",
    tutor: "Neura, the Brainy Explorer",
    topic: "Neural Networks of the Brain",
    opener:
      "Your brain has around 86 billion neurons. Let's see how just two of them talk to each other.",
    color: "#DDE7FF",
    accent: "#1D4ED8",
  },
  {
    key: "language",
    label: "Language",
    tutor: "Verba, the Vocabulary Builder",
    topic: "Confident English Conversation",
    opener:
      "Tell me about your weekend, and I'll help you say it with richer, more natural words.",
    color: "#D6F4FF",
    accent: "#0369A1",
  },
  {
    key: "history",
    label: "History",
    tutor: "Memo, the Memory Keeper",
    topic: "The Rise of Ancient Empires",
    opener:
      "Picture the banks of the Nile, 5,000 years ago. Why do you think cities grew right there?",
    color: "#FFE9D6",
    accent: "#C2410C",
  },
  {
    key: "economics",
    label: "Economics",
    tutor: "Penny, the Market Mind",
    topic: "Supply, Demand & Prices",
    opener:
      "Why do concert tickets cost more on Friday night? Let's uncover the hidden force behind it.",
    color: "#D6F8E6",
    accent: "#047857",
  },
];
