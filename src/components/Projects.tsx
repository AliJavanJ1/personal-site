import { motion } from "motion/react";
import { LuGithub, LuExternalLink, LuFolderGit2, LuTrophy } from "react-icons/lu";

const PROJECTS = [
  {
    title: "WeCare Recommender Systems",
    description: "Ranked #1 among M2 Master 2025 groups. Implemented and ensembled advanced matrix completion models including Neural CF (NeuMF), Deep-MF, bias-aware ALS, and Graph Neural Networks (GCN/GAT).",
    tech: ["PyTorch", "GNNs", "NeuMF", "ALS", "Collaborative Filtering"],
    github: "https://github.com/AliJavanJ1/wecare-2025-recommender-systems",
    demo: "https://www.lamsade.dauphine.fr/~testplatform/prds-a1/results/2025102202.html", // Links to official leaderboard
    featured: true,
  },
  {
    title: "Nucleus Sampling LLM Engine",
    description: "Replication of 'The Curious Case of Neural Text Degeneration'. Built a custom generation engine using Hugging Face Transformers to evaluate top-p, top-k, and beam search decoding strategies on Qwen and GPT-2 models using KV caching.",
    tech: ["Python", "Hugging Face", "LLMs", "Transformers", "KV Caching"],
    github: "https://github.com/AliJavanJ1/nucleus-sampling-llm-project-iasd-2025",
    demo: "", 
    featured: true,
  },
  {
    title: "Agentic Zork",
    description: "An autonomous Large Language Model agent that uses the ReAct methodology to map out, navigate, and solve classic text-based adventure games.",
    tech: ["Python", "LangChain", "LLMs", "Reinforcement Learning"],
    github: "https://github.com/AliJavanJ1", // Update this URL if you have a specific repo for it
    demo: "",
    featured: true,
  }
];

export default function Projects() {
  return (
    <section className="bg-zinc-950 px-6 py-24 text-zinc-50 md:px-20 lg:px-40">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Featured Architecture
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl">
            A selection of my academic research, full-stack applications, and experimental AI agents.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/30 p-6 transition-all duration-300 hover:-translate-y-2 hover:bg-zinc-900/60 hover:shadow-2xl hover:shadow-zinc-900/50"
            >
              {/* Top Section: Icons & Title */}
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-800/50 text-zinc-300">
                    {/* If it's the #1 ranked project, show a Trophy icon instead of a Folder */}
                    {project.title.includes("WeCare") ? <LuTrophy className="h-5 w-5 text-amber-400" /> : <LuFolderGit2 className="h-5 w-5" />}
                  </div>
                  <div className="flex gap-3 text-zinc-400">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-zinc-50 transition-colors">
                        <LuGithub className="h-5 w-5" />
                      </a>
                    )}
                    {project.demo && (
                      <a href={project.demo} target="_blank" rel="noreferrer" className="hover:text-zinc-50 transition-colors">
                        <LuExternalLink className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="mb-3 text-xl font-bold text-zinc-100 group-hover:text-zinc-50">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-400 mb-6">
                  {project.description}
                </p>
              </div>

              {/* Bottom Section: Tech Stack Tags */}
              <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-zinc-800/50">
                {project.tech.map((tech) => (
                  <span key={tech} className="text-xs font-mono text-zinc-500">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}