import {
  ArrowIcon,
  BackgroundVideo,
  BookmarkMetaIcon,
  ClockMetaIcon,
  ContactFooter,
  Header,
  ProjectImage,
  ShareNodeIcon,
  blogDetails,
  type Page,
} from '../shared/site';

function getActivePost() {
  const id = Number(window.location.pathname.match(/\/blog\/(\d+)/)?.[1]);
  return blogDetails.find((post) => post.id === id) ?? blogDetails[0];
}

function BlogTitle({ title }: { title: string }) {
  if (title === 'AI + SEO: The Future of Online Visibility') {
    return (
      <>
        <span className="blog-title-line">AI + SEO:</span>
        <span className="blog-title-line">The Future of Online Visibility</span>
      </>
    );
  }

  if (title === 'Google Ads vs Meta Ads: Which Delivers Better ROI in 2026?') {
    return (
      <>
        <span className="blog-title-line">Google Ads vs Meta Ads:</span>
        <span className="blog-title-line">Which Delivers Better ROI in 2026?</span>
      </>
    );
  }

  if (title === 'Top Web Development Trends in 2026 Every Business Should Know') {
    return (
      <>
        <span className="blog-title-line">Top Web Development Trends in 2026</span>
        <span className="blog-title-line">Every Business Should Know</span>
      </>
    );
  }

  return title;
}

export default function BlogDetailPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const post = getActivePost();
  const postIndex = blogDetails.findIndex((item) => item.id === post.id);
  const nextPost = blogDetails[(postIndex + 1) % blogDetails.length];
  const handleShare = async () => {
    try {
      const shareData = { title: post.title, url: window.location.href };

      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard?.writeText(window.location.href);
    } catch {
      // Share cancellation or clipboard denial should not break the page.
    }
  };
  const blogDetailRuntimeCss =
    post.id >= 7 && post.id <= 9
      ? `
        .blog-detail-page.blog-detail-featured-post .blog-detail-hero {
          min-height: 560px !important;
          padding-top: 118px !important;
          padding-bottom: 74px !important;
        }

        .blog-detail-page.blog-detail-featured-post .blog-detail-hero-content {
          width: 100% !important;
          max-width: 1080px !important;
        }

        .blog-detail-page.blog-detail-featured-post .blog-detail-hero-layout {
          display: grid !important;
          grid-template-columns: minmax(0, 620px) 340px !important;
          gap: clamp(54px, 6vw, 84px) !important;
          align-items: center !important;
          justify-content: start !important;
        }

        .blog-detail-page.blog-detail-featured-post .blog-detail-hero-copy {
          width: 100% !important;
          max-width: 620px !important;
          min-width: 0 !important;
          padding-left: 0 !important;
          text-align: left !important;
        }

        .blog-detail-page.blog-detail-featured-post .blog-detail-title.blog-detail-title-two-line {
          width: 100% !important;
          max-width: 620px !important;
          margin-bottom: 26px !important;
          font-size: clamp(27px, 2.35vw, 33px) !important;
          font-weight: 820 !important;
          letter-spacing: -0.044em !important;
          line-height: 1.12 !important;
          text-wrap: nowrap !important;
          overflow-wrap: normal !important;
          word-break: normal !important;
          hyphens: none !important;
        }

        .blog-detail-page.blog-detail-featured-post .blog-detail-title-two-line .blog-title-line {
          display: block !important;
          width: max-content !important;
          max-width: 100% !important;
          white-space: nowrap !important;
        }

        .blog-detail-page.blog-detail-featured-post .blog-detail-meta {
          width: max-content !important;
          max-width: 100% !important;
        }

        .blog-detail-page.blog-detail-featured-post .blog-detail-hero-visual {
          width: 340px !important;
          max-width: 340px !important;
          justify-self: end !important;
        }

        .blog-detail-page.blog-detail-post-9 .blog-detail-title.blog-detail-title-two-line {
          max-width: 590px !important;
          font-size: clamp(26px, 2.2vw, 31px) !important;
          letter-spacing: -0.04em !important;
        }

        @media (max-width: 1050px) {
          .blog-detail-page.blog-detail-featured-post .blog-detail-hero-layout {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 34px !important;
          }

          .blog-detail-page.blog-detail-featured-post .blog-detail-hero-copy {
            max-width: 760px !important;
            padding-left: 0 !important;
          }

          .blog-detail-page.blog-detail-featured-post .blog-detail-hero-visual {
            width: min(100%, 420px) !important;
            max-width: 420px !important;
            justify-self: start !important;
          }
        }
      `
      : '';

  return (
    <main className={`blog-detail-page ${post.id >= 7 && post.id <= 9 ? 'blog-detail-featured-post' : ''} blog-detail-post-${post.id} min-h-screen overflow-x-hidden bg-[#0b0b0b] text-white`}>
      <Header onNavigate={onNavigate} blog />
      {blogDetailRuntimeCss && <style>{blogDetailRuntimeCss}</style>}
      <section className="blog-detail-hero relative overflow-hidden px-6 pb-16 pt-32 lg:px-8 lg:pb-24 lg:pt-40">
        <BackgroundVideo overlay={0.84} />
        <div className="blog-detail-hero-content relative z-10 mx-auto max-w-7xl">
          <div className="blog-detail-hero-layout">
            <div className="blog-detail-hero-copy">
              <div className="blog-detail-kicker">
                <div className="blog-detail-kicker-text">
                  <span>{post.idLabel}</span>
                  {post.category}
                </div>
              </div>
              <h1 className={`blog-detail-title ${post.id >= 7 && post.id <= 9 ? 'blog-detail-title-two-line' : ''}`}>
                <BlogTitle title={post.title} />
              </h1>
              <div className="blog-detail-meta">
                <div className="blog-detail-author-avatar">
                  <img src="/Samarix%20Studio%20(2).jpg" alt="Samarix Studio" />
                </div>
                <div>
                  <div className="blog-detail-author-name">Samarix Studio</div>
                  <div className="blog-detail-author-role">Digital Strategy Team</div>
                </div>
                <div className="blog-detail-meta-facts">
                  <span className="blog-detail-meta-fact">
                    <ClockMetaIcon />
                    {post.readTime}
                  </span>
                  <span className="blog-detail-meta-fact">
                    <BookmarkMetaIcon />
                    {post.date}
                  </span>
                </div>
              </div>
            </div>
            <div className="blog-detail-hero-visual">
              <div className="blog-detail-hero-visual-inner">
                <ProjectImage src={post.image} alt={post.title} fallbackIndex={postIndex} className="blog-detail-hero-img" />
                <span>{post.idLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="blog-detail-content-section px-6 py-16 lg:px-8 lg:py-24">
        <div className="blog-detail-content-grid mx-auto max-w-7xl">
          <aside className="blog-detail-sidebar">
            <div className="blog-detail-sidebar-inner">
              <div className="blog-detail-sidebar-heading">Dispatch Metadata</div>
              <div className="blog-detail-side-card">
                <div className="blog-detail-side-label">Category</div>
                <div className="blog-detail-side-value">{post.category}</div>
              </div>
              <div className="blog-detail-side-card">
                <div className="blog-detail-side-label">Read Time</div>
                <div className="blog-detail-side-value">{post.readTime}</div>
              </div>
              <button
                type="button"
                className="blog-detail-share-btn"
                onClick={() => {
                  void handleShare();
                }}
              >
                <ShareNodeIcon />
                Download Log
              </button>
            </div>
          </aside>

          <article className="blog-detail-article">
            <p className="blog-detail-section-intro">{post.description}</p>
            <div className="blog-detail-sections">
              {post.sections.map((section) => (
                <section key={section.title} className="blog-detail-section">
                  <h2 className="blog-detail-section-title">
                    <span>/</span> {section.title}
                  </h2>
                  <div className="blog-detail-section-body">
                    {section.body.split('\n\n').map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            {(post.id === 7 || post.id === 8 || post.id === 9) && (
              <div className="blog-strategic-conclusion">
                <div className="blog-strategic-label">Strategic Conclusion</div>
                <blockquote>
                  {post.id === 8
                    ? '"The strongest ROI comes from matching the channel to intent, timing, and offer clarity."'
                    : '"Innovation is the only path forward."'}
                </blockquote>
              </div>
            )}
          </article>
        </div>
      </section>

      <section
        className="blog-next-dispatch group cursor-pointer border-t border-white/5 px-6 lg:px-8"
        onClick={() => {
          window.history.pushState(null, '', `/blog/${nextPost.id}`);
          onNavigate('blogDetail');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
          <span className="blog-next-eyebrow">Next Intelligent Dispatch</span>
          <div className="blog-next-title-wrap">
            <ArrowIcon />
            <h2 className="blog-next-title transition-all duration-700">{nextPost.title}</h2>
            <ArrowIcon />
          </div>
          <div className="blog-next-proceed">
            <span />
            <strong>Proceed To Log</strong>
            <ArrowIcon />
          </div>
        </div>
      </section>

      <ContactFooter showMaps={false} onNavigate={onNavigate} />
    </main>
  );
}
