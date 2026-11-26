import { Suspense } from "react";
import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { StoreProvider } from "@/lib/store/provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Package My App | Deployment monitor",
    template: "%s | Package My App",
  },
  description: "A clear view of your services and their latest deployments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        {/* redux's configureStore uses Math.random(), which must not be
            evaluated during prerender with cacheComponents. */}
        <Suspense fallback={null}>
          <StoreProvider>
            <AppShell>{children}</AppShell>
          </StoreProvider>
        </Suspense>
      </body>
    </html>
  );
}
