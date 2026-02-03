<script setup lang="ts">
import { ref } from 'vue';
import { Layout, Select } from 'ant-design-vue';
import { THEMES } from 'beautiful-mermaid';
import SplitLayout from './components/SplitLayout.vue';
import CodeEditor from './components/CodeEditor.vue';
import MermaidPreview from './components/MermaidPreview.vue';

const { Header, Content } = Layout;
const ASelect = Select;
const ASelectOption = Select.Option;

const code = ref(`graph TD
    A[Start] --> B{Is it working?}
    B -- Yes --> C[Great!]
    B -- No --> D[Debug]`);

const theme = ref('zinc-light');
const themeOptions = Object.keys(THEMES).map(key => ({ value: key, label: key }));

// Ensure default theme is in the list or add it
if (!THEMES[theme.value]) {
    theme.value = Object.keys(THEMES)[0];
}

</script>

<template>
  <a-layout class="layout">
    <a-layout-header class="header">
      <div class="logo">Mermaid Tool</div>
      <div class="header-actions">
        <span class="label">Theme:</span>
        <a-select v-model:value="theme" style="width: 200px" :options="themeOptions" />
      </div>
    </a-layout-header>
    <a-layout-content class="content">
      <div class="main-container">
        <SplitLayout>
          <template #editor>
            <CodeEditor v-model="code" />
          </template>
          <template #preview>
            <MermaidPreview :code="code" :theme="theme" />
          </template>
        </SplitLayout>
      </div>
    </a-layout-content>
  </a-layout>
</template>

<style scoped>
.layout {
  min-height: 100vh;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  color: white;
}
.header-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}
.label {
    color: rgba(255, 255, 255, 0.85);
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
}
.content {
  padding: 24px;
  background: #f0f2f5;
  height: calc(100vh - 64px);
}
.main-container {
  background: #fff;
  padding: 0;
  height: 100%;
  overflow: hidden;
}
</style>