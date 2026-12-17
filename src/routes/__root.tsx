import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer, WhatsAppButton } from "@/components/site/Footer";
import { Preloader } from "@/components/site/Preloader";
import { CookieConsent } from "@/components/site/CookieConsent";
import { VideoAdsCarousel } from "@/components/site/VideoAdsCarousel";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[75vh] items-center bg-background px-6 py-20">
      <div className="mx-auto w-full max-w-2xl rounded-3xl border border-border bg-card p-10 text-center shadow-apple md:p-14">
        <span className="pill-eyebrow">404 · Page not found</span>
        <h1 className="mt-6 font-display text-[clamp(2.2rem,5.5vw,3.75rem)] tracking-[-0.03em] text-foreground">
          This page doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
          The page you&apos;re looking for may have been moved, renamed, or never existed.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="btn-solid">
            Back home
          </Link>
          <Link to="/contact" className="btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-background px-6 py-20">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-card p-8 shadow-apple md:p-10">
        <span className="pill-eyebrow">Something went wrong</span>
        <h1 className="mt-5 font-display text-3xl tracking-[-0.03em] text-foreground">
          This page didn&apos;t load
        </h1>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted-foreground">
          Something went wrong on our end. You can try again or head back home.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-solid"
          >
            Try again
          </button>
          <a href="/" className="btn-outline">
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
      { title: "Swutch Tab — Web Agency & Digital Studio | Harare, Zimbabwe" },
      {
        name: "description",
        content:
          "Swutch Tab is a senior-led web agency in Harare, Zimbabwe. We build custom websites, mobile apps, and business systems - plus digital skills training and managed support.",
      },
      { name: "theme-color", content: "#F5F5F7" },
      { property: "og:site_name", content: "Swutch Tab" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "64x64" },
      { rel: "icon", href: "/icon-256.png", type: "image/png", sizes: "256x256" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Preloader />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <main id="main">
        <div key={pathname} className="animate-page-in">
          <Outlet />
        </div>
        <VideoAdsCarousel />
      </main>
      <Footer />
      <aside aria-label="Quick contact">
        <WhatsAppButton />
      </aside>
      <CookieConsent />
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
