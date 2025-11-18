import { NewsletterForm } from "@/components/newsletter-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "React Native Reusables Blocks",
  applicationCategory: "DeveloperApplication",
  operatingSystem: ["iOS", "Android"],
  description:
    "A premium library of beautiful, production-ready React Native blocks for mobile apps. Built with Expo, NativeWind, and React Native Reusables.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    availability: "https://schema.org/PreOrder",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5",
    ratingCount: "1",
  },
  featureList: [
    "Built for Expo",
    "NativeWind Styling",
    "Mobile-First Components",
    "Copy & Paste Workflow",
    "TypeScript Support",
    "Production Ready",
  ],
  programmingLanguage: ["TypeScript", "JavaScript"],
  softwareVersion: "Coming Soon",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-muted/20 px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl space-y-12 text-center">
          {/* Hero Section */}
          <div className="space-y-6">
            <Badge variant="outline" className="mb-4">
              Coming Soon
            </Badge>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-5xl">
              React Native Reusables blocks
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
              A premium library of beautiful, production-ready React Native
              blocks for mobile apps. Build stunning iOS and Android
              applications faster with our carefully crafted, monetized
              component collection.
            </p>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <Badge variant="secondary" className="text-sm px-3 py-1">
                Expo
              </Badge>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                NativeWind
              </Badge>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                React Native Reusables
              </Badge>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                shadcn/ui
              </Badge>
              <Badge variant="secondary" className="text-sm px-3 py-1">
                TypeScript
              </Badge>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Built for Expo</CardTitle>
                <CardDescription>
                  Optimized for Expo framework - seamless development and
                  deployment
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>NativeWind Styling</CardTitle>
                <CardDescription>
                  Styled with NativeWind for a familiar Tailwind CSS experience
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Mobile-First</CardTitle>
                <CardDescription>
                  Components designed specifically for iOS and Android mobile
                  apps
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Copy & Paste</CardTitle>
                <CardDescription>
                  Simple copy-paste workflow - integrate components instantly
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>TypeScript</CardTitle>
                <CardDescription>
                  Fully typed components with excellent developer experience
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>rnr + shadcn/ui</CardTitle>
                <CardDescription>
                  Implemented using{" "}
                  <a
                    href="https://reactnativereusables.com/"
                    className="underline font-semibold hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    React Native Reusables
                  </a>
                  , based on{" "}
                  <a
                    href="https://ui.shadcn.com/"
                    className="underline font-semibold hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    shadcn/ui
                  </a>
                  .
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Newsletter Section */}
          <Card className="mx-auto max-w-xl border-2 border-primary/30 shadow-lg bg-gradient-to-tr from-white via-primary/5 to-white dark:from-zinc-950 dark:to-zinc-900">
            <CardHeader className="pb-2 flex flex-col items-center text-center">
              <CardTitle className="text-2xl font-extrabold flex items-center gap-2 justify-center">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-primary"
                >
                  <path
                    d="M2 8.5V17a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8.5M2 8.5l9.293 6.065a2 2 0 0 0 2.414 0L22 8.5M2 8.5L5.5 5h13l3.5 3.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Stay in the Loop!
              </CardTitle>
              <CardDescription className="mt-1 text-base leading-snug">
                <span className="font-semibold text-primary">RNR Blocks</span>{" "}
                launches soon 🚀 <br />
                <span className="text-muted-foreground">
                  Join our early access list to get first access, updates, and
                  exclusive pre-release content.
                  <span className="block mt-2 italic text-sm text-primary/70">
                    No spam, unsubscribe anytime.
                  </span>
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <NewsletterForm />
            </CardContent>
          </Card>

          {/* Footer */}
          <div className="pt-8 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} RNRBlocks. All rights reserved.</p>
          </div>
        </div>
      </div>
    </>
  );
}
