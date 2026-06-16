import {
  ArrowIcon,
  BackgroundVideo,
  ContactFooter,
  Header,
  MiniIcon,
  ProjectImage,
  getProjectFallbackIndex,
  getProjectPath,
  projectDetails,
  type Page,
} from '../shared/site';

function getActiveProject() {
  const segment = decodeURIComponent(window.location.pathname.split('/').filter(Boolean).pop() ?? '');
  const numericId = Number(segment);
  return (
    projectDetails.find((project) => project.slug === segment) ??
    projectDetails.find((project) => project.id === numericId) ??
    projectDetails[0]
  );
}

export default function ProjectDetailPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const project = getActiveProject();
  const projectIndex = projectDetails.findIndex((item) => item.id === project.id);
  const nextProject = projectDetails[(projectIndex + 1) % projectDetails.length];

  return (
    <main className="project-detail-page min-h-screen overflow-x-hidden bg-[#0b0b0b] text-white">
      <Header onNavigate={onNavigate} blog />
      <section className="project-detail-hero relative overflow-hidden px-6 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <BackgroundVideo overlay={0.84} />
        <div className="project-detail-narrow project-detail-hero-layout relative z-10 mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.88fr] lg:items-center">
          <div className="project-detail-hero-copy">
            <div className="project-detail-kicker">
              <span>Systems Integration {project.idLabel}</span>
            </div>
            <h1
              className="project-detail-title mt-7"
              style={{
                fontFamily: 'Montserrat',
                fontWeight: 700,
                letterSpacing: '-0.028em',
                lineHeight: 1.1,
              }}
            >
              {project.title}
            </h1>
            <div className="project-detail-pills mt-7">
              <span className="brand-pill">{project.category}</span>
              <span className="brand-pill">{project.status}</span>
            </div>
          </div>
          <div className="project-detail-hero-preview">
            <button
              type="button"
              className="project-detail-hero-preview-inner"
              aria-label={`View ${project.title} full project image`}
              onClick={() => {
                document.getElementById('project-full-preview')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'center',
                });
              }}
            >
              <ProjectImage
                src={project.image}
                alt={project.title}
                fallbackIndex={getProjectFallbackIndex(project.id)}
                className="h-full w-full object-contain"
              />
            </button>
          </div>
        </div>
      </section>

      <section className="project-detail-meta-strip px-6 lg:px-8">
        <div className="project-detail-meta-grid mx-auto max-w-7xl">
          {[
            ['artifact', 'Metadata / Artifact ID', project.idLabel],
            ['class', 'Metadata / System Class', project.category],
            ['client', 'Metadata / Client Node', project.clientName],
            ['status', 'Metadata / Build Status', project.status],
          ].map(([type, label, value]) => (
            <article key={label}>
              <MiniIcon type={type as 'artifact' | 'class' | 'client' | 'status'} />
              <span>{label}</span>
              <strong>{value}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="project-detail-body px-6 py-16 lg:px-8 lg:py-24">
        <div className="project-detail-narrow mx-auto max-w-7xl">
          <h2 className="project-detail-section-title">
            Project <span>Overview</span>
          </h2>
          <div className="project-detail-challenge-grid mt-10">
            <p>{project.detailDescription}</p>
            <div className="project-detail-challenge-divider" />
            <div className="project-detail-blueprint">
              <div className="project-detail-blueprint-title">
                <span />
                Technical Blueprint
              </div>
              <p>{project.challenge}</p>
              <div className="project-detail-tech-pills">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
          <div id="project-full-preview" className="project-detail-showcase">
            <ProjectImage
              src={project.image}
              alt={`${project.title} detail preview`}
              fallbackIndex={getProjectFallbackIndex(project.id)}
              className="project-detail-showcase-image"
            />
          </div>
        </div>
      </section>

      <section
        className="blog-next-dispatch group cursor-pointer border-t border-white/5 px-6 lg:px-8"
        onClick={() => {
          window.history.pushState(null, '', getProjectPath(nextProject));
          onNavigate('projectDetail');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <style>{`
          .project-detail-page .blog-next-dispatch {
            padding-inline: clamp(28px, 5vw, 72px) !important;
          }

          .project-detail-page .blog-next-dispatch > div {
            max-width: 1180px !important;
          }

          .project-detail-page .project-next-title-wrap {
            display: grid !important;
            width: min(100%, 1120px) !important;
            grid-template-columns: 54px minmax(0, 1fr) 54px !important;
            align-items: center !important;
            justify-content: center !important;
            gap: clamp(18px, 3.4vw, 46px) !important;
          }

          .project-detail-page .project-next-title-wrap > svg {
            width: clamp(28px, 3.2vw, 40px) !important;
            height: clamp(28px, 3.2vw, 40px) !important;
            justify-self: center !important;
            color: rgba(255, 116, 36, 0.78) !important;
            stroke-width: 2.15 !important;
            filter: drop-shadow(0 0 16px rgba(255, 116, 36, 0.24)) !important;
          }

          .project-detail-page .blog-next-title.project-next-title-one-line {
            width: 100% !important;
            max-width: none !important;
            min-width: 0 !important;
            overflow: visible !important;
            font-family: Montserrat, Inter, ui-sans-serif, system-ui, sans-serif !important;
            font-size: clamp(38px, 4.45vw, 64px) !important;
            font-weight: 800 !important;
            letter-spacing: -0.052em !important;
            line-height: 1 !important;
            text-align: center !important;
            text-wrap: nowrap !important;
            white-space: nowrap !important;
            word-break: keep-all !important;
          }

          @media (max-width: 760px) {
            .project-detail-page .project-next-title-wrap {
              grid-template-columns: 30px minmax(0, 1fr) 30px !important;
              gap: 10px !important;
            }

            .project-detail-page .project-next-title-wrap > svg {
              width: 26px !important;
              height: 26px !important;
            }

            .project-detail-page .blog-next-title.project-next-title-one-line {
              font-size: clamp(22px, 6.7vw, 36px) !important;
              letter-spacing: -0.055em !important;
            }
          }
        `}</style>
        <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
          <span
            className="blog-next-eyebrow project-next-eyebrow-final"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 'max-content',
              maxWidth: 'calc(100vw - 48px)',
              color: '#ff7424',
              fontFamily: 'Montserrat',
              fontSize: '15px',
              fontStyle: 'normal',
              fontWeight: 900,
              letterSpacing: '0.22em',
              lineHeight: 1.15,
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            Next System Integration
          </span>
          <div className="project-next-title-wrap">
            <ArrowIcon />
            <h2 className="blog-next-title project-next-title-one-line transition-all duration-700">
              {nextProject.title}
            </h2>
            <ArrowIcon />
          </div>
          <div className="project-next-inline-action">
            <span>Open Project</span>
            <ArrowIcon />
          </div>
        </div>
      </section>

      <ContactFooter showMaps={false} onNavigate={onNavigate} />
    </main>
  );
}
