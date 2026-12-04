import {
  CHAT_API_BASE_PATH,
  CHAT_CONFIG,
  LEGACY_SESSION_LOCK_KEY,
  SESSION_LOCK_KEY,
} from './config'

export type ChatMessage = {
  id: number
  sender_type: 'client' | 'admin'
  message: string | null
  image_urls?: string[]
  image_url?: string | null
  created_at: string
}

export type VerifiedSession = { valid: boolean; client?: { id: number } }

export type RegisteredClient = { id: number; cache_lock: string }

export function readCacheLock(): string | null {
  const current = window.localStorage.getItem(SESSION_LOCK_KEY)
  if (current) return current

  const legacy = window.localStorage.getItem(LEGACY_SESSION_LOCK_KEY)
  if (!legacy) return null

  window.localStorage.setItem(SESSION_LOCK_KEY, legacy)
  window.localStorage.removeItem(LEGACY_SESSION_LOCK_KEY)
  return legacy
}

export function writeCacheLock(cacheLock: string) {
  window.localStorage.setItem(SESSION_LOCK_KEY, cacheLock)
}

export function clearCacheLock() {
  window.localStorage.removeItem(SESSION_LOCK_KEY)
}

async function postJson<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${CHAT_API_BASE_PATH}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!response.ok) {
    throw new Error(`${path} failed with status ${response.status}`)
  }
  return (await response.json()) as T
}

export function verifyCacheLock(cacheLock: string) {
  return postJson<VerifiedSession>('/verify-cache-lock', { cache_lock: cacheLock })
}

async function fetchCountryName(): Promise<string> {
  try {
    const response = await fetch('https://ipapi.co/json/')
    const data = (await response.json()) as { country_name?: string }
    return data.country_name || 'Unknown'
  } catch {
    return 'Unknown'
  }
}

export async function registerClient(): Promise<RegisteredClient> {
  const country = await fetchCountryName()
  const data = await postJson<{ success: boolean; client?: RegisteredClient; error?: string }>(
    '/register-client',
    { helpry_id: CHAT_CONFIG.helpryId, country },
  )
  if (!data.success || !data.client) {
    throw new Error(data.error ?? 'Client registration failed')
  }
  return data.client
}

export async function fetchMessages(cacheLock: string): Promise<ChatMessage[]> {
  const data = await postJson<{ success: boolean; messages: ChatMessage[]; error?: string }>(
    '/messages/fetch',
    { cache_lock: cacheLock },
  )
  if (!data.success) {
    throw new Error(data.error ?? 'Messages could not be loaded')
  }
  return data.messages
}

export async function postChatMessage(cacheLock: string, message: string, images: File[]) {
  const formData = new FormData()
  formData.append('cache_lock', cacheLock)
  if (message) formData.append('message', message)
  for (const image of images) formData.append('images[]', image)

  const response = await fetch(`${CHAT_API_BASE_PATH}/messages/send`, {
    method: 'POST',
    body: formData,
  })
  if (response.status === 401) {
    throw new Error('Your session has expired. Please refresh the page.')
  }
  if (!response.ok) {
    throw new Error('Message could not be sent. Please try again.')
  }
  const data = (await response.json()) as { success: boolean; error?: string }
  if (!data.success) {
    throw new Error(data.error ?? 'Message could not be sent. Please try again.')
  }
}

export function broadcastTyping(clientId: number) {
  return postJson<unknown>('/typing/broadcast', {
    helpry_id: CHAT_CONFIG.helpryId,
    client_id: clientId,
  })
}
