import { ChatLink } from '@/components/chat/chat-link'
import { ICON_PATHS } from '@/lib/site-content'
import { StrokeIcon } from './stroke-icon'

export function ProgramCta() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-foreground via-foreground/85 to-foreground p-10 lg:p-16">
          <div className="relative flex flex-col items-center gap-12 lg:flex-row">
            <div className="flex-1 text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2">
                <svg aria-hidden="true" className="h-4 w-4 text-trust-accent" fill="currentColor" viewBox="0 0 20 20">
                  <path d={ICON_PATHS.star} />
                </svg>
                <span className="text-sm font-medium text-background">TWT Utility Program</span>
              </div>
              <h2 className="mb-6 text-4xl font-bold text-background lg:text-5xl">
                Unlock Premium
                <br />
                <span className="bg-linear-to-r from-trust-accent to-trust-light bg-clip-text text-transparent">
                  Benefits
                </span>
              </h2>
              <p className="mb-8 max-w-lg text-lg text-background/70">
                Hold at least 50 locked TWT to access priority support, exclusive features, and premium content.
                Join thousands of TWT holders enjoying VIP treatment.
              </p>
              <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                <ChatLink className="flex items-center gap-2 rounded-xl bg-primary px-8 py-4 font-semibold text-primary-foreground transition-all hover:bg-trust-dark hover:shadow-lg hover:shadow-trust/30">
                  Get Started
                  <StrokeIcon d={ICON_PATHS.arrowRight} className="h-5 w-5" />
                </ChatLink>
                <ChatLink className="rounded-xl border border-white/20 bg-white/10 px-8 py-4 font-semibold text-background transition hover:bg-white/20">
                  Learn More
                </ChatLink>
              </div>
            </div>
            <div className="shrink-0">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-linear-to-br from-trust to-trust-accent opacity-30 blur-3xl"
                />
                <img
                  src="/images/twt-utility.svg"
                  alt="TWT token"
                  className="float-drift relative h-auto w-72"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
