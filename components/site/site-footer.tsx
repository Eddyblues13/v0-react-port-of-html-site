import { ChatLink } from '@/components/chat/chat-link'
import { FOOTER_COLUMNS, LEGAL_LINKS, SOCIAL_LINKS } from '@/lib/site-content'

export function SiteFooter() {
  return (
    <footer className="bg-foreground pt-20 pb-10 text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid grid-cols-2 gap-8 md:grid-cols-5">
          <div className="col-span-2">
            <img src="/images/trustlogo.svg" alt="Trust" className="mb-6 h-8 w-auto" />
            <p className="mb-6 max-w-sm text-background/60">
              The most trusted &amp; secure crypto wallet. Store, send, and receive cryptocurrency with confidence.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((link) => (
                <ChatLink
                  key={link.label}
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-background/10 transition hover:bg-primary"
                >
                  <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d={link.path} />
                  </svg>
                </ChatLink>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h2 className="mb-4 font-semibold">{column.title}</h2>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <ChatLink className="text-background/60 transition hover:text-background">{link}</ChatLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
          <p className="text-sm text-background/50">© 2026 Trust Wallet. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <ChatLink key={link} className="text-sm text-background/50 transition hover:text-background">
                {link}
              </ChatLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
