import type { RedirectRule, ResolvedRedirect } from './types'

export function resolveRedirect(
  rawUrl: string,
  rules: RedirectRule[],
): ResolvedRedirect | null {
  let source: URL
  try {
    source = new URL(rawUrl)
  } catch {
    return null
  }

  if (!isHttpUrl(source)) {
    return null
  }

  for (const rule of rules) {
    if (rule.enabled === false) {
      continue
    }

    try {
      if (!rule.match(source)) {
        continue
      }

      const rawTarget = rule.buildTarget(source)
      if (!rawTarget) {
        continue
      }

      const target = new URL(rawTarget, source)
      if (!isHttpUrl(target) || target.href === source.href) {
        continue
      }

      return {
        ruleName: rule.name,
        target: target.href,
      }
    } catch (error) {
      console.warn(`[redirect] rule failed: ${rule.name}`, error)
    }
  }

  return null
}

function isHttpUrl(url: URL) {
  return url.protocol === 'http:' || url.protocol === 'https:'
}
