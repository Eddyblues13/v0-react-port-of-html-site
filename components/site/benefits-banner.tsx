import { ICON_PATHS } from '@/lib/site-content'
import { StrokeIcon } from './stroke-icon'

const BENEFITS = [
  {
    title: 'Express lane',
    description: 'Priority assistance',
    icon: ICON_PATHS.bolt,
    tile: 'bg-blue-100',
    iconClass: 'text-trust',
  },
  {
    title: 'AI Tools',
    description: 'Smart diagnostics',
    icon: ICON_PATHS.lightbulb,
    tile: 'bg-purple-100',
    iconClass: 'text-trust-purple',
  },
  {
    title: 'More benefits',
    description: 'Coming soon',
    icon: ICON_PATHS.network,
    tile: 'bg-green-100',
    iconClass: 'text-trust-accent',
  },
] as const

export function BenefitsBanner() {
  return (
    <section className="bg-background py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-border bg-linear-to-r from-muted to-blue-50 p-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-trust/10">
                <StrokeIcon d={ICON_PATHS.coin} className="h-6 w-6 text-trust" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">Exclusive to TWT holders</span>
                  <span className="rounded-full bg-trust/10 px-2 py-0.5 text-xs font-semibold text-trust">
                    Min 50 TWT
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">Premium support and exclusive services</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-8">
              {BENEFITS.map((benefit) => (
                <div key={benefit.title} className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-full ${benefit.tile}`}>
                    <StrokeIcon d={benefit.icon} className={`h-5 w-5 ${benefit.iconClass}`} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{benefit.title}</p>
                    <p className="text-xs text-muted-foreground">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
