import { Button } from '@/components/ui/button';
import { FileText, Github, Linkedin } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Contact', href: '#contact' },
];

export const TopNav = () => {
  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[min(1100px,94vw)] -translate-x-1/2 surface-card px-4 py-3" aria-label="Primary">
      <div className="flex items-center justify-between gap-4">
        <a href="#home" className="font-display text-sm md:text-base font-bold tracking-tight">
          Pawan <span className="text-primary">Ghule</span>
        </a>

        <div className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="subtle-nav-link hover:text-foreground transition-colors duration-300">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://projexworks.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex rounded-full border border-border/80 morph-island morph-island-soft px-3 py-1.5 text-xs hover:bg-secondary transition-colors"
            aria-label="Open ProjexWorks website"
          >
            ProjexWorks
          </a>
          <a
            href="https://linkedin.com/in/pawanghule19"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border/80 morph-island p-2 hover:bg-secondary transition-colors"
            aria-label="Open LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/pawanghule19"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-border/80 morph-island p-2 hover:bg-secondary transition-colors"
            aria-label="Open GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <Button asChild size="sm" className="rounded-full morph-island px-4">
            <a href="/resume/Pawan-Ghule-Resume.pdf" target="_blank" rel="noopener noreferrer">
              <FileText className="h-4 w-4" /> Resume
            </a>
          </Button>
        </div>
      </div>
    </nav>
  );
};
