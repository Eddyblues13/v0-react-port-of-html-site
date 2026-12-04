import { ChatLink } from '@/components/chat/chat-link'
import { CATEGORIES, ICON_PATHS } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { StrokeIcon } from './stroke-icon'

type CategoryTone = (typeof CATEGORIES)[number]['tone']

const TONE_CLASSES: Record<CategoryTone, { tile: string; icon: string; title: string }> = {
  trust: {
    tile: 'bg-trust/10 group-hover:bg-trust',
    icon: 'text-trust group-hover:text-background',
    title: 'group-hover:text-trust',
  },
  accent: {
    tile: 'bg-trust-accent/10 group-hover:bg-trust-accent',
    icon: 'text-trust-accent group-hover:text-background',
    title: 'group-hover:text-trust-accent',
  },
  amber: {
    tile: 'bg-amber-500/10 group-hover:bg-amber-500',
    icon: 'text-amber-500 group-hover:text-background',
    title: 'group-hover:text-amber-500',
  },
  purple: {
    tile: 'bg-trust-purple/10 group-hover:bg-trust-purple',
    icon: 'text-trust-purple group-hover:text-background',
    title: 'group-hover:text-trust-purple',
  },
  emerald: {
    tile: 'bg-emerald-500/10 group-hover:bg-emerald-500',
    icon: 'text-emerald-500 group-hover:text-background',
    title: 'group-hover:text-emerald-500',
  },
  pink: {
    tile: 'bg-pink-500/10 group-hover:bg-pink-500',
    icon: 'text-pink-500 group-hover:text-background',
    title: 'group-hover:text-pink-500',
  },
}

export function CategoryGrid() {
  return (
    <section className="bg-muted py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-2 text-3xl font-bold text-foreground">Browse by Category</h2>
          <p className="text-muted-foreground">Find help organized by topic</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const tone = TONE_CLASSES[category.tone]
            return (
              <ChatLink
                key={category.title}
                className="group rounded-2xl border border-border bg-background p-6 shadow-sm transition-all hover:border-trust/20 hover:shadow-xl"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      'flex h-14 w-14 items-center justify-center rounded-xl transition-colors',
                      tone.tile,
                    )}
                  >
                    <StrokeIcon d={category.icon} className={cn('h-7 w-7 transition-colors', tone.icon)} />
                  </div>
                  <div className="flex-1">
                    <h3 className={cn('mb-1 font-semibold text-foreground transition-colors', tone.title)}>
                      {category.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                  <StrokeIcon
                    d={ICON_PATHS.chevronRight}
                    className={cn(
                      'h-5 w-5 text-muted-foreground/50 transition-all group-hover:translate-x-1',
                      tone.title,
                    )}
                  />
                </div>
              </ChatLink>
            )
          })}
        </div>
      </div>
    </section>
  )
}
