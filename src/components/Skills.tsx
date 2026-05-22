import { motion } from "motion/react";
import { LuBrainCircuit, LuDatabase, LuGitBranch, LuTerminal, LuGlobe, LuCpu } from "react-icons/lu";

// Data extracted directly from your CV
const SKILL_CATEGORIES = [
  {
    title: "Machine Learning & Data",
    icon: <LuBrainCircuit className="h-5 w-5 text-zinc-400" />,
    skills: ["PyTorch", "PyTorch Lightning", "TensorFlow", "Keras", "QKeras", "NumPy", "Pandas", "Scikit-Learn", "OpenCV", "WandB", "Spark"],
  },
  {
    title: "MLOps & DevOps",
    icon: <LuGitBranch className="h-5 w-5 text-zinc-400" />,
    skills: ["Kubernetes", "Docker", "CI/CD", "Git"],
  },
  {
    title: "Programming Languages",
    icon: <LuTerminal className="h-5 w-5 text-zinc-400" />,
    skills: ["C/C++", "Python", "MQL4/MQL5", "Java", "JavaScript", "R", "Scala"],
  },
  {
    title: "Databases",
    icon: <LuDatabase className="h-5 w-5 text-zinc-400" />,
    skills: ["MySQL", "SQLite", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    title: "Web Development",
    icon: <LuGlobe className="h-5 w-5 text-zinc-400" />,
    skills: ["Django", "React.js", "HTML/CSS/Bootstrap/MUI"],
  },
  {
    title: "CAD Tools & HDLs",
    icon: <LuCpu className="h-5 w-5 text-zinc-400" />,
    skills: ["Verilog", "Quartus", "ModelSim"],
  },
];

export default function Skills() {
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
            Technical Arsenal
          </h2>
          <p className="mt-4 text-zinc-400 max-w-2xl">
            A comprehensive overview of the frameworks, languages, and infrastructure tools I use to build autonomous agents and robust engineering systems.
          </p>
        </motion.div>

        {/* Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 hover:bg-zinc-900/80 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-zinc-100">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:text-zinc-50 hover:border-zinc-700"
                  >
                    {skill}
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