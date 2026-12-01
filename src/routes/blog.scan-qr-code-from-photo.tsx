import { createFileRoute, Link } from "@tanstack/react-router";
import { scanPhotoArticle as article } from "@/content/scan-qr-code-from-photo";
import { seo, SITE_URL } from "@/lib/site";

const imageUrl = `${SITE_URL}${article.image}`;
const articleUrl = `${SITE_URL}${article.path}`;

export const Route = createFileRoute("/blog/scan-qr-code-from-photo")({
  head: () => {
    const base = seo({
      title: `${article.title} | Seeqr`,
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
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: "How to scan a QR code from a photo or screenshot",
            description:
              "Decode a QR code from a saved image using Seeqr, without a camera, app, or account.",
            step: [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Open Seeqr in your browser",
                text: "Visit the Seeqr scanner on your phone or laptop. There is no app to download and no account to create.",
                url: SITE_URL,
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Upload your image",
                text: "Select or drop a JPG, PNG, or WebP photo or screenshot. You can add up to five images, each up to 10 MB.",
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Get the decoded result",
                text: "Select the scan button. Seeqr processes the images locally in your browser and shows any decoded content it finds.",
              },
              {
                "@type": "HowToStep",
                position: 4,
                name: "Verify before you act",
                text: "Review the result. Optional local URL checks can show potential risk signals but cannot guarantee a link is safe.",
              },
              {
                "@type": "HowToStep",
                position: 5,
                name: "Copy, open, or share",
                text: "Copy the decoded result, open a URL, or share it when your browser supports sharing.",
              },
            ],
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
            <div className="mt-5 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                You received a QR code in a WhatsApp message. Or maybe it was a forwarded screenshot
                from a friend in the Philippines, a payment request from a vendor in Bangladesh, or
                a ticket confirmation emailed to you in Germany. The problem is the same everywhere:
                the QR code is already on your screen as an image, and your camera scanner wants you
                to point it at a physical surface.
              </p>
              <p>
                There is a better way. Seeqr is a free, browser-based tool that lets you decode a
                scannable QR code from a photo, screenshot, or saved image file. No camera. No app
                download. No account. Just drop the image and scan it to get the result.
              </p>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              By {article.author} <span aria-hidden="true">·</span>{" "}
              <time dateTime={article.date}>November 26, 2026</time>{" "}
              <span aria-hidden="true">·</span> {article.readingTime}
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
                Camera-based QR scanners are built for one scenario: pointing your phone at a
                printed or displayed QR code in real time. They can fall short when the code lives
                inside an image on your device.
              </p>
              <p className="mt-4">
                This is an everyday problem across markets. In Nigeria and Bangladesh, payment QR
                codes get shared over messaging apps as screenshots. In Vietnam and the Philippines,
                delivery tracking codes arrive as image attachments. In Turkey, India, and Brazil,
                event tickets and document verification codes are sent as JPEG or PNG files.
              </p>
              <p className="mt-4">
                Pointing a camera at your own screen is awkward in these cases. What you need is a
                scanner by photo.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                What Seeqr Does Differently
              </h2>
              <p>
                Seeqr reads the QR code directly from the image file. You upload the photo or
                screenshot, and Seeqr decodes it entirely inside your browser using the device’s own
                processing power. The image never leaves your phone or laptop. No server receives
                it. That matters a lot when you want more control over your data.
              </p>
              <p className="mt-4">Here is the full picture of what Seeqr handles:</p>
              <ul className="mt-4 list-disc space-y-3 pl-6 marker:text-primary">
                <li>
                  <strong className="font-medium text-foreground">Scan QR by photo:</strong> Read
                  codes from JPEG, PNG, and WebP images. Learn more about{" "}
                  <Link
                    to="/features/qr-detection"
                    className="text-primary underline underline-offset-4"
                  >
                    QR detection
                  </Link>
                  .
                </li>
                <li>
                  <strong className="font-medium text-foreground">
                    Scanner by photo for forwarded images:
                  </strong>{" "}
                  Use a saved screenshot or image attachment, without pointing a camera at another
                  screen.
                </li>
                <li>
                  <strong className="font-medium text-foreground">QR code image search:</strong>{" "}
                  Seeqr looks for QR codes within a photo and returns the decoded content when it
                  finds them.
                </li>
                <li>
                  <strong className="font-medium text-foreground">Decode scannable images:</strong>{" "}
                  Inspect QR content such as payment information, Wi-Fi details, URLs, or text.
                </li>
                <li>
                  <strong className="font-medium text-foreground">Phishing detection:</strong> An
                  optional{" "}
                  <Link
                    to="/features/phishing-detection"
                    className="text-primary underline underline-offset-4"
                  >
                    local heuristic check
                  </Link>{" "}
                  can flag risk signals in URLs, but cannot validate a destination or guarantee its
                  safety.
                </li>
                <li>
                  <strong className="font-medium text-foreground">Offline capable:</strong> Once the
                  page is loaded, decoding can continue offline. A fresh reload without a connection
                  is not guaranteed.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                How to Scan a QR Code from a Photo Using Seeqr
              </h2>
              <ol className="space-y-5">
                <li>
                  <h3 className="text-lg font-medium text-foreground">
                    1. Open Seeqr in your browser
                  </h3>
                  <p>
                    Visit the{" "}
                    <Link to="/" className="text-primary underline underline-offset-4">
                      Seeqr scanner
                    </Link>{" "}
                    on your phone or laptop. There is no app to download and no account to create.
                  </p>
                </li>
                <li>
                  <h3 className="text-lg font-medium text-foreground">2. Upload your image</h3>
                  <p>
                    Select or drop a JPG, PNG, or WebP photo or screenshot. You can add up to five
                    images, each up to 10 MB.
                  </p>
                </li>
                <li>
                  <h3 className="text-lg font-medium text-foreground">3. Get the decoded result</h3>
                  <p>
                    Select the scan button. Seeqr processes the images locally in your browser and
                    shows any decoded content it finds.
                  </p>
                </li>
                <li>
                  <h3 className="text-lg font-medium text-foreground">4. Verify before you act</h3>
                  <p>
                    Review the result and check the destination before opening it. For a URL, you
                    can optionally run the local safety check to see potential risk signals. It is
                    not a guarantee that a link is safe.
                  </p>
                </li>
                <li>
                  <h3 className="text-lg font-medium text-foreground">5. Copy, open, or share</h3>
                  <p>
                    Copy the decoded result, open a URL, or share it when your browser supports
                    sharing.
                  </p>
                </li>
              </ol>
              <p className="mt-5">
                See the{" "}
                <Link
                  to="/docs/getting-started"
                  className="text-primary underline underline-offset-4"
                >
                  getting started guide
                </Link>{" "}
                for the scanning workflow and the{" "}
                <Link to="/docs/safety-layer" className="text-primary underline underline-offset-4">
                  safety layer documentation
                </Link>{" "}
                for how the checks work and their limits.
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Who Uses Seeqr and Why
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-lg font-medium text-foreground">
                    Mobile users in Nigeria, Bangladesh, and the Philippines
                  </h3>
                  <p>
                    Payment QR codes can be forwarded in a chat rather than presented on a physical
                    surface. Whether a screenshot contains an OPay, bKash, or GCash code, Seeqr can
                    help you inspect scannable QR content from the saved image before you act.
                    Always verify payment details with the recipient through a trusted channel.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-medium text-foreground">
                    Developers building QR code features
                  </h3>
                  <p>
                    Developers inspecting QR content can use the browser scanner and consult the{" "}
                    <Link
                      to="/docs/getting-started"
                      className="text-primary underline underline-offset-4"
                    >
                      getting started
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/docs/safety-layer"
                      className="text-primary underline underline-offset-4"
                    >
                      safety layer
                    </Link>{" "}
                    documentation to understand the scanning workflow and its limits.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-medium text-foreground">
                    Users in the United States, Canada, and Germany
                  </h3>
                  <p>
                    QR codes appear in emails, PDFs, Slack messages, and screenshots. When the code
                    is already on your screen, save it as an image and scan it with Seeqr instead of
                    looking for another device.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-medium text-foreground">
                    Event and ticketing verification
                  </h3>
                  <p>
                    QR codes on digital event tickets frequently get screenshotted and forwarded.
                    Seeqr reads the code from the saved image before you even arrive at the venue,
                    so you can inspect its content ahead of time. Reading a code cannot confirm that
                    a ticket is genuine or valid; check with the event organiser if in doubt.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Privacy First, Always
              </h2>
              <p>
                Your image is decoded locally in your browser and is never uploaded to a server.
                Your phone or laptop does the processing. If you choose to check a URL, the
                heuristic analysis also runs locally; URLs and their safety results may be cached in
                your browser’s local storage, and cached results can be reused for 24 hours.
              </p>
              <p className="mt-4">
                Once the page is already loaded, decoding can continue offline. Learn more about{" "}
                <Link
                  to="/features/privacy-first"
                  className="text-primary underline underline-offset-4"
                >
                  Seeqr’s privacy-first approach
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-4 text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Scan Up to Five Photos at Once
              </h2>
              <p>
                If you have a batch of scannable images to process, Seeqr handles up to five files
                in a single session. Upload them together, and Seeqr decodes each one and returns
                the results. This is useful when you are checking multiple tickets, checking a set
                of codes forwarded in a group chat, or running a quick scan on a folder of product
                images for a QR code image search before publishing.
              </p>
            </section>

            <section className="rounded-2xl bg-primary-soft p-6 sm:p-8">
              <h2 className="text-2xl font-light leading-tight tracking-tight text-foreground sm:text-3xl">
                Try Seeqr Now
              </h2>
              <p className="mt-3">
                If you have a QR code sitting in your camera roll, your downloads folder, or your
                chat history as a screenshot, Seeqr can decode it. No camera. No install. No
                account. Decoding happens on your device.
              </p>
              <Link
                to="/"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm font-light text-primary-foreground transition-opacity hover:opacity-90"
              >
                Scan a photo
              </Link>
            </section>

            <p>
              Read more about protecting yourself in{" "}
              <Link
                to="/blog/qr-phishing-guide"
                className="text-primary underline underline-offset-4"
              >
                the complete guide to QR phishing
              </Link>
              .
            </p>
            <p>
              Seeqr is built and maintained by Williams Olayemi Martins. Free to use. Private by
              design.
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
