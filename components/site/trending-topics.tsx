import { ChatLink } from '@/components/chat/chat-link'
import { ICON_PATHS, TOPICS } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { StrokeIcon } from './stroke-icon'

export function TrendingTopics() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="mb-2 text-3xl font-bold text-foreground">Trending Topics</h2>
            <p className="text-muted-foreground">Most searched questions this week</p>
          </div>
          <ChatLink className="hidden items-center gap-2 font-semibold text-primary transition-all hover:gap-3 sm:flex">
            View all
            <StrokeIcon d={ICON_PATHS.arrowRight} className="h-4 w-4" />
          </ChatLink>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <ChatLink
              key={topic.title}
              className="topic-card rounded-2xl border border-border bg-background p-6 shadow-sm"
            >
              <div
                className={cn(
                  'mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br',
                  topic.tile,
                )}
              >
                <img src={topic.image} alt={topic.alt} className="h-10 w-10 object-contain" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{topic.title}</h3>
              <p className="text-sm text-muted-foreground">{topic.description}</p>
            </ChatLink>
          ))}
        </div>
      </div>
    </section>
  )
}
