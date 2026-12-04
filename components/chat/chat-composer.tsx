'use client'

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type KeyboardEvent,
} from 'react'
import { StrokeIcon } from '@/components/site/stroke-icon'
import { MAX_ATTACHMENTS, MAX_ATTACHMENT_BYTES, MAX_TEXTAREA_HEIGHT_PX } from '@/lib/helpry/config'
import { ICON_PATHS } from '@/lib/site-content'

type ChatComposerProps = {
  draft: string
  onDraftChange: (value: string) => void
  attachments: File[]
  onAttachmentsChange: (files: File[]) => void
  onSend: () => void
  onTyping: () => void
  sendError: string | null
}

export function ChatComposer({
  draft,
  onDraftChange,
  attachments,
  onAttachmentsChange,
  onSend,
  onTyping,
  sendError,
}: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [attachmentError, setAttachmentError] = useState<string | null>(null)

  const previews = useMemo(
    () => attachments.map((file) => ({ file, url: URL.createObjectURL(file) })),
    [attachments],
  )
  useEffect(() => {
    return () => {
      previews.forEach(({ url }) => URL.revokeObjectURL(url))
    }
  }, [previews])

  useLayoutEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = 'auto'
    const fitsHeight = textarea.scrollHeight <= MAX_TEXTAREA_HEIGHT_PX
    textarea.style.height = `${Math.min(textarea.scrollHeight, MAX_TEXTAREA_HEIGHT_PX)}px`
    textarea.style.overflowY = fitsHeight ? 'hidden' : 'auto'
  }, [draft])

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? [])
    event.target.value = ''

    if (attachments.length + selected.length > MAX_ATTACHMENTS) {
      setAttachmentError(`You can only attach up to ${MAX_ATTACHMENTS} images`)
      return
    }
    const oversized = selected.find((file) => file.size > MAX_ATTACHMENT_BYTES)
    if (oversized) {
      setAttachmentError(`Image "${oversized.name}" exceeds 10MB limit`)
      return
    }

    setAttachmentError(null)
    onAttachmentsChange([...attachments, ...selected])
  }

  function removeAttachment(index: number) {
    setAttachmentError(null)
    onAttachmentsChange(attachments.filter((_, itemIndex) => itemIndex !== index))
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    const isComposing = event.nativeEvent.isComposing || event.keyCode === 229
    if (event.key !== 'Enter' || event.shiftKey || isComposing) return
    event.preventDefault()
    onSend()
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSend()
  }

  return (
    <div className="border-t border-border bg-background px-4 pt-4 pb-3 sm:rounded-b-3xl">
      {previews.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {previews.map(({ file, url }, index) => (
            <div key={url} className="relative">
              <img
                src={url}
                alt={`Attachment preview: ${file.name}`}
                className="h-16 w-16 rounded-xl border-2 border-border object-cover shadow-md"
              />
              <button
                type="button"
                onClick={() => removeAttachment(index)}
                aria-label={`Remove ${file.name}`}
                className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-white shadow-lg transition-all hover:scale-110"
              >
                <StrokeIcon d={ICON_PATHS.close} className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          tabIndex={-1}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Attach images"
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-primary transition-all hover:scale-105 hover:bg-primary/10"
        >
          <StrokeIcon d={ICON_PATHS.paperclip} className="h-5 w-5" />
          {attachments.length > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-lg">
              {attachments.length}
            </span>
          )}
        </button>

        <div className="relative flex-1">
          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(event) => {
              onDraftChange(event.target.value)
              onTyping()
            }}
            onKeyDown={handleKeyDown}
            rows={1}
            placeholder="Type your message..."
            aria-label="Message to Trust Wallet support"
            className="max-h-[120px] w-full resize-none rounded-xl bg-muted py-3 pr-12 pl-4 text-base leading-5 text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="absolute top-1/2 right-2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-primary transition-all hover:scale-105 hover:bg-primary/10"
          >
            <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d={ICON_PATHS.send} />
            </svg>
          </button>
        </div>
      </form>

      {(attachmentError || sendError) && (
        <p role="alert" className="mt-2 text-xs text-destructive">
          {attachmentError ?? sendError}
        </p>
      )}
      <p className="mt-3 text-center text-[10px] font-medium text-muted-foreground">Powered by Helpry</p>
    </div>
  )
}
