import type { Metadata } from 'next'
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Geist, Geist_Mono } from 'next/font/google'
import { Link2 } from 'lucide-react'
import Link from 'next/link'
import { Suspense } from 'react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme-toggle'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'LinkShortner | Short links, clearer insights',
  description: 'Create shareable short links and understand how they perform with LinkShortner.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `let savedTheme;try{savedTheme=localStorage.getItem("theme")}catch(error){console.error("Could not read the saved theme preference.",error)}const prefersDark=window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",savedTheme==="dark"||(savedTheme!=="light"&&prefersDark));`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <header className="border-b border-border/70 bg-background/90">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <Link className="flex shrink-0 items-center gap-2.5" href="/">
                <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <Link2 aria-hidden="true" />
                </span>
                <span className="text-base font-semibold tracking-tight">LinkShortner</span>
              </Link>
              <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
                <a className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#features">
                  Features
                </a>
                <a className="text-sm text-muted-foreground transition-colors hover:text-foreground" href="#how-it-works">
                  How it works
                </a>
              </nav>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Suspense>
                  <Show when="signed-out">
                    <SignInButton mode="modal">
                      <Button size="sm" variant="ghost">Log in</Button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <Button size="sm">Get started</Button>
                    </SignUpButton>
                  </Show>
                  <Show when="signed-in">
                    <UserButton />
                  </Show>
                </Suspense>
              </div>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}