import CheckMyOptionsForm from '../components/CheckMyOptionsForm'
import SharedSections from '../components/SharedSections'

const refinanceFaqs = [
  {
    q: 'When should I consider refinancing my home loan?',
    a: 'Refinancing your mortgage is worth exploring when interest rates have dropped since your original loan settled, when your fixed-rate period is about to expire, or when your financial circumstances have improved enough to qualify for a sharper rate. Even shifting from a variable rate to a lower fixed rate — or vice versa — can meaningfully reduce your repayments. We analyse your full position and tell you exactly whether switching makes financial sense before you commit.',
  },
  {
    q: 'Will refinancing my mortgage affect my credit score?',
    a: 'Our initial assessment involves no hard credit enquiry, so checking your options with us is completely risk-free. A formal credit check only occurs once you decide to proceed with a full application, and at that point the benefit of a lower interest rate far outweighs any minor, temporary impact on your score.',
  },
  {
    q: 'How much can I actually save by refinancing my home loan?',
    a: 'Savings depend on your current rate, remaining loan balance, and term. On a $500,000 mortgage, a 0.5% rate reduction can save over $50,000 in total interest across a 25-year term — that is real money back in your pocket every month. We provide a clear side-by-side comparison of your current deal versus what we can find across our lender panel before you make any decision.',
  },
  {
    q: 'Are there break costs or exit fees on my current mortgage?',
    a: 'It depends on your existing loan product and lender. Fixed-rate home loans often carry discharge or break fees, particularly if you exit mid-term. Variable-rate loans typically have lower or no exit costs. We factor all potential fees into the calculation so you can see the true net saving — ensuring refinancing only goes ahead when you come out ahead.',
  },
  {
    q: 'Can I refinance a home loan that was set up through my bank?',
    a: 'Absolutely — and this is one of the most common reasons homeowners come to us. Banks offer their own products, which may not be the most competitive on the market. By refinancing through a broker, your application is assessed across multiple lenders who compete for your business on merit, not loyalty. Many of our clients save thousands simply by moving away from their original bank.',
  },
  {
    q: 'Can I refinance if I have missed payments or a less-than-perfect credit history?',
    a: 'It depends on your individual circumstances. Some mainstream lenders may decline, but we work with a broad panel that includes specialist lenders experienced in non-conforming or impaired credit home loans. In many cases we can still secure a competitive refinance outcome. Speak with us and we will provide an honest assessment of your full financial position.',
  },
  {
    q: 'How long does the home loan refinancing process take?',
    a: 'Once we have your details and current loan information, we can typically present options within 24–48 hours. From formal application to settlement — where your old mortgage is paid out and the new loan is established — the process generally takes 2 to 4 weeks, depending on the lender and the complexity of your property and financial situation.',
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
  title: 'Home Loan Refinancing | M&M Finance — Lower Your Mortgage Rate',
  description: 'Already paying too much on your home loan? We shop your mortgage across multiple lenders and find you a better rate — without touching your credit score.',
}

export default function RefinancePage() {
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
                Home Loan Rates From 5.89%
              </span>
              <span className="text-sm font-medium text-gray-400 border border-gray-200 rounded-full px-4 py-2">
                Home Loan Refinancing
              </span>
            </div>

            <h1 className="text-[2.15rem] lg:text-[3rem] font-bold text-[#0f172a] leading-[1.12] tracking-tight mb-6 max-w-xl">
              Refinance Your Home Loan. Start Saving Today.
            </h1>

            <p className="text-gray-600 text-lg mb-8 max-w-md leading-relaxed">
              Paying too much on your mortgage? We&apos;ll compare your current deal across multiple lenders and secure you a sharper rate — without any risk to your credit score.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8 mb-10">
              <div className="flex flex-col gap-2.5">
                {['✓ Lower your mortgage repayments', '✓ Competitive Home Loan Rates', '✓ 100% Credit Score Safe'].map(chip => (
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
              financeForLabel="What type of home loan are you refinancing?"
              financeForOptions={[
                { value: 'owner-occupied', label: 'Owner-Occupied' },
                { value: 'investment', label: 'Investment Property' },
                { value: 'first-home', label: 'First Home Buyer' },
                { value: 'downsizer', label: 'Downsizer' },
              ]}
              financeAmountLabel="What is your current loan balance?"
              financeAmountOptions={[
                { value: 'u200k', label: 'Under $200,000' },
                { value: '200-500k', label: '$200,000 – $500,000' },
                { value: '500k-1m', label: '$500,000 – $1,000,000' },
                { value: '1m-2m', label: '$1,000,000 – $2,000,000' },
                { value: '2m+', label: '$2,000,000+' },
              ]}
              thirdFieldLabel="What is your current loan situation?"
              thirdFieldOptions={[
                { value: 'variable', label: 'Variable rate — want a better deal' },
                { value: 'fixed-expiring', label: 'Fixed rate — expiring soon' },
                { value: 'consolidate', label: 'Looking to consolidate debt' },
                { value: 'equity', label: 'Want to access equity' },
                { value: 'other', label: 'Other / not sure' },
              ]}
            />
          </div>
        </div>
      </section>

      <SharedSections hideClientSections faqs={refinanceFaqs} tickerItems={['Multiple Lenders To Choose From', 'Home Loan Refinancing', 'Lower Your Mortgage Rate']} />
    </div>
  )
}
