import {
  ArrowIcon,
  BackgroundVideo,
  ContactFooter,
  Header,
  ImagePlaceholder,
  ProjectImage,
  WhatsappIcon,
  archiveProjects,
  getProjectFallbackIndex,
  getProjectPath,
  type Page,
} from '../shared/site';

export default function ProjectsPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <main className="projects-page min-h-screen overflow-x-hidden bg-ink text-white">
      <Header onNavigate={onNavigate} blog />

      <section className="relative z-10 w-full overflow-hidden border-b border-white/5 bg-ink px-6 pb-12 pt-32 lg:px-8 lg:pb-16 lg:pt-40">
        <BackgroundVideo overlay={0.75} />

        <div className="projects-container relative z-10 mx-auto flex w-full flex-col items-start lg:items-center lg:text-center">
          <div className="max-w-4xl">
            <div className="projects-log-eyebrow mb-8">
              <span>Project Log // 2024.v1</span>
              <i aria-hidden="true" />
            </div>
            <h1 className="mb-10 flex flex-col gap-1 lg:gap-2">
              <span className="projects-title leading-none text-[#f7f7f8]">
                The Intelligence
              </span>
              <span className="projects-title-accent leading-none text-samarix">
                Archive
              </span>
            </h1>
            <p className="projects-copy max-w-2xl text-lg text-white/40 lg:text-xl">
              Browse our complete repository of high-performance systems, from deep-tech integrations to premium digital flagships.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="projects-archive-section relative overflow-hidden bg-[#0b0b0b] px-6 py-8 lg:px-8 lg:py-12">
        <div className="projects-archive-container relative z-10 mx-auto w-full">
          <div className="mb-[30px] flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
            <div>
              <h2 className="projects-section-title mb-5 text-[44px] italic leading-none text-white lg:text-[52px]">
                Archive <span className="projects-title-accent text-samarix">Vault</span>
              </h2>
              <p className="projects-copy max-w-[640px] text-[18px] leading-relaxed text-white/40">
                Browse the complete repository of secondary systems and historical logs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-[30px] gap-y-[30px] md:grid-cols-3">
            {archiveProjects.map((project) => (
              <a
                href={getProjectPath(project)}
                key={project.id}
                className="archive-card group relative cursor-pointer overflow-hidden rounded-[27px]"
                aria-label={`Open ${project.title} project`}
                title={project.title}
                onClick={(event) => {
                  event.preventDefault();
                  window.history.pushState(null, '', getProjectPath(project));
                  onNavigate('projectDetail');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <div className="pointer-events-none absolute inset-0 z-0 grid grid-cols-4 divide-x divide-white/[0.03] opacity-50" />
                <div className="archive-image relative z-10 grid h-[193px] place-items-center overflow-hidden bg-[#a5a5a5]">
                  <ProjectImage
                    src={project.image}
                    alt={project.title}
                    fallbackIndex={getProjectFallbackIndex(project.id)}
                    className="absolute inset-0 h-full w-full object-cover opacity-100 transition duration-700 group-hover:scale-105"
                  />
                  <ImagePlaceholder />
                  <span className="archive-cap-pill absolute left-[22px] top-[22px]">
                    Cap-{project.id}
                  </span>
                </div>
                <div className="archive-card-body relative z-10 px-[36px] pb-[36px] pt-[36px]">
                  <span className="archive-card-kicker mb-[17px] block">
                    Website Templates
                  </span>
                  <h3 className="projects-card-title min-h-[28px] text-[23px] font-extrabold leading-[1.12] text-white transition-colors group-hover:text-samarix">
                    {project.title}
                  </h3>
                  <div className="archive-access-row mt-[26px] flex items-center justify-between border-t border-white/[0.08] pt-[25px]">
                    <span>Access Node</span>
                    <span className="access-node-arrow text-samarix">
                      <ArrowIcon />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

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
