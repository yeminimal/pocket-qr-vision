import { createFileRoute, Link } from "@tanstack/react-router";
import { scanPhotoArticle as article } from "@/content/scan-qr-code-from-photo";
import { seo, SITE_URL } from "@/lib/site";

const imageUrl = `${SITE_URL}${article.image}`;
const articleUrl = `${SITE_URL}${article.path}`;

export const Route = createFileRoute("/blog/scan-qr-code-from-photo")({
  head: () => {
    const base = seo({
      title: `${article.title} - Seeqr`,
      description: article.description,
      path: article.path,
      type: "article",
    });
    return {
      ...base,
      meta: [
        ...base.meta.map((tag) =>
          ("property" in tag && tag.property === "og:image") ||
          ("name" in tag && tag.name === "twitter:image")
            ? { ...tag, content: imageUrl }
            : tag,
        ),
        { property: "og:image:width", content: "800" },
        { property: "og:image:height", content: "450" },
        { property: "og:image:alt", content: article.imageAlt },
        { property: "article:published_time", content: article.date },
        { property: "article:modified_time", content: article.date },
        { property: "article:author", content: article.author },
        { name: "author", content: article.author },
        { name: "twitter:image:alt", content: article.imageAlt },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.description,
            image: imageUrl,
            author: { "@type": "Person", name: article.author },
            publisher: { "@type": "Organization", name: "Seeqr" },
            datePublished: article.date,
            dateModified: article.date,
            mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
          }),
        },
      ],
    };
  },
  component: ScanPhotoArticle,
});

function ScanPhotoArticle() {
  return (
    <main>
      <article>
        <header className="border-b border-border bg-primary-soft">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
            <Link to="/blog" className="text-sm text-primary hover:underline">
              ← Back to blog
            </Link>
            <p className="mt-8 text-xs uppercase tracking-wide text-primary">{article.category}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A QR code can arrive in a WhatsApp message, a screenshot, a payment request, or a
              ticket. If it is already on your screen, pointing your camera at it is not much help.
              Here is how to read it from the image instead.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              By {article.author} <span aria-hidden="true">·</span>{" "}
              <time dateTime={article.date}>November 26, 2026</time>
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
          <img
            src={article.image}
            alt={article.imageAlt}
            width={800}
            height={450}
            className="aspect-video w-full rounded-2xl object-cover"
          />
          <div className="mx-auto mt-12 max-w-2xl space-y-12 text-base leading-relaxed text-muted-foreground">
            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Why You Cannot Always Use Your Camera to Scan a QR Code
              </h2>
              <p>
                A camera scanner is designed to look at something in front of your device. When the
                code is in an image on that same device, you would need another screen or phone to
                point the camera at it. Reading the saved image directly avoids that extra step.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                What Seeqr Does Differently
              </h2>
              <p>
                Seeqr reads QR codes from images in your browser rather than asking for your camera.
                It shows the decoded text or link so you can review it before taking action. For
                links, an optional local safety check highlights heuristic risk signals; it cannot
                validate a destination or guarantee that it is safe.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                How to Scan a QR Code from a Photo Using Seeqr
              </h2>
              <ol className="list-decimal space-y-4 pl-6 marker:text-primary">
                <li>
                  <strong className="font-medium text-foreground">Open Seeqr.</strong> Visit the{" "}
                  <Link to="/" className="text-primary underline underline-offset-4">
                    scanner
                  </Link>{" "}
                  in your browser.
                </li>
                <li>
                  <strong className="font-medium text-foreground">Choose your images.</strong>{" "}
                  Select or drop up to five JPEG, PNG, or WebP photos or screenshots, each up to 10
                  MB.
                </li>
                <li>
                  <strong className="font-medium text-foreground">Scan.</strong> Select the scan
                  button. Seeqr decodes the images locally in your browser.
                </li>
                <li>
                  <strong className="font-medium text-foreground">Review the result.</strong> Read
                  the decoded text or destination carefully. For a URL, you can also run the
                  optional safety check.
                </li>
                <li>
                  <strong className="font-medium text-foreground">Choose what to do.</strong> Copy
                  the result, open a URL, or share it when your browser supports sharing.
                </li>
              </ol>
              <p className="mt-5">
                For more detail, see the{" "}
                <Link
                  to="/docs/getting-started"
                  className="text-primary underline underline-offset-4"
                >
                  getting started guide
                </Link>{" "}
                and learn about the limits of the{" "}
                <Link to="/docs/safety-layer" className="text-primary underline underline-offset-4">
                  safety layer
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Who Uses Seeqr and Why
              </h2>
              <p>
                A photo scanner can be useful to mobile users who receive codes in chats or
                screenshots, and to developers who want to inspect QR content while testing. Whether
                you are in the US, Canada, Germany, or elsewhere, the same workflow can help you
                read a code already saved on your device.
              </p>
              <p className="mt-4">
                At events, you might use it to read a code in a ticket image or a message from an
                organiser. Decoding a ticket does not establish that it is genuine or valid; check
                with the event organiser when in doubt.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Privacy First, Always
              </h2>
              <p>
                Images are decoded on your device, not uploaded to a server. If you choose to check
                a URL, the heuristic analysis also runs locally; URLs and their safety results may
                be cached in your browser’s local storage; cached results can be reused for 24
                hours. Once the page is already loaded, decoding can continue offline.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Scan Up to Five Photos at Once
              </h2>
              <p>
                Have several screenshots to check? Add up to five supported images and scan them in
                one batch. Results are grouped by image, so you can review each code separately. If
                a code is not found, try a clearer image with the entire QR code visible.
              </p>
            </section>

            <section className="rounded-2xl bg-primary-soft p-6 sm:p-8">
              <h2 className="text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Try Seeqr Now
              </h2>
              <p className="mt-3">
                Have a QR code in a photo? Open Seeqr and review what it contains before you act.
              </p>
              <Link
                to="/"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm font-light text-primary-foreground transition-opacity hover:opacity-90"
              >
                Scan a photo
              </Link>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
