import { Link } from 'react-router-dom';
import PageWrapper from './PageWrapper';

const values = [
  { title: "Senior-only work", desc: "Every engagement is led by experienced engineers. No juniors learning on your project." },
  { title: "Honest communication", desc: "No fluff, no overselling. We say what we can build, by when and for how much." },
  { title: "Built for due diligence", desc: "Clean architecture, documentation and ownership that stand up to investor scrutiny." },
  { title: "Story and product together", desc: "A great product with a weak story does not raise, and the reverse does not last. We do both." },
];

export default function AboutPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-3 mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Company
        </span>
        <h1 className="font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          About untold.
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
          The startup studio of Maksim Krulj.
        </p>
      </div>

      <p className="mb-8 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        untold. builds MVPs and pitch decks for startups across Western Europe. It is led by Maksim Krulj,
        co-founder of sanemax d.o.o., a software company in Banja Luka that develops SaaS, mobile and AI products.
        Maksim runs his own team, takes a small number of engagements at a time, and works with founders directly.
      </p>

      <p className="mb-14 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        The goal is simple: get a founder from idea to a product and a story that investors take seriously,
        without the agency overhead. Engineering, design and pitch work happen in one team and one conversation.
      </p>

      <div className="flex flex-col gap-5 mb-14">
        <h2 className="text-lg font-semibold text-white">What we stand for</h2>
        <div className="flex flex-col gap-4">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="rounded-2xl p-5 flex gap-5 items-start"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-2xl font-bold mt-0.5" style={{ color: 'rgba(255,255,255,0.12)', fontVariantNumeric: 'tabular-nums', minWidth: '2rem' }}>
                0{i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-white">{v.title}</span>
                <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{v.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-0"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div>
          <p className="text-sm font-semibold text-white mb-1">Ready to work together?</p>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>Tell us about your startup.</p>
        </div>
        <a
          href="/#contact"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap"
          style={{ background: '#fff', color: '#000' }}
        >
          Get in touch →
        </a>
      </div>
    </PageWrapper>
  );
}
