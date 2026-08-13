import Breadcrumbs from './Breadcrumbs'

// PLACEHOLDER privacy policy written for the demo. Replace with a real
// policy reviewed by a lawyer before any production use.
const SECTIONS = [
  {
    heading: 'What we collect',
    body: 'This demonstration site collects nothing at all. There is no analytics script, no tracking pixel and no backend. The cart lives in your browser memory and disappears when you close the tab. A production version of this site would describe here exactly what personal information is collected and why.',
  },
  {
    heading: 'Payment information',
    body: 'We never see or store payment details. The checkout on this demo does not process payments and typing into the card fields sends nothing anywhere. When payments go live they will be handled by an accredited payment provider and card details will never touch our servers.',
  },
  {
    heading: 'Enquiry details',
    body: 'The contact form on this demo does not transmit your message. On the live site your name, email address and message would be used only to reply to you and would never be sold or shared with third parties.',
  },
  {
    heading: 'Cookies',
    body: 'This demo sets no cookies. The live site would use only the cookies needed for the cart and would ask consent before any optional ones.',
  },
  {
    heading: 'Your rights',
    body: 'Under the Australian Privacy Principles you can ask us what information we hold about you, ask us to correct it or ask us to delete it. Email hello@holdfast.example (placeholder) and we will respond within two business days.',
  },
  {
    heading: 'Contact us about privacy',
    body: 'Questions about this policy can go to hello@holdfast.example or 123 Sunrise Street, Melbourne VIC (both placeholders). We take privacy seriously even in demonstration form.',
  },
]

export default function PrivacyPage({ onGoHome }) {
  return (
    <section className="bg-gradient-to-b from-amber-100 via-orange-50 to-white pb-24 pt-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Breadcrumbs items={[{ label: 'Home', onClick: onGoHome }, { label: 'Privacy Policy' }]} />

        <h1 className="text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-orange-950/50">
          Last updated 13 August 2026 · Placeholder policy for a demonstration site
        </p>
        <p className="mt-6 leading-relaxed text-orange-950/70">
          Short version: this is a demo website, it collects nothing and it
          sends nothing. The sections below sketch what a real policy for
          HoldFast Co. would cover.
        </p>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((section) => (
            <div key={section.heading} className="rounded-3xl border border-orange-100 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-orange-950">{section.heading}</h2>
              <p className="mt-3 leading-relaxed text-orange-950/70">{section.body}</p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className="mt-10 rounded-full bg-orange-600 px-8 py-3.5 font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
        >
          Back to the home page
        </button>
      </div>
    </section>
  )
}
