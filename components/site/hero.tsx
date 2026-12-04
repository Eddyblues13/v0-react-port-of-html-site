import { ICON_PATHS } from '@/lib/site-content'
import { StrokeIcon } from './stroke-icon'

const STATS = [
  { value: '10M+', label: 'Users Helped' },
  { value: '<2min', label: 'Avg Response' },
  { value: '98%', label: 'Satisfaction' },
] as const

export function Hero() {
  return (
    <section className="hero-gradient relative flex min-h-[85vh] items-center overflow-hidden pt-20 text-primary-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="float-drift absolute top-1/4 left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="float-drift absolute right-10 bottom-1/4 h-96 w-96 rounded-full bg-trust-accent/20 blur-3xl [animation-delay:-3s]" />
        <div className="float-drift absolute top-1/2 left-1/2 h-64 w-64 rounded-full bg-trust-purple/20 blur-3xl [animation-delay:-1.5s]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-trust-accent" />
              <span className="text-sm font-medium">24/7 Support Available</span>
            </div>
            <h1 className="mb-6 text-5xl leading-tight font-extrabold sm:text-6xl lg:text-7xl">
              How can we
              <br />
              <span className="bg-linear-to-r from-white via-trust-accent to-white bg-clip-text text-transparent">
                help you?
              </span>
            </h1>
            <p className="mb-10 max-w-lg text-xl text-primary-foreground/80">
              Get instant answers to your questions or connect with our expert support team for personalized
              assistance.
            </p>

            <div className="relative max-w-xl">
              <div aria-hidden="true" className="absolute inset-0 rounded-2xl bg-white/20 blur-xl" />
              <div className="relative flex items-center">
                <input
                  type="search"
                  aria-label="Search help articles and FAQs"
                  placeholder="Search for help articles, FAQs..."
                  className="w-full rounded-2xl border-0 bg-background/95 py-5 pr-32 pl-6 text-base text-foreground shadow-2xl backdrop-blur-sm transition placeholder:text-muted-foreground focus:ring-4 focus:ring-primary/30 focus:outline-none"
                />
                <button
                  type="button"
                  className="absolute right-2 flex items-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-trust-dark hover:shadow-lg"
                >
                  <StrokeIcon d={ICON_PATHS.search} className="h-5 w-5" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm text-primary-foreground/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden justify-center lg:flex">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-linear-to-br from-trust-accent/30 to-trust-purple/30 blur-3xl"
              />
              <img
                src="/images/trustwallet-hero.svg"
                alt="Trust Wallet support illustration"
                className="float-drift relative h-auto w-96"
              />
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="scroll-bounce absolute bottom-8 left-1/2 -translate-x-1/2">
        <StrokeIcon d={ICON_PATHS.arrowDown} className="h-6 w-6 text-primary-foreground/60" />
      </div>
    </section>
  )
}
