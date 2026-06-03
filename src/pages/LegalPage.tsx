import { BackgroundVideo, ContactFooter, Header, type Page } from '../shared/site';

export default function LegalPage({ type, onNavigate }: { type: 'terms' | 'privacy'; onNavigate: (page: Page) => void }) {
  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';
  const sections = isPrivacy
    ? [
        {
          heading: 'Information We Collect',
          body: 'We collect the contact details and project information you choose to share with us so we can respond to inquiries, scope work, and provide Samarix services.',
        },
        {
          heading: 'How We Use Information',
          body: 'We use submitted information for communication, project planning, service delivery, support, and improving our website experience.',
        },
        {
          heading: 'Data Sharing',
          body: 'We do not sell personal information. We may share necessary details with trusted service providers only when needed to operate our business or deliver a requested service.',
        },
        {
          heading: 'Contact',
          body: 'For privacy questions or data requests, contact info@samarix.com.',
        },
      ]
    : [
        {
          heading: 'Use Of This Website',
          body: 'By using this website, you agree to use it lawfully and avoid any activity that disrupts, damages, or misuses Samarix systems, content, or services.',
        },
        {
          heading: 'Project Engagements',
          body: 'Specific project scope, pricing, timelines, deliverables, revisions, and support terms are defined in written proposals, agreements, or invoices shared with each client.',
        },
        {
          heading: 'Intellectual Property',
          body: 'Samarix website content, visuals, branding, and source materials remain protected unless transferred through a written agreement.',
        },
        {
          heading: 'Contact',
          body: 'For questions about these terms, contact info@samarix.com.',
        },
      ];

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#0b0b0b] text-white">
      <Header onNavigate={onNavigate} blog />
      <section className="relative z-10 overflow-hidden border-b border-white/5 px-6 pb-16 pt-32 lg:px-8 lg:pb-20 lg:pt-40">
        <BackgroundVideo overlay={0.82} />
        <div className="relative z-10 mx-auto max-w-4xl">
          <div className="mb-6 text-[12px] font-bold uppercase tracking-[0.22em] text-samarix">Samarix Legal</div>
          <h1 className="text-[clamp(44px,6vw,82px)] font-black leading-[0.98] tracking-tight text-white">{title}</h1>
          <p className="mt-8 max-w-2xl text-[17px] font-medium leading-[1.75] text-white/60">
            Clear, simple terms for visitors, clients, and people who contact Samarix through this website.
          </p>
        </div>
      </section>
      <section className="px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto grid max-w-4xl gap-6">
          {sections.map((section) => (
            <article key={section.heading} className="brand-glass rounded-3xl border border-white/5 bg-[#080808]/60 p-8">
              <h2 className="mb-4 text-2xl font-bold text-white">{section.heading}</h2>
              <p className="text-[16px] leading-[1.8] text-white/62">{section.body}</p>
            </article>
          ))}
        </div>
      </section>
      <ContactFooter showMaps={false} onNavigate={onNavigate} />
    </main>
  );
}
