'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import useSWR, { useSWRConfig } from 'swr'
import {
  broadcastTyping,
  clearCacheLock,
  fetchMessages,
  postChatMessage,
  readCacheLock,
  registerClient,
  verifyCacheLock,
  writeCacheLock,
  type ChatMessage,
  type VerifiedSession,
} from '@/lib/helpry/api'
import { getEcho } from '@/lib/helpry/echo'
import { MESSAGE_POLL_INTERVAL_MS, TYPING_BROADCAST_INTERVAL_MS } from '@/lib/helpry/config'
import { playNotificationSound } from '@/lib/helpry/sound'

export type ChatStatus = 'loading' | 'anonymous' | 'registered'

const NO_MESSAGES: ChatMessage[] = []
const sessionKey = (cacheLock: string) => ['helpry-session', cacheLock] as const
const messagesKey = (cacheLock: string) => ['helpry-messages', cacheLock] as const

export function useHelpryChat(isOpen: boolean) {
  const { mutate: globalMutate } = useSWRConfig()
  const [cacheLock, setCacheLock] = useState<string | null | undefined>(undefined)
  const [isStarting, setIsStarting] = useState(false)
  const [startError, setStartError] = useState<string | null>(null)
  const typingTimeoutRef = useRef<number | null>(null)

  useEffect(() => {
    setCacheLock(readCacheLock())
  }, [])

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current !== null) window.clearTimeout(typingTimeoutRef.current)
    }
  }, [])

  const { data: session, error: sessionError, isLoading: isSessionLoading } = useSWR(
    cacheLock ? sessionKey(cacheLock) : null,
    ([, lock]) => verifyCacheLock(lock),
    { revalidateOnFocus: false, shouldRetryOnError: false },
  )

  const status: ChatStatus =
    cacheLock === undefined || isSessionLoading
      ? 'loading'
      : cacheLock && session?.valid && !sessionError
        ? 'registered'
        : 'anonymous'
  const clientId = status === 'registered' ? (session?.client?.id ?? null) : null

  const activeMessagesKey = isOpen && status === 'registered' && cacheLock ? messagesKey(cacheLock) : null
  const { data: messages = NO_MESSAGES, mutate: mutateMessages } = useSWR(
    activeMessagesKey,
    ([, lock]) => fetchMessages(lock),
    { refreshInterval: MESSAGE_POLL_INTERVAL_MS, revalidateOnFocus: false },
  )

  useEffect(() => {
    const echo = getEcho()
    if (!echo || !clientId || !cacheLock) return

    const channelName = `client.${clientId}`
    const lock = cacheLock
    echo
      .channel(channelName)
      .listen('.message.sent', (event: { sender_type: string }) => {
        if (event.sender_type !== 'admin') return
        void globalMutate(messagesKey(lock))
        playNotificationSound()
      })
      .listen('.message.updated', () => {
        void globalMutate(messagesKey(lock))
      })

    return () => {
      echo.leave(channelName)
    }
  }, [clientId, cacheLock, globalMutate])

  const startChat = useCallback(async () => {
    setIsStarting(true)
    setStartError(null)
    try {
      const client = await registerClient()
      const verified: VerifiedSession = { valid: true, client: { id: client.id } }
      await globalMutate(sessionKey(client.cache_lock), verified, { revalidate: false })
      writeCacheLock(client.cache_lock)
      setCacheLock(client.cache_lock)
    } catch (error) {
      console.error('Error registering client:', error)
      clearCacheLock()
      setCacheLock(null)
      setStartError('Failed to start chat. Please try again.')
    } finally {
      setIsStarting(false)
    }
  }, [globalMutate])

  const sendMessage = useCallback(
    async (text: string, files: File[]) => {
      if (!cacheLock) throw new Error('Session not initialized. Please refresh the page.')

      const previewUrls = files.map((file) => URL.createObjectURL(file))
      const pendingMessage: ChatMessage = {
        id: -Date.now(),
        sender_type: 'client',
        message: text || null,
        image_urls: previewUrls,
        created_at: new Date().toISOString(),
      }
      try {
        await mutateMessages((current = NO_MESSAGES) => [...current, pendingMessage], { revalidate: false })
        await postChatMessage(cacheLock, text, files)
      } finally {
        await mutateMessages()
        previewUrls.forEach((url) => URL.revokeObjectURL(url))
      }
    },
    [cacheLock, mutateMessages],
  )

  const notifyTyping = useCallback(() => {
    if (!clientId || typingTimeoutRef.current !== null) return
    broadcastTyping(clientId).catch(() => undefined)
    typingTimeoutRef.current = window.setTimeout(() => {
      typingTimeoutRef.current = null
    }, TYPING_BROADCAST_INTERVAL_MS)
  }, [clientId])

  return { status, messages, startChat, isStarting, startError, sendMessage, notifyTyping }
}
