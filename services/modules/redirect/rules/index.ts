import type { RedirectRule } from '../types'
import { npmRules } from './npm'

export const redirectRules: RedirectRule[] = [...npmRules]
