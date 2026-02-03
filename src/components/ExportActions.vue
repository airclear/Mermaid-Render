<script setup lang="ts">
import { Button, Space } from 'ant-design-vue';
import { Download } from 'lucide-vue-next';

const AButton = Button;
const ASpace = Space;

defineEmits<{
  (e: 'export', type: 'svg' | 'png'): void
}>();
</script>

<template>
  <a-space :size="12">
    <a-button class="export-svg" @click="$emit('export', 'svg')">
      <template #icon>
        <Download :size="16" style="vertical-align: -0.125em; margin-right: 4px;" />
      </template>
      Export SVG
    </a-button>
    <a-button class="export-png" @click="$emit('export', 'png')">
      <template #icon>
        <Download :size="16" style="vertical-align: -0.125em; margin-right: 4px;" />
      </template>
      Export PNG
    </a-button>
  </a-space>
</template>

<style scoped>
.ant-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
}
</style>