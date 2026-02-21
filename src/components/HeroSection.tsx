import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ContainerTextFlip } from '@/components/ui/container-text-flip';
import { ArrowDown, ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';

const rotatingRoles = ['AI Product Builder', 'Full-Stack Developer', 'Future Cloud & DevOps Engineer'];
const rotatingHeroPhrases = ['clear and useful', 'fast and reliable', 'simple and scalable', 'human and intuitive'];

const headlineMetrics = [
  { label: 'Live Projects', value: '6+' },
  { label: 'Certifications', value: '6' },
  { label: 'Response Time', value: '<24h' },
];

const proofLinks = [
  { label: 'ProjexWorks', href: 'https://projexworks.in/' },
  { label: 'AI Chatbot', href: 'https://chatllmbypawan.vercel.app/' },
  { label: 'AI Nurse Repo', href: 'https://github.com/PawanTheGod/AiNurseUi' },
];

const showcaseCards = [
  {
    title: 'Startup Build',
    value: 'ProjexWorks',
    detail: 'Domain on Hostinger | Backend on Render',
  },
  {
    title: 'AI Systems',
    value: 'Chatbots + Realtime',
    detail: 'Practical product workflows, not demo-only projects',
  },
  {
    title: 'Execution Style',
    value: 'Design + Engineering',
    detail: 'Clean UX, stable backend, measurable output',
  },
];

export const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rotatingRoles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  return (
    <header id="home" className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24" aria-label="Portfolio hero section">
      <div className="absolute inset-0 mesh-bg" aria-hidden="true" />
      <div className="absolute inset-0 animated-grid opacity-35" aria-hidden="true" />
      <div className="absolute -top-16 left-[8%] w-40 h-40 rounded-full bg-primary/15 blur-3xl float-animation" aria-hidden="true" />
      <div className="absolute top-24 right-[8%] w-52 h-52 rounded-full bg-accent/15 blur-3xl float-animation" style={{ animationDelay: '1.4s' }} aria-hidden="true" />

      <main className="relative z-10 max-w-6xl mx-auto px-4 md:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/80 morph-island bg-card/70 px-4 py-2 text-sm text-muted-foreground mb-10">
          <Sparkles className="h-4 w-4 text-primary" />
          Pune, India | Open to internships and collaborations
        </div>

        <div className="mb-12 md:mb-14">
          <p className="text-note text-xl md:text-2xl text-muted-foreground mb-3">Hi, I&apos;m Pawan.</p>
          <h1 className="text-[2.2rem] sm:text-[3rem] md:text-[4.7rem] leading-[1.04] font-display font-extrabold tracking-tight text-foreground max-w-5xl">
            I blend engineering and product thinking to build interfaces that feel
            <ContainerTextFlip
              words={rotatingHeroPhrases}
              interval={2600}
              animationDuration={650}
              className="mx-2 min-w-[11ch] rounded-full bg-primary px-4 md:px-6 py-1.5 md:py-2 text-primary-foreground shadow-glow"
              textClassName="font-display"
            />
          </h1>
        </div>

        <div className="mb-10 md:mb-12 grid lg:grid-cols-3 gap-3 md:gap-4">
          {showcaseCards.map((card) => (
            <div key={card.title} className="surface-card hover-float-soft px-5 py-4 md:px-6 md:py-5">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground mb-2">{card.title}</p>
              <p className="text-lg md:text-2xl font-display font-semibold text-foreground mb-2">{card.value}</p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{card.detail}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4 md:space-y-5 mb-10 md:mb-12 max-w-4xl">
          <div className="surface-card hover-float-soft px-5 py-4 md:px-6 md:py-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1.5">Current Focus</p>
            <p className="text-lg md:text-2xl font-display font-semibold text-foreground">
              {rotatingRoles[roleIndex]}
            </p>
          </div>

          <div className="surface-card hover-float-soft px-5 py-4 md:px-6 md:py-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-1.5">What I Build</p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-4xl">
              I design and ship end-to-end products from AI chat workflows to cloud-backed monitoring systems,
              including ProjexWorks (domain on Hostinger, backend on Render).
            </p>
          </div>

          <div className="surface-card hover-float-soft px-5 py-4 md:px-6 md:py-5">
            <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground mb-2.5">Proof Links</p>
            <div className="flex flex-wrap gap-2.5">
              {proofLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border/80 morph-island morph-island-soft bg-background/75 px-3.5 py-2 text-sm hover:bg-secondary transition-colors"
                >
                  {item.label}
                  <ExternalLink className="h-3.5 w-3.5 text-primary" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-8 md:mb-10">
          <Button asChild variant="hero" size="lg" className="rounded-full morph-island px-7">
            <a href="#projects">
              Explore Projects <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-full morph-island px-7 border-2">
            <a href="/resume/Pawan-Ghule-Resume.pdf" target="_blank" rel="noopener noreferrer">
              View Resume
            </a>
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-xl">
          {headlineMetrics.map((item) => (
            <div key={item.label} className="surface-card morph-island-soft hover-float-soft px-4 py-3.5 text-center">
              <div className="text-lg md:text-xl font-display font-bold gradient-text">{item.value}</div>
              <div className="text-xs md:text-sm text-muted-foreground mt-1">{item.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 md:mt-14 flex items-center justify-center text-muted-foreground">
          <a href="#about" className="flex items-center gap-2 hover:text-foreground transition-colors">
            Scroll to explore <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      </main>
    </header>
  );
};
