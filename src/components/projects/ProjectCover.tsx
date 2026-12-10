'use client';

import Link from 'next/link';
import { useEffect, useRef, type ReactNode } from 'react';
import styles from './ProjectCover.module.css';

export function ProjectCover({ href, name, tone, children }: {
  href: string;
  name: string;
  tone: string;
  children: ReactNode;
}) {
  const card = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const element = card.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.entered = 'true';
      observer.disconnect();
    }, { threshold: 0.12 });
    observer.observe(element);

    const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      element?.style.removeProperty('--pitch');
      element?.style.removeProperty('--yaw');
    }
    function move(event: PointerEvent) {
      if (!element || !motion.matches || event.pointerType === 'touch') return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = element.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5;
        const y = (event.clientY - box.top) / box.height - 0.5;
        element.style.setProperty('--pitch', `${-y * 6}deg`);
        element.style.setProperty('--yaw', `${x * 8}deg`);
      });
    }
    element.addEventListener('pointermove', move);
    element.addEventListener('pointerleave', reset);
    motion.addEventListener('change', reset);
    return () => {
      observer.disconnect();
      reset();
      element.removeEventListener('pointermove', move);
      element.removeEventListener('pointerleave', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <Link ref={card} href={href} aria-label={`Read the ${name} case study`} data-tone={tone} className={styles.cover}>
      {children}
    </Link>
  );
}
