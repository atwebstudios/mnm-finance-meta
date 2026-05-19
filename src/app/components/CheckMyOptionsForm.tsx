'use client'

import { useState } from 'react'

function ChevronDown() {
  return (
    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}


export default function CheckMyOptionsForm() {
  const [step, setStep] = useState(1)

  const [financeFor, setFinanceFor] = useState('')
  const [financeAmount, setFinanceAmount] = useState('')
  const [abnActive, setAbnActive] = useState('')

  const [firstName, setFirstName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')

  function handleNext() {
    if (financeFor && financeAmount && abnActive) setStep(2)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
  }

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden max-w-2xl mx-auto">
      {/* Top accent bar */}
      <div className="h-1.5 bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]" />

      <div className="px-8 pt-6 pb-8">
        {/* Progress bars */}
        <div className="flex gap-2 mb-8">
          <div className="h-0.5 flex-1 bg-[#0ea5e9] rounded-full" />
          <div className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${step === 2 ? 'bg-[#0ea5e9]' : 'bg-gray-200'}`} />
        </div>

        {step === 1 ? (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-8">Check My Options</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  What do you need finance for? <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={financeFor}
                    onChange={e => setFinanceFor(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 cursor-pointer pr-10 transition-shadow"
                  >
                    <option value="">Select</option>
                    <option value="car">Car</option>
                    <option value="suv">SUV / 4WD</option>
                    <option value="ute">Ute / Van</option>
                    <option value="truck">Truck</option>
                    <option value="trailer">Trailer</option>
                    <option value="equipment">Equipment</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <ChevronDown />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  How much do you need finance for? <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={financeAmount}
                    onChange={e => setFinanceAmount(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 cursor-pointer pr-10 transition-shadow"
                  >
                    <option value="">Select</option>
                    <option value="u50k">Under $50,000</option>
                    <option value="50-100k">$50,000 – $100,000</option>
                    <option value="100-200k">$100,000 – $200,000</option>
                    <option value="200k+">$200,000+</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <ChevronDown />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  How long has your ABN been active? <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={abnActive}
                    onChange={e => setAbnActive(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 cursor-pointer pr-10 transition-shadow"
                  >
                    <option value="">Select</option>
                    <option value="lt6m">Less than 6 months</option>
                    <option value="6m-1y">6 months – 1 year</option>
                    <option value="1-2y">1 – 2 years</option>
                    <option value="2y+">2+ years</option>
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <ChevronDown />
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleNext}
              disabled={!financeFor || !financeAmount || !abnActive}
              className="w-full mt-6 bg-[#0ea5e9] hover:bg-[#0284c7] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-base shadow-sm"
            >
              Next →
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-600 transition-colors mb-8"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  placeholder="Luke Smith"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-shadow"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Mobile <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={e => setMobile(e.target.value)}
                  placeholder="0412 345 678"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-shadow"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="luke@gmail.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100 transition-shadow"
                />
              </div>
            </div>

            <p className="mt-5 text-sm text-gray-500 flex items-center gap-1.5">
              <span>🔒</span> 100% Credit Score Safe
            </p>

            <button
              type="submit"
              className="w-full mt-5 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-base shadow-sm"
            >
              See My Options →
            </button>
          </form>
        )}

      </div>
    </div>
  )
}
