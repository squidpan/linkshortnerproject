import { Show, SignUpButton } from '@clerk/nextjs'
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Link2,
  MousePointerClick,
  Sparkles,
} from 'lucide-react'
import { Suspense } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const chartBars = [28, 42, 36, 56, 48, 68, 61, 81, 72, 94, 78, 100]

const sampleLinks = [
  { code: 'linkshortner.io/summer', destination: 'northstar.design/summer', clicks: '1,284' },
  { code: 'linkshortner.io/guide', destination: 'northstar.design/resources/guide', clicks: '846' },
]

const features = [
  {
    icon: Link2,
    title: 'Clean, shareable links',
    description:
      'Turn long destination URLs into short links that are easy to remember, share, and manage.',
    detail: 'Long URL in. Short link out.',
  },
  {
    icon: MousePointerClick,
    title: 'Know what gets clicked',
    description:
      'See link activity at a glance and understand which destinations are getting attention.',
    detail: 'Clicks, without the guesswork.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'A clearer link workspace',
    description:
      'Keep your links together, find the one you need, and check its performance in one place.',
    detail: 'Everything in one tidy view.',
  },
]

export default function Home() {
  return (
    <main className="flex-1">
      <section className="bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:px-8">
          <div className="max-w-2xl">
            <Badge className="mb-6" variant="secondary">
              <Sparkles aria-hidden="true" data-icon="inline-start" />
              A SIMPLE URL SHORTENER
            </Badge>
            <h1 className="text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Shorten links.
              <br />
              <span className="text-primary">See what gets clicked.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Turn long URLs into clean, shareable short links, then keep an eye on how they
              perform — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Suspense fallback={<Button disabled size="lg">Get started free</Button>}>
                <Show when="signed-out">
                  <SignUpButton mode="modal">
                    <Button size="lg">
                      Get started free
                      <ArrowRight aria-hidden="true" data-icon="inline-end" />
                    </Button>
                  </SignUpButton>
                </Show>
              </Suspense>
              <a
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
                href="#features"
              >
                Explore features
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
            <p className="mt-5 text-sm text-muted-foreground">
              Short links for the things you want people to find.
            </p>
          </div>

          <Card className="mx-auto w-full max-w-xl border-border/70 shadow-2xl shadow-primary/10">
            <CardHeader className="border-b border-border/70 pb-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Link2 aria-hidden="true" className="size-5" />
                </span>
                <div>
                  <CardTitle>Link overview</CardTitle>
                  <CardDescription className="mt-1">Your links, at a glance</CardDescription>
                </div>
              </div>
              <CardAction>
                <Badge variant="outline">Sample view</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-6 py-6">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-muted/60 p-4">
                  <p className="text-sm text-muted-foreground">Total clicks</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight">12,840</p>
                  <p className="mt-2 flex items-center gap-1 text-xs text-primary">
                    <ArrowUpRight aria-hidden="true" className="size-3" />
                    18.6% this week
                  </p>
                </div>
                <div className="rounded-xl bg-muted/60 p-4">
                  <p className="text-sm text-muted-foreground">Active links</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight">24</p>
                  <p className="mt-2 text-xs text-muted-foreground">Ready to share</p>
                </div>
              </div>

              <div
                aria-label="Sample weekly click activity chart"
                className="flex h-28 items-end gap-2 rounded-xl border border-border/70 bg-background px-4 py-3"
                role="img"
              >
                {chartBars.map((height, index) => (
                  <span
                    key={index}
                    className={`flex-1 rounded-t-sm ${index === chartBars.length - 1 ? 'bg-primary' : 'bg-primary/20'}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>

              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium">Recent links</h2>
                <span className="text-xs text-muted-foreground">2 shown</span>
              </div>
              <ul className="flex flex-col gap-3">
                {sampleLinks.map((link) => (
                  <li
                    className="flex min-w-0 items-center justify-between gap-4 rounded-xl border border-border/70 p-3"
                    key={link.code}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="mt-0.5 text-primary">
                        <Link2 aria-hidden="true" className="size-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{link.code}</p>
                        <p className="truncate text-xs text-muted-foreground">{link.destination}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-medium">{link.clicks}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="justify-between gap-3 text-xs text-muted-foreground">
              <span>Example dashboard</span>
              <span>Illustrative data</span>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="border-y border-border/70 bg-muted/30" id="features">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
              Made for sharing
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Small links. Clearer insights.
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Everything you need to make your links easier to share and easier to understand.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description, detail }) => (
              <Card className="h-full bg-background" key={title}>
                <CardHeader>
                  <span className="mb-2 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary [&_svg]:size-5">
                    <Icon aria-hidden="true" />
                  </span>
                  <CardTitle>{title}</CardTitle>
                  <CardDescription className="leading-6">{description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <p className="border-t border-border/70 pt-4 text-sm font-medium text-primary">
                    {detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-sm font-medium uppercase tracking-[0.16em] text-primary">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              From long URL to ready-to-share.
            </h2>
          </div>
          <ol className="grid gap-4 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Bring your URL',
                description: 'Start with the full destination you want people to visit.',
              },
              {
                step: '02',
                title: 'Make it shorter',
                description: 'Create a compact link that is easier to share anywhere.',
              },
              {
                step: '03',
                title: 'Share and follow along',
                description: 'See how your links are doing as people click through.',
              },
            ].map(({ step, title, description }) => (
              <li key={step}>
                <Card className="h-full">
                  <CardHeader>
                    <Badge className="mb-2" variant="outline">{step}</Badge>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription className="leading-6">{description}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to make your next link a little shorter?
            </h2>
            <p className="mt-3 leading-7 opacity-80">
              Start with LinkShortner and keep your links moving.
            </p>
          </div>
          <Suspense fallback={<Button disabled size="lg" variant="secondary">Create an account</Button>}>
            <Show when="signed-out">
              <SignUpButton mode="modal">
                <Button size="lg" variant="secondary">
                  Create an account
                  <ArrowRight aria-hidden="true" data-icon="inline-end" />
                </Button>
              </SignUpButton>
            </Show>
          </Suspense>
        </div>
      </section>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span className="font-medium text-foreground">LinkShortner</span>
          <span>Make the internet a little easier to share.</span>
        </div>
      </footer>
    </main>
  )
}
