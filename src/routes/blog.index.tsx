import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { scanPhotoArticle } from "@/content/scan-qr-code-from-photo";
import { seo } from "@/lib/site";

type Post = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  date?: string;
  dateLabel?: string;
  category?: string;
  readingTime?: string;
};

const posts: Post[] = [
  { ...scanPhotoArticle, dateLabel: "November 26, 2026" },
  {
    title: "The complete guide to QR phishing (quishing)",
    description:
      "How QR-based scams work, where they show up, and the checks that actually protect you.",
    path: "/blog/qr-phishing-guide",
  },
];

export const Route = createFileRoute("/blog/")({
  head: () =>
    seo({
      title: "Blog - Seeqr",
      description:
        "Practical writing on QR codes, quishing and building lightweight software for low-end devices.",
      path: "/blog",
    }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <main>
      <header className="border-b border-border bg-primary-soft">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <p className="mb-3 text-xs font-light uppercase tracking-wide text-primary">Blog</p>
          <h1 className="max-w-3xl text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Notes on QR codes, safety and lightweight software
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Practical writing about scanning, quishing and building for low-end devices.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <h2 className="mb-8 text-2xl font-light tracking-tight sm:text-3xl">Latest posts</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {posts.map((post) => (
            <li
              key={post.path}
              className="overflow-hidden rounded-xl glass-panel transition-shadow hover:shadow-md"
            >
              {post.image ? (
                <Link to={post.path} tabIndex={-1} aria-hidden="true">
                  <img
                    src={post.image}
                    alt=""
                    width={800}
                    height={450}
                    className="aspect-video w-full object-cover"
                  />
                </Link>
              ) : (
                <div
                  className="flex aspect-video items-center justify-center bg-primary-soft"
                  aria-hidden="true"
                >
                  <ShieldCheck className="h-12 w-12 text-primary" />
                </div>
              )}
              <div className="p-6">
                {(post.category || post.date || post.readingTime) && (
                  <p className="flex flex-wrap gap-x-2 text-xs text-muted-foreground">
                    {post.category && <span className="text-primary">{post.category}</span>}
                    {post.date && <time dateTime={post.date}>{post.dateLabel ?? post.date}</time>}
                    {post.readingTime && <span>{post.readingTime}</span>}
                  </p>
                )}
                <h3 className="mt-3 text-lg font-light leading-snug">
                  <Link to={post.path} className="hover:text-primary">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
                <Link
                  to={post.path}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-light text-primary hover:underline"
                >
                  Read article <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12 sm:pb-16">
        <div className="rounded-2xl bg-primary-soft px-6 py-12 text-center">
          <h2 className="text-2xl font-light tracking-tight sm:text-3xl">Scan safely today</h2>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="inline-flex h-12 w-full items-center justify-center rounded-lg bg-primary px-6 text-sm font-light text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
            >
              Open the scanner
            </Link>
            <Link
              to="/docs/safety-layer"
              className="inline-flex h-12 w-full items-center justify-center rounded-lg border border-primary px-6 text-sm font-light text-primary transition-colors hover:bg-background sm:w-auto"
            >
              How the safety check works
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
