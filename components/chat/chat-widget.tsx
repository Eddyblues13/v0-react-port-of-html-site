'use client'

import { useEffect, useState } from 'react'
import { StrokeIcon } from '@/components/site/stroke-icon'
import { CHAT_CONFIG, CHAT_NOTIFICATION_DELAY_MS } from '@/lib/helpry/config'
import { ICON_PATHS } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { useChat } from './chat-provider'
import { ChatWindow } from './chat-window'

export function ChatWidget() {
  const { isOpen, openChat, toggleChat } = useChat()
  const [isNotificationVisible, setIsNotificationVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsNotificationVisible(false)
      return
    }
    const timer = window.setTimeout(() => setIsNotificationVisible(true), CHAT_NOTIFICATION_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [isOpen])

  return (
    <>
      <ChatNotification
        isVisible={isNotificationVisible}
        onOpen={openChat}
        onDismiss={() => setIsNotificationVisible(false)}
      />
      <button
        type="button"
        onClick={toggleChat}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
        className="fixed right-6 bottom-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_8px_24px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105 hover:bg-trust-dark"
      >
        {isOpen ? (
          <StrokeIcon d={ICON_PATHS.close} className="h-7 w-7" />
        ) : (
          <svg aria-hidden="true" className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
            <path d={ICON_PATHS.chatBubbleSolid} />
            <circle cx="9" cy="10" r="1.5" />
            <circle cx="15" cy="10" r="1.5" />
          </svg>
        )}
      </button>
      <ChatWindow />
    </>
  )
}

function ChatNotification({
  isVisible,
  onOpen,
  onDismiss,
}: {
  isVisible: boolean
  onOpen: () => void
  onDismiss: () => void
}) {
  return (
    <div
      inert={!isVisible}
      className={cn(
        'fixed right-6 bottom-[100px] z-50 transition-all duration-300',
        isVisible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0',
      )}
    >
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full max-w-[320px] rounded-2xl bg-primary text-left shadow-2xl transition-all hover:-translate-y-1 hover:scale-[1.02] hover:bg-trust-dark"
      >
        <span className="flex items-start gap-3 p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/20 ring-2 ring-white/30 backdrop-blur-sm">
            <img src={CHAT_CONFIG.logoUrl} alt="" className="h-full w-full rounded-full object-contain p-1" />
          </span>
          <span className="min-w-0 flex-1 pt-0.5">
            <span className="mb-1 flex items-center gap-2">
              <span className="text-sm font-semibold text-primary-foreground">{CHAT_CONFIG.platformName}</span>
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-green-300" />
            </span>
            <span className="block text-sm leading-relaxed text-primary-foreground/95">Chat with us!</span>
          </span>
        </span>
        <span
          aria-hidden="true"
          className="absolute -bottom-2 right-8 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-primary"
        />
      </button>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss chat notification"
        className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-background shadow-lg transition-all hover:scale-110 hover:bg-foreground/85"
      >
        <StrokeIcon d={ICON_PATHS.close} className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
