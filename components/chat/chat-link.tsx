'use client'

import type { ComponentProps } from 'react'
import { useChat } from './chat-provider'

type ChatLinkProps = Omit<ComponentProps<'a'>, 'href' | 'onClick'>

export function ChatLink({ children, ...props }: ChatLinkProps) {
  const { openChat } = useChat()

  return (
    <a
      href="#"
      onClick={(event) => {
        event.preventDefault()
        openChat()
      }}
      {...props}
    >
      {children}
    </a>
  )
}
