import photoAsset from "@/assets/vedant-silhouette.png.asset.json";

// All the text shown on the portfolio lives here.
// Anything with `placeholder: true` (or wrapped in [square brackets]) is not in the
// résumé or LinkedIn profile and should be replaced with real details.

export type Text = { text: string; placeholder?: boolean };

export const profile = {
  name: "Vedant Dandge",
  headline: "Full Stack Developer · Python & Software Development · Web Development & Automation",
  tagline: "Building a tech future.",
  location: "Pune, Maharashtra, India",
  email: "dandgevedant5@gmail.com",
  linkedin: "https://www.linkedin.com/in/vedant-dandge-481058319",
  linkedinLabel: "linkedin.com/in/vedant-dandge-481058319",
  github: "https://github.com/dnadgevedant5-cell",
  githubLabel: "github.com/dnadgevedant5-cell",
  role: "Full Stack Developer",
  // Your photo. Set this to null to show a marked placeholder instead.
  photo: photoAsset.url as string | null,
};

export const hero = {
  titleLead: "Building a",
  titleAccent: "tech future.",
  intro:
    "Electronics & Telecommunication Engineering student in Pune, working across full stack development, machine learning and automation.",
  status: "Third-year B.E. student · Trinity Academy of Engineering",
  currently: "Campus Ambassador at E-Cell, IIT Bombay",
  chips: ["Python · C++", "Generative AI", "SQL · Git", "HTML · CSS"],
  stats: [
    { value: "8.41", suffix: "", label: "CGPA", detail: "Out of 10 · SPPU" },
    { value: "2", suffix: "×", label: "Smart India Hackathon", detail: "Member 2025 · Leader 2026" },
    { value: "4", suffix: "", label: "Languages spoken", detail: "English, Hindi, Marathi, German" },
  ],
  ticker: [
    "Full Stack Development",
    "Python & Software Development",
    "Web Development & Automation",
    "Pune, India",
  ],
  statements: ["Building a tech future", "Full Stack Developer", "Pune, India"],
};

export const about = {
  paragraphs: [
    "I'm an Electronics & Telecommunication Engineering student at Trinity Academy of Engineering, Pune, with a strong interest in full stack development, machine learning and automation.",
    "I've worked hands-on with Python, C++, Java, SQL, HTML and CSS across academic and machine learning projects, and went from team member at Smart India Hackathon 2025 to Team Leader in 2026.",
    "Alongside the code, I'm active in campus communities — GDG on Campus, E-Cell and IEEE — where I've learned to manage events, time and people professionally.",
  ],
  facts: [
    { label: "Degree", value: "B.E. Electronics & Telecommunication" },
    { label: "University", value: "Savitribai Phule Pune University" },
    { label: "Years", value: "2024 – 2028 · Third Year" },
    { label: "CGPA", value: "8.41 / 10" },
  ],
  strengths: ["Fast learner", "Problem-solving mindset", "Consistency", "Strong fundamentals"],
};

export type ExperienceItem = {
  role: string;
  company: string;
  dates: Text;
  location?: string;
  bullets: Text[];
};

const addHighlight = (hint: string): Text => ({
  text: `[Add a highlight — ${hint}]`,
  placeholder: true,
});

export const experience: ExperienceItem[] = [
  {
    role: "Campus Ambassador",
    company: "E-Cell, IIT Bombay",
    dates: { text: "Jul 2026 – Present" },
    location: "Pune, Maharashtra",
    bullets: [
      { text: "Represent E-Cell IIT Bombay on campus as its student ambassador." },
      addHighlight("e.g. events promoted, sign-ups driven or reach achieved"),
    ],
  },
  {
    role: "Secretary",
    company: "E-Cell TAE",
    dates: { text: "[Add start date] – Present", placeholder: true },
    location: "Pune, Maharashtra",
    bullets: [
      { text: "Serve as Secretary of the Entrepreneurship Cell at Trinity Academy of Engineering." },
      addHighlight("e.g. an event you organised or an initiative you led"),
    ],
  },
  {
    role: "Member",
    company: "IEEE",
    dates: { text: "Feb 2026 – Present" },
    location: "Pune, Maharashtra",
    bullets: [
      { text: "Co-ordinator at the IEEE International Conference hosted at my college." },
      addHighlight("e.g. your responsibilities or the scale of the conference"),
    ],
  },
  {
    role: "Media & Outreach Team Member",
    company: "Google Developer Groups on Campus — TAE",
    dates: { text: "Sep 2025 – Present" },
    location: "Pune, Maharashtra",
    bullets: [
      { text: "Part of the media and outreach team for the campus Google Developer Group." },
      addHighlight("e.g. campaigns run, content created or audience growth"),
    ],
  },
  {
    role: "Campus Ambassador",
    company: "Corizo",
    dates: { text: "Aug 2025 – Present" },
    location: "Maharashtra, India",
    bullets: [addHighlight("e.g. what you promote and the results so far")],
  },
  {
    role: "PR Team Member",
    company: "Trinity Academy of Engineering",
    dates: { text: "Jul 2025 – Present" },
    location: "Pune, Maharashtra",
    bullets: [addHighlight("e.g. events covered or communications you handled")],
  },
  {
    role: "Digital Marketing Intern",
    company: "Edwise International, Pune",
    dates: { text: "[Add internship dates]", placeholder: true },
    bullets: [
      { text: "Completed an internship in digital marketing." },
      addHighlight("e.g. channels you worked on or outcomes delivered"),
    ],
  },
];

