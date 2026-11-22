'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ClosingCta } from '@/components/ui/ClosingCta';
import { PageHero } from '@/components/ui/PageHero';
import { projects, type Project } from '@/lib/content';

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * The portfolio index: one compact card per project — name, a one-line
 * description and the lead screenshot. Each card opens the full case study
 * at /projects/[id], so this page stays short however many projects we add.
 */
export function ProjectsPage() {
  return (
    <>
      <PageHero
        className="min-h-[64svh] lg:min-h-[68svh]"
        label="Projects"
        title={[
          'Real products,',
          <>
            live in <span className="accent-serif">production</span>
            <span className="text-accent">.</span>
          </>,
        ]}
        subtitle="A focused portfolio of custom builds for real businesses. Every engagement is bespoke — no templates, no recycled layouts."
        meta={[
          { label: 'Delivered', value: '5+ projects' },
          { label: 'Case studies', value: String(projects.length).padStart(2, '0') },
          { label: 'Status', value: <span className="text-accent-bright">● All live</span> },
        ]}
      />

      <section className="bg-void pb-section">
        <div className="shell">
          <div className="flex items-end justify-between gap-4 border-b border-hair pb-6">
            <p className="eyebrow flex items-center gap-3">
              <span className="text-paper">Selected work</span>
              <span className="h-px w-8 bg-paper/25" />
              Open a project for the full story
            </p>
            <p className="font-mono text-label text-ash">{projects.length} projects</p>
          </div>

          <ul className="mt-12 flex flex-col gap-16 lg:mt-16 lg:gap-24">
            {projects.map((project, index) => (
              <li key={project.id}>
                <ProjectCard project={project} index={index} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta
        title={[
          'Your product',
          <>
            could be <span className="accent-serif">next</span>
            <span className="text-accent">.</span>
          </>,
        ]}
      />
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion();
  const lead = project.screens?.[0];
  const host = project.url?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  // Alternate image side on desktop so the list doesn't read as a column of clones.
  const flip = index % 2 === 1;

  return (
    <motion.div
      initial={reduced ? undefined : { opacity: 0, y: 40 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <Link
        href={`/projects/${project.id}`}
        aria-label={`${project.client} — view case study`}
        className="group grid grid-cols-12 items-center gap-y-8 rounded-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-8 focus-visible:ring-offset-void lg:gap-x-12"
      >
        {lead && (
          <div className={`col-span-12 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
            <div className="overflow-hidden rounded-[18px] border border-paper/10 bg-carbon shadow-[0_40px_100px_-50px_var(--shadow-c)] transition-colors duration-500 group-hover:border-paper/25">
              <div className="flex items-center gap-3 border-b border-hair px-4 py-3">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-paper/15" />
                  <span className="h-2 w-2 rounded-full bg-paper/15" />
                  <span className="h-2 w-2 rounded-full bg-paper/15" />
                </span>
                <span className="mx-auto truncate rounded-md bg-paper/[0.05] px-3 py-1 font-mono text-[0.625rem] text-ash">
                  {host ?? project.client}
                </span>
              </div>
              <div className="relative aspect-[16/9] overflow-hidden bg-white">
                <Image
                  src={lead.src}
                  alt={lead.alt}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 56vw, 92vw"
                  className="object-cover object-top transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        )}

        <div className={`col-span-12 lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
          <p className="eyebrow flex items-center gap-3">
            <span className="text-paper">{String(index + 1).padStart(2, '0')}</span>
            <span className="h-px w-8 bg-paper/25" />
            {project.industry ?? project.sector}
            <span aria-hidden className="text-paper/25">·</span>
            {project.year}
          </p>
          <h2 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[0.95] tracking-[-0.05em] transition-colors duration-500 group-hover:text-accent-bright">
            {project.client}
          </h2>
          <p className="mt-5 max-w-[42ch] text-[1.0625rem] leading-[1.55] tracking-[-0.01em] text-paper/80">
            {project.title}
          </p>
          {project.services && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.services.map((service) => (
                <li
                  key={service}
                  className="rounded-pill border border-paper/10 px-3.5 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em] text-ash"
                >
                  {service}
                </li>
              ))}
            </ul>
          )}
          <span className="mt-8 inline-flex min-h-[44px] items-center gap-3 font-mono text-label uppercase text-paper">
            View case study
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center rounded-full border border-paper/20 transition-all duration-500 group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
            >
              →
            </span>
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
