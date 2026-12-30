/**
 * projects.ts
 * -----------
 * Contains all project data extracted from the resume.
 * Each project has a unique slug used for routing to its detail page.
 * Import this wherever you need project information — never hardcode
 * project data inside components.
 */

/** Shape of a single project */
export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  /** Overrides the default "Live" / "Live Demo" link text */
  liveLabel?: string;
  year: string;
}

/** All projects — order matches the resume */
export const projects: Project[] = [
  {
    slug: "india-utils",
    title: "india-utils",
    tagline: "Published npm Package · Indian Identifier Validation",
    description:
      "A zero-dependency npm package that answers one question about a string: is this a well-formed Indian identifier, and if so, what is its canonical form? Seven identifier types plus rupee formatting, in ~200 lines of TypeScript across 9 modules — 18 functions, 34 tests, 5.7 kB packed, shipping ESM, CJS and types.",
    features: [
      "Real check digits, not just shape matching. Most Indian-validation code in the wild is a regex that checks the pattern and stops, but GSTIN and Aadhaar both carry genuine checksums — so a transposed Aadhaar digit or a typo like 27AAPFU0939F1ZX matches the regex perfectly and is still wrong.",
      "Verhoeff checksum for Aadhaar, implemented over the dihedral group D5 as three lookup tables and a nine-line loop. Arithmetic mod-10 misses transpositions; D5 is non-commutative, which is exactly why ...ab... and ...ba... land on different elements. It catches 100% of single-digit errors and 100% of adjacent swaps.",
      "The checksum tables are proven, not asserted. Hand-transcribed 10×10 tables are precisely the kind of thing that gets one cell wrong and still passes every happy-path test, so the suite mutation-tests them: 200 generated numbers × 12 positions × 9 wrong digits, every one required to fail. Property-based testing from a seeded 5-line LCG rather than a dependency, so any failure reproduces exactly.",
      "GSTIN validation runs four independent gates — shape, state code (01–38 plus 97 and 99), the embedded PAN, and a mod-36 weighted check character that folds each product back into base 36 the way Luhn does in base 10. It validates the embedded PAN by calling isValidPAN, the one piece of cross-module reuse in the codebase and the correct one: a GSTIN carrying an impossible PAN is an impossible GSTIN.",
      "Dual ESM/CJS build with separate .d.ts and .d.cts declarations, verified in CI by are-the-types-wrong against the actual packed tarball — the only way to prove dual-build type resolution works instead of trusting the exports map. Shipping one .d.ts for both paths is the classic bug that leaves a package silently untyped for CJS consumers for years.",
      "Released through Changesets with OIDC trusted publishing, so no NPM_TOKEN exists in the repository to leak — GitHub proves the workflow's identity to npm directly. CI runs lint, typecheck, tests, build and the type-resolution check across Node 18, 20 and 22.",
      "Scope stated honestly: a true means well-formed, never issued. The README carries a dedicated checksum column showing two of seven identifiers have real check digits and five are shape checks by definition, and a 'What this does not do' section covering what each validator cannot confirm.",
    ],
    techStack: [
      "TypeScript",
      "Node.js",
      "tsup",
      "Vitest",
      "Biome",
      "Changesets",
      "GitHub Actions",
      "npm",
    ],
    githubUrl: "https://github.com/himayurjogade/india-utils",
    liveUrl: "https://www.npmjs.com/package/india-utils",
    liveLabel: "View on npm",
    year: "2026",
  },
  {
    slug: "concord",
    title: "Concord",
    tagline: "Distributed Real-Time Collaborative Editor",
    description:
      "A distributed real-time collaborative editor running on three replicated coordinator nodes behind a stateless gateway, with low-latency sync over WebSocket, sub-3s leader failover, and data recovery after a full cluster restart.",
    features: [
      "Raft-style leader election with randomized timeouts, terms, and majority quorum, plus heartbeat-based failure detection and piggybacked replication",
      "Concurrent edits resolved using vector clocks and Lamport timestamps so no keystroke is lost when two people type at once",
      "Five services containerized with Docker Compose using health checks and readiness gating",
      "Sub-3s leader failover verified by killing the leader mid-session, with state recovered after cluster restart",
    ],
    techStack: [
      "Node.js",
      "Express",
      "React",
      "WebSocket",
      "WebRTC",
      "Docker Compose",
    ],
    githubUrl: "https://github.com/himayurjogade/Concord",
    liveUrl: "",    // Runs as a local multi-node cluster
    year: "2026",
  },
  {
    slug: "stride",
    title: "Stride",
    tagline: "Team Project Management Platform",
    description:
      "A REST API backend for a team project management platform, covering projects, member invites, and task collaboration — designed as an alternative to tools like Trello or Asana.",
    features: [
      "Role-based access control enforced through Express middleware with three roles — Owner, Admin, and Member",
      "Analytics dashboard showing task distribution, completion rates, and 14-day activity trends",
      "Kanban board with drag-and-drop task management across columns",
      "Team collaboration features including project invitations and member management",
    ],
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    githubUrl: "https://github.com/himayurjogade/Stride",
    liveUrl: "https://stride-bfg1.onrender.com/",
    year: "2026",
  },
  {
    slug: "job-tracker",
    title: "Job Tracker",
    tagline: "Personal Job Application Tracker",
    description:
      "A personal job application tracker to help students manage and monitor their internship search, with a Node.js/Express backend handling application CRUD, pipeline status updates, and reminder logic.",
    features: [
      "User authentication with JWT and bcrypt so each user sees only their own data",
      "Protected REST API endpoints with middleware-based token verification",
      "Dashboard with Recharts charts showing application volume over time and status breakdown",
      "Deployed frontend on Vercel and backend on Render with MongoDB Atlas",
      "CSV export of all applications for offline reference",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "JWT",
      "Recharts",
    ],
    githubUrl: "https://github.com/himayurjogade/job-tracker",
    liveUrl: "https://job-tracker-kappa-nine.vercel.app",
    year: "2026",
  },
  {
    slug: "banking-system-simulator",
    title: "Banking System Simulator",
    tagline: "Console-based Banking System in C++",
    description:
      "A console-based banking system built in C++ applying core OOP concepts — classes, inheritance, polymorphism, and abstraction — in depth.",
    features: [
      "Abstract base class Account with pure virtual functions, inherited by SavingsAccount and CurrentAccount with custom withdrawal rules",
      "Runtime polymorphism using base class pointers in an STL vector to manage multiple account types through a unified interface",
      "Encapsulation to protect balance data and dynamic memory allocation with new/delete for heap-managed objects",
    ],
    techStack: ["C++"],
    githubUrl: "https://github.com/himayurjogade/Banking-System-Simulator",
    liveUrl: "",    // No live URL for a console application
    year: "2026",
  },
];

/**
 * Look up a single project by its slug.
 * Returns undefined if no project matches.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
