import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/content';

const coverColors: Record<string, string> = {
  flymeds: 'bg-[#bbdedb]',
  'be-the-change': 'bg-[#ddcbb7]',
};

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

      <ul className="grid gap-x-7 gap-y-12 md:grid-cols-2 xl:gap-x-10">
        {projects.map((project, index) => {
          const screen = project.screens?.[0];
          return (
            <li key={project.id} className="min-w-0">
              <Link
                href={`/projects/${project.id}`}
                aria-label={`Read the ${project.client} case study`}
                className="group block rounded-sm focus-visible:outline-offset-[6px]"
              >
                <div className={`relative isolate grid aspect-[4/3] place-items-center overflow-hidden rounded-sm ${coverColors[project.id] ?? 'bg-graphite'}`}>
                  {screen && (
                    <div className="relative aspect-video w-[85%] overflow-hidden rounded-[3px] bg-white shadow-[0_12px_24px_-12px_rgba(35,32,28,0.45)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-1">
                      <Image
                        src={screen.src}
                        alt={screen.alt}
                        fill
                        priority={index === 0}
                        sizes="(min-width: 768px) 40vw, 82vw"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="mb-1.5 text-sm text-smoke">{project.industry ?? project.sector} · {project.year}</p>
                    <h2 className="font-display text-[clamp(1.875rem,3.2vw,3.375rem)] font-medium leading-tight tracking-[-0.055em]">
                      {project.client}
                    </h2>
                  </div>
                  <span aria-hidden className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-paper/25 text-xl transition-colors group-hover:bg-paper group-hover:text-ink group-focus-visible:bg-paper group-focus-visible:text-ink">↗</span>
                </div>
              </Link>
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
