export const focusAreas = [
  {
    slug: "health",
    title: "Health",
    description:
      "Tools that help people understand their wellbeing and build habits that last.",
  },
  {
    slug: "lifestyle",
    title: "Lifestyle",
    description:
      "Everyday products that make good choices feel natural, not like another chore.",
  },
  {
    slug: "careers",
    title: "Careers",
    description:
      "Smarter ways to find work, prepare for interviews, and move your career forward.",
  },
  {
    slug: "focus",
    title: "Focus",
    description:
      "Calm, purposeful tools for attention, planning, and getting meaningful work done.",
  },
  {
    slug: "education",
    title: "Education",
    description:
      "Learning experiences that meet people where they are and help knowledge stick.",
  },
] as const;

export const products = [
  {
    name: "Kigho",
    area: "Careers",
    summary:
      "ATS scoring, tailored CVs, a job tracker, interview prep, and follow-up drafts — a full application workflow in one place.",
    href: "https://www.kigho.com/",
    status: "live" as const,
  },
];
