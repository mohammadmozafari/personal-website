export type ResumeItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
};

export type PostNote = {
  label: string;
  text: string;
};

export type PostSection = {
  heading: string;
  paragraphs: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readTime: string;
  tags: string[];
  dek: string;
  sections: PostSection[];
  notes: PostNote[];
};

export const profile = {
  name: "Your Name",
  title: "Writer, builder, and product-minded generalist",
  about:
    "I work across writing, product thinking, and web design, with a focus on clear structure and calm presentation. My past affiliations include work with selected clients, collaborative product teams, and a number of self-directed projects that taught me how to keep interfaces useful without making them noisy.",
  current:
    "Currently I am refining my writing practice, shaping smaller and more durable web projects, and keeping this site as a home for essays, professional notes, and future publishing.",
  affiliations:
    "Past affiliations include product teams, client collaborations, and independent work across editorial-style web projects.",
  currentAffiliations:
    "Current affiliations include my own projects, ongoing writing, and a steady focus on building and presenting thoughtful work online.",
  initials: "YN",
  location: "Your city, country",
  links: {
    email: "hello@example.com",
    github: "https://github.com/your-handle",
    githubLabel: "github.com/your-handle",
    cv: "/cv.pdf",
  },
};

export const posts: BlogPost[] = [
  {
    slug: "calm-interfaces-for-long-form-writing",
    title: "Designing calm interfaces for long-form writing",
    summary:
      "How to make an article page feel editorial, readable, and intentional without turning it into a museum piece.",
    date: "May 2026",
    readTime: "7 min read",
    tags: ["Typography", "Editorial", "Layouts"],
    dek:
      "A good article page should disappear enough for the writing to lead, while still offering structure, notes, and a strong visual rhythm.",
    sections: [
      {
        heading: "Start with measure, not decoration",
        paragraphs: [
          "The first decision is usually the width of the text column. If the line length is too long, reading becomes tiring. If it is too short, the page feels brittle. A compact measure around 60 to 75 characters gives the prose room to breathe without losing momentum [1].",
          "Once the measure is set, the rest of the page can stay restrained. A slim accent color, a clear heading hierarchy, and a sidebar for supporting notes are enough to make the page feel complete [2].",
        ],
      },
      {
        heading: "Let the sidebar do real work",
        paragraphs: [
          "The sidebar should not be ornamental. Use it for references, secondary claims, links, definitions, or short reminders that would interrupt the main flow if they lived inside the article itself [3].",
          "This keeps the article readable while still giving the page a second layer of information. The result feels more like a carefully edited spread than a standard blog template.",
        ],
      },
      {
        heading: "Keep motion small and purposeful",
        paragraphs: [
          "Subtle hover states are enough for a polished feel. Heavy entrance animations or floating decorations usually add more distraction than value. When the page is allowed to stay still, the typography and spacing do the work [4].",
          "That stillness is not empty. It creates focus. It lets the reader move at the pace of the writing instead of the pace of the interface.",
        ],
      },
    ],
    notes: [
      {
        label: "1",
        text: "Editorial reading widths usually sit near the classic 60 to 75 character range.",
      },
      {
        label: "2",
        text: "Use one accent color for links, active states, and subtle emphasis.",
      },
      {
        label: "3",
        text: "Side notes work best when they support, not repeat, the main text.",
      },
      {
        label: "4",
        text: "Respect prefers-reduced-motion and keep transitions short.",
      },
    ],
  },
  {
    slug: "building-a-personal-site-that-lasts",
    title: "Building a personal site that lasts",
    summary:
      "A practical structure for a personal website that can evolve into a stable home for writing, projects, and a resume.",
    date: "April 2026",
    readTime: "5 min read",
    tags: ["Strategy", "Personal site", "Publishing"],
    dek:
      "A durable personal site should be easy to update, easy to read, and calm enough that it still feels current months later.",
    sections: [
      {
        heading: "Keep the first screen simple",
        paragraphs: [
          "A personal site needs an introduction, a resume section, and a current-focus section. That is enough to communicate who you are, what you have done, and what you are doing now.",
          "The point is not to explain everything. The point is to create a clean first pass that invites deeper reading.",
        ],
      },
      {
        heading: "Build for future posts",
        paragraphs: [
          "A blog should already feel like a system before there are many posts. Shared metadata, a reliable sidebar, and consistent article spacing make later publishing much easier.",
          "When the structure is ready, new posts can be added without redesigning the page each time.",
        ],
      },
    ],
    notes: [
      {
        label: "1",
        text: "A durable homepage usually has a clear intro, work history, and current focus.",
      },
      {
        label: "2",
        text: "Reusability matters more than novelty for a personal publishing site.",
      },
    ],
  },
  {
    slug: "why-editorial-typography-feels-trustworthy",
    title: "Why editorial typography feels trustworthy",
    summary:
      "A look at why serif-led typography can make a personal site feel calm, serious, and memorable.",
    date: "March 2026",
    readTime: "6 min read",
    tags: ["Typography", "Trust", "Editorial"],
    dek:
      "Typography is the strongest visual signal on a content-first website. A good serif pairing can make the page feel like it was edited instead of generated.",
    sections: [
      {
        heading: "The tone of the text matters",
        paragraphs: [
          "A good editorial font does not just look refined. It changes the tone of the reading experience. The page feels less transactional and more considered.",
          "That tone is useful for personal websites because it supports both identity and substance.",
        ],
      },
      {
        heading: "Use contrast with restraint",
        paragraphs: [
          "A serif headline paired with a cleaner body style can create clear hierarchy without resorting to dramatic graphics. This keeps the site professional while still giving it personality.",
          "The trick is to keep the palette controlled so the typography stays in the foreground.",
        ],
      },
    ],
    notes: [
      {
        label: "1",
        text: "Editorial typography works best when the page does not compete with it.",
      },
      {
        label: "2",
        text: "High contrast should come from type hierarchy, not just color.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
