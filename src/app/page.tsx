import Image from 'next/image'
import CheckMyOptionsForm from './components/CheckMyOptionsForm'
import FAQSection from './components/FAQSection'
import ClientPhotosCarousel from './components/ClientPhotosCarousel'
import GoogleReviewsSection from './components/GoogleReviewsSection'

function GoogleG() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg className="w-3.5 h-3.5 fill-yellow-400" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  )
}

function GoogleRatingBadge() {
  return (
    <div className="inline-flex w-fit items-start gap-3 bg-white rounded-2xl px-5 py-4 shadow-sm border border-gray-100">
      <GoogleG />
      <div>
        <p className="text-xs text-gray-500 leading-none mb-1.5">Rating</p>
        <div className="flex items-center gap-1.5 mb-1">
          <span className="text-[#0ea5e9] font-bold text-sm">5.0</span>
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map(i => <StarIcon key={i} />)}
          </div>
        </div>
        <p className="text-xs text-gray-400">Based on 84 reviews</p>
      </div>
    </div>
  )
}


function ArrowIcon() {
  return (
    <span className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
      </svg>
    </span>
  )
}

function NetworkIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 72 72">
      <circle cx="22" cy="22" r="18" fill="#0ea5e9" />
      <circle cx="50" cy="22" r="18" fill="#0ea5e9" />
      <circle cx="22" cy="50" r="18" fill="#bae6fd" opacity="0.7" />
      <circle cx="50" cy="50" r="18" fill="#0ea5e9" />
    </svg>
  )
}

function SpeedIcon() {
  return (
    <svg width="48" height="40" viewBox="0 0 72 60">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect
          key={i}
          x={i * 10 + 1}
          y={i % 2 === 0 ? 5 : 20}
          width="7"
          height={i % 2 === 0 ? 52 : 37}
          fill={i % 2 === 0 ? '#0ea5e9' : '#bae6fd'}
          opacity={i % 2 === 0 ? 1 : 0.6}
          rx="2"
        />
      ))}
    </svg>
  )
}

function DonutIcon() {
  const r = 28
  const circ = 2 * Math.PI * r
  return (
    <svg width="48" height="48" viewBox="0 0 72 72">
      <circle cx="36" cy="36" r={r} fill="none" stroke="#bae6fd" strokeWidth="12" opacity="0.5" />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="#0ea5e9"
        strokeWidth="12"
        strokeDasharray={`${circ * 0.25} ${circ * 0.75}`}
        strokeLinecap="round"
        transform="rotate(-90 36 36)"
      />
    </svg>
  )
}


