import Image from 'next/image';
import { ProjectCover } from '@/components/projects/ProjectCover';
import styles from '@/components/projects/ProjectCover.module.css';
import Link from 'next/link';
import { projects } from '@/lib/content';

export function ProjectsPage() {
  return (
    <div className="shell pb-14 pt-[calc(var(--nav-h)+2.75rem)] sm:pb-20 sm:pt-[calc(var(--nav-h)+4rem)]">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-paper/20 pb-6 sm:mb-9 sm:pb-8">
        <h1 className="font-display text-[clamp(3.6rem,8.8vw,9rem)] font-medium leading-[0.92] tracking-[-0.07em]">
          Selected <span className="accent-serif">work.</span>
        </h1>
        <p className="pb-1 font-mono text-xs uppercase tracking-[0.12em] text-smoke">
          {projects.length} case {projects.length === 1 ? 'study' : 'studies'}
        </p>
      </header>

      <ul className="grid gap-x-7 gap-y-9 md:grid-cols-2 xl:gap-x-10">
        {projects.map((project, index) => {
          const [lead, detail] = project.screens ?? [];
          return (
            <li key={project.id} className="min-w-0">
              <ProjectCover href={`/projects/${project.id}`} name={project.client} tone={project.id}>
                <div className={styles.caption}>
                  <p className={styles.category}>{project.industry ?? project.sector} · {project.year}</p>
                  <h2 className={styles.title}>{project.client}</h2>
                  <span aria-hidden className={styles.arrow}>↗</span>
                </div>
                <div className={styles.stage}>
                  <div className={styles.planes}>
                    {detail && (
                      <div className={styles.detail} aria-hidden="true">
                        <Image src={detail.src} alt="" fill sizes="(min-width: 768px) 25vw, 55vw" className="object-cover object-top" />
                      </div>
                    )}
                    {lead && (
                      <div className={styles.lead}>
                        <Image src={lead.src} alt={lead.alt} fill priority={index === 0} sizes="(min-width: 768px) 40vw, 86vw" className="object-cover object-top" />
                      </div>
                    )}
                  </div>
                </div>
              </ProjectCover>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-paper/20 pt-5 sm:mt-20">
        <p className="text-base text-smoke">Have a project in mind?</p>
        <Link href="/contact" className="inline-flex min-h-[44px] items-center gap-2 font-medium underline decoration-paper/30 underline-offset-4 hover:decoration-current">
          Start a conversation <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