export const skills: { category: string; items: Text[] }[] = [
  {
    category: "Programming Languages",
    items: [{ text: "Python" }, { text: "C++" }, { text: "Java" }, { text: "C" }, { text: "SQL" }],
  },
  {
    category: "Web Technologies",
    items: [
      { text: "HTML" },
      { text: "CSS" },
      { text: "[Add frameworks, e.g. JavaScript, React]", placeholder: true },
    ],
  },
  {
    category: "AI & Automation",
    items: [
      { text: "Machine Learning basics" },
      { text: "Generative AI" },
      { text: "Agentic AI" },
      { text: "Automation" },
    ],
  },
  {
    category: "Database & Tools",
    items: [
      { text: "SQL" },
      { text: "Git" },
      { text: "GitHub" },
      { text: "[Add more tools]", placeholder: true },
    ],
  },
  {
    category: "Leadership & Communication",
    items: [
      { text: "Team leadership" },
      { text: "Event management" },
      { text: "Time management" },
      { text: "Brand ambassadorship" },
      { text: "Product design" },
    ],
  },
  {
    category: "Languages",
    items: [{ text: "English" }, { text: "Hindi" }, { text: "Marathi" }, { text: "German" }],
  },
];

export type Project = {
  title: Text;
  kind: string;
  summary: Text;
  points: Text[];
  tags: string[];
  link?: Text;
};

export const projects: Project[] = [
  {
    title: { text: "AI Web Browser Agent with Privacy-First Encryption" },
    kind: "Project",
    summary: {
      text: "A privacy-first browser agent concept that minimises sensitive data exposure when working with cloud-based AI models.",
    },
    points: [
      { text: "On-device PII detection and adaptive redaction for passwords, account details and personal data." },
      { text: "Hybrid architecture: local visual perception, sanitised context, cloud reasoning and DOM-anchored actions." },
      { text: "Multi-method PII detection, DOM-based action verification and lightweight in-browser inference as safeguards." },
    ],
    tags: ["AI agents", "Privacy", "Browser automation"],
    link: { text: "[Add project link]", placeholder: true },
  },
  {
    title: { text: "Smart India Hackathon 2026 — Team Leader" },
    kind: "Hackathon",
    summary: {
      text: "Led a six-member team on a real-world problem statement about skill development, employment outcomes and skill gaps.",
    },
    points: [
      { text: "Coordinated research, frontend, backend and presentation work across the team." },
      { text: "Contributed to solution design and technical decisions under a tight timeline." },
    ],
    tags: ["Leadership", "Solution design"],
  },
  {
    title: { text: "Smart India Hackathon 2025 — Team Member" },
    kind: "Hackathon",
    summary: { text: "Took part in Smart India Hackathon as a team member before stepping up to lead in 2026." },
    points: [{ text: "[Add the problem statement and your contribution]", placeholder: true }],
    tags: ["Teamwork"],
  },
  {
    title: { text: "Open Source Connect India 2026 — Contributor" },
    kind: "Open source",
    summary: { text: "Contributor at Open Source Connect India 2026." },
    points: [{ text: "[Add what you contributed and a link to it]", placeholder: true }],
    tags: ["Open source"],
  },
  {
    title: { text: "[Add another project]", placeholder: true },
    kind: "Project",
    summary: {
      text: "[Describe a machine learning or web project in one or two sentences — what it does and what you built.]",
      placeholder: true,
    },
    points: [],
    tags: [],
    link: { text: "[Add project link]", placeholder: true },
  },
];

export const certifications: string[] = [
  "Digital Marketing Internship — Edwise International, Pune",
  "Basics of AI-ML",
];

export const education: ExperienceItem = {
  role: "B.E. Electronics & Telecommunication Engineering",
  company: "Trinity Academy of Engineering · Savitribai Phule Pune University",
  dates: { text: "2024 – 2028" },
  location: "Pune, Maharashtra",
  bullets: [{ text: "Currently in third year with a CGPA of 8.41 / 10." }],
};

export const recognition: { tag: string; title: string; detail: Text }[] = [
  {
    tag: "Smart India Hackathon 2026",
    title: "Team Leader",
    detail: {
      text: "Led a six-member team on a problem statement about skill development, employment outcomes and skill gaps.",
    },
  },
  {
    tag: "Smart India Hackathon 2025",
    title: "Team Member",
    detail: { text: "Took part as a team member before stepping up to lead in 2026." },
  },
  {
    tag: "IEEE International Conference",
    title: "Co-ordinator",
    detail: { text: "Co-ordinator at the IEEE International Conference hosted at my college." },
  },
  {
    tag: "Open Source Connect India 2026",
    title: "Contributor",
    detail: { text: "[Add what you contributed]", placeholder: true },
  },
];
