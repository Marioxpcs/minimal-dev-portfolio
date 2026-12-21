const experiences = [
  {
    role: "AI Product Engineering Intern",
    org: "TechX Labs",
    period: "May 2026 – Aug 2026 · Remote",
    bullets: [
      "Developed mock agent runners for an AI agent marketplace, mapping agent manifests to required tools and simulating outputs to validate execution contracts before live LLM integration",
      "Diagnosed and resolved hardcoded trace lookup failures, restoring accurate endpoint behavior across agent execution paths and preventing silent failures during sprint testing",
      "Authored Jest end-to-end tests for multi-step agent runs using mock tool-call traces, validating intermediate results and final outputs and establishing reusable test patterns",
      "Analyzed and standardized agent manifests, tool-call definitions, permission scopes, and input/output schemas across agent categories",
      "Built a FastAPI health endpoint and React marketplace cards displaying live agent metadata, including names, categories, ratings, and tags",
    ],
  },
  {
    role: "Freelance Web Developer",
    org: "Independent",
    period: "Oct 2024 – Present · Waterloo Region",
    bullets: [
      "Built a lead generation pipeline with Google Maps data extraction, qualification scoring, and automated outreach, identifying 10+ qualified trades businesses",
      "Design and deliver responsive websites and demo landing pages (HTML, CSS, Sass) for prospective painting, landscaping, and contracting clients",
    ],
  },
  {
    role: "Software Developer (Volunteer)",
    org: "Conestoga College – Google Developer Group",
    period: "Sep 2024 – Present · Waterloo, ON",
    bullets: [
      "Implemented three features over two sprints for a full-stack campus event app (React, TypeScript, Node.js)",
      "Developed five reusable React components adopted by two GDG project teams",
      "Oversee code reviews for a team of four, resolving 12+ API error-handling and state management issues",
    ],
  },
];

const Experience = () => {
  return (
    <section className="py-24 px-6" id="experience">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-mono font-semibold mb-12 section-fade">
          <span className="text-primary">/</span> experience
        </h2>
        <div className="space-y-12 section-fade delay-200">
          {experiences.map((exp, i) => (
            <article key={i} className="relative pl-6 border-l border-border">
              <div className="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-primary" />
              <div className="mb-2">
                <h3 className="text-xl font-mono font-medium">{exp.role}</h3>
                <p className="text-primary text-sm font-mono">{exp.org}</p>
              </div>
              <p className="text-sm text-muted-foreground mb-4 font-mono">
                {exp.period}
              </p>
              <ul className="space-y-2 text-secondary-foreground">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2">
                    <span className="text-primary shrink-0">→</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
