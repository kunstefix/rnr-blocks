import { NewsletterForm } from "@/components/newsletter-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            React Native Reusables blocks
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground sm:text-xl">
            A premium library of beautiful, production-ready React Native blocks for mobile apps. 
            Build stunning iOS and Android applications faster with our carefully crafted, monetized component collection.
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
              React Native Reusables blocks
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
                Optimized for Expo framework - seamless development and deployment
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
                Components designed specifically for iOS and Android mobile apps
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
              <CardTitle>Production Ready</CardTitle>
              <CardDescription>
                Battle-tested components ready for your mobile app production
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Newsletter Section */}
        <Card className="mx-auto max-w-lg">
          <CardHeader>
            <CardTitle>Get Notified When We Launch</CardTitle>
            <CardDescription>
              Be the first to know when React Native Reusables is available. 
              Subscribe to our newsletter for early access and exclusive updates.
            </CardDescription>
          </CardHeader>
          <CardContent>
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
