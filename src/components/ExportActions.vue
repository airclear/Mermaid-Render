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
  <a-space>
    <a-button class="export-svg" @click="$emit('export', 'svg')">
      <template #icon><Download /></template>
      Export SVG
    </a-button>
    <a-button class="export-png" @click="$emit('export', 'png')">
      <template #icon><Download /></template>
      Export PNG
    </a-button>
  </a-space>
</template>
