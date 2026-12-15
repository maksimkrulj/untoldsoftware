import { Link } from 'react-router-dom';
import PageWrapper from './PageWrapper';

const capabilities = [
  { title: "Product Strategy & UX", desc: "User flows and prototypes validated with real users before a line of code is written." },
  { title: "Interface Design", desc: "Clean, modern UI for web and mobile, designed in Figma and handed off to developers." },
  { title: "Design Systems", desc: "Component libraries that let your team keep shipping without losing consistency." },
  { title: "Brand & Visual Identity", desc: "Logo, typography, colour and guidelines for a brand that looks established from day one." },
  { title: "Clickable Prototypes", desc: "Interactive demos for investor meetings, user testing and early sales." },
  { title: "Motion & Interaction", desc: "Micro-interactions and animation that give the product a premium feel." },
];

const tools = ['Figma', 'FigJam', 'Framer', 'Adobe Illustrator', 'Principle', 'Lottie'];

export default function DesignPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-3 mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Services
        </span>
        <h1 className="font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          Product Design
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Design that makes the product look funded.
        </p>
      </div>

      <p className="mb-14 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        Investors and early customers judge a startup in seconds. We design the product and the brand around it — interfaces, design systems and visual identity — so what you show in the demo, the deck and the app store looks like a company that is already winning.
      </p>

      <div className="flex flex-col gap-5 mb-14">
        <h2 className="text-lg font-semibold text-white">What we design</h2>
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
        <h2 className="text-lg font-semibold text-white">Tools</h2>
        <div className="flex flex-wrap gap-2">
          {tools.map(t => (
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
