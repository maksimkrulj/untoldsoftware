import PageWrapper from './PageWrapper';

const faqs = [
  { q: 'How long does an MVP take?', a: "Most MVPs take 6–12 weeks depending on scope. A pitch deck with financial model typically takes 2–4 weeks. You receive a detailed timeline in the proposal." },
  { q: 'What does it cost?', a: "Engagements are fixed-price and scoped per project, so you know the cost before we start. They are priced for funded founders who want senior-level work. Get in touch for a quote." },
  { q: 'Which startups do you work with?', a: "Pre-seed to Series A founders in Western Europe — Germany, the Netherlands, the UK, the Nordics, Switzerland and neighbouring markets — with a clear idea and the budget to execute it properly." },
  { q: 'Who will actually work on my project?', a: "Maksim Krulj leads every engagement personally, supported by his team. There are no hand-offs to junior staff." },
  { q: 'Do we own the code and the deck?', a: "Yes. On final payment, all code, designs and documents are yours." },
  { q: 'Can you continue after launch?', a: "Yes. We offer optional monthly retainers covering new features, scaling and technical support." },
];

export default function ContactPage() {
  return (
    <PageWrapper>
      <div className="flex flex-col gap-3 mb-14">
        <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.35)' }}>
          Company
        </span>
        <h1 className="font-bold tracking-tight" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          Contact
        </h1>
        <p className="text-lg" style={{ color: 'rgba(255,255,255,0.5)' }}>
          Let's talk about your project.
        </p>
      </div>

      <p className="mb-10 leading-relaxed text-base" style={{ color: 'rgba(255,255,255,0.6)' }}>
        The best way to reach us is by email. Tell us about your startup — what you're building, your stage,
        when you want to launch or raise, and roughly what budget you have in mind. We'll get back to you within one business day.
      </p>

      <a
        href="mailto:hello@untoldsoftware.com"
        className="inline-flex items-center gap-3 rounded-2xl px-6 py-5 mb-14 w-full"
        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', textDecoration: 'none' }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.04)')}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M3 5.5l7 6 7-6" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="1.5" y="3.5" width="17" height="13" rx="2.5" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
        </svg>
        <div>
          <p className="text-sm font-semibold text-white">hello@untoldsoftware.com</p>
          <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.4)' }}>We reply within 1 business day</p>
        </div>
      </a>

      <div className="flex flex-col gap-5">
        <h2 className="text-lg font-semibold text-white">Frequently asked questions</h2>
        <div className="flex flex-col gap-4">
          {faqs.map(f => (
            <div
              key={f.q}
              className="rounded-2xl p-5 flex flex-col gap-2"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="text-sm font-semibold text-white">{f.q}</span>
              <span className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{f.a}</span>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
