import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import MermaidPreview from './MermaidPreview.vue'

// Mock beautiful-mermaid since it requires a real DOM with SVG support
vi.mock('beautiful-mermaid', () => ({
  renderMermaid: vi.fn(() => Promise.resolve('<svg>Mock Diagram</svg>')),
  THEMES: {
    'tokyo-night': { bg: '#1a1b26', fg: '#a9b1d6' }
  }
}))

describe('MermaidPreview.vue', () => {
  it('renders a container', () => {
    const wrapper = mount(MermaidPreview, {
      props: {
        code: 'graph TD; A-->B;'
      }
    })
    expect(wrapper.find('.mermaid-preview').exists()).toBe(true)
  })

  it('passes theme colors to renderMermaid', async () => {
    const { renderMermaid, THEMES } = await import('beautiful-mermaid')
    mount(MermaidPreview, {
      props: {
        code: 'graph TD; A-->B;',
        theme: 'tokyo-night'
      }
    })
    expect(renderMermaid).toHaveBeenCalledWith('graph TD; A-->B;', expect.objectContaining(THEMES['tokyo-night']))
  })
})
