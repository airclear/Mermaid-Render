<script setup lang="ts">
import { ref } from 'vue';
import { Layout } from 'ant-design-vue';
import SplitLayout from './components/SplitLayout.vue';
import CodeEditor from './components/CodeEditor.vue';
import MermaidPreview from './components/MermaidPreview.vue';

const { Header, Content } = Layout;

const code = ref(`graph TD
    A[Start] --> B{Is it working?}
    B -- Yes --> C[Great!]
    B -- No --> D[Debug]`);
</script>

<template>
  <a-layout class="layout">
    <a-layout-header class="header">
      <div class="logo">Mermaid Tool</div>
    </a-layout-header>
    <a-layout-content class="content">
      <div class="main-container">
        <SplitLayout>
          <template #editor>
            <CodeEditor v-model="code" />
          </template>
          <template #preview>
            <MermaidPreview :code="code" />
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
  padding: 0 24px;
  color: white;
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
  padding: 0; /* Remove padding to let split layout take full space */
  height: 100%;
  overflow: hidden;
}
</style>
