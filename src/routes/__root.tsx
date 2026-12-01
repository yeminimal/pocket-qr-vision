import { PostHogProvider, usePostHog } from "@posthog/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-light text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-light text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-light text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const posthog = usePostHog();
  const router = useRouter();

  useEffect(() => {
    posthog.captureException(error);
    console.error(error);
  }, [error, posthog]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-light tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-light text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-light text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },

      // Primary metadata
      { title: "SeeQR – Free Offline QR Code Scanner for low end devices" },
      {
        name: "description",
        content: "Scan QR codes offline automatically without cameras.",
      },
      { name: "author", content: "Williams Olayemi Martins" },
      { name: "application-name", content: "SeeQR" },
      { name: "robots", content: "index, follow" },
      { name: "theme-color", content: "#14161a" },

      // Open Graph
      {
        property: "og:title",
        content: "SeeQR – Free Offline QR Code Scanner for low end devices",
      },
      {
        property: "og:description",
        content: "SeeQR – Free Offline QR Code Scanner for low end devices.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "SeeQR" },
      { property: "og:url", content: "https://tryseeqr.vercel.app" },
      { property: "og:locale", content: "en_US" },
      {
        property: "og:image",
        content: "https://tryseeqr.vercel.app/og-image.png",
      },

      // Twitter
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "SeeQR – Free Offline QR Code Scanner for low end devices",
      },
      {
        name: "twitter:description",
        content: "Scan QR codes offline in seconds.",
      },
      {
        name: "twitter:image",
        content: "https://tryseeqr.vercel.app/og-image.png",
      },
      {
        name: "twitter:site",
        content: "@tryseeqr",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500&family=Geist+Mono:wght@400;500&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.ico",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "manifest",
        href: "/manifest.json",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

const posthogToken = import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN;
const posthogHost = import.meta.env.VITE_PUBLIC_POSTHOG_HOST;

function RootShell({ children }: { children: React.ReactNode }) {
  let content = children;

  if (!posthogToken || !posthogHost) {
    const missingVariable = posthogToken
      ? "VITE_PUBLIC_POSTHOG_HOST"
      : "VITE_PUBLIC_POSTHOG_PROJECT_TOKEN";
    const message = `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`;

    if (import.meta.env.DEV) {
      if (typeof window === "undefined") {
        console.warn(message);
      } else {
        throw new Error(message);
      }
    }
  } else {
    content = (
      <PostHogProvider
        apiKey={posthogToken}
        options={{
          api_host: posthogHost,
          capture_exceptions: true,
          debug: import.meta.env.DEV,
          logs: {
            serviceName: "seeqr-web",
            environment: import.meta.env.MODE,
          },
        }}
      >
        {children}
      </PostHogProvider>
    );
  }

  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body>
        {content}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <Navbar />
        <div className="flex-1">
          <SiteBreadcrumbs />
          <Outlet />
        </div>
        <Footer />
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}
