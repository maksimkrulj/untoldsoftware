import { Link } from 'react-router-dom';
import PageWrapper from './PageWrapper';

const capabilities = [
  { title: "Full-stack MVPs", desc: "Auth, billing, dashboards and the core loop of your product, shipped in weeks, not quarters." },
  { title: "SaaS Platforms", desc: "Multi-tenant products built to scale, with subscriptions, roles and admin tooling from day one." },
  { title: "Mobile Apps", desc: "iOS and Android from one codebase, shipped through App Store and Google Play review." },
  { title: "AI-powered Features", desc: "LLM workflows, copilots and automation integrated into real business processes." },
  { title: "Integrations & APIs", desc: "Stripe, identity, CRMs, data providers and the third-party tools your product depends on." },
  { title: "Due-diligence-ready Code", desc: "Documented, tested and owned by you, ready for investor and acquirer technical review." },
];

const stack = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Supabase', 'Prisma', 'GraphQL'];

export default function WebApps() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-3 mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Services
        </span>
        <h1 className="font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          MVP Development
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
          From idea to a product investors can click.
        </p>
      </div>

      <p className="mb-14 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        We design and build MVPs for funded and pre-seed startups across Western Europe. A senior team takes your idea from validated problem to a production-grade first version — web, mobile or both — with clean architecture that survives the first hundred customers and the technical due diligence that comes with your next round.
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
        <h2 className="text-lg font-semibold text-white">Tech stack</h2>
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
