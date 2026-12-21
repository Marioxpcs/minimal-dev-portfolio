import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "toolreplay — Pytest Plugin for Testing LLM Agents",
    description:
      "Open-source pytest plugin that records and replays LLM agent tool calls, so agent tests run offline in CI without a live model. Includes assertions for tool order, JSON schema validation, token cost and latency, a CLI to diff traces, and cost tracking for OpenAI, Anthropic and LiteLLM responses. Tested across Python 3.10 to 3.12, with automated PyPI releases using trusted publishing.",
    tech: ["Python", "pytest", "Pydantic", "GitHub Actions", "PyPI"],
    github: "https://github.com/Marioxpcs/toolreplay",
    link: "https://pypi.org/project/toolreplay/",
  },
  {
    title: "Kakeru — Semantic Anime Recommendation Engine",
    description:
      "Full-stack recommendation engine that matches natural language queries against 1,050+ enriched anime titles. Built a vector search pipeline with Cohere embeddings and HNSW indexing on Supabase pgvector, and streamed Claude-generated explanations over SSE. Cut end-to-end recommendation latency from 28 seconds to under 5 by optimizing the query and embedding pipeline. Resolved Google OAuth session persistence issues and added content filtering.",
    tech: ["Python", "FastAPI", "Next.js", "Supabase (pgvector)", "Cohere Embeddings", "Claude API"],
  },
  {
    title: "NBA Predictive Analytics Engine",
    description:
      "Modular engine that estimates game win probabilities and player stat projections from historical games, player statistics, injury reports, projected lineups and roster continuity. Uses SQLite-backed caching and modular data pipelines, covered by 61 passing tests.",
    tech: ["Python", "pandas", "scikit-learn", "SQLite", "pytest"],
    github: "https://github.com/Marioxpcs/nba-predictive-analytics-engine",
  },
  {
    title: "Hive Job Match Agent — Open-Source Contribution (Aden, YC W24)",
    description:
      "Contributed a Job Match Agent to Hive, an open-source agentic framework built by YC-backed startup Aden, using the framework's graph-based execution model. Built a multi-node agent graph with fan-out/fan-in execution for parallel resume-to-job matching, leveraging LiteLLM for model-agnostic LLM calls and Pydantic v2 for output validation. Integrated MCP tool servers for web search (Google Custom Search API) and file I/O, enabling autonomous job listing evaluation.",
    tech: ["Python 3.11+", "Claude Sonnet", "LiteLLM", "Pydantic v2", "MCP", "FastMCP", "Textual TUI"],
  },
  {
    title: "DateMeNot — Satirical Bad-Date Generator",
    description:
      "Built at the Stupid Ideas Hackathon (Waterloo): a satirical web app generating bad date scenarios using the Claude API. Collaborated in a team of 3, handling full-stack development with Next.js and prompt engineering tuned for comedic output.",
    tech: ["Next.js", "TypeScript", "Claude API"],
  },
];

const Projects = () => {
  return (
    <section className="py-24 px-6" id="projects">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-mono font-semibold mb-12 section-fade">
          <span className="text-primary">/</span> projects
        </h2>
        <div className="space-y-6 section-fade delay-200">
          {projects.map((project, index) => (
            <article
              key={index}
              className="p-6 bg-card border border-border rounded-lg card-hover group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-mono font-medium group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex gap-3 text-muted-foreground">
                  {"github" in project && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="hover:text-primary transition-colors duration-300"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {"link" in project && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} project page`}
                      className="hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-secondary-foreground mb-4 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
