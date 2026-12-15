import { Link } from 'react-router-dom';
import PageWrapper from './PageWrapper';

const steps = [
  { num: '01', title: 'Discovery', desc: "We pressure-test the idea, the market and the users. Together we define scope, success metrics and a fixed timeline, and we ask the hard questions early so there are no surprises later." },
  { num: '02', title: 'Design & Story', desc: "Product design and the pitch narrative are developed side by side in Figma. You click through the prototype and see the deck take shape before development begins." },
  { num: '03', title: 'Build', desc: "Development happens in weekly sprints with a staging environment from day one, so you see real progress, not promises. Clean, documented, scalable code." },
  { num: '04', title: 'Review & Refine', desc: "Structured review cycles with your team. Feedback is prioritised and addressed, and the work is done only when it meets the agreed specification." },
  { num: '05', title: 'Launch & Raise', desc: "Deployment, QA, performance testing, the final deck, demo and data room. We stay available through launch and your first investor meetings." },
  { num: '06', title: 'Ongoing Partnership', desc: "After launch we offer optional retainers for new features, scaling and technical support as you grow past the MVP." },
];

export default function ProcessPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-3 mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Company
        </span>
        <h1 className="font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          Our Process
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
          How we take a startup from idea to launch and raise.
        </p>
      </div>

      <p className="mb-14 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        A great product doesn't happen by accident. It's the result of a clear process, honest communication,
        and a team that cares about what they're building. Here's how we work on every engagement.
      </p>

      <div className="flex flex-col gap-4 mb-14">
        {steps.map(s => (
          <div
            key={s.num}
            className="rounded-2xl p-6 flex gap-5 items-start"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <span
              className="font-bold text-xl mt-0.5 shrink-0"
              style={{ color: 'rgba(255,255,255,0.12)', fontVariantNumeric: 'tabular-nums', minWidth: '2.5rem' }}
            >
              {s.num}
            </span>
            <div className="flex flex-col gap-2">
              <span className="text-base font-semibold text-white">{s.title}</span>
              <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>{s.desc}</span>
            </div>
          </div>
        ))}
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
