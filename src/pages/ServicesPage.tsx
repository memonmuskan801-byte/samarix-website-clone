import {
  BackgroundVideo,
  ContactFooter,
  Header,
  ServiceCapability,
  WhatsappIcon,
  services,
  type Page,
} from '../shared/site';

export default function ServicesPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <main className="services-page min-h-screen overflow-x-hidden bg-[#0b0b0b] text-white">
      <Header onNavigate={onNavigate} blog />

      <section className="relative z-10 w-full overflow-hidden border-b border-white/5 px-6 pb-12 pt-32 lg:px-8 lg:pb-16 lg:pt-40">
        <BackgroundVideo overlay={0.75} />
        <div className="services-hero-content relative z-10 mx-auto flex max-w-7xl flex-col items-start lg:items-center lg:text-center">
          <div className="services-hero-eyebrow mb-8">
            <span>Our Capabilities</span>
            <div />
          </div>
          <h1 className="services-hero-title mb-8 max-w-full break-words text-white">
            Engineering <span>Digital</span> Magic.
          </h1>
          <p className="services-hero-copy max-w-3xl text-lg leading-[1.8] text-white/60 lg:text-[1.15rem]">
            Beyond the grid. We architect immersive experiences that bridge the gap between complex
            <br />
            engineering & aesthetic perfection.
          </p>
        </div>
      </section>

      <div className="flex flex-col">
        {services.map((service, index) => (
          <ServiceCapability key={service.title} service={service} index={index} />
        ))}
      </div>

      <ContactFooter showMaps={false} onNavigate={onNavigate} />

      <a
        href="https://wa.me/923072635604"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-6 z-20 grid h-12 w-12 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.32)] transition hover:scale-105"
      >
        <WhatsappIcon />
      </a>
    </main>
  );
}
