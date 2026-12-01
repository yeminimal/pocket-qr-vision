import { createFileRoute } from "@tanstack/react-router";
import { productHuntComments, productHuntUrl } from "@/content/product-hunt-reviews";
import { seo, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    ...seo({
      title: "Seeqr Reviews - Product Hunt Comments",
      description: "Comments about Seeqr shared by Product Hunt launch visitors.",
      path: "/reviews",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Seeqr",
          url: SITE_URL,
          applicationCategory: "UtilitiesApplication",
          review: productHuntComments.map((comment) => ({
            "@type": "Review",
            reviewBody: comment.text,
            author: { "@type": "Person", name: comment.author },
            publisher: {
              "@type": "Organization",
              name: "Product Hunt",
              url: "https://www.producthunt.com",
            },
          })),
        }),
      },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <main>
      <header className="border-b border-border bg-primary-soft">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
          <p className="mb-3 text-xs uppercase tracking-wide text-primary">Reviews</p>
          <h1 className="text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            What people said about Seeqr
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            These comments were supplied as feedback from Seeqr’s Product Hunt launch. They are
            presented as comments, without inferred star ratings or dates.
          </p>
          <a
            href={productHuntUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm text-primary-foreground transition-opacity hover:opacity-90"
          >
            View comments on Product Hunt
          </a>
        </div>
      </header>
      <section aria-label="Product Hunt comments" className="mx-auto max-w-4xl px-4 py-10 sm:py-14">
        <ul className="space-y-4">
          {productHuntComments.map((comment) => (
            <li key={comment.author} className="rounded-xl glass-panel p-6 sm:p-8">
              <blockquote className="text-base leading-relaxed text-muted-foreground">
                “{comment.text}”
              </blockquote>
              <p className="mt-4 text-sm font-medium text-foreground">{comment.author}</p>
              <p className="text-xs text-muted-foreground">Product Hunt commenter</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-4xl px-4 pb-12 sm:pb-16">
        <div className="rounded-2xl bg-primary-soft p-6 sm:p-8">
          <h2 className="text-2xl font-light tracking-tight">Used Seeqr?</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            Share your feedback on the Product Hunt launch page.
          </p>
          <a
            href={productHuntUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg border border-primary px-6 text-sm text-primary transition-colors hover:bg-background"
          >
            Leave a comment on Product Hunt
          </a>
        </div>
      </section>
    </main>
  );
}
