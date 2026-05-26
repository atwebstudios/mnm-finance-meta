'use client'

import { useState, useEffect } from 'react'

function ChevronDown() {
  return (
    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function fieldClass(error: string) {
  return `w-full px-4 py-2.5 rounded-xl bg-white border text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 transition-shadow ${
    error
      ? 'border-red-400 focus:border-red-400 focus:ring-red-100'
      : 'border-gray-200 focus:border-[#005f78] focus:ring-[#d0eef5]'
  }`
}

type DropdownOption = { value: string; label: string }

type FormProps = {
  financeForLabel?: string
  financeForOptions?: DropdownOption[]
  financeAmountLabel?: string
  financeAmountOptions?: DropdownOption[]
  thirdFieldLabel?: string
  thirdFieldOptions?: DropdownOption[]
}

const defaultFinanceForOptions: DropdownOption[] = [
  { value: 'car', label: 'Car' },
  { value: 'suv', label: 'SUV / 4WD' },
  { value: 'ute', label: 'Ute / Van' },
  { value: 'truck', label: 'Truck' },
  { value: 'trailer', label: 'Trailer' },
  { value: 'equipment', label: 'Equipment' },
]

const defaultAmountOptions: DropdownOption[] = [
  { value: 'u50k', label: 'Under $50,000' },
  { value: '50-100k', label: '$50,000 – $100,000' },
  { value: '100-200k', label: '$100,000 – $200,000' },
  { value: '200k+', label: '$200,000+' },
]

const defaultThirdOptions: DropdownOption[] = [
  { value: 'lt6m', label: 'Less than 6 months' },
  { value: '6m-1y', label: '6 months – 1 year' },
  { value: '1-2y', label: '1 – 2 years' },
  { value: '2y+', label: '2+ years' },
]

export default function CheckMyOptionsForm({
  financeForLabel = 'What do you need finance for?',
  financeForOptions = defaultFinanceForOptions,
  financeAmountLabel = 'How much do you need finance for?',
  financeAmountOptions = defaultAmountOptions,
  thirdFieldLabel = 'How long has your ABN been active?',
  thirdFieldOptions = defaultThirdOptions,
}: FormProps = {}) {
  const [step, setStep] = useState(1)
  const [toast, setToast] = useState(false)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(false), 4000)
    return () => clearTimeout(t)
  }, [toast])

  const [financeFor, setFinanceFor] = useState('')
  const [financeAmount, setFinanceAmount] = useState('')
  const [abnActive, setAbnActive] = useState('')

  const [firstName, setFirstName] = useState('')
  const [firstNameError, setFirstNameError] = useState('')

  const [mobile, setMobile] = useState('')
  const [mobileError, setMobileError] = useState('')

  const [email, setEmail] = useState('')
  const [emailError, setEmailError] = useState('')

  function validateFirstName(v: string) {
    return v.trim() ? '' : 'First name is required'
  }

  function validateMobile(v: string) {
    const digits = v.replace(/\D/g, '')
    if (!digits) return 'Mobile number is required'
    if (!digits.startsWith('04')) return 'Must start with 04 (e.g. 0412 345 678)'
    if (digits.length !== 10) return `Must be 10 digits — you've entered ${digits.length}`
    return ''
  }

  function validateEmail(v: string) {
    if (!v.trim()) return 'Email address is required'
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Enter a valid email address'
  }

  function handleNext() {
    if (financeFor && financeAmount && abnActive) setStep(2)
  }

  function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault()
    const fe = validateFirstName(firstName)
    const me = validateMobile(mobile)
    const ee = validateEmail(email)
    setFirstNameError(fe)
    setMobileError(me)
    setEmailError(ee)
    if (fe || me || ee) return
    setToast(true)
  }

  return (
    <>
      {/* Toast */}
      <div
        className={`fixed top-[68px] md:top-[80px] right-6 z-[9999] pointer-events-none transition-all duration-500 ${
          toast ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
        }`}
      >
      <div className="flex items-start gap-3 bg-white border border-gray-100 rounded-2xl shadow-2xl px-5 py-4 w-[320px] pointer-events-auto">
        <span className="w-8 h-8 rounded-full bg-[#005f78] flex items-center justify-center flex-shrink-0 mt-0.5">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </span>
        <div>
          <p className="font-semibold text-[#0f172a] text-sm leading-tight">We&apos;ve got your details!</p>
          <p className="text-gray-500 text-xs mt-1 leading-relaxed">One of our brokers will call you within 5 minutes.</p>
        </div>
        <button
          onClick={() => setToast(false)}
          className="ml-auto text-gray-300 hover:text-gray-500 transition-colors flex-shrink-0"
          aria-label="Dismiss"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      </div>

    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden max-w-2xl mx-auto">
      {/* Top accent bar */}
      <div className="h-1.5 bg-gradient-to-r from-[#005f78] to-[#22d3ee]" />

      <div className="px-5 sm:px-8 pt-6 pb-8">
        {/* Progress bars */}
        <div className="flex gap-2 mb-8">
          <div className="h-0.5 flex-1 bg-[#005f78] rounded-full" />
          <div className={`h-0.5 flex-1 rounded-full transition-colors duration-300 ${step === 2 ? 'bg-[#005f78]' : 'bg-gray-200'}`} />
        </div>

        {step === 1 ? (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-8">Check My Options</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  {financeForLabel} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={financeFor}
                    onChange={e => setFinanceFor(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-[#005f78] focus:ring-2 focus:ring-[#d0eef5] cursor-pointer pr-10 transition-shadow"
                  >
                    <option value="">Select</option>
                    {financeForOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <ChevronDown />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  {financeAmountLabel} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={financeAmount}
                    onChange={e => setFinanceAmount(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-[#005f78] focus:ring-2 focus:ring-[#d0eef5] cursor-pointer pr-10 transition-shadow"
                  >
                    <option value="">Select</option>
                    {financeAmountOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                    <ChevronDown />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  {thirdFieldLabel} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={abnActive}
                    onChange={e => setAbnActive(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-700 focus:outline-none focus:border-[#005f78] focus:ring-2 focus:ring-[#d0eef5] cursor-pointer pr-10 transition-shadow"
                  >
                    <option value="">Select</option>
                    {thirdFieldOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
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
              className="w-full mt-6 bg-[#005f78] hover:bg-[#004d62] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-base shadow-sm"
            >
              Next →
            </button>
          </>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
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
                  onChange={e => { setFirstName(e.target.value); if (firstNameError) setFirstNameError(validateFirstName(e.target.value)) }}
                  onBlur={() => setFirstNameError(validateFirstName(firstName))}
                  placeholder="Luke Smith"
                  className={fieldClass(firstNameError)}
                />
                {firstNameError && <p className="mt-1.5 text-xs text-red-500">{firstNameError}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Mobile <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={e => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 10)
                    const formatted = digits.replace(/^(\d{4})(\d{3})(\d{0,3}).*/, '$1 $2 $3').trim()
                    setMobile(formatted)
                    if (mobileError) setMobileError(validateMobile(formatted))
                  }}
                  onBlur={() => setMobileError(validateMobile(mobile))}
                  placeholder="0412 345 678"
                  className={fieldClass(mobileError)}
                />
                {mobileError && <p className="mt-1.5 text-xs text-red-500">{mobileError}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); if (emailError) setEmailError(validateEmail(e.target.value)) }}
                  onBlur={() => setEmailError(validateEmail(email))}
                  placeholder="luke@gmail.com"
                  className={fieldClass(emailError)}
                />
                {emailError && <p className="mt-1.5 text-xs text-red-500">{emailError}</p>}
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-5 bg-[#005f78] hover:bg-[#004d62] text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition-colors text-base shadow-sm"
            >
              See My Options →
            </button>
          </form>
        )}

      </div>
    </div>
    </>
  )
}
