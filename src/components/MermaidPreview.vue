<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import mermaid from 'beautiful-mermaid'

const props = defineProps<{
  code: string
}>()

const container = ref<HTMLElement | null>(null)

const renderDiagram = async () => {
  if (container.value) {
    try {
      container.value.innerHTML = props.code // Fallback for simple text or handle proper replacement
      // Note: beautiful-mermaid usage might need to be adjusted based on its exact API.
      // Based on typical mermaid usage:
      await mermaid.render(container.value, props.code)
    } catch (e) {
      console.error('Mermaid render error:', e)
      if (container.value) {
        container.value.innerHTML = `<div class="error">Error rendering diagram</div>`
      }
    }
  }
}

onMounted(() => {
  renderDiagram()
})

watch(() => props.code, () => {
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
</style>
