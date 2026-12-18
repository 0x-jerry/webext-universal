export interface RedirectRule {
  name: string
  enabled?: boolean
  match: (url: URL) => boolean
  buildTarget: (url: URL) => string | null
}

export interface ResolvedRedirect {
  ruleName: string
  target: string
}
