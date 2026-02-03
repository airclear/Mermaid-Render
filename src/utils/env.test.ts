import { describe, it, expect, vi } from 'vitest'
import { isChromeExtension } from './env'

describe('env utils', () => {
  it('detects chrome extension environment', () => {
    // Mock chrome.runtime.id
    vi.stubGlobal('chrome', { runtime: { id: 'test-id' } })
    expect(isChromeExtension()).toBe(true)
    vi.unstubAllGlobals()
  })

  it('detects web environment', () => {
    vi.stubGlobal('chrome', undefined)
    expect(isChromeExtension()).toBe(false)
    vi.unstubAllGlobals()
  })
})
