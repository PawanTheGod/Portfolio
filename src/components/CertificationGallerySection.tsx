import { ExternalLink } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useState } from 'react';

interface Certification {
  name: string;
  issuer: string;
  year: string;
  url: string;
  badge: string;
  coverClass: string;
  preview: string;
}

const certifications: Certification[] = [
  {
    name: 'Azure Fundamentals',
    issuer: 'Microsoft / Credly',
    year: '2025',
    url: 'https://www.credly.com/badges/4c054975-9da3-478b-98e3-7ee26ca6c5c3/linked_in_profile',
    badge: 'AZ',
    coverClass: 'from-sky-600/90 via-blue-700/85 to-indigo-800/90',
    preview: '/certifications/azure-fundamentals.png',
  },
  {
    name: 'Generative AI Content Creation',
    issuer: 'Coursera',
    year: '2025',
    url: 'https://www.coursera.org/account/accomplishments/verify/C5B4GZZAFHUK',
    badge: 'AI',
    coverClass: 'from-indigo-700/90 via-violet-700/85 to-fuchsia-800/90',
    preview: '/certifications/genai-content-creation.png',
  },
  {
    name: 'OCI AI Foundations Associate',
    issuer: 'Oracle',
    year: '2025',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=7EE56971174D4B49FB282998790C51005EB344FE9CE15B701ACCC5573730FA1A',
    badge: 'OCI',
    coverClass: 'from-rose-700/90 via-red-700/85 to-orange-700/90',
    preview: '/certifications/oci-ai-foundations.png',
  },
  {
    name: 'OCI Foundations Associate',
    issuer: 'Oracle',
    year: '2026',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=404B4C9D8153555773D4BBE5877F4DA126FC44C4BAEB11721B304F0F78DBBD19',
    badge: 'OCI',
    coverClass: 'from-red-700/90 via-red-800/85 to-zinc-900/90',
    preview: '/certifications/oci-foundations.png',
  },
  {
    name: 'AWS Solutions Architecture Simulation',
    issuer: 'Forage',
    year: '2025',
    url: 'https://www.theforage.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_69y3QLzqTBHErhRkz_1758487149607_completion_certificate.pdf',
    badge: 'AWS',
    coverClass: 'from-slate-800/95 via-amber-700/75 to-orange-700/85',
    preview: '/certifications/aws-simulation.png',
  },
  {
    name: 'Automation Testing with Selenium',
    issuer: 'SEED Infotech',
    year: '2024',
    url: 'https://drive.google.com/file/d/1mJWxoI9N04snLyyrS5-PKC9yPOJImHUt/view',
    badge: 'QA',
    coverClass: 'from-emerald-700/90 via-teal-700/85 to-cyan-800/90',
    preview: '/certifications/selenium-webdriver.png',
  },
];

export const CertificationGallerySection = () => {
  const { isVisible, elementRef } = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [failed, setFailed] = useState<Record<string, boolean>>({});

  return (
    <section ref={elementRef} className="py-20 md:py-28 pl-4 md:pl-8" aria-labelledby="cert-gallery-heading">
      <div className="max-w-7xl mx-auto pr-4 md:pr-8">
        <div
          className={`mb-10 md:mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <p className="section-eyebrow mb-4">Certification Showcase</p>
          <h2 id="cert-gallery-heading" className="section-title max-w-3xl">
            Scroll through credential cards <span className="gradient-text">like a product gallery</span>
          </h2>
        </div>

        <div className="overflow-x-auto pb-4 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-4 md:gap-5 w-max pr-4 md:pr-8">
            {certifications.map((cert, index) => {
              const hasPreviewImage = !failed[cert.name];
              return (
              <article
                key={cert.name}
                className={`surface-card hover-float-soft snap-start w-[82vw] sm:w-[64vw] md:w-[480px] overflow-hidden transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`relative aspect-[16/10] bg-muted bg-gradient-to-br ${cert.coverClass}`}>
                  <img
                    src={cert.preview}
                    alt={`${cert.name} certificate preview`}
                    loading="lazy"
                    onError={() => setFailed((prev) => ({ ...prev, [cert.name]: true }))}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                      failed[cert.name] ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  {hasPreviewImage ? (
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent" />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_45%)]" />
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.16),transparent_45%)]" />
                      <div className="absolute left-5 top-5 h-14 w-14 rounded-2xl border border-white/30 bg-white/15 text-white/95 text-sm font-display font-bold flex items-center justify-center backdrop-blur-sm">
                        {cert.badge}
                      </div>
                      <div className="absolute left-5 right-5 top-24 rounded-xl border border-white/25 bg-white/10 px-4 py-3 backdrop-blur-sm">
                        <p className="text-[10px] uppercase tracking-[0.16em] text-white/80">{cert.issuer}</p>
                        <p className="text-sm md:text-base font-semibold text-white mt-1 leading-snug">{cert.name}</p>
                      </div>
                      <div className="absolute left-5 bottom-5 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs text-white/85">
                        Official verification link
                      </div>
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent" />
                    </>
                  )}
                </div>

                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{cert.issuer}</p>
                    <span className="text-xs rounded-full morph-island bg-primary/10 text-primary px-2.5 py-1">{cert.year}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground mb-4">{cert.name}</h3>
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border/80 morph-island bg-background/75 px-3.5 py-2 text-sm hover:bg-secondary transition-colors"
                  >
                    Open Credential <ExternalLink className="h-3.5 w-3.5 text-primary" />
                  </a>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
