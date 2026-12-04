export const CHAT_CONFIG = {
  platformName: 'Trust Wallet',
  helpryId: 12590,
  helpryCode: 'ltietm-trustwallet-jddcfo-helpry-tzhcl-trustwallet-icoetg',
  logoUrl: '/images/trustwallet.jpeg',
} as const

export const REVERB_CONFIG = {
  key: '3jtv3vxs7ewioigkgiwj',
  host: 'localhost',
  port: 8080,
  scheme: 'http' as 'http' | 'https',
}

export const CHAT_API_BASE_PATH = '/api'

export const SESSION_LOCK_KEY = `cache_lock_helpry_${CHAT_CONFIG.helpryId}`
export const LEGACY_SESSION_LOCK_KEY = `cache_lock_${CHAT_CONFIG.helpryCode}`

export const MESSAGE_POLL_INTERVAL_MS = 3000
export const CHAT_NOTIFICATION_DELAY_MS = 10000
export const TYPING_BROADCAST_INTERVAL_MS = 2000
export const MAX_ATTACHMENTS = 3
export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024
export const MAX_TEXTAREA_HEIGHT_PX = 120
