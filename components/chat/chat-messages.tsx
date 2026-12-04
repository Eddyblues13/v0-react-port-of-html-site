'use client'

import { useState } from 'react'
import type { ChatMessage } from '@/lib/helpry/api'
import { CHAT_CONFIG } from '@/lib/helpry/config'
import { cn } from '@/lib/utils'
import { ImageLightbox } from './image-lightbox'

const QUICK_REPLIES = ['Wallet issue', 'Transaction', 'DeFi/dApps', 'Other'] as const

type ChatMessagesProps = {
  messages: ChatMessage[]
  onQuickReply: (label: string) => void
}

export function ChatMessages({ messages, onQuickReply }: ChatMessagesProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  return (
    <>
      <WelcomeMessage />
      <div className="flex flex-wrap gap-2">
        {QUICK_REPLIES.map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => onQuickReply(label)}
            className="quick-reply-btn rounded-full border-[1.5px] border-border bg-background px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm transition-all hover:border-primary hover:text-primary hover:shadow-md"
          >
            {label}
          </button>
        ))}
      </div>
      {messages.map((message, index) => (
        <ChatBubble
          key={message.id}
          message={message}
          showLabel={messages[index - 1]?.sender_type !== message.sender_type}
          onImageOpen={setLightboxSrc}
        />
      ))}
      {lightboxSrc && <ImageLightbox src={lightboxSrc} onClose={() => setLightboxSrc(null)} />}
    </>
  )
}

function WelcomeMessage() {
  return (
    <div className="message-enter flex flex-col items-start">
      <div className="mb-1.5 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-background">
          <img src={CHAT_CONFIG.logoUrl} alt="" className="h-full w-full rounded-full object-contain" />
        </div>
        <p className="text-xs font-bold text-primary">{CHAT_CONFIG.platformName}</p>
      </div>
      <div className="max-w-[85%] rounded-2xl rounded-tl-md border border-border bg-background px-4 py-3 shadow-sm">
        <p className="text-sm leading-relaxed text-foreground">
          Hello! 👋 Welcome to Trust Wallet Support. How can we help you today?
        </p>
      </div>
    </div>
  )
}

function ChatBubble({
  message,
  showLabel,
  onImageOpen,
}: {
  message: ChatMessage
  showLabel: boolean
  onImageOpen: (src: string) => void
}) {
  const imageUrls = message.image_urls ?? (message.image_url ? [message.image_url] : [])
  const images = imageUrls.length > 0 && <AttachedImages urls={imageUrls} onOpen={onImageOpen} />

  if (message.sender_type === 'client') {
    return (
      <div className="message-enter flex justify-end">
        <div className="max-w-[85%]">
          {images && <div className="mb-2 flex justify-end">{images}</div>}
          {message.message && (
            <div className="rounded-2xl rounded-tr-md bg-primary px-4 py-3 text-primary-foreground shadow-md">
              <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">{message.message}</p>
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="message-enter flex flex-col items-start">
      {showLabel && (
        <div className="mb-1.5 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-background">
            <img src={CHAT_CONFIG.logoUrl} alt="" className="h-full w-full rounded-full object-contain" />
          </div>
          <p className="text-xs font-bold text-primary">{CHAT_CONFIG.platformName}</p>
        </div>
      )}
      {images}
      {message.message && (
        <div
          className={cn(
            'max-w-[85%] rounded-2xl rounded-tl-md border border-border bg-background px-4 py-3 shadow-sm',
          )}
        >
          <p className="text-sm leading-relaxed break-words whitespace-pre-wrap text-foreground">
            {message.message}
          </p>
        </div>
      )}
    </div>
  )
}

function AttachedImages({ urls, onOpen }: { urls: string[]; onOpen: (src: string) => void }) {
  return (
    <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
      {urls.map((url) => (
        <button
          key={url}
          type="button"
          onClick={() => onOpen(url)}
          aria-label="Open attached image"
          className="image-preview-hover shrink-0 overflow-hidden rounded-xl shadow-md transition-all hover:opacity-90"
        >
          <img src={url} alt="Attached image" className="h-16 w-16 object-cover sm:h-20 sm:w-20" />
        </button>
      ))}
    </div>
  )
}
