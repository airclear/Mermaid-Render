import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import MermaidPreview from './MermaidPreview.vue'

// Mock beautiful-mermaid since it requires a real DOM with SVG support
vi.mock('beautiful-mermaid', () => ({
  default: {
    render: vi.fn()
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

  // We'll verify that the component attempts to render
})
