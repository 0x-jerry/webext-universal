import { registerBackgroundServices } from '@/services'
import { startRedirectWatcher } from '@/services/modules/redirect'

export default defineBackground(() => {
  registerBackgroundServices()
  startRedirectWatcher()
})
