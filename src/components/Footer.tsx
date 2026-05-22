import { LuGithub, LuLinkedin, LuMail } from "react-icons/lu";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/50 bg-zinc-950 px-6 py-12 text-zinc-400 md:px-20 lg:px-40">
      <div className="mx-auto max-w-5xl flex flex-col justify-between gap-8 md:flex-row md:items-center">
        
        {/* Left Side: Brand & Status */}
        <div className="flex flex-col items-start">
          <h2 className="text-xl font-bold tracking-tight text-zinc-100">Ali Javani</h2>
          <p className="mt-1 text-sm text-zinc-400">AI Researcher & Software Engineer</p>
          
          {/* Pulsing Availability Indicator */}
          <div className="mt-4 flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/50 px-3 py-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-zinc-300">Open to research collaborations</span>
          </div>
        </div>

        {/* Right Side: Social Links */}
        <div className="flex gap-4">
          <a 
            href="https://github.com/AliJavanJ1" 
            target="_blank" 
            rel="noreferrer" 
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 transition-colors hover:bg-zinc-800 hover:text-zinc-50"
            aria-label="GitHub"
          >
            <LuGithub className="h-4 w-4" />
          </a>
          <a 
            href="https://www.linkedin.com/in/ali-javani-aj/" 
            target="_blank" 
            rel="noreferrer" 
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 transition-colors hover:bg-zinc-800 hover:text-zinc-50"
            aria-label="LinkedIn"
          >
            <LuLinkedin className="h-4 w-4" />
          </a>
          <a 
            href="mailto:aj.ali.javani@gmail.com" 
            className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 transition-colors hover:bg-zinc-800 hover:text-zinc-50"
            aria-label="Email"
          >
            <LuMail className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Bottom Legal / Tech Stack */}
      <div className="mx-auto mt-12 flex max-w-5xl flex-col items-center justify-between gap-4 border-t border-zinc-800/50 pt-8 text-xs text-zinc-600 md:flex-row text-center md:text-left">
        <p>© {new Date().getFullYear()} Ali Javani. All rights reserved.</p>
        <p>
          Engineered with <span className="font-medium text-zinc-400">Astro</span>, <span className="font-medium text-zinc-400">React</span>, and <span className="font-medium text-zinc-400">Tailwind v4</span>.
        </p>
      </div>
    </footer>
  );
}