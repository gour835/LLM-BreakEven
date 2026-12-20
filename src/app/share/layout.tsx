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
export default function BreakevenLayout({children}: {children: React.ReactNode}) {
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

            {children}
        </>
    )
}
