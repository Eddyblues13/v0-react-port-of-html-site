import { permanentRedirect } from 'next/navigation'
import { SITE_PATH } from '@/lib/site-config'

export default function RootPage() {
  permanentRedirect(SITE_PATH)
}
