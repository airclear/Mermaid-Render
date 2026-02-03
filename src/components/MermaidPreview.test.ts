import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import MermaidPreview from './MermaidPreview.vue'

// Mock beautiful-mermaid since it requires a real DOM with SVG support
vi.mock('beautiful-mermaid', () => ({
  renderMermaid: vi.fn(() => Promise.resolve('<svg>Mock Diagram</svg>'))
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
})
