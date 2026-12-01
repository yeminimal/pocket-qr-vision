import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { faqJsonLd, seo } from "@/lib/site";
import { about as page } from "@/content/pages";

export const Route = createFileRoute("/about")({
  head: () => ({
    ...seo({
      title: "About Seeqr - Built for Low-End Devices",
      description:
        "Why we built a QR scanner that works on budget phones, slow networks and without a camera.",
      path: "/about",
    }),
    scripts: [
      ...faqJsonLd(page.sections),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Seeqr",
          url: "https://tryseeqr.vercel.app",
          description:
            "Seeqr provides a browser-based QR code scanner that decodes images locally. Its URL checks use local heuristics and do not guarantee a destination is safe.",
          founder: { "@type": "Person", name: "Williams Olayemi Martins" },
        }),
      },
    ],
  }),
  component: () => <PageShell page={page} />,
});
