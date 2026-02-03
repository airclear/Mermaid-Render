import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import SplitLayout from './SplitLayout.vue'

describe('SplitLayout.vue', () => {
  it('renders two main slots', () => {
    const wrapper = mount(SplitLayout, {
      slots: {
        editor: '<div class="editor-content">Editor</div>',
        preview: '<div class="preview-content">Preview</div>'
      }
    })

    expect(wrapper.find('.editor-content').exists()).toBe(true)
    expect(wrapper.find('.preview-content').exists()).toBe(true)
  })

  it('has split pane classes', () => {
    const wrapper = mount(SplitLayout)
    expect(wrapper.find('.split-container').exists()).toBe(true)
    expect(wrapper.find('.editor-pane').exists()).toBe(true)
    expect(wrapper.find('.preview-pane').exists()).toBe(true)
  })

  it('collapses the editor pane', async () => {
    const wrapper = mount(SplitLayout)
    const toggleButton = wrapper.find('.toggle-button')
    
    expect(toggleButton.exists()).toBe(true)
    
    await toggleButton.trigger('click')
    
    expect(wrapper.find('.editor-pane').classes()).toContain('collapsed')
  })
})
