import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ExportActions from './ExportActions.vue'

describe('ExportActions.vue', () => {
  it('renders export buttons', () => {
    const wrapper = mount(ExportActions)
    expect(wrapper.find('.export-svg').exists()).toBe(true)
    expect(wrapper.find('.export-png').exists()).toBe(true)
  })

  it('emits export event when clicked', async () => {
    const wrapper = mount(ExportActions)
    await wrapper.find('.export-svg').trigger('click')
    expect(wrapper.emitted('export')).toBeTruthy()
    expect(wrapper.emitted('export')![0]).toEqual(['svg'])
    
    await wrapper.find('.export-png').trigger('click')
    expect(wrapper.emitted('export')![1]).toEqual(['png'])
  })
})
