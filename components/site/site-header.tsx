import { ChatLink } from '@/components/chat/chat-link'
import { ICON_PATHS, NAV_ITEMS } from '@/lib/site-content'
import { StrokeIcon } from './stroke-icon'

export function SiteHeader() {
  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between py-4">
          <ChatLink className="group flex items-center" aria-label="Trust home">
            <img
              src="/images/trustlogo.svg"
              alt="Trust"
              className="h-8 w-auto transition-transform group-hover:scale-105"
            />
          </ChatLink>

          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {NAV_ITEMS.map((item) => (
              <ChatLink
                key={item}
                className="group relative text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              >
                {item}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-0.5 w-0 bg-primary transition-all group-hover:w-full"
                />
              </ChatLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <ChatLink className="hidden items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary xl:flex">
              <span>Priority Support</span>
              <StrokeIcon d={ICON_PATHS.arrowRight} className="h-4 w-4" />
            </ChatLink>
            <ChatLink className="group relative overflow-hidden rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:shadow-lg hover:shadow-trust/30">
              <span className="relative z-10 flex items-center gap-2">
                Connect Wallet
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-r from-trust-dark to-trust-purple opacity-0 transition-opacity group-hover:opacity-100"
              />
            </ChatLink>
          </div>
        </div>
      </div>
    </header>
  )
}
