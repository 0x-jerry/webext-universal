import { registerBackgroundServices } from '@/services'
import { startRedirectWatcher } from '@/services/modules/redirect'
import { registerMyToolsContextMenu } from '@/services/modules/mytools'

export default defineBackground(() => {
  registerBackgroundServices()
  startRedirectWatcher()
  registerMyToolsContextMenu()
})
