import type { Metadata, Viewport } from "next";
import { Saira_Condensed, Saira_Extra_Condensed } from "next/font/google";
import { ChristmasOverlay } from "@/components/ChristmasOverlay";
import { LoadingProvider } from "@/components/LoadingScreen";
import { UiSoundProvider } from "@/components/UiSoundProvider";
import { VercelAnalytics } from "@/components/VercelAnalytics";
import { AfterlifeProvider } from "@/components/easter-eggs/AfterlifeProvider";
import { TeddyBearLink } from "@/components/easter-eggs/TeddyBearLink";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Agency FB Bold is what BO2 uses, but it's commercial/licensed.
// Saira Extra Condensed is the closest free condensed industrial match.
const display = Saira_Extra_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Saira_Condensed({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

const defaultTitle = "BO2 Class Builder – Black Ops 2 Pick 10 Loadout Creator";
const defaultDescription =
  "Free Black Ops 2 class builder and Pick 10 loadout creator. Build BO2 classes, browse weapons and perks, and open featured Search & Destroy, Domination, and more.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | BO2 Loadouts",
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "BO2 Loadouts",
    title: defaultTitle,
    description: defaultDescription,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <LoadingProvider>
          <UiSoundProvider>
            <AfterlifeProvider>
              <ChristmasOverlay />
              <div className="app-shell">{children}</div>
              <TeddyBearLink />
              <VercelAnalytics />
            </AfterlifeProvider>
          </UiSoundProvider>
        </LoadingProvider>
      </body>
    </html>
  );
}
