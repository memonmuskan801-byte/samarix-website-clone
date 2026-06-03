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
            <h1 className="project-detail-title mt-7">{project.title}</h1>
            <div className="project-detail-pills mt-7">
              <span className="brand-pill">{project.category}</span>
              <span className="brand-pill">{project.status}</span>
            </div>
          </div>
          <div className="project-detail-hero-preview">
            <div className="project-detail-hero-preview-inner">
              <ProjectImage
                src={project.image}
                alt={project.title}
                fallbackIndex={getProjectFallbackIndex(project.id)}
                className="h-full w-full object-contain"
              />
            </div>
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
        <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
          <span className="blog-next-eyebrow">Next Artifact</span>
          <h2 className="blog-next-title transition-all duration-700">{nextProject.title}</h2>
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
