import Optimizer from "@/components/Optimizer";
import { faqs, site } from "@/lib/site";
import { BotX } from "lucide-react";
import Link from "next/link";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: site.name, url: site.url },
    { "@type": "SoftwareApplication", name: site.name, description: site.description, url: site.url,
      applicationCategory: "DeveloperApplication", operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="top">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          
          <BotX width={22} height={22} className="text-[#2540FF]" />
          {site.name}
        </Link>
        <a className="top-link" href="#faq">FAQ</a>
      </header>

      <main>
        <section className="hero">
          <h1>Find out what your LLM bill is made of.</h1>
          <p className="lede">Describe your setup in a sentence. Get a cost breakdown and the changes that shrink it.</p>
          <Optimizer />
        </section>

        <section className="how" aria-labelledby="how-h">
          <h2 id="how-h">How it works</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.t}><span className="n">{i + 1}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></li>
            ))}
          </ol>
        </section>

        <section id="faq" className="faq" aria-labelledby="faq-h">
          <h2 id="faq-h">Questions</h2>
          {faqs.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
          ))}
        </section>
      </main>

      <footer className="foot">Built to make AI cheaper to run.</footer>
    </>
  );
}
