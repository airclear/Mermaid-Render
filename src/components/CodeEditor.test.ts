import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CodeEditor from './CodeEditor.vue'

describe('CodeEditor.vue', () => {
  it('renders a container for the editor', () => {
    const wrapper = mount(CodeEditor, {
      props: {
        modelValue: 'graph TD; A-->B;'
      }
    })
    expect(wrapper.find('.editor-container').exists()).toBe(true)
  })

  // Note: Testing CodeMirror internals with JSDOM can be tricky.
  // We'll focus on checking if the component renders the container and processes props.
})
