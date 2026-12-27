import { describe, expect, test } from 'bun:test'
import { buildAddVocabMessage } from './index'

describe('buildAddVocabMessage', () => {
  test('builds the add vocab message', () => {
    expect(buildAddVocabMessage('hello')).toEqual({
      tool: 'vocab',
      data: { action: 'add', word: 'hello' },
    })
  })

  test('passes the selected text through verbatim', () => {
    expect(buildAddVocabMessage('  a&b=c 中文  ')).toEqual({
      tool: 'vocab',
      data: { action: 'add', word: '  a&b=c 中文  ' },
    })
  })
})
