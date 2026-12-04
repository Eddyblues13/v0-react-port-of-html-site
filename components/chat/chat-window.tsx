'use client'

import { useEffect, useRef, useState, type UIEvent } from 'react'
import { StrokeIcon } from '@/components/site/stroke-icon'
import { CHAT_CONFIG } from '@/lib/helpry/config'
import { ICON_PATHS } from '@/lib/site-content'
import { cn } from '@/lib/utils'
import { useChat } from './chat-provider'
import { ChatComposer } from './chat-composer'
import { ChatMessages } from './chat-messages'
import { ChatStartScreen } from './chat-start-screen'
import { useHelpryChat } from './use-helpry-chat'

const NEAR_BOTTOM_THRESHOLD_PX = 50

export function ChatWindow() {
  const { isOpen, closeChat } = useChat()
  const chat = useHelpryChat(isOpen)
  const [draft, setDraft] = useState('')
  const [attachments, setAttachments] = useState<File[]>([])
  const [sendError, setSendError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const isNearBottomRef = useRef(true)

  useEffect(() => {
    const container = scrollRef.current
    if (container && isNearBottomRef.current) {
      container.scrollTop = container.scrollHeight
    }
  }, [chat.messages, chat.status, isOpen])

  function handleScroll(event: UIEvent<HTMLDivElement>) {
    const { scrollTop, clientHeight, scrollHeight } = event.currentTarget
    isNearBottomRef.current = scrollTop + clientHeight >= scrollHeight - NEAR_BOTTOM_THRESHOLD_PX
  }

  async function handleSend() {
    const text = draft.trim()
    if (!text && attachments.length === 0) return

    const files = attachments
    setDraft('')
    setAttachments([])
    setSendError(null)
    isNearBottomRef.current = true

    try {
      await chat.sendMessage(text, files)
    } catch (error) {
      console.error('Error sending message:', error)
      setDraft(text)
      setAttachments(files)
      setSendError(error instanceof Error ? error.message : 'Message could not be sent. Please try again.')
    }
  }

  return (
    <section
      aria-label="Trust Wallet support chat"
      inert={!isOpen}
      className={cn(
        'fixed inset-0 z-50 flex h-full w-full flex-col bg-background transition-transform duration-300 sm:inset-auto sm:right-6 sm:bottom-24 sm:h-[650px] sm:w-[400px] sm:origin-bottom-right sm:rounded-3xl sm:border sm:border-border sm:shadow-[0_20px_60px_rgba(0,0,0,0.3)]',
        isOpen ? 'scale-100' : 'pointer-events-none scale-0',
      )}
    >
      <header className="flex items-center justify-between bg-primary px-6 py-5 text-primary-foreground sm:rounded-t-3xl">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background p-1.5 ring-2 ring-white/20">
            <img
              src={CHAT_CONFIG.logoUrl}
              alt="Trust Wallet Support"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
          <div>
            <h2 className="text-base font-bold">{CHAT_CONFIG.platformName}</h2>
            <p className="flex items-center gap-1.5 text-xs font-medium text-primary-foreground/85">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
              Online now
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={closeChat}
          aria-label="Minimize chat"
          className="flex h-9 w-9 items-center justify-center rounded-full transition-all hover:bg-white/10"
        >
          <StrokeIcon d={ICON_PATHS.chevronDown} className="h-5 w-5" />
        </button>
      </header>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="chat-scrollbar flex-1 space-y-4 overflow-y-auto bg-muted p-5"
      >
        {chat.status === 'registered' && (
          <ChatMessages messages={chat.messages} onQuickReply={setDraft} />
        )}
        {chat.status === 'anonymous' && (
          <ChatStartScreen isStarting={chat.isStarting} error={chat.startError} onStart={chat.startChat} />
        )}
      </div>

      {chat.status === 'registered' && (
        <ChatComposer
          draft={draft}
          onDraftChange={setDraft}
          attachments={attachments}
          onAttachmentsChange={setAttachments}
          onSend={handleSend}
          onTyping={chat.notifyTyping}
          sendError={sendError}
        />
      )}
    </section>
  )
}
