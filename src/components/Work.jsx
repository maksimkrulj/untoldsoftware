import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedContent from './ui/AnimatedContent';
import SplitText from './ui/SplitText';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const IS_MOB = window.innerWidth < 768;

const projects = [
  {
    name: 'Anamnezis',
    url: 'https://anamnezis.com',
    host: 'anamnezis.com',
    category: 'AI SaaS',
    year: '2025',
    description:
      'AI medical documentation that turns a doctor–patient conversation into a structured medical history in about 30 seconds. Speech-to-text, 24 medical specialties, PDF export, and apps for iOS, Android and web.',
    role: 'Designed and built end to end by Maksim Krulj',
    tags: ['AI', 'SaaS', 'iOS & Android', 'Speech-to-text'],
  },
  {
    name: 'Althea Neuro & Longevity Care',
    url: 'https://altheaneuro.com',
    host: 'altheaneuro.com',
    category: 'Healthcare · Web',
    year: '2026',
    description:
      'The digital presence of a neurology and longevity clinic: specialist consultations, ultrasound, Doppler and EMNG diagnostics, with prevention programmes for stroke, cognitive health and migraine.',
    role: 'Designed and built end to end by Maksim Krulj',
    tags: ['Web', 'Healthcare'],
  },
];

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11L11 3M5 3h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ProjectCard({ project, index }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      data-project-card
      className="group relative flex flex-col justify-between gap-10 rounded-2xl p-7 sm:p-9"
      style={{
        minHeight: 380,
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        opacity: 0,
        transition: 'background 0.4s, border-color 0.4s, transform 0.5s cubic-bezier(0.16,1,0.3,1)',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
        e.currentTarget.style.transform = 'translateY(-4px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-5xl font-extralight text-white" style={{ opacity: 0.18, fontVariantNumeric: 'tabular-nums' }}>
          0{index + 1}
        </span>
        <span
          className="flex items-center justify-center rounded-full"
          style={{ width: 44, height: 44, border: '1px solid rgba(255,255,255,0.2)', color: '#fff' }}
        >
          <ArrowUpRight />
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="text-xs px-3 py-1 rounded-lg font-medium"
            style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.75)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            {project.category}
          </span>
          <span className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
            {project.year}
          </span>
        </div>
        <h3
          className="text-2xl sm:text-3xl font-bold tracking-tight text-white"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {project.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
          {project.description}
        </p>
        <p className="text-xs font-medium uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.4)' }}>
          {project.role}
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {project.tags.map(t => (
            <span
              key={t}
              className="text-xs px-3 py-1 rounded-lg font-medium"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {t}
            </span>
          ))}
        </div>
        <span className="text-sm font-medium text-white inline-flex items-center gap-2 pt-2">
          {project.host}
          <ArrowUpRight />
        </span>
      </div>
    </a>
  );
}

export default function Work() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray('[data-project-card]', gridRef.current);
      ScrollTrigger.create({
        trigger: gridRef.current,
        start: IS_MOB ? 'top 95%' : 'top 85%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            cards,
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.15 }
          );
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="work" className="relative w-full py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <AnimatedContent distance={30} duration={0.8} threshold={0.1}>
              <span
                className="inline-block text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: 'rgba(255,255,255,0.4)' }}
              >
                Selected work
              </span>
            </AnimatedContent>
            <div style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)', fontFamily: 'Inter, sans-serif' }}>
              <SplitText
                text="Products in the wild."
                tag="h2"
                className="font-bold tracking-tight text-white"
                splitType="words"
                from={{ opacity: 0, y: 35 }}
                to={{ opacity: 1, y: 0 }}
                duration={0.9}
                delay={45}
                threshold={0.1}
                textAlign="left"
              />
            </div>
          </div>
          <AnimatedContent distance={20} duration={0.8} threshold={0.1}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium shrink-0"
              style={{ color: 'rgba(255,255,255,0.5)' }}
              onMouseEnter={e => {
                gsap.to(e.currentTarget, { color: '#fff', x: 3, duration: 0.25 });
              }}
              onMouseLeave={e => {
                gsap.to(e.currentTarget, { color: 'rgba(255,255,255,0.5)', x: 0, duration: 0.3 });
              }}
            >
              Book an intro call
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </AnimatedContent>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
