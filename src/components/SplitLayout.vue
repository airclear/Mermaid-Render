<script setup lang="ts">
import { ref } from 'vue'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-vue-next'

const isCollapsed = ref(false)

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}
</script>

<template>
  <div class="split-container">
    <div class="editor-pane" :class="{ collapsed: isCollapsed }">
      <slot name="editor" v-if="!isCollapsed"></slot>
    </div>
    <div class="toggle-button" @click="toggleCollapse">
      <PanelLeftOpen v-if="isCollapsed" />
      <PanelLeftClose v-else />
    </div>
    <div class="preview-pane" :class="{ expanded: isCollapsed }">
      <slot name="preview"></slot>
    </div>
  </div>
</template>

<style scoped>
.split-container {
  display: flex;
  height: 100%;
  width: 100%;
  position: relative;
}

.editor-pane {
  flex: 1;
  overflow: hidden; /* Hide overflow when collapsing */
  height: 100%;
  border-right: 1px solid #e8e8e8;
  transition: all 0.3s ease;
  min-width: 0;
}

.editor-pane.collapsed {
  flex: 0 0 0; /* Collapse width to 0 */
  border-right: none;
}

.preview-pane {
  flex: 1;
  overflow: auto;
  height: 100%;
  transition: all 0.3s ease;
}

.toggle-button {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
  background: white;
  border: 1px solid #e8e8e8;
  border-radius: 50%;
  padding: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: left 0.3s ease;
}

/* Adjust toggle button position when collapsed */
.editor-pane.collapsed + .toggle-button {
  left: 0;
  transform: translate(0, -50%);
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
}
</style>