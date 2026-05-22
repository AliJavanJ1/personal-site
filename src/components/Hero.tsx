import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-start justify-center bg-zinc-950 px-6 text-zinc-50 md:px-20 lg:px-40">
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-3xl"
      >
        <h2 className="mb-2 font-mono text-sm tracking-tight text-zinc-400">
          — ALI JAVANI
        </h2>
        
        <h1 className="mb-6 text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
          AI Researcher & <br className="hidden sm:block" />
          Software Engineer.
        </h1>
        
        <p className="mb-8 text-lg leading-relaxed text-zinc-400 sm:text-xl">
          Currently pursuing my M.Sc. in Artificial Intelligence (IASD) at 
          <span className="text-zinc-200 font-medium"> Université Paris Dauphine - PSL</span>. 
          Specializing in Large Language Models, Reinforcement Learning, and high-performance Machine Learning systems.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4">
          <Button size="lg" className="bg-zinc-50 text-zinc-950 hover:bg-zinc-200" asChild>
            <a href="mailto:aj.ali.javani@gmail.com">
              <LuMail className="mr-2 h-4 w-4" />
              Contact Me
            </a>
          </Button>
          
          {/* Subtle secondary buttons for social links */}
          <Button variant="outline" size="lg" className="border-zinc-800 bg-transparent text-zinc-300 hover:bg-zinc-900 hover:text-zinc-50" asChild>
            <a href="https://github.com/AliJavanJ1" target="_blank" rel="noreferrer">
              <LuGithub className="mr-2 h-4 w-4" />
              GitHub
            </a>
          </Button>
          
          <Button variant="outline" size="lg" className="border-zinc-800 bg-transparent text-zinc-300 hover:bg-zinc-900 hover:text-zinc-50" asChild>
            <a href="https://www.linkedin.com/in/ali-javani-aj/" target="_blank" rel="noreferrer">
              <LuLinkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </a>
          </Button>
        </div>

        {/* Highlight Callout */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-12 border-l-2 border-zinc-800 pl-4"
        >
          <p className="text-sm text-zinc-500">
            <strong className="text-zinc-300">Latest Work:</strong> Quantized ML on radiation-hardened FPGAs for High Energy Physics at CERN.
          </p>
        </motion.div>

      </motion.div>
    </section>
  );
}