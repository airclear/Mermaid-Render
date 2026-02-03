<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { renderMermaid, THEMES } from 'beautiful-mermaid'

const props = defineProps<{
  code: string,
  theme?: string
}>()

const container = ref<HTMLElement | null>(null)

const emit = defineEmits<{
  (e: 'rendered', svg: string): void
}>()

const renderDiagram = async () => {
  if (container.value) {
    try {
      const themeOptions = props.theme && THEMES[props.theme] ? THEMES[props.theme] : {}
      const svg = await renderMermaid(props.code, themeOptions)
      container.value.innerHTML = svg
      emit('rendered', svg)
    } catch (e) {
      console.error('Mermaid render error:', e)
      if (container.value) {
        container.value.innerHTML = `<div class="error">Error rendering diagram: ${e}</div>`
      }
    }
  }
}

onMounted(() => {
  renderDiagram()
})

watch(() => [props.code, props.theme], () => {
  renderDiagram()
})
</script>

<template>
  <div ref="container" class="mermaid-preview"></div>
</template>

<style scoped>
.mermaid-preview {
  padding: 24px;
  width: 100%;
  height: 100%;
  overflow: auto;
  display: flex;
  justify-content: center;
}
:deep(svg) {
    max-width: 100%;
    height: auto;
}
</style>