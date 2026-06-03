import {
  BackgroundVideo,
  CalendarIcon,
  ContactFooter,
  Header,
  StudioArrowIcon,
  blogPosts,
  type Page,
} from '../shared/site';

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

export default function BlogPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <main className="blog-hero-page min-h-screen overflow-x-hidden bg-[#0b0b0b] text-white">
      <Header onNavigate={onNavigate} blog />
      <section className="relative overflow-hidden px-6 pb-14 pt-32 lg:px-8 lg:pb-20 lg:pt-40">
        <BackgroundVideo overlay={0.82} />
        <div className="blog-hero-content relative z-10 mx-auto max-w-7xl">
          <div className="blog-hero-kicker mb-5 text-[12px] font-black uppercase tracking-[0.24em] text-samarix">Samarix Dispatches</div>
          <h1 className="services-hero-title max-w-5xl">Signals for sharper digital growth.</h1>
          <p className="blog-hero-copy mt-7 max-w-3xl">
            Practical notes on SEO, paid growth, design, engineering, and the web systems behind modern brands.
          </p>
        </div>
      </section>

      <section className="blog-index-section px-6 pb-24 lg:px-8">
        <div className="relative z-10 mx-auto grid max-w-7xl gap-7 md:grid-cols-3">
          {blogPosts.map((post, index) => (
            <article
              key={post.log}
              className="blog-card group cursor-pointer"
              onClick={() => {
                window.history.pushState(null, '', `/blog/${post.log.replace('LOG-', '')}`);
                onNavigate('blogDetail');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <div className="blog-card-image">
                <img src={post.image} alt={post.title} />
                <span className="blog-card-log">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="blog-card-body">
                <div className="blog-card-meta">
                  <span>{post.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarIcon />
                    2026
                  </span>
                </div>
                <h2 className="blog-card-title">
                  <BlogTitle title={post.title} />
                </h2>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <div className="blog-card-divider" />
                <div className="blog-author-row">
                  <span className="blog-author-name">Read Dispatch</span>
                  <span className="blog-author-arrow" aria-hidden="true">
                    <StudioArrowIcon />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactFooter showMaps={false} onNavigate={onNavigate} />
    </main>
  );
}
