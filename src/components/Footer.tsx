import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#07090D] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <p className="text-xs text-zinc-500">
          &copy; {year} {PROFILE.name} <span aria-hidden="true" className="mx-1.5">·</span>{' '}
          {PROFILE.university}, Bengaluru
        </p>

        <div className="flex items-center gap-6 text-xs font-medium text-zinc-400">
          <a href="#home" className="hover:text-white transition-colors">
            Top
          </a>
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
