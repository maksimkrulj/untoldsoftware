import { Link } from 'react-router-dom';
import PageWrapper from './PageWrapper';

const capabilities = [
  { title: "Narrative & Positioning", desc: "Problem, insight, wedge and vision, structured the way investors read decks." },
  { title: "Deck Design", desc: "Custom slides, charts and diagrams, delivered in Figma, Keynote and PDF." },
  { title: "Financial Model", desc: "Revenue, unit economics and a use-of-funds plan that holds up to questions." },
  { title: "Market Sizing", desc: "TAM, SAM and SOM built bottom-up, with sources you can defend." },
  { title: "Demo & Product Walkthrough", desc: "A short product video or clickable prototype that makes the pitch tangible." },
  { title: "Investor Q&A Prep", desc: "The hard questions, rehearsed before you are in the room." },
];

const stack = ["Pitch deck (PDF, Keynote, Figma)", "One-pager", "Financial model", "Demo video", "Data room structure", "Investor Q&A brief"];

export default function PitchDecks() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-3 mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Services
        </span>
        <h1 className="font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          Pitch Decks
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
          The story, the numbers, the ask — designed to raise.
        </p>
      </div>

      <p className="mb-14 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        A pitch deck is a product too. We work with founders to sharpen the narrative, design every slide to a premium standard, and back it with the financial model and market logic investors will probe. Built for seed and Series A conversations with funds in Germany, the Netherlands, the UK, the Nordics, Switzerland and beyond.
      </p>

      <div className="flex flex-col gap-5 mb-14">
        <h2 className="text-lg font-semibold text-white">What we deliver</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {capabilities.map(c => (
            <div
              key={c.title}
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-sm font-semibold text-white">{c.title}</span>
              <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{c.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4 mb-14">
        <h2 className="text-lg font-semibold text-white">Deliverables</h2>
        <div className="flex flex-wrap gap-2">
          {stack.map(t => (
            <span
              key={t}
              className="px-3 py-1.5 rounded-lg text-sm"
              style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <a
        href="/#contact"
        className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold"
        style={{ background: '#fff', color: '#000' }}
      >
        Book an intro call →
      </a>
    </PageWrapper>
  );
}
