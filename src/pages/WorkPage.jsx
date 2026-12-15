import { Link } from 'react-router-dom';
import PageWrapper from './PageWrapper';

const categories = [
  { label: "MVPs & SaaS", desc: "First versions of software products, from auth and billing to the core product loop." },
  { label: "Pitch Decks", desc: "Narrative, design and financial models for seed and Series A rounds." },
  { label: "AI Products", desc: "LLM-powered workflows and automation built into real business processes." },
  { label: "Launch Sites & Brand", desc: "Visual identity and motion-rich websites for product launches." },
];

export default function WorkPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-3 mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Company
        </span>
        <h1 className="font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          Our Work
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Built with the same care we bring to client work.
        </p>
      </div>

      <p className="mb-8 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        We take on a small number of engagements at a time, so every founder gets senior attention. Client work is covered by confidentiality agreements, so we share relevant case examples privately. Reach out and we will send work that matches your product and stage. Two of our products, Anamnezis and Althea Neuro & Longevity Care, are showcased on the homepage.
      </p>

      <div className="flex flex-col gap-5 mb-14">
        <h2 className="text-lg font-semibold text-white">Categories we've worked in</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categories.map(c => (
            <div
              key={c.label}
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-sm font-semibold text-white">{c.label}</span>
              <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{c.desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div>
          <p className="text-sm font-semibold text-white mb-1">Want to see specific examples?</p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>Get in touch and we'll share work relevant to your project.</p>
        </div>
        <a
          href="/#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap"
          style={{ background: '#fff', color: '#000' }}
        >
          Contact us →
        </a>
      </div>
    </PageWrapper>
  );
}
