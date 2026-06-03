import type { CSSProperties } from 'react';

import {
  AboutValueVisual,
  AnimatedStat,
  BackgroundVideo,
  CheckIcon,
  ContactFooter,
  Header,
  WhatsappIcon,
  aboutSpecialties,
  aboutValues,
  founders,
  stats,
  type Page,
} from '../shared/site';

export default function AboutPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const valueRuntimeCss = `
    .about-page .about-value-grid {
      max-width: 764px !important;
      grid-template-columns: 370px 187px 187px !important;
      grid-template-rows: 178px 154px !important;
      gap: 10px !important;
    }

    .about-page .about-value-card {
      padding: 26px 25px !important;
      border-radius: 10px !important;
      overflow: hidden !important;
      isolation: isolate !important;
      border: 1px solid rgba(255, 255, 255, 0.14) !important;
      background:
        radial-gradient(circle at 18% 8%, rgba(255, 255, 255, 0.095), transparent 31%),
        linear-gradient(145deg, rgba(255, 255, 255, 0.062), rgba(255, 255, 255, 0.014)),
        #111111 !important;
      box-shadow:
        0 24px 58px rgba(0, 0, 0, 0.52),
        inset 0 1px 0 rgba(255, 255, 255, 0.07) !important;
    }

    .about-page .about-value-content {
      position: relative !important;
      z-index: 50 !important;
      max-width: none !important;
    }

    .about-page .about-value-card-1 .about-value-content {
      width: 328px !important;
      max-width: 328px !important;
    }

    .about-page .about-value-card-2 .about-value-content,
    .about-page .about-value-card-3 .about-value-content {
      width: 154px !important;
      max-width: 154px !important;
    }

    .about-page .about-value-card-4 .about-value-content {
      width: 238px !important;
      max-width: 238px !important;
    }

    .about-page .about-value-number,
    .about-page .about-value-number > span {
      margin-bottom: 18px !important;
      font-size: 9px !important;
      font-weight: 800 !important;
      letter-spacing: 0.08em !important;
      line-height: 1 !important;
    }

    .about-page .about-value-card h4 {
      margin: 0 0 13px !important;
      font-family: Inter, Roboto, Arial, sans-serif !important;
      font-size: 19px !important;
      font-weight: 800 !important;
      letter-spacing: -0.045em !important;
      line-height: 1.04 !important;
      color: #ffffff !important;
      text-shadow: 0 1px 0 rgba(0, 0, 0, 0.5) !important;
    }

    .about-page .about-value-card-2 h4,
    .about-page .about-value-card-3 h4 {
      font-size: 18px !important;
    }

    .about-page .about-value-card p {
      font-family: Inter, Roboto, Arial, sans-serif !important;
      font-size: 10.5px !important;
      font-weight: 700 !important;
      line-height: 1.5 !important;
      color: rgba(255, 255, 255, 0.72) !important;
    }

    .about-page .about-value-card-1 .about-radar {
      right: 14px !important;
      bottom: 12px !important;
      width: 204px !important;
      height: 204px !important;
      opacity: 0.88 !important;
      z-index: 8 !important;
    }

    .about-page .about-value-card-2 .about-quality-visual {
      right: -4px !important;
      bottom: 2px !important;
      width: 126px !important;
      height: 126px !important;
      opacity: 0.94 !important;
      z-index: 8 !important;
    }

    .about-page .about-value-card-3 .about-scale-visual {
      right: -6px !important;
      bottom: 2px !important;
      width: 124px !important;
      height: 124px !important;
      opacity: 0.94 !important;
      z-index: 8 !important;
    }

    .about-page .about-value-card-4 .about-copilot-live-visual {
      top: 50% !important;
      right: -7px !important;
      bottom: auto !important;
      width: 292px !important;
      height: 122px !important;
      opacity: 1 !important;
      z-index: 8 !important;
      transform: translateY(-50%) !important;
      overflow: visible !important;
    }

    .about-page .about-value-card-4 .about-copilot-live-visual svg {
      width: 100% !important;
      height: 100% !important;
      opacity: 1 !important;
      filter: drop-shadow(0 0 18px rgba(243, 112, 34, 0.22)) !important;
    }

    @media (max-width: 1040px) {
      .about-page .about-value-grid {
        max-width: 764px !important;
        grid-template-columns: 370px 187px 187px !important;
        grid-template-rows: 178px 154px !important;
      }
    }

    @media (max-width: 900px) {
      .about-page .about-value-grid {
        grid-template-columns: 1fr 1fr !important;
        grid-template-rows: auto !important;
      }

      .about-page .about-value-card-1,
      .about-page .about-value-card-4 {
        grid-column: span 2 !important;
        min-height: 250px !important;
      }

      .about-page .about-value-card-2,
      .about-page .about-value-card-3 {
        min-height: 220px !important;
      }
    }

    @media (max-width: 640px) {
      .about-page .about-value-grid {
        grid-template-columns: 1fr !important;
      }

      .about-page .about-value-card-1,
      .about-page .about-value-card-2,
      .about-page .about-value-card-3,
      .about-page .about-value-card-4 {
        grid-column: auto !important;
        grid-row: auto !important;
        min-height: 220px !important;
      }

      .about-page .about-value-card .about-value-content {
        width: min(74%, 320px) !important;
        max-width: min(74%, 320px) !important;
      }
    }

    .about-results-section .about-specialties-list {
      grid-template-columns: max-content max-content !important;
      column-gap: 70px !important;
      row-gap: 18px !important;
    }

    .about-results-section .about-specialty-text {
      white-space: nowrap !important;
    }

    .about-page .about-value-prop-title {
      display: inline-block !important;
      width: max-content !important;
      max-width: 100% !important;
      color: #ff7424 !important;
      -webkit-text-fill-color: #ff7424 !important;
      font-family: Inter, Roboto, Arial, sans-serif !important;
      font-size: 10px !important;
      font-style: normal !important;
      font-weight: 800 !important;
      letter-spacing: 0.24em !important;
      line-height: 1 !important;
      text-transform: uppercase !important;
      white-space: nowrap !important;
      text-shadow: none !important;
      -webkit-text-stroke: 0 !important;
    }

    .about-page .about-value-main-title {
      color: #ffffff !important;
      font-family: Inter, Roboto, Arial, sans-serif !important;
      font-size: clamp(28px, 3.2vw, 44px) !important;
      font-weight: 800 !important;
      letter-spacing: -0.055em !important;
      line-height: 1.05 !important;
    }

    .about-page .about-value-main-title .font-script {
      letter-spacing: -0.035em !important;
    }

    .about-page .about-value-intro-copy {
      max-width: 640px !important;
      color: rgba(232, 252, 255, 0.82) !important;
      font-family: Inter, Roboto, Arial, sans-serif !important;
      font-size: 13px !important;
      font-weight: 500 !important;
      line-height: 1.85 !important;
    }

    .about-page .about-story-stats-row {
      border-color: rgba(255, 116, 36, 0.22) !important;
      outline: 1px solid rgba(255, 116, 36, 0.2) !important;
      background:
        linear-gradient(180deg, rgba(255, 255, 255, 0.045), rgba(255, 255, 255, 0.012)),
        #101010 !important;
      box-shadow:
        0 18px 48px rgba(0, 0, 0, 0.5),
        inset 0 1px 0 rgba(255, 255, 255, 0.06) !important;
    }

    .about-page .about-story-stats-row > div[aria-label] > .about-stat-number {
      color: #ff7424 !important;
      -webkit-text-fill-color: #ff7424 !important;
      -webkit-text-stroke: 1.05px rgba(255, 169, 92, 0.72) !important;
      font-family: Inter, Roboto, Arial, sans-serif !important;
      font-size: clamp(64px, 5.4vw, 90px) !important;
      font-weight: 800 !important;
      letter-spacing: -0.055em !important;
      text-shadow:
        0 1px 0 rgba(0, 0, 0, 0.48),
        0 0 4px rgba(255, 116, 36, 0.18) !important;
      filter: none !important;
    }

    .about-page .about-story-stats-row > div[aria-label] > .about-stat-label {
      color: rgba(255, 255, 255, 0.92) !important;
      font-family: Inter, Roboto, Arial, sans-serif !important;
      font-size: clamp(13px, 0.95vw, 15px) !important;
      font-weight: 700 !important;
      letter-spacing: -0.02em !important;
      text-shadow: none !important;
      filter: none !important;
    }

    @media (max-width: 760px) {
      .about-results-section .about-specialties-list {
        grid-template-columns: max-content !important;
      }
    }

    .about-page .about-vision-card {
      position: relative !important;
      min-height: 176px !important;
      padding: 34px 36px !important;
      border: 1px solid rgba(255, 116, 36, 0.28) !important;
      border-radius: 8px !important;
      background:
        linear-gradient(145deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.014)),
        rgba(12, 12, 12, 0.88) !important;
      box-shadow:
        0 24px 70px rgba(0, 0, 0, 0.48),
        inset 0 1px 0 rgba(255, 255, 255, 0.06) !important;
      transition:
        border-color 320ms ease,
        box-shadow 320ms ease,
        transform 320ms ease !important;
    }

    .about-page .about-vision-card::before {
      content: "" !important;
      position: absolute !important;
      inset: -1px !important;
      border-radius: inherit !important;
      padding: 1px !important;
      background: linear-gradient(90deg, rgba(255, 116, 36, 0.22), rgba(255, 255, 255, 0.12), rgba(255, 116, 36, 0.72), rgba(255, 116, 36, 0.18)) !important;
      background-size: 220% 100% !important;
      opacity: 0.72 !important;
      pointer-events: none !important;
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0) !important;
      -webkit-mask-composite: xor !important;
      mask-composite: exclude !important;
      animation: about-vision-border-sweep 4s linear infinite !important;
      transition: opacity 320ms ease !important;
    }

    .about-page .about-vision-card:hover {
      border-color: rgba(255, 116, 36, 0.55) !important;
      box-shadow:
        0 28px 80px rgba(0, 0, 0, 0.54),
        0 0 34px rgba(255, 116, 36, 0.12),
        inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
      transform: translateY(-3px) !important;
    }

    .about-page .about-vision-card:hover::before {
      opacity: 1 !important;
    }

    .about-page .about-vision-title {
      font-family: Inter, ui-sans-serif, system-ui, sans-serif !important;
      font-size: 24px !important;
      font-weight: 800 !important;
      letter-spacing: -0.035em !important;
      line-height: 1.1 !important;
      color: #ffffff !important;
    }

    .about-page .about-vision-underline {
      width: 58px !important;
      height: 2px !important;
      border-radius: 999px !important;
      background: linear-gradient(90deg, #ff7424, rgba(255, 116, 36, 0.2)) !important;
      box-shadow: 0 0 18px rgba(255, 116, 36, 0.32) !important;
      transition: width 320ms ease, box-shadow 320ms ease !important;
    }

    .about-page .about-vision-card:hover .about-vision-underline {
      width: 92px !important;
      box-shadow: 0 0 22px rgba(255, 116, 36, 0.34) !important;
    }

    .about-page .about-vision-copy {
      font-family: Inter, ui-sans-serif, system-ui, sans-serif !important;
      font-size: 18px !important;
      font-weight: 580 !important;
      line-height: 1.68 !important;
      color: rgba(255, 255, 255, 0.76) !important;
    }

    @keyframes about-vision-border-sweep {
      0% {
        background-position: 0% 50%;
      }
      100% {
        background-position: 220% 50%;
      }
    }

    @keyframes about-story-live-border {
      0% {
        border-color: rgba(255, 116, 36, 0.32);
        box-shadow:
          0 22px 54px rgba(0, 0, 0, 0.44),
          0 0 8px rgba(255, 116, 36, 0.06),
          inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }
      100% {
        border-color: rgba(255, 116, 36, 0.58);
        box-shadow:
          0 26px 64px rgba(0, 0, 0, 0.5),
          0 0 18px rgba(255, 116, 36, 0.13),
          inset 0 1px 0 rgba(255, 255, 255, 0.09);
      }
    }

    .about-page .about-story-live-card::before {
      content: "" !important;
      position: absolute !important;
      inset: -1px !important;
      border-radius: inherit !important;
      pointer-events: none !important;
      background:
        linear-gradient(115deg, transparent 0%, rgba(255, 116, 36, 0.08) 34%, rgba(255, 116, 36, 0.42) 50%, rgba(255, 116, 36, 0.08) 66%, transparent 100%) !important;
      transform: translateX(-115%) !important;
      animation: about-story-live-sheen 4.8s ease-in-out infinite !important;
      mix-blend-mode: screen !important;
      opacity: 0.72 !important;
    }

    .about-page .about-story-live-card::after {
      content: "" !important;
      position: absolute !important;
      inset: 1px !important;
      border-radius: 7px !important;
      pointer-events: none !important;
      background: radial-gradient(circle at 18% 12%, rgba(255, 116, 36, 0.1), transparent 34%) !important;
      opacity: 0.55 !important;
      transition: opacity 360ms ease !important;
    }

    .about-page .about-story-live-card:hover {
      transform: translateY(-4px) !important;
    }

    .about-page .about-story-live-card:hover::after {
      opacity: 0.85 !important;
    }

    @keyframes about-story-live-sheen {
      0%, 62% {
        transform: translateX(-115%);
      }
      100% {
        transform: translateX(115%);
      }
    }
  `;

  const valueGridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '370px 187px 187px',
    gridTemplateRows: '178px 154px',
    gap: 10,
    justifyContent: 'start',
    alignItems: 'stretch',
    width: '100%',
    maxWidth: 764,
    margin: '0',
  };

  const valueCardStyles: CSSProperties[] = [
    { gridColumn: '1 / 2', gridRow: '1 / 3' },
    { gridColumn: '2 / 3', gridRow: '1 / 2' },
    { gridColumn: '3 / 4', gridRow: '1 / 2' },
    { gridColumn: '2 / 4', gridRow: '2 / 3' },
  ];

  const valueContentWidths = ['328px', '154px', '154px', '238px'];

  return (
    <main className="about-page min-h-screen overflow-x-hidden bg-[#0b0b0b] font-sans text-white">
      <style>{valueRuntimeCss}</style>
      <Header onNavigate={onNavigate} blog />

      <section className="relative z-10 w-full overflow-hidden border-b border-white/5 px-6 pb-12 pt-32 lg:px-8 lg:pb-16 lg:pt-40">
        <BackgroundVideo overlay={0.75} />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-start lg:items-center lg:text-center">
          <div className="about-hero-eyebrow mb-8">
            <span>About Us</span>
            <div />
          </div>
          <h1 className="about-final-hero-title mb-10 flex max-w-full flex-col gap-1 text-[clamp(44px,7vw,96px)] font-bold leading-[1.05] tracking-tight text-white lg:gap-2">
            <span>We Build the Tech</span>
            <span>
              <span className="font-script font-medium italic tracking-normal text-samarix">That Powers</span>{' '}
              <span>Your Growth.</span>
            </span>
          </h1>
          <p className="services-hero-copy max-w-3xl text-lg leading-[1.8] text-white/60 lg:text-[1.15rem]">
            Samarix is a USA-based tech house. We don't just "make websites"; we architect digital systems,
            high-intensity apps, and marketing engines for brands that refuse to play it safe.
          </p>
        </div>
      </section>

      <section className="relative z-10 bg-[#0a0a0a] px-6 py-8 lg:px-8 lg:py-16" style={{ background: '#080808', paddingTop: 46, paddingBottom: 58 }}>
        <div className="about-value-reference-lock-v2 mx-auto flex max-w-7xl flex-col gap-16" style={{ maxWidth: 764, gap: 34, alignItems: 'flex-start' }}>
          <div className="max-w-2xl" style={{ maxWidth: 760, width: '100%' }}>
            <h2 className="about-value-prop-title mb-5">
              Value Proposition
            </h2>
            <h3 className="about-value-main-title about-final-section-title mb-7">
              Why Choose <span className="font-script font-medium italic text-samarix">Samarix?</span>
            </h3>
            <p className="about-value-intro-copy">
              We transform ideas into impactful digital experiences. Partner with Samarix for solutions that drive
              results with USA-grade quality and innovation.
            </p>
          </div>

          <div className="about-value-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4" style={valueGridStyle}>
            {aboutValues.map((item, index) => {
              const sizeClass =
                item.size === 'large'
                  ? 'lg:col-span-2 lg:row-span-2 md:col-span-2 min-h-[400px]'
                  : item.size === 'wide'
                    ? 'lg:col-span-2 md:col-span-2 min-h-[220px]'
                    : 'min-h-[220px]';

              return (
                <article
                  key={item.title}
                  className={`about-value-card about-value-card-${index + 1} brand-glass group relative flex overflow-hidden rounded-3xl border border-white/5 bg-[#080808]/40 p-8 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl lg:p-10 ${sizeClass}`}
                  style={{
                    ...valueCardStyles[index],
                    animationDelay: `${index * 90}ms`,
                    minHeight: 0,
                    borderRadius: 10,
                    padding: '26px 25px',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    background:
                      'radial-gradient(circle at 18% 8%, rgba(255,255,255,0.095), transparent 31%), linear-gradient(145deg, rgba(255,255,255,0.062), rgba(255,255,255,0.014)), #111111',
                    boxShadow: '0 24px 58px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.07)',
                  }}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.035] via-transparent to-transparent" />
                  <div className="about-value-line absolute right-4 top-4 h-px w-4 bg-white/10 transition-all duration-500 group-hover:w-8 group-hover:bg-samarix" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-samarix/10 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                  <div
                    className="about-value-content relative z-10 flex h-full max-w-[80%] flex-col"
                    style={{ width: valueContentWidths[index], maxWidth: valueContentWidths[index], zIndex: 20 }}
                  >
                    <span
                      className="about-value-number mb-4 text-[13px] font-bold uppercase tracking-widest text-samarix"
                      aria-label={`0${index + 1}`}
                    >
                      <span>0</span>
                      <span>{index + 1}</span>
                    </span>
                    <h4 className="mb-4 text-2xl font-bold leading-tight text-white" style={{ fontSize: index === 0 || index === 3 ? 19 : 18, lineHeight: 1.08, marginBottom: 13, fontFamily: 'Inter, Roboto, Arial, sans-serif', fontWeight: 800 }}>
                      {item.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-white/50" style={{ fontSize: 10.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.72)', fontWeight: 700, fontFamily: 'Inter, Roboto, Arial, sans-serif' }}>
                      {item.description}
                    </p>
                  </div>
                  <AboutValueVisual index={index} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="about-results-section relative z-10 border-t border-white/5 px-6 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-start gap-14 lg:grid-cols-[330px_1fr] lg:gap-24">
          <div>
            <h2
              className="flex flex-col text-white"
              style={{ fontSize: 'clamp(36px, 3.6vw, 48px)', fontWeight: 800, lineHeight: 1.05, letterSpacing: '-0.04em' }}
            >
              <span className="whitespace-nowrap">Digital Results,</span>
              <span
                className="text-samarix"
                style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', fontWeight: 400, letterSpacing: '-0.045em' }}
              >
                Guaranteed.
              </span>
            </h2>
            <div className="mt-10 h-px w-14 bg-samarix/45" />
          </div>

          <div className="flex flex-col gap-11">
            <p className="max-w-[760px] font-sans text-[18px] font-medium leading-[1.85] text-white/68">
              Forget common agencies that over-promise and under-deliver. We&apos;re deep into the tech most people are
              still reading about, ensuring every line of code we write translates into measurable growth. We aren&apos;t
              just a service provider; we&apos;re your technical co-pilot.
            </p>

            <div>
              <h3
                className="mb-8 whitespace-nowrap text-[14px] uppercase text-samarix"
                style={{
                  fontFamily: 'Roboto, Arial, sans-serif',
                  fontWeight: 500,
                  letterSpacing: '0.18em',
                }}
              >
                What We Specialize In
              </h3>
              <div className="about-specialties-list grid grid-cols-1 gap-x-14 gap-y-5 md:grid-cols-2">
                {aboutSpecialties.map((item) => (
                  <div key={item} className="group flex items-start gap-3">
                    <div className="mt-[3px] flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full border border-samarix/35 bg-samarix/[0.06] transition-colors duration-300 group-hover:border-samarix/60 group-hover:bg-samarix/16">
                      <CheckIcon />
                    </div>
                    <span className="about-specialty-text font-sans text-[15px] font-semibold leading-snug text-white/70 transition-colors duration-300 group-hover:text-white">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-t border-white/5 bg-[#0b0b0b] px-6 py-8 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="relative h-[50vh] min-h-[400px] overflow-hidden rounded-3xl border border-white/5 lg:h-[70vh]">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1920"
              alt="Samarix Operations"
              className="h-full w-full object-cover opacity-30 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-transparent to-[#0b0b0b]" />
          </div>
          <div className="relative z-10 -mt-24 grid grid-cols-1 gap-4 pb-24 md:grid-cols-3 lg:-mt-48">
            {[
              ['Vision', 'Setting the pace. We do not follow tech trends; we build the architectures that define them.'],
              ['Mission', 'Building for builders. We provide the digital muscle that helps brands punch above their weight class.'],
              ['Goals', 'Deliver consistent value, enhance brand growth, and exceed client expectations.'],
            ].map(([title, copy]) => (
              <div
                key={title}
                className="about-story-live-card group relative overflow-hidden"
                style={{
                  minHeight: 176,
                  padding: '30px 32px',
                  border: '1px solid rgba(255, 116, 36, 0.42)',
                  borderRadius: 8,
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.052), rgba(255,255,255,0.014)), #101010',
                  boxShadow:
                    '0 24px 58px rgba(0,0,0,0.46), 0 0 16px rgba(255,116,36,0.08), inset 0 1px 0 rgba(255,255,255,0.07)',
                  fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                  animation: 'about-story-live-border 3.4s ease-in-out infinite alternate',
                }}
              >
                <div
                  className="relative z-10"
                  style={{
                    margin: '0 0 12px',
                    color: '#ffffff',
                    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                    fontSize: 24,
                    fontWeight: 800,
                    letterSpacing: '-0.035em',
                    lineHeight: 1.05,
                  }}
                >
                  {title}
                </div>
                <div
                  className="relative z-10"
                  style={{
                    width: 64,
                    height: 2,
                    marginBottom: 24,
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #ff7424, rgba(255,116,36,0.08))',
                    boxShadow: '0 0 14px rgba(255,116,36,0.24)',
                  }}
                />
                <div
                  className="relative z-10"
                  style={{
                    maxWidth: 330,
                    margin: 0,
                    color: 'rgba(255,255,255,0.78)',
                    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
                    fontSize: 16,
                    fontWeight: 560,
                    lineHeight: 1.68,
                  }}
                >
                  {copy}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/5 bg-[#080808] px-6 py-8 lg:px-8 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-28">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-5">
              <div
                className="about-who-kicker mb-5"
                style={{
                  fontFamily: 'Inter, Roboto, Arial, sans-serif',
                }}
              >
                <span
                  className="inline-block"
                  style={{
                    color: '#ff7424',
                    fontFamily: 'Inter, Roboto, Arial, sans-serif',
                    fontSize: 30,
                    fontWeight: 750,
                    lineHeight: 1.05,
                    letterSpacing: 0,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Who We Are
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'block',
                      width: 82,
                      height: 3,
                      marginTop: 10,
                      borderRadius: 999,
                      background: 'linear-gradient(90deg, #ff7424 0%, rgba(255, 116, 36, 0.18) 100%)',
                      boxShadow: '0 0 14px rgba(255, 116, 36, 0.3)',
                    }}
                  />
                </span>
              </div>
              <h2 className="about-final-section-title mb-8 text-[clamp(32px,4vw,48px)] font-bold leading-tight text-white">
                Our Story &<br />
                <span className="font-script font-medium italic text-samarix">Achievements.</span>
              </h2>
              <p className="text-lg leading-[1.8] text-white/60">
                We started Samarix because we were tired of the agency runaround: big promises, slow delivery, and
                mediocre results. We decided to do it differently: focused, fast, and fiercely committed to the outcome.
              </p>
            </div>
            <div className="lg:col-span-7">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1080"
                alt="Samarix team"
                className="aspect-video h-auto w-full rounded-3xl border border-white/5 object-cover opacity-80 grayscale transition duration-700 hover:opacity-100 hover:grayscale-0"
              />
            </div>
          </div>

          <div className="about-story-stats-row brand-glass grid grid-cols-2 overflow-hidden rounded-[32px] border-white/5 md:grid-cols-3">
            {stats.map((item, index) => (
              <AnimatedStat key={item.label} value={item.value} label={item.label} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-white/5 bg-[#0b0b0b] px-6 py-8 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center lg:mb-24">
            <h2 className="about-final-kicker about-section-kicker about-section-kicker-center mb-4 text-[13px] font-bold uppercase tracking-[0.14em] text-samarix">
              Leadership
            </h2>
            <h3 className="about-final-section-title text-[clamp(32px,5vw,56px)] font-bold leading-tight text-white">
              Meet The <span className="font-script font-medium italic text-samarix">Founders</span>
            </h3>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
            {founders.map((founder) => (
              <article key={founder.name} className="group flex flex-col items-center text-center">
                <div className="relative mb-8 aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-[32px] border border-white/5 bg-white/5">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="founder-portrait h-full w-full opacity-80 grayscale transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-samarix/10 opacity-0 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-100" />
                </div>
                <h3 className="mb-2 text-3xl font-bold text-white">{founder.name}</h3>
                <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-samarix">{founder.role}</p>
                <div className="mx-auto mb-6 h-px w-12 bg-samarix/50" />
                <p className="max-w-md text-lg leading-[1.8] text-white/60">{founder.description}</p>
              </article>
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
