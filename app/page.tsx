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
