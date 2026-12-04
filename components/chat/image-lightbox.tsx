'use client'

import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { StrokeIcon } from '@/components/site/stroke-icon'
import { ICON_PATHS } from '@/lib/site-content'

type ImageLightboxProps = {
  src: string
  onClose: () => void
}

export function ImageLightbox({ src, onClose }: ImageLightboxProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md"
    >
      <div className="relative max-h-[90vh] max-w-[90vw]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute -top-4 -right-4 flex h-12 w-12 items-center justify-center rounded-full bg-background text-foreground shadow-xl transition-all hover:scale-110 hover:bg-muted"
        >
          <StrokeIcon d={ICON_PATHS.close} className="h-6 w-6" />
        </button>
        <img
          src={src}
          alt="Full size attachment"
          className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
        />
      </div>
    </div>,
    document.body,
  )
}
