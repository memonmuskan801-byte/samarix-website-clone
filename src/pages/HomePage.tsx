import {
  AboutSection,
  BackgroundVideo,
  ContactFooter,
  FeaturedProjectsGrid,
  FloatingWhatsappButton,
  FooterCtaSection,
  Header,
  HomeStudioSection,
  ProjectRail,
  ServicesSection,
  TestimonialsSection,
  type Page,
} from '../shared/site';

export default function HomePage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-ink text-white">
      <Header onNavigate={onNavigate} />
      <div className="relative flex min-h-screen flex-col overflow-hidden">
        <BackgroundVideo />

        <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1080px] flex-col items-center px-5 pb-[92px] pt-[145px] text-center max-md:justify-center max-md:pb-[70px] max-md:pt-[112px]">
          <div className="hero-badge mb-[40px] inline-flex h-[43px] items-center gap-2.5 rounded-full border border-line bg-panel/82 px-6 text-[16px] font-semibold text-zinc-100 max-sm:h-10 max-sm:px-5 max-sm:text-[14px]">
            <span className="hero-badge-dot h-[11px] w-[11px] rounded-full bg-samarix" />
            Built by people who ship
          </div>

          <h1 className="home-hero-title max-w-[980px] text-[66px] font-extrabold leading-[1.08] tracking-normal text-[#f7f7f8] max-lg:text-[58px] max-sm:text-[42px]">
            Digital products that pull
            <span className="home-hero-accent mt-1 block font-script text-[68px] font-medium italic leading-[0.92] text-samarix max-lg:text-[62px] max-sm:text-[48px]">
              real business weight
            </span>
          </h1>

          <p className="home-hero-copy mt-[26px] max-w-[690px] text-[16.5px] font-semibold leading-7 text-zinc-400 max-sm:text-[15px] max-sm:leading-6">
            We design, build, and market digital experiences that do the job: faster pages, cleaner
            funnels, and campaigns that bring in real leads.
          </p>

          <button
            type="button"
            onClick={() => {
              window.history.pushState(null, '', '/contact');
              onNavigate('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="start-project-btn mt-2 inline-flex h-[56px] min-w-[192px] items-center justify-center rounded-full border border-[#b58a74]/80 bg-[#8b5a35]/86 px-9 text-[16px] font-extrabold text-white transition duration-200 hover:scale-105 hover:bg-[#9c663c] active:scale-95"
          >
            Start a Project
          </button>
        </section>
      </div>

      <ProjectRail />
      <AboutSection />
      <ServicesSection />
      <FeaturedProjectsGrid onNavigate={onNavigate} />
      <TestimonialsSection />
      <HomeStudioSection onNavigate={onNavigate} />
      <FooterCtaSection />
      <ContactFooter showMaps={false} onNavigate={onNavigate} />

      <FloatingWhatsappButton />
    </main>
  );
}
