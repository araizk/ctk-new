/**
 * "Where we work" section for the About page. CodetoKloud is based in
 * Hyderabad, India and works remotely with clients in other countries.
 * Self-contained; no external assets.
 */

function FlagIndia() {
  return (
    <svg viewBox="0 0 60 40" className="w-full h-full" aria-hidden="true">
      <rect width="60" height="13.34" fill="#FF9933" />
      <rect y="13.33" width="60" height="13.34" fill="#fff" />
      <rect y="26.66" width="60" height="13.34" fill="#138808" />
      <circle cx="30" cy="20" r="5" fill="none" stroke="#000080" strokeWidth="1.2" />
      <circle cx="30" cy="20" r="1" fill="#000080" />
    </svg>
  );
}

const FACTS = [
  { label: "Headquarters", value: "Hyderabad, India" },
  { label: "How we work", value: "Remote delivery" },
  { label: "Contact", value: "info@codetokloud.com", href: "mailto:info@codetokloud.com" },
];

export default function GlobalPresence() {
  return (
    <section className="py-20 px-4 md:px-36 bg-[#f4f7fb]">
      <div className="max-w-5xl mx-auto grid gap-10 lg:grid-cols-[1.1fr_1fr] items-center">
        <div>
          <span className="inline-block text-xs font-semibold tracking-[0.18em] uppercase text-[#0972d3] mb-3">
            Where we work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Based in Hyderabad, India
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            CodetoKloud and its engineering team are based in Hyderabad, India.
            We work remotely with clients in other countries and time zones.
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
          <div className="flex items-center gap-4 pb-5 mb-5 border-b border-gray-100">
            <div className="w-14 h-14 rounded-full overflow-hidden ring-4 ring-[#0972d3]/10 shadow-sm flex-none">
              <FlagIndia />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">India</h3>
              <p className="text-sm font-semibold text-[#0972d3]">Headquarters and engineering</p>
            </div>
          </div>
          <dl className="space-y-4">
            {FACTS.map(({ label, value, href }) => (
              <div key={label}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</dt>
                <dd className="mt-1 text-base text-gray-900">
                  {href ? (
                    <a className="text-[#0972d3] underline underline-offset-2" href={href}>
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
