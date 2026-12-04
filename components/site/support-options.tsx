import { ChatLink } from '@/components/chat/chat-link'
import { ICON_PATHS } from '@/lib/site-content'
import { StrokeIcon } from './stroke-icon'

export function SupportOptions() {
  return (
    <section className="bg-muted py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">Choose Your Support Path</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Get the help you need, the way you prefer. Premium support for TWT holders or free assistance for
            everyone.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <article className="card-hover group relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl bg-linear-to-br from-trust via-trust-purple to-trust-accent opacity-90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-3xl bg-linear-to-br from-trust via-trust-purple to-trust-accent opacity-0 blur-xl transition-opacity group-hover:opacity-100"
            />
            <div className="relative overflow-hidden rounded-3xl p-8 text-primary-foreground lg:p-10">
              <div className="absolute top-6 right-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm">
                  <svg aria-hidden="true" className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d={ICON_PATHS.star} />
                  </svg>
                  Premium
                </span>
              </div>

              <div className="mb-6">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                  <StrokeIcon d={ICON_PATHS.bolt} className="h-8 w-8" />
                </div>
                <p className="mb-2 text-sm text-primary-foreground/70">Jump the queue</p>
                <h3 className="mb-2 text-3xl font-bold">Priority Support</h3>
                <p className="text-primary-foreground/80">
                  Get expedited responses within minutes. Exclusive for TWT holders with 50+ locked tokens.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <ChatLink className="group/btn flex items-center gap-2 rounded-xl bg-background px-6 py-3 font-semibold text-primary transition hover:bg-muted">
                  Connect Wallet
                  <StrokeIcon
                    d={ICON_PATHS.arrowRight}
                    className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                  />
                </ChatLink>
                <ChatLink className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-primary-foreground transition hover:bg-white/20">
                  Learn more
                </ChatLink>
              </div>

              <div aria-hidden="true" className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            </div>
          </article>

          <article className="card-hover group relative overflow-hidden rounded-3xl border border-border bg-background shadow-xl">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 left-0 h-1 bg-linear-to-r from-trust via-trust-accent to-trust-purple"
            />
            <div className="p-8 lg:p-10">
              <div className="mb-6">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-foreground">
                  <StrokeIcon d={ICON_PATHS.chat} className="h-8 w-8" />
                </div>
                <p className="mb-2 text-sm text-muted-foreground">Response within 72 hours</p>
                <h3 className="mb-2 text-3xl font-bold text-foreground">Free Support</h3>
                <p className="text-muted-foreground">
                  Get help from our AI-powered chatbot or submit a ticket to our support team.
                </p>
              </div>

              <ChatLink className="group/btn flex items-center gap-2 rounded-xl bg-foreground px-6 py-3 font-semibold text-background transition hover:bg-foreground/85">
                Start Chat
                <StrokeIcon
                  d={ICON_PATHS.arrowRight}
                  className="h-4 w-4 transition-transform group-hover/btn:translate-x-1"
                />
              </ChatLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
