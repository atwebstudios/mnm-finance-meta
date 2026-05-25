'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'Can I apply for a car or truck loan with bad credit?',
    a: 'Yes. We work with multiple lenders, including many that specialise in non-prime and impaired credit. We assess your full financial position — not just a credit score — to find the best available option for your situation.',
  },
  {
    q: 'What is Low Doc Finance? Do you, do it?',
    a: "Low Doc finance is designed for self-employed borrowers who may not have standard financial documents like tax returns or business financials. Yes, we do Low Doc through several of our lenders — and it's one of our specialties.",
  },
  {
    q: 'Can I get approved with no deposit?',
    a: "In many cases, yes. Depending on your ABN age, credit profile, and the asset type, we can often structure a zero-deposit loan. We'll assess your situation and let you know what's available.",
  },
  {
    q: "I've received a finance quote elsewhere. Can you beat it?",
    a: "That's exactly what we do. We guarantee market-leading rates — if you've received a finance offer elsewhere, bring it to us and we'll go to our full panel of multiple lenders to find you a sharper deal.",
  },
  {
    q: 'Can I pay out the loan early?',
    a: "This depends on the lender and loan product. Many of our lenders offer early payout with minimal or no penalties. We'll factor this in when structuring your loan if flexibility is important to you.",
  },
  {
    q: 'Why should I go through you instead of my bank?',
    a: 'Your bank has one product and one interest rate. We have multiple lenders competing for your business. We also structure the loan properly — right term, right balloon, right rate — so your weekly repayments are as low as possible without trapping you in a deal that hurts your borrowing power later.',
  },
  {
    q: 'How fast can I get approved and on the road?',
    a: 'Our average approval time is 4 hours. In many cases we can turn it around same day. Once approved, settlement can happen within 24–48 hours depending on the lender and asset.',
  },
]

type FAQ = { q: string; a: string }

export default function FAQSection({ faqs: customFaqs }: { faqs?: FAQ[] } = {}) {
  const items = customFaqs ?? faqs
  const [open, setOpen] = useState<number | null>(null)

  return (
    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
      {items.map((faq, i) => (
        <div key={i} className={`border-b border-gray-100 last:border-b-0`}>
          <button
            className="w-full flex items-center justify-between px-8 py-6 text-left hover:bg-gray-50 transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="text-gray-800 font-semibold text-[15px] pr-6">{faq.q}</span>
            <span
              className={`w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 transition-colors text-base font-light leading-none ${
                open === i
                  ? 'bg-[#005f78] border-[#005f78] text-white'
                  : 'border-gray-300 text-gray-400 bg-white'
              }`}
            >
              {open === i ? '−' : '+'}
            </span>
          </button>
          {open === i && (
            <div className="px-8 pb-6 text-gray-600 text-sm leading-relaxed -mt-2">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
