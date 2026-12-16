import Optimizer from "@/components/Optimizer";
import { faqs, site } from "@/lib/site";
import { BotX } from "lucide-react";
import Link from "next/link";
import '../glitches.css'

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: site.name, url: site.url },
    {
      "@type": "SoftwareApplication", name: site.name, description: site.description, url: site.url,
      applicationCategory: "DeveloperApplication", operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
    },
  ],
};

const steps = [
  { t: "Describe your setup", d: "One or two sentences: models, volume, prompt size, batch jobs." },
  { t: "See the breakdown", d: "Thrift separates your spend by workload so the expensive part is obvious." },
  { t: "Apply the cuts", d: "Each suggestion comes with the likely saving, the effort and the risk." },
];

export default function Home() {
  return (
    <>
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
  />

  <header className="sticky top-0 z-30 border-b border-white/10 bg-black/40 backdrop-blur-md">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
      <Link
        href="/"
        className="group flex flex-col transition-opacity hover:opacity-90"
        aria-label={`${site.name} home`}
      >
        <span className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-blue-500 sm:text-2xl">
          <BotX
            width={27}
            height={27}
            className=" transition-transform duration-200 group-hover:scale-105"
          />
          {site.name}
        </span>
        <small className="ml-9 text-[11px] font-medium tracking-wide text-neutral-400">
          Powered by Meterline
        </small>
      </Link>

      <a
        href="#faq"
        className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-neutral-300 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
      >
        FAQ
      </a>
    </div>
  </header>

  <main className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-14 pb-20 sm:px-10 sm:pt-20">
    {/* Hero Section */}
    <section className="flex w-full flex-col items-center text-center">
      

      <h1 className="max-w-3xl bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl md:text-6xl">
        Find out what your LLM bill is made of.
      </h1>

      <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
        Describe your setup in a sentence. Get a cost breakdown and the changes that shrink it.
      </p>

      <div className="mt-10 w-full">
        <Optimizer />
      </div>
    </section>

    {/* How It Works */}
    <section
      className="mt-24 w-full"
      aria-labelledby="how-h"
    >
      <div className="mb-8 text-center sm:text-left">
        <h2
          id="how-h"
          className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
        >
          How it works
        </h2>
      </div>

      <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {steps.map((s, i) => (
          <li
            key={s.t}
            className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md transition-colors hover:border-white/20 hover:bg-white/[0.06]"
          >
            <div>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-gradient-to-br from-pink-500/20 via-blue-500/20 to-orange-500/20 text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">
                {s.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {s.d}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>

    {/* FAQ Section */}
    <section
      id="faq"
      className="mt-24 w-full max-w-3xl scroll-mt-24"
      aria-labelledby="faq-h"
    >
      <h2
        id="faq-h"
        className="mb-8 text-center text-2xl font-bold tracking-tight text-white sm:text-3xl"
      >
        Questions
      </h2>

      <div className="space-y-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-colors open:border-white/20 open:bg-white/[0.05]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-white sm:text-base [&::-webkit-details-marker]:hidden">
              <span>{f.q}</span>
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs text-neutral-400 transition-transform duration-200 group-open:rotate-45 group-open:text-white">
                +
              </span>
            </summary>
            <p className="border-t border-white/5 px-6 pt-3 pb-5 text-sm leading-relaxed text-neutral-400">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>

    {/* Footer */}
    <footer className="mt-24 w-full border-t border-white/10 pt-8 text-center text-xs text-neutral-500">
      Built to make AI cheaper to run.
    </footer>
  </main>
</>
  );
}