export default function Home() {
  return (
    <div className="bg-white min-h-screen">

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 md:px-12 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/mnm_logo.png"
              alt="M&amp;M Finance logo"
              className="h-10 md:h-14 w-auto object-contain"
              style={{ mixBlendMode: 'multiply' }}
            />
          </div>
          <a
            href="#form"
            className="inline-flex items-center gap-2 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold px-5 py-2.5 rounded-full transition-colors text-sm"
          >
            Get My Rate →
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section
        id="form"
        className="relative px-6 md:px-12 pt-12 pb-12 overflow-hidden bg-white min-h-[calc(100vh-72px)] flex items-center"
      >
        {/* Radial glow — top-right blue */}
        <div
          className="pointer-events-none absolute -top-32 -right-32 w-[700px] h-[700px]"
          style={{
            background: 'radial-gradient(ellipse at center, #0ea5e9 0%, transparent 65%)',
            opacity: 0.06,
          }}
        />
        {/* Radial glow — bottom-left sky */}
        <div
          className="pointer-events-none absolute bottom-0 -left-32 w-[600px] h-[600px]"
          style={{
            background: 'radial-gradient(ellipse at center, #38bdf8 0%, transparent 65%)',
            opacity: 0.05,
          }}
        />

        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left — prose */}
          <div>
            {/* Pill row */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="text-sm font-semibold bg-[#e0f2fe] text-[#0c4a6e] rounded-full px-4 py-2">
                Rates From 6.24%
              </span>
              <span className="text-sm font-medium text-gray-400 border border-gray-200 rounded-full px-4 py-2">
                Tuesday 19 May 2026
              </span>
            </div>

            {/* H1 */}
            <h1 className="text-[2.15rem] lg:text-[3rem] font-bold text-[#0f172a] leading-[1.12] tracking-tight mb-6 max-w-xl">
              Australia&apos;s Sharpest Car &amp; Truck Finance. Approved in Hours.
            </h1>

            {/* Subtext */}
            <p className="text-gray-600 text-lg mb-8 max-w-md leading-relaxed">
              We guarantee the best rate and lowest repayments, without any risk to your credit score.
            </p>

            {/* Feature chips + Google badge */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 mb-10">
              <div className="flex flex-col gap-2.5">
                {['✓ Same-day approval', '✓ Beat Rate Guarantee', '✓ 100% Credit Score Safe'].map(chip => (
                  <span
                    key={chip}
                    className="text-sm text-[#0ea5e9] border border-[#0ea5e9]/40 rounded-full px-4 py-2 font-medium w-fit"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <GoogleRatingBadge />
            </div>
          </div>

          {/* Right — form card */}
          <div className="w-full">
            <CheckMyOptionsForm />
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="py-4 overflow-hidden" style={{ background: '#0c2d48' }}>
        <div
          className="flex items-center gap-16 text-white font-semibold text-xs tracking-[0.2em] uppercase whitespace-nowrap"
          style={{ animation: 'scroll-badges 40s linear infinite', width: 'max-content' }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i}>60+ Lenders To Choose From &nbsp; ✦ &nbsp; Cars &amp; Trucks &nbsp; ✦</span>
          ))}
        </div>
      </div>

      {/* ── STATS BAR ── */}
      <section className="bg-white py-14 border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '60+', label: 'Lenders on our panel' },
              { value: '4 hrs', label: 'Average approval time' },
              { value: '5.0 ★', label: 'Google rating · 84 reviews' },
              { value: '$0', label: 'Hidden fees, ever' },
            ].map(stat => (
              <div key={stat.value}>
                <p className="text-4xl md:text-5xl font-bold text-[#0f172a] leading-none">{stat.value}</p>
                <p className="text-gray-500 text-sm mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE BEAT THE BANKS ── */}
      <section className="bg-[#f8fafc] py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f172a] tracking-tight">
              We Send One Application. 60+ Lenders Fight For Your Rate.
            </h2>
          </div>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl mb-12">
            The <strong>sharper</strong> your rate, the <strong>faster</strong> your vehicle starts paying
            for itself, that&apos;s what we <strong>guarantee every time.</strong>
          </p>

          <div className="grid md:grid-cols-2 gap-6 mt-12">

            {/* The Banks */}
            <div className="bg-white border border-red-100 rounded-3xl p-8 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-7">The Banks</h3>
              <ul className="space-y-4 mb-8">
                {[
                  'Endless paperwork',
                  'Stuck waiting around',
                  'Only one option to offer',
                  'No rate beat',
                  'Approval timeline: 1-3 weeks',
                ].map(item => (
                  <li key={item} className="text-gray-600 text-sm flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 text-red-400 text-xs font-bold">✗</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-gray-100">
                <p className="text-3xl font-bold text-gray-800 tracking-tight">14 + Days</p>
                <p className="text-gray-500 text-sm mt-1">Average time to settle</p>
              </div>
            </div>

            {/* MnM Finance */}
            <div className="bg-[#0ea5e9] rounded-3xl p-8 shadow-lg shadow-sky-200">
              <h3 className="text-xl font-bold text-white mb-7">M&amp;M Finance</h3>
              <ul className="space-y-4 mb-8">
                {[
                  'Callback in 5 minutes',
                  'Best rate offers from 60+ lenders',
                  'Credit score protected',
                  '$0 hidden fees, ever',
                  'Average approval: 4 hours',
                ].map(item => (
                  <li key={item} className="text-white text-sm flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="pt-6 border-t border-white/20">
                <p className="text-3xl font-bold text-white tracking-tight">4 Hours</p>
                <p className="text-white/75 text-sm mt-1">Average time to settle</p>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <p className="text-2xl font-bold text-[#0f172a] inline-block relative">
              4 hours average approval
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#0ea5e9] rounded-full" />
            </p>
          </div>
        </div>
      </section>

      {/* ── BROKER + FEATURES ── */}
      <section className="bg-white py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 items-center">

            {/* Left — heading + CTA */}
            <div className="md:col-span-3">
              <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0ea5e9] mb-5">Why M&amp;M Finance</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0f172a] tracking-tight leading-tight mb-6">
                Fast. Flexible.<br />Built for business owners.
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-md">
                We don&apos;t just find you a loan — we engineer the right structure so your repayments stay low, your credit stays clean, and your cash flow stays intact.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#form"
                  className="inline-flex items-center gap-3 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold px-6 py-3.5 rounded-full transition-colors text-sm shadow-sm shadow-sky-200"
                >
                  Get My Best Rate Now
                  <ArrowIcon />
                </a>
                <GoogleRatingBadge />
              </div>
            </div>

            {/* Right — feature cards */}
            <div className="md:col-span-2 flex flex-col gap-4">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  ),
                  title: 'Beat Rate Guarantee',
                  desc: "Bring us any finance offer and we'll beat it — or we'll explain exactly why you can't do better.",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  title: '100% Credit Score Safe',
                  desc: "We check all your options without ever touching your credit score. Zero risk to find out where you stand.",
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  title: 'Same Day Approval',
                  desc: "Our average approval time is 4 hours. Many clients are approved and on the road same day.",
                },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4 bg-[#f0f9ff] border border-sky-100 rounded-2xl p-5 hover:border-sky-200 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-[#0ea5e9] flex items-center justify-center flex-shrink-0 shadow-sm shadow-sky-200">
                    {icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0f172a] text-base mb-1">{title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 px-6 md:px-12 bg-[#f0f9ff]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14">
            <span className="inline-block bg-[#e0f2fe] text-[#0c4a6e] text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6">
              How It Works
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0ea5e9] tracking-tight">
              Our Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {[
              {
                num: '01',
                title: 'Discover',
                desc: 'We analyse your complete financial position. We look beyond the asset to understand how new debt impacts your liquidity and future borrowing power.',
              },
              {
                num: '02',
                title: 'Structure',
                desc: 'We engineer the deal. We map out the exact loan term, structure, and balloon payment required to keep your weekly repayments as low as possible.',
              },
              {
                num: '03',
                title: 'Compete',
                desc: 'We take your file to our panel of 60+ commercial lenders. We make the market fight for your business to secure the sharpest possible rate and conditions.',
              },
              {
                num: '04',
                title: 'Settle',
                desc: 'We handle the red tape and push the paperwork across the line. The funds land in the account so you can pick up the keys and get back to work.',
              },
            ].map((step, index) => (
              <div key={step.num} className="relative">
                {/* Connector line on desktop */}
                {index < 3 && (
                  <div className="hidden lg:block absolute top-[18px] left-[calc(50%+18px)] right-0 h-px bg-sky-200 z-0" />
                )}
                <div className="bg-white border border-sky-100 rounded-2xl p-6 m-2 relative z-10 shadow-sm">
                  <div className="w-9 h-9 rounded-full bg-[#0ea5e9] flex items-center justify-center mb-5 flex-shrink-0">
                    <span className="text-white text-xs font-bold">{step.num}</span>
                  </div>
                  <h3 className="text-[#0f172a] font-bold text-lg mb-3">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── M&M ADVANTAGE ── */}
      <section className="py-16 md:py-24 px-6 md:px-12 relative overflow-hidden bg-white">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 10% 60%, rgba(14,165,233,0.05) 0%, transparent 50%), radial-gradient(ellipse at 90% 30%, rgba(56,189,248,0.04) 0%, transparent 50%)' }} />

        <div className="max-w-6xl mx-auto relative">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
            <div>
              <span className="inline-block text-xs font-bold tracking-widest uppercase mb-4 text-[#0ea5e9]">The Advantage</span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] tracking-tight leading-tight">
                Why We Win<br /><span className="text-[#0ea5e9]">Every Time</span>
              </h2>
            </div>
            <p className="text-gray-500 md:max-w-sm text-base leading-relaxed md:pb-1">
              We operate as an extension of your business — structuring your debt to defend your bottom line and keep your capital ready for the next move.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                Icon: NetworkIcon,
                num: '01',
                title: 'Leverage Our Network',
                desc: 'One submission goes across our full panel of 60+ lenders. They compete for your business — you get the sharpest rate.',
              },
              {
                Icon: SpeedIcon,
                num: '02',
                title: 'Speed to Capital',
                desc: "Market opportunities don't wait for banking bureaucracy. We cut through the red tape and get funds in your account when you need them.",
              },
              {
                Icon: DonutIcon,
                num: '03',
                title: 'Strategic Leverage',
                desc: 'Every deal is engineered to build your commercial credit strength — making your next funding round even faster when it is time to scale.',
              },
            ].map(({ Icon, num, title, desc }) => (
              <div
                key={title}
                className="group relative rounded-3xl p-8 overflow-hidden transition-all duration-300 hover:scale-[1.02] bg-[#f0f9ff] border border-sky-100"
              >
                {/* Top shimmer */}
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.4), transparent)' }} />
                {/* Watermark number */}
                <span className="absolute top-5 right-6 text-8xl font-black leading-none select-none pointer-events-none" style={{ color: 'rgba(14,165,233,0.07)' }}>{num}</span>

                {/* Icon container */}
                <div className="mb-7 w-[60px] h-[60px] rounded-2xl flex items-center justify-center bg-[#e0f2fe]">
                  <Icon />
                </div>

                <h3 className="text-[#0f172a] font-bold text-xl mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{desc}</p>

                <a href="#form" className="inline-flex items-center gap-1.5 text-[#0ea5e9] text-xs font-bold tracking-widest uppercase transition-all hover:gap-3">
                  Get started <span>→</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY AUSSIES TRUST US ── */}
      <section className="py-16 md:py-24 overflow-hidden bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold tracking-widest uppercase mb-4 text-[#0ea5e9]">Social Proof</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] tracking-tight">
              Why Aussies <span className="text-[#0ea5e9]">Trust Us</span>
            </h2>
          </div>

          <GoogleReviewsSection />

          <div className="flex justify-center mt-14">
            <a
              href="#form"
              className="inline-flex items-center gap-3 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold px-7 py-3.5 rounded-full transition-colors text-sm shadow-sm shadow-sky-200"
            >
              Get My Best Rate Now
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* ── RECENT CLIENT WORDS ── */}
      <section className="py-16 md:py-24 bg-white overflow-hidden">
        <div className="px-6 md:px-12 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#0ea5e9] mb-4">Client Stories</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] tracking-tight leading-tight">
              Real clients. Real results.
            </h2>
            <p className="text-gray-500 text-base mt-4 max-w-md mx-auto">
              Screenshots straight from their phones — no edits, no filters.
            </p>
          </div>
          <ClientPhotosCarousel />
        </div>
      </section>

      {/* ── HAPPY CLIENTS ── */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold tracking-widest uppercase mb-4 text-[#0ea5e9]">Happy Clients</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] tracking-tight leading-tight">
              Real business owners.<br />Real vehicles financed.
            </h2>
            <p className="text-gray-500 text-base mt-4 max-w-md mx-auto">
              Every approval is someone getting back to work faster. Here are two of our recent clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Card 1 — Truck */}
            <div className="relative rounded-3xl overflow-hidden h-[460px] md:h-[520px] group shadow-lg">
              <Image
                src="/happy-client-truck.png"
                alt="Jason — Isuzu truck financed"
                fill
                className="object-cover object-[35%_50%] lg:object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)' }} />
              <div className="absolute top-5 left-5">
                <span className="inline-flex items-center gap-1.5 bg-[#0ea5e9] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  ✓ Settled
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-white font-bold text-xl mb-1">Jason M.</p>
                <p className="text-white/70 text-sm mb-3">Isuzu FVZ Truck · Approved in 3 hours</p>
                <p className="text-white/90 text-sm leading-relaxed italic">&ldquo;Couldn&rsquo;t believe how fast it all happened. Applied in the morning, had the keys by afternoon.&rdquo;</p>
              </div>
            </div>

            {/* Card 2 — Ute */}
            <div className="relative rounded-3xl overflow-hidden h-[460px] md:h-[520px] group shadow-lg">
              <Image
                src="/happy-client-ute.png"
                alt="Raj — ute financed"
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.80) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)' }} />
              <div className="absolute top-5 left-5">
                <span className="inline-flex items-center gap-1.5 bg-[#0ea5e9] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  ✓ Settled
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-white font-bold text-xl mb-1">Raj K.</p>
                <p className="text-white/70 text-sm mb-3">Holden Colorado Ute · Zero deposit</p>
                <p className="text-white/90 text-sm leading-relaxed italic">&ldquo;Got the ute I needed for work with zero deposit. M&amp;M Finance made the whole thing dead easy.&rdquo;</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── PRE-CONTACT CTA ── */}
      <section className="relative py-14 md:py-20 px-6 md:px-12 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0284c7 0%, #0ea5e9 50%, #38bdf8 100%)' }}>
        {/* Decorative rings */}
        <div className="absolute -right-24 -top-24 w-[420px] h-[420px] rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -right-8 top-8 w-[280px] h-[280px] rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-[300px] h-[300px] rounded-full border border-white/10 pointer-events-none" />
        {/* Dot grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />

        <div className="max-w-6xl mx-auto relative grid md:grid-cols-2 gap-10 items-center">

          {/* Left — text + CTA */}
          <div>
            <span className="inline-block text-xs font-bold tracking-widest uppercase mb-5 text-white">Before You Decide</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              Before you talk<br />to a bank,<br />talk to us
            </h2>
            <p className="text-white/90 text-base mb-10 leading-relaxed max-w-sm">
              Whether the car or truck is on the lot or still being negotiated, we&apos;ll line up finance that fits your needs and doesn&apos;t box you in later.
            </p>
            <div className="flex flex-col items-start gap-5">
              <a
                href="#form"
                className="inline-flex items-center gap-2 sm:gap-3 bg-white hover:bg-gray-50 text-[#0284c7] font-bold px-5 py-3.5 sm:px-8 sm:py-4 rounded-full transition-all text-sm sm:text-base whitespace-nowrap shadow-xl shadow-sky-900/30 hover:shadow-2xl hover:scale-[1.02]"
              >
                Get My Best Rate Now
                <span className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-[#0ea5e9]/15">
                  <svg className="w-3.5 h-3.5 text-[#0284c7]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </span>
              </a>
              <div className="inline-flex items-center gap-3 bg-white border border-white/20 rounded-2xl px-4 py-3 shadow-sm">
                <GoogleG />
                <div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[#0ea5e9] font-bold text-sm">5.0</span>
                    <div className="flex gap-0.5">{[0,1,2,3,4].map(i => <StarIcon key={i} />)}</div>
                  </div>
                  <p className="text-gray-500 text-xs">Based on 84 Google reviews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — stat cards */}
          <div className="flex flex-col gap-4">
            {[
              {
                icon: (
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                stat: '4 Hours',
                title: 'Average approval',
                sub: 'From application to approved — same day in most cases',
              },
              {
                icon: (
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                stat: '60+',
                title: 'Lenders on our panel',
                sub: 'All competing to give you the sharpest possible rate',
              },
              {
                icon: (
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                stat: '$0',
                title: 'Hidden fees, ever',
                sub: '100% credit score safe — no hard enquiry to check your options',
              },
            ].map(card => (
              <div
                key={card.stat}
                className="flex items-center gap-5 bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl p-5 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  {card.icon}
                </div>
                <div>
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="text-white font-bold text-xl leading-none">{card.stat}</span>
                    <span className="text-white font-semibold text-sm">{card.title}</span>
                  </div>
                  <p className="text-white/80 text-xs leading-relaxed">{card.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 md:py-24 px-6 md:px-12 bg-[#f8fafc]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold tracking-widest uppercase mb-4 text-[#0ea5e9]">FAQ</span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#0f172a] tracking-tight leading-tight">
              Got questions?<br /><span className="text-[#0ea5e9]">We&apos;ve got answers</span>
            </h2>
          </div>
          <FAQSection />
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: '#0c2d48' }}>
        {/* Top accent line */}
        <div className="h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.5), transparent)' }} />

        {/* Main columns */}
        <div className="max-w-6xl mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-10">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-14">

            {/* Brand column */}
            <div>
              <p className="text-2xl font-bold text-white mb-3 tracking-tight">M&amp;M Finance</p>
              <p className="text-white/45 text-sm leading-relaxed mb-7 max-w-sm">
                The finance broker built for business owners. 60+ lenders competing for your best rate — approved in as little as 4 hours.
              </p>
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[0,1,2,3,4].map(i => (
                    <svg key={i} className="w-3.5 h-3.5 fill-yellow-400" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-white/40 text-xs">5.0 · 84 Google reviews</span>
              </div>
            </div>

            {/* Get in touch */}
            <div className="md:text-right">
              <p className="text-white/50 text-xs font-bold tracking-widest uppercase mb-3">Get In Touch</p>
              <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight mb-6 leading-tight">
                Ready to get your<br />best rate today?
              </p>
              <a
                href="#form"
                className="inline-flex items-center gap-2.5 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold px-7 py-3.5 rounded-full transition-colors text-sm"
              >
                Get My Best Rate Now
                <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <p className="text-white/30 text-xs leading-relaxed max-w-lg">
                M&amp;M Finance is an authorised credit representative. Finance is subject to lender approval and conditions. This is general information only and does not constitute financial advice.
              </p>
              <p className="text-white/30 text-xs whitespace-nowrap">
                ©2026 M&amp;M Finance. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
