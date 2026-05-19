'use client'

function GoogleG() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map(i => (
        <svg key={i} className="w-3.5 h-3.5 fill-yellow-400" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

const avatarColors = [
  'bg-blue-600', 'bg-violet-600', 'bg-rose-500', 'bg-amber-500',
  'bg-teal-600', 'bg-indigo-600', 'bg-pink-600', 'bg-cyan-600',
  'bg-emerald-600', 'bg-orange-500', 'bg-sky-600', 'bg-fuchsia-600',
  'bg-red-600', 'bg-lime-600', 'bg-purple-600', 'bg-blue-500',
  'bg-green-700', 'bg-yellow-600', 'bg-rose-700', 'bg-teal-500',
  'bg-indigo-500', 'bg-violet-500', 'bg-cyan-700', 'bg-orange-600',
]

const row1 = [
  { name: 'Rinju Raju', time: '2 weeks ago', text: "I had a great experience working with M&M finance. Pavan was professional, responsive, and explained everything clearly throughout the process. Their guidance made things smooth and stress-free. Highly recommended!" },
  { name: 'VIPLAV MULKA', time: '6 months ago', text: "I can't thank Pavan enough for all the help and guidance throughout my first home purchase. He was always patient, transparent, and proactive — keeping me updated every step of the way and making sure I got the best loan option available." },
  { name: 'suman reddy', time: '7 months ago', text: "I am extremely happy with M&M Finance. Pawan has full knowledge about housing loans. He helped us secure a loan for our very first home and made the whole process stress-free with very clear and timely communications." },
  { name: 'Raghav Bilandi', time: '9 months ago', text: "Outstanding Mortgage Broker – Highly Recommended! I had an exceptional experience with Pavan Kumar. From the very beginning they were professional, knowledgeable, and incredibly responsive. Their attention to detail truly set them apart." },
  { name: 'indhushree922 indhu', time: '8 months ago', text: "Pavan Kumar provided exceptional service for our home loan. Their communication was excellent, addressing our concerns promptly. They explained financial terms clearly, ensuring transparency. Pavan is the best mortgage broker. Highly recommend!" },
  { name: 'Mdeep kaur', time: '8 months ago', text: "I'm so grateful to M&M Finance for helping me secure my home loan. From start to finish, they were professional, patient, and always available to answer my questions. They made the entire process smooth and stress-free." },
  { name: 'Wokie Z', time: '9 months ago', text: "I recently had the pleasure of working with Pavan at M&M finance during the purchase of my first home. Pavan's expertise shone through as he patiently explained every step, making what could have been a stressful experience feel manageable and even exciting." },
  { name: 'Randip Kaur', time: '8 months ago', text: "I had a hassle free amazing experience with M&M Finance. They are so professional, thorough, and prompt — always ready to help. Mr. Pavan Kumar is sooooo highly professional in his job. He went above and beyond my expectations." },
  { name: 'Jasjot Toor', time: '4 years ago', text: "M&M Finance, Mr. Pavan Kumar is a gem of a person professionally and personally. Being new to Australia and buying my 1st home, I had tons of questions and he was super patient to answer each one. Everything went so smoothly and I am a happy home owner." },
  { name: 'Chad T', time: '4 years ago', text: "Pavan's been an exceptionally amazing broker to deal with. His service is outstanding and he always goes above and beyond to serve his clients. If someone is looking for a Mortgage Broker I would not hesitate to recommend him." },
  { name: 'karan Narang', time: '2 years ago', text: "A friend recommended me to visit M&M Finance for my first home loan. It was a great experience. Pavan kumar helped me out on every step from day 1 till I got my house keys. Very informative and humble person. Highly recommend him." },
  { name: 'Kaaraj Vig', time: '2 years ago', text: "Our journey with M&M finance has been absolutely amazing. Pawan sir is extremely knowledgeable and very prompt with responses and will help you every step of the way. Thank you for your unwavering support and guidance in our first home journey." },
]

const row2 = [
  { name: 'Hira Khattri', time: '9 months ago', text: "I had the pleasure of working with Pawan Kumar as my finance broker. He guided me through every step with clarity and confidence. Thanks to his expertise, I was able to secure the right financing without unnecessary delays or confusion." },
  { name: 'Shanky Bajaj', time: '2 years ago', text: "Pavan has simply been the best Finance Broker we have ever dealt with. His professionalism, respect to customers and hard work is far beyond. Recently made us again approved for refinancing — excellent with full of knowledge. Highly recommend." },
  { name: 'Swati Mahajan', time: 'a year ago', text: "Pavan Ji helped us with our mortgage process for our first home. He guides genuinely with whatever would be favourable as per your circumstances. You could feel he is trustworthy and supportive throughout the process." },
  { name: 'Lawrence Levett', time: 'a year ago', text: "5 stars is not nearly enough. Pavan is absolutely amazing, patient and happy to explain anything you need to know. I highly recommend M&M Finance." },
  { name: 'Melvin Thomas', time: '2 years ago', text: "Me and my wife are so glad we had M&M Finance with us in our home journey. Pavan is the guy for all those first time home owners. He is so patient and always responsive, even during late hours on weekends." },
  { name: 'Sheela Varghese', time: '2 years ago', text: "Thanking Pavan for his exceptional service as our finance broker. His expertise and dedication made the process quick, smooth and stress-free. He goes the extra mile to find the best solutions tailored to your specific needs." },
  { name: 'amolak gill', time: '2 years ago', text: "Pavan bhaaji, our mortgage broker, truly epitomises excellence in his field. From the moment we engaged his services, we felt we were in safe and capable hands. Even during weekends, Pavan was tirelessly working to ensure our deal progressed smoothly." },
  { name: 'MrR5n', time: '2 years ago', text: "Pavan was extremely helpful and guided us through the loan application process. He explained things in great detail and came up with multiple solutions to make the home loan application successful. Highly recommend Pavan - M&M Finance." },
  { name: 'vipin mann', time: '4 years ago', text: "I can easily say that their service, knowledge, expertise is genuine. Specially Mr Pavan — his advice and help throughout the process made everything very easy. Pavan spent hours with us, taking the time to really educate us on how to manage our finance." },
  { name: 'Educated Netizen', time: '4 years ago', text: "I can honestly say Pavan Kumar is the Best Mortgage broker in the Business. Everything was explained clearly and paperwork made so easy for first time buyers. Also we got our loan approved within a week. Wish I could give more than 5 stars!" },
  { name: 'Kokila Anbalagan', time: '6 years ago', text: "We had an amazing experience with Mr Pavan. He helped us in securing our first home loan in a short period of time. He is a great professional and always happy to answer all our queries. He made the entire home loan process into an easy experience." },
  { name: 'Jayanta Konwar', time: 'a year ago', text: "He is an excellent human being, who understood all our needs and guided us throughout the whole process of our first home journey with excellent communication and answers to my queries even outside of office hours." },
]

function ReviewCard({ review, colorIndex }: { review: typeof row1[0]; colorIndex: number }) {
  return (
    <div className="flex-shrink-0 w-[380px] bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mx-3">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-11 h-11 rounded-full ${avatarColors[colorIndex % avatarColors.length]} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
            {review.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm leading-tight">{review.name}</p>
            <p className="text-gray-400 text-xs mt-0.5">{review.time}</p>
          </div>
        </div>
        <GoogleG />
      </div>
      <Stars />
      <p className="text-gray-600 text-sm leading-relaxed mt-3 line-clamp-5">{review.text}</p>
    </div>
  )
}

export default function GoogleReviewsSection() {
  return (
    <div className="w-full">
      {/* Rating summary */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-2xl px-5 py-3 shadow-sm">
          <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          <span className="font-bold text-gray-900 text-lg leading-none">5.0</span>
          <div className="flex gap-0.5">
            {[0,1,2,3,4].map(i => (
              <svg key={i} className="w-4 h-4 fill-yellow-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-gray-400 text-sm">84 reviews</span>
        </div>
      </div>

      {/* Row 1 */}
      <div className="overflow-hidden reviews-marquee mb-4">
        <div
          className="reviews-track flex"
          style={{ animation: 'scroll-badges 120s linear infinite', width: 'max-content' }}
        >
          {[...row1, ...row1].map((r, i) => (
            <ReviewCard key={i} review={r} colorIndex={i % row1.length} />
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div className="overflow-hidden reviews-marquee">
        <div
          className="reviews-track flex"
          style={{ animation: 'scroll-badges 150s linear infinite', width: 'max-content' }}
        >
          {[...row2, ...row2].map((r, i) => (
            <ReviewCard key={i} review={r} colorIndex={(i % row2.length) + 12} />
          ))}
        </div>
      </div>
    </div>
  )
}
