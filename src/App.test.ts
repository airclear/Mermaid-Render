import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import App from './App.vue'

describe('App.vue', () => {
  it('renders Ant Design layout', () => {
    const wrapper = mount(App, {
      global: {
        plugins: [Antd]
      }
    })
    expect(wrapper.find('.ant-layout').exists()).toBe(true)
    expect(wrapper.find('.ant-layout-header').exists()).toBe(true)
    expect(wrapper.find('.ant-layout-content').exists()).toBe(true)
  })
})
