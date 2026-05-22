import { motion } from "motion/react";
import { LuBriefcase, LuFlaskConical, LuTerminal } from "react-icons/lu";

// We separate the data from the UI to keep the code clean and easy to update.
const EXPERIENCES = [
  {
    id: "cern",
    role: "Research Intern (Quantized ML on FPGA)",
    company: "CERN",
    location: "Geneva, Switzerland",
    date: "July 2025 — Sept 2025",
    icon: <LuFlaskConical className="h-5 w-5" />,
    description: [
      "Designed a mixed-precision Autoencoder for the LHCb PicoCal calorimeter, compressing signal pulses (32 samples → 2 latents).",
      "Implemented Quantization Aware Training (QAT) using QKeras and hls4ml, deploying on radiation-hardened FPGAs with O(10) ns inference latency.",
      "Diagnosed 'Dying ReLU' convergence failures, optimizing architecture for a 4x reduction in size without accuracy loss.",
    ],
  },
  {
    id: "risklab",
    role: "Research Assistant (ML in Finance)",
    company: "RiskLab - University of Toronto",
    location: "Remote",
    date: "Dec 2023 — Jun 2024",
    icon: <LuFlaskConical className="h-5 w-5" />,
    description: [
      "Explored stability selection and ensemble feature importance methodologies for robust financial ML feature engineering.",
      "Assessed novel VIX-driven conditional correlations via GRF to reduce hedge fund volatility versus standard factor models.",
      "Contributed to the RiskLabAI (PyPI) open-source package by implementing Lopez de Prado's ML techniques.",
    ],
  },
  {
    id: "wave",
    role: "Quantitative Researcher & Co-Founder",
    company: "Wave Technologies",
    location: "Isfahan, Iran",
    date: "Sept 2021 — Nov 2022",
    icon: <LuBriefcase className="h-5 w-5" />,
    description: [
      "Designed a distributed PyTorch training platform featuring logging, crash recovery, and hardware-efficient parallel training.",
      "Implemented LSTM, Autoencoder, and Transformer-based models for dynamic and static financial portfolio optimization.",
      "Built a Python-MQL bridge for seamless model integration, enabling rapid testing and production with caching acceleration.",
    ],
  },
  {
    id: "divar",
    role: "Back-end Developer Intern",
    company: "Divar",
    location: "Tehran, Iran",
    date: "Jun 2021 — Sept 2021",
    icon: <LuTerminal className="h-5 w-5" />,
    description: [
      "Implemented Kubernetes and Docker for scalable deployments and isolated development environment setups.",
      "Integrated Redis and Celery for asynchronous task management and set up CI/CD pipelines with comprehensive unit testing.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="bg-zinc-950 px-6 py-24 text-zinc-50 md:px-20 lg:px-40">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-12 text-3xl font-bold tracking-tight sm:text-4xl">
            Experience & Research
          </h2>
        </motion.div>

        <div className="relative border-l border-zinc-800 pl-8 space-y-12">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline Dot & Icon */}
              <div className="absolute -left-[53px] mt-1 flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400">
                {exp.icon}
              </div>

              {/* Content Card */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-zinc-100">{exp.role}</h3>
                  <p className="text-zinc-400 font-medium">
                    {exp.company} <span className="mx-2 text-zinc-700">•</span> {exp.location}
                  </p>
                </div>
                <span className="mt-2 inline-block rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-400 sm:mt-0 border border-zinc-800">
                  {exp.date}
                </span>
              </div>

              <ul className="space-y-3 text-zinc-400 text-sm leading-relaxed">
                {exp.description.map((bullet, i) => (
                  <li key={i} className="flex">
                    <span className="mr-2 text-zinc-600">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}