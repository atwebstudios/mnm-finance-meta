import CheckMyOptionsForm from '../components/CheckMyOptionsForm'
import SharedSections from '../components/SharedSections'

const smsfFaqs = [
  {
    q: 'What types of property can an SMSF purchase?',
    a: 'Your SMSF can purchase residential investment properties, commercial premises, industrial warehouses, retail shopfronts, and even vacant land intended for development. The key requirement is that the property must be held as a genuine investment to provide retirement benefits for fund members — it cannot be acquired for personal use or from a related party (with limited exceptions for business real property).',
  },
  {
    q: 'Can I live in a property purchased through my SMSF?',
    a: 'No. The ATO\'s sole purpose test strictly requires that all SMSF assets are held solely to provide retirement benefits to members. You, your family members, or any related parties cannot live in, holiday in, or otherwise personally use a residential property owned by your fund. Breaching this rule can result in significant penalties and potential disqualification of the fund. Commercial property leased to a member\'s business is the notable exception.',
  },
  {
    q: 'What are the trustee requirements for SMSF property finance?',
    a: 'The fund must have a properly structured trust deed that permits property investment and borrowing. Trustees must ensure the purchase aligns with the fund\'s documented investment strategy, satisfies the sole purpose test, and the fund has adequate liquidity to service the loan and cover ongoing costs such as rates, insurance, and maintenance. We recommend working with your SMSF accountant or financial adviser alongside us to confirm full compliance before submitting an application.',
  },
  {
    q: 'How is an SMSF property loan structured?',
    a: 'SMSF property loans are structured as a Limited Recourse Borrowing Arrangement (LRBA). The property is held in a separate bare trust until the loan is fully repaid, at which point it transfers into the SMSF. Under an LRBA, the lender\'s recourse is limited to the property being financed — protecting other assets held within the fund. We work with lenders experienced in LRBA property structures to ensure your loan is set up correctly from day one.',
  },
  {
    q: 'What documents do I need to apply for SMSF property finance?',
    a: 'You will typically need your SMSF trust deed, the fund\'s latest financial statements and tax return, member identification documents, the fund\'s documented investment strategy, and evidence of sufficient fund balance or cash flow to service the loan. If purchasing a specific property, a signed contract of sale will also be required. We guide you through the exact requirements based on your fund\'s structure and the lender\'s criteria.',
  },
  {
    q: 'Can my SMSF refinance an existing property loan?',
    a: 'Yes. If your SMSF holds an existing LRBA with unfavourable interest rates or restrictive terms, refinancing through a new lender can reduce your repayments and improve the fund\'s overall cash position. We assess whether a better rate is available across our lender panel and manage the entire process from application through to settlement — ensuring the new arrangement remains fully compliant.',
  },
  {
    q: 'How long does SMSF property finance take to approve?',
    a: 'SMSF property loans involve additional compliance and documentation compared to standard residential lending, so the process takes slightly longer. In most cases we can have a pre-approval within 48–72 hours, with formal approval and settlement within 4 to 6 weeks depending on the complexity of your fund\'s structure, the property type, and the lender\'s requirements.',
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
  title: 'SMSF Property Finance | M&M Finance — Invest In Property Through Your Super',
  description: 'Use your self-managed super fund to invest in residential or commercial property. Specialist SMSF property lenders, fast pre-approval, 100% credit score safe.',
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
                SMSF Property Finance
              </span>
              <span className="text-sm font-medium text-gray-400 border border-gray-200 rounded-full px-4 py-2">
                SMSF Lending Specialists
              </span>
            </div>

            <h1 className="text-[2.15rem] lg:text-[3rem] font-bold text-[#0f172a] leading-[1.12] tracking-tight mb-6 max-w-xl">
              Purchase Property Through Your SMSF. Build Wealth Smarter.
            </h1>

            <p className="text-gray-600 text-lg mb-8 max-w-md leading-relaxed">
              Leverage your self-managed super fund to invest in residential or commercial property. We specialise in SMSF property lending and work with lenders who understand the structure inside out.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 mb-10">
              <div className="flex flex-col gap-2.5">
                {['✓ Residential & commercial property', '✓ Specialist SMSF lenders', '✓ 100% Credit Score Safe'].map(chip => (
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
            <CheckMyOptionsForm
              financeForLabel="What type of property is your SMSF purchasing?"
              financeForOptions={[
                { value: 'residential', label: 'Residential Investment' },
                { value: 'commercial', label: 'Commercial Property' },
                { value: 'industrial', label: 'Industrial / Warehouse' },
                { value: 'retail', label: 'Retail Premises' },
                { value: 'land', label: 'Vacant Land' },
              ]}
              financeAmountLabel="What is the estimated purchase price?"
              financeAmountOptions={[
                { value: 'u300k', label: 'Under $300,000' },
                { value: '300-500k', label: '$300,000 – $500,000' },
                { value: '500k-1m', label: '$500,000 – $1,000,000' },
                { value: '1m-2m', label: '$1,000,000 – $2,000,000' },
                { value: '2m+', label: '$2,000,000+' },
              ]}
              thirdFieldLabel="What is your SMSF fund status?"
              thirdFieldOptions={[
                { value: 'established', label: 'Established fund with balance' },
                { value: 'setting-up', label: 'Setting up a new SMSF' },
                { value: 'existing-lrba', label: 'Refinancing an existing LRBA' },
                { value: 'not-sure', label: 'Not sure — need guidance' },
              ]}
            />
          </div>
        </div>
      </section>

      <SharedSections
        hideClientSections
        faqs={smsfFaqs}
        tickerItems={['SMSF Property Finance', 'Residential & Commercial', 'Specialist SMSF Lenders']}
        processTitle="Application Process for SMSF Property Finance"
        processSubtitle="Your SMSF Journey"
        processSteps={[
          {
            num: '01',
            title: 'Verify Your Eligibility',
            desc: 'We confirm your fund meets the corporate trustee requirements and that the property is a residential investment (no commercial). We review your trust deed for borrowing authority and ensure your investment strategy supports property acquisition under LRBA lending rules.',
          },
          {
            num: '02',
            title: 'Consult a Specialist',
            desc: 'Our SMSF lending specialists walk you through the structure — trustee obligations, bare trust setup, guarantor requirements — and map out the documentation you need to avoid unnecessary delays.',
          },
          {
            num: '03',
            title: 'Prepare Your Documents',
            desc: 'We help you gather and certify the key documents: SMSF trust deed, bare trust deed, investment strategy, company trustee records, member identification, and your signed property contract.',
          },
          {
            num: '04',
            title: 'Submit & Settle',
            desc: 'We lodge your SMSF loan application with the right lender, manage all compliance validations, upload supporting documents, and push through to credit approval and settlement — start to finish.',
          },
        ]}
        ctaSubtitle="Your Next Step"
        ctaHeading={<>Ready to take the<br />next step for<br />SMSF loans?</>}
        ctaDescription="Book a chat and one of our SMSF property lending specialists will be in touch to guide you through the entire process."
        ctaStats={[]}
        hideComparison
        heroStats={[
          { value: 'Expert', label: 'SMSF Guidance' },
          { value: '4 hrs', label: 'Average approval time' },
          { value: '5.0 ★', label: 'Google rating · 84 reviews' },
          { value: 'LRBA', label: '100% Compliant Structures' },
        ]}
        whyTitle={<>Secure. Compliant.<br />Built for SMSF investors.</>}
        whyDesc="We don't just find you an SMSF loan — we engineer the right LRBA structure so your fund stays strictly compliant, your personal assets stay protected, and your retirement strategy stays on track."
        whyFeatures={[
          {
            icon: (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            ),
            title: 'Specialist Lender Panel',
            desc: "Access specialist SMSF lenders to secure highly competitive rates on both residential and commercial property.",
          },
          {
            icon: (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            ),
            title: '100% Fully Compliant',
            desc: "We handle all complex LRBA requirements to ensure your loan structure strictly complies with superannuation laws.",
          },
          {
            icon: (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            ),
            title: 'Expert Structuring Advice',
            desc: "We work closely with your accountant to perfectly align your property finance with your retirement wealth strategy.",
          },
        ]}
        hideAdvantage
      />
    </div>
  )
}
