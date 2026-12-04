import Echo from 'laravel-echo'
import Pusher from 'pusher-js'
import { REVERB_CONFIG } from './config'

declare global {
  interface Window {
    Pusher?: typeof Pusher
  }
}

function createEcho() {
  return new Echo({
    broadcaster: 'reverb',
    key: REVERB_CONFIG.key,
    wsHost: REVERB_CONFIG.host,
    wsPort: REVERB_CONFIG.port,
    wssPort: REVERB_CONFIG.port,
    forceTLS: REVERB_CONFIG.scheme === 'https',
    enabledTransports: ['ws', 'wss'],
  })
}

type EchoClient = ReturnType<typeof createEcho>

let echoClient: EchoClient | null = null

export function getEcho(): EchoClient | null {
  if (echoClient || typeof window === 'undefined') return echoClient

  try {
    window.Pusher = Pusher
    echoClient = createEcho()
  } catch (error) {
    console.error('Failed to initialize Echo:', error)
  }
  return echoClient
}
