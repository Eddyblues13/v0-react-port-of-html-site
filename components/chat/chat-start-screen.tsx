import { CHAT_CONFIG } from '@/lib/helpry/config'

type ChatStartScreenProps = {
  isStarting: boolean
  error: string | null
  onStart: () => void
}

export function ChatStartScreen({ isStarting, error, onStart }: ChatStartScreenProps) {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="px-6 text-center">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/15">
            <img src={CHAT_CONFIG.logoUrl} alt="" className="h-12 w-12 rounded-full object-contain" />
          </div>
        </div>
        <h3 className="mb-2 text-lg font-bold text-foreground">Welcome to Trust Wallet Support</h3>
        <p className="mb-6 text-sm text-muted-foreground">Start a conversation with our support team</p>
        <button
          type="button"
          onClick={onStart}
          disabled={isStarting}
          className="rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:bg-trust-dark disabled:opacity-70 disabled:hover:scale-100"
        >
          {isStarting ? 'Starting...' : 'Start Chat'}
        </button>
        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
