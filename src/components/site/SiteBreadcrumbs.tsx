import { Link, useRouterState } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";

type Breadcrumb = { label: string; path: string };
type Page = Breadcrumb & { parent?: string };

// Only indexable pages belong here. In particular, comparison pages have no /vs index.
const pages: Record<string, Page> = {
  "/about": { label: "About", path: "/about" },
  "/scanner": { label: "Scan URL", path: "/scanner" },
  "/support": { label: "Support", path: "/support" },
  "/reviews": { label: "Reviews", path: "/reviews" },
  "/blog": { label: "Blog", path: "/blog" },
  "/blog/qr-phishing-guide": {
    label: "The complete guide to QR phishing (quishing)",
    path: "/blog/qr-phishing-guide",
    parent: "/blog",
  },
  "/blog/scan-qr-code-from-photo": {
    label: "How to Scan a QR Code from a Photo or Screenshot",
    path: "/blog/scan-qr-code-from-photo",
    parent: "/blog",
  },
  "/docs": { label: "Docs", path: "/docs" },
  "/docs/getting-started": {
    label: "Getting Started",
    path: "/docs/getting-started",
    parent: "/docs",
  },
  "/docs/safety-layer": { label: "Safety Layer", path: "/docs/safety-layer", parent: "/docs" },
  "/features": { label: "Features", path: "/features" },
  "/features/qr-detection": {
    label: "QR Detection",
    path: "/features/qr-detection",
    parent: "/features",
  },
  "/features/phishing-detection": {
    label: "Phishing Detection",
    path: "/features/phishing-detection",
    parent: "/features",
  },
  "/features/privacy-first": {
    label: "Privacy First",
    path: "/features/privacy-first",
    parent: "/features",
  },
  "/use-cases": { label: "Use cases", path: "/use-cases" },
  "/use-cases/payments": {
    label: "Payment verification",
    path: "/use-cases/payments",
    parent: "/use-cases",
  },
  "/use-cases/documents": {
    label: "Document verification",
    path: "/use-cases/documents",
    parent: "/use-cases",
  },
  "/use-cases/ecommerce": {
    label: "E-commerce & shipping",
    path: "/use-cases/ecommerce",
    parent: "/use-cases",
  },
  "/use-cases/events": {
    label: "Event ticketing",
    path: "/use-cases/events",
    parent: "/use-cases",
  },
  "/vs/google-vision": { label: "Seeqr vs Google Cloud Vision", path: "/vs/google-vision" },
  "/vs/aws-rekognition": { label: "Seeqr vs AWS Rekognition", path: "/vs/aws-rekognition" },
};

function getBreadcrumbs(pathname: string): Breadcrumb[] {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = Object.hasOwn(pages, path) ? pages[path] : undefined;
  if (!page) return [];

  const trail: Breadcrumb[] = [];
  const visited = new Set<string>();
  let current: Page | undefined = page;
  while (current && !visited.has(current.path)) {
    visited.add(current.path);
    trail.unshift(current);
    current = current.parent ? pages[current.parent] : undefined;
  }
  trail.unshift({ label: "Home", path: "/" });
  return trail;
}

export function SiteBreadcrumbs() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const trail = getBreadcrumbs(pathname);
  if (!trail.length) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${SITE_URL}${item.path}`,
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-6xl px-4 pt-6">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          {trail.map((item, index) => (
            <li key={item.path} className="flex min-w-0 max-w-full items-center gap-2">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === trail.length - 1 ? (
                <span aria-current="page" className="break-words text-foreground">
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.path}
                  activeOptions={{ exact: true }}
                  className="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
