import type { Metadata } from 'next'
import { ChatProvider } from '@/components/chat/chat-provider'
import { ChatWidget } from '@/components/chat/chat-widget'
import { BenefitsBanner } from '@/components/site/benefits-banner'
import { CategoryGrid } from '@/components/site/category-grid'
import { Hero } from '@/components/site/hero'
import { ProgramCta } from '@/components/site/program-cta'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { SupportOptions } from '@/components/site/support-options'
import { TrendingTopics } from '@/components/site/trending-topics'
import { SITE_CANONICAL_URL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Trust Wallet Customer Support Help Centre | Contact Team 2026',
  description:
    'Get instant answers to your questions or connect with our expert Trust Wallet support team.',
  alternates: { canonical: SITE_CANONICAL_URL },
  robots: { index: true, follow: true },
}

export default function Page() {
  return (
    <ChatProvider>
      <SiteHeader />
      <main>
        <Hero />
        <SupportOptions />
        <BenefitsBanner />
        <TrendingTopics />
        <CategoryGrid />
        <ProgramCta />
      </main>
      <SiteFooter />
      <ChatWidget />
    </ChatProvider>
  )
}
