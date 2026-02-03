import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import App from './App.vue'
import SplitLayout from './components/SplitLayout.vue'
import CodeEditor from './components/CodeEditor.vue'
import MermaidPreview from './components/MermaidPreview.vue'

describe('App.vue', () => {
  it('renders the full application layout', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [Antd],
        stubs: {
          CodeEditor: true,
          MermaidPreview: true,
          ExportActions: true,
          'a-layout-sider': true,
          'a-list': true,
          'a-list-item': true,
          'a-typography-text': true
        }
      }
    })
    
    expect(wrapper.findComponent(SplitLayout).exists()).toBe(true)
    expect(wrapper.findComponent(CodeEditor).exists()).toBe(true)
    expect(wrapper.findComponent(MermaidPreview).exists()).toBe(true)
  })
})
