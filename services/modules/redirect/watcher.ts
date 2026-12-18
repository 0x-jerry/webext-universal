import { resolveRedirect } from './resolve'
import { redirectRules } from './rules'

interface PendingRedirect {
  target: string
  expiresAt: number
}

interface LastRedirect {
  source: string
  at: number
}

const REDIRECT_TTL = 10_000
const SOURCE_COOLDOWN = 5_000

export function startRedirectWatcher() {
  const pendingByTab = new Map<number, PendingRedirect>()
  const lastRedirectByTab = new Map<number, LastRedirect>()

  browser.tabs.onUpdated.addListener((tabId, changeInfo) => {
    const url = changeInfo.url
    if (!url) {
      return
    }

    const now = Date.now()
    const pending = pendingByTab.get(tabId)

    if (pending) {
      pendingByTab.delete(tabId)

      if (now <= pending.expiresAt && url === pending.target) {
        return
      }
    }

    const last = lastRedirectByTab.get(tabId)
    if (last) {
      if (now - last.at > SOURCE_COOLDOWN || url !== last.source) {
        lastRedirectByTab.delete(tabId)
      } else {
        return
      }
    }

    const resolved = resolveRedirect(url, redirectRules)
    if (!resolved) {
      return
    }

    const source = new URL(url).href
    pendingByTab.set(tabId, {
      target: resolved.target,
      expiresAt: now + REDIRECT_TTL,
    })
    lastRedirectByTab.set(tabId, {
      source,
      at: now,
    })

    void browser.tabs.update(tabId, { url: resolved.target }).catch((error) => {
      pendingByTab.delete(tabId)
      lastRedirectByTab.delete(tabId)
      console.warn(`[redirect] failed to redirect tab ${tabId}`, error)
    })
  })

  browser.tabs.onRemoved.addListener((tabId) => {
    pendingByTab.delete(tabId)
    lastRedirectByTab.delete(tabId)
  })
}
