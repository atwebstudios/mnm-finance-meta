import CheckMyOptionsForm from '../components/CheckMyOptionsForm'
import SharedSections from '../components/SharedSections'

const smsfFaqs = [
  {
    q: 'What types of vehicles can an SMSF finance?',
    a: 'Your SMSF can finance vehicles used wholly or predominantly for business purposes — including trucks, vans, utes, trailers, and commercial equipment. Passenger vehicles may also qualify where business use can be demonstrated. The asset must be held for income-producing purposes and your fund\'s trust deed must permit such investments.',
  },
  {
    q: 'Can I use the vehicle personally if it is financed through my SMSF?',
    a: 'Generally no. The ATO\'s sole purpose test requires that SMSF assets are held solely to provide retirement benefits to members. Personal use of a business asset financed through your SMSF can breach this test and result in significant penalties. We work closely with SMSF trustees to ensure the structure is fully compliant before proceeding.',
  },
  {
    q: 'What are the trustee requirements for SMSF vehicle finance?',
    a: 'The fund must have a properly structured trust deed that permits asset purchases. Trustees must ensure the investment is consistent with the fund\'s investment strategy and satisfies the sole purpose test. We recommend working with your SMSF accountant or financial adviser alongside us to confirm compliance before submitting an application.',
  },
  {
    q: 'How is an SMSF vehicle loan structured?',
    a: 'SMSF vehicle loans are typically structured as a Limited Recourse Borrowing Arrangement (LRBA). Under an LRBA, the lender\'s recourse is limited to the asset being financed — meaning other SMSF assets are protected in the event of a default. We work with lenders experienced in LRBA structures to ensure your loan is set up correctly.',
  },
  {
    q: 'What documents do I need to apply?',
    a: 'You will typically need your SMSF trust deed, the fund\'s latest financial statements or tax return, trustee identification documents, and evidence of the fund\'s investment strategy. If purchasing a specific vehicle, a contract of sale may also be required. We will guide you through the exact requirements based on your fund\'s situation.',
  },
  {
    q: 'Can my SMSF refinance an existing vehicle loan?',
    a: 'Yes. If you have an existing LRBA in place with unfavourable terms, refinancing through a new lender may reduce your repayments and improve the fund\'s cash flow. We will assess whether a better rate is available across our lender panel and manage the process from application through to settlement.',
  },
  {
    q: 'How long does SMSF vehicle finance take to approve?',
    a: 'SMSF loans require additional documentation compared to standard business finance, so the process takes slightly longer. In most cases we can have a pre-approval within 24–48 hours, with formal approval and settlement within 3–5 business days depending on the complexity of your fund\'s structure.',
  },
]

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

export const metadata = {
  title: 'SMSF Finance | M&M Finance — Invest Through Your Super Fund',
  description: 'Use your self-managed super fund to purchase business-use vehicles. Specialist SMSF lenders, same-day pre-approval, 100% credit score safe.',
}

export default function SMSFPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* ── HERO ── */}
      <section
        id="form"
        className="relative px-6 md:px-12 pt-12 pb-12 overflow-hidden bg-white min-h-[calc(100vh-72px)] flex items-center"
      >
        <div
          className="pointer-events-none absolute -top-32 -right-32 w-[700px] h-[700px]"
          style={{
            background: 'radial-gradient(ellipse at center, #005f78 0%, transparent 65%)',
            opacity: 0.06,
          }}
        />
        <div
          className="pointer-events-none absolute bottom-0 -left-32 w-[600px] h-[600px]"
          style={{
            background: 'radial-gradient(ellipse at center, #22d3ee 0%, transparent 65%)',
            opacity: 0.05,
          }}
        />

        <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left — prose */}
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <span className="text-sm font-semibold bg-[#d0eef5] text-[#002d3d] rounded-full px-4 py-2">
                SMSF Vehicle Finance
              </span>
              <span className="text-sm font-medium text-gray-400 border border-gray-200 rounded-full px-4 py-2">
                Super Fund Specialists
              </span>
            </div>

            <h1 className="text-[2.15rem] lg:text-[3rem] font-bold text-[#0f172a] leading-[1.12] tracking-tight mb-6 max-w-xl">
              Finance Your Vehicle Through Your SMSF. Invest Smarter.
            </h1>

            <p className="text-gray-600 text-lg mb-8 max-w-md leading-relaxed">
              Use your self-managed super fund to purchase business-use vehicles. We specialise in SMSF lending and work with lenders who understand the structure.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 mb-10">
              <div className="flex flex-col gap-2.5">
                {['✓ Specialist SMSF lenders', '✓ Same-day pre-approval', '✓ 100% Credit Score Safe'].map(chip => (
                  <span
                    key={chip}
                    className="text-sm text-[#005f78] border border-[#005f78]/40 rounded-full px-4 py-2 font-medium w-fit"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <div className="inline-flex w-fit items-start gap-3 bg-white rounded-2xl px-5 py-4 shadow-sm border border-gray-100">
                <GoogleG />
                <div>
                  <p className="text-xs text-gray-500 leading-none mb-1.5">Rating</p>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[#005f78] font-bold text-sm">5.0</span>
                    <div className="flex gap-0.5">{[0,1,2,3,4].map(i => <StarIcon key={i} />)}</div>
                  </div>
                  <p className="text-xs text-gray-400">Based on 84 reviews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — form card */}
          <div className="w-full">
            <CheckMyOptionsForm />
          </div>
        </div>
      </section>

      <SharedSections hideClientSections faqs={smsfFaqs} />
    </div>
  )
}
