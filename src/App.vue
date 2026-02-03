<script setup lang="ts">
import { ref } from 'vue';
import { Layout, Select } from 'ant-design-vue';
import { THEMES } from 'beautiful-mermaid';
import SplitLayout from './components/SplitLayout.vue';
import CodeEditor from './components/CodeEditor.vue';
import MermaidPreview from './components/MermaidPreview.vue';
import ExportActions from './components/ExportActions.vue';

const { Header, Content } = Layout;

const code = ref(`graph TD
    A[Start] --> B{Is it working?}
    B -- Yes --> C[Great!]
    B -- No --> D[Debug]`);

const theme = ref('zinc-light');
const themeOptions = Object.keys(THEMES).map(key => ({ value: key, label: key }));

const lastSvg = ref('');

const onRendered = (svg: string) => {
    lastSvg.value = svg;
};

const handleExport = async (type: 'svg' | 'png') => {
    if (!lastSvg.value) return;

    if (type === 'svg') {
        const blob = new Blob([lastSvg.value], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'diagram.svg';
        a.click();
        URL.revokeObjectURL(url);
    } else if (type === 'png') {
        const svgElement = new DOMParser().parseFromString(lastSvg.value, 'image/svg+xml').documentElement;
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        // Get dimensions from SVG
        const width = parseInt(svgElement.getAttribute('width') || '800');
        const height = parseInt(svgElement.getAttribute('height') || '600');
        
        canvas.width = width * 2; // High DPI
        canvas.height = height * 2;
        
        const xml = new XMLSerializer().serializeToString(svgElement);
        const svg64 = btoa(unescape(encodeURIComponent(xml)));
        const b64Start = 'data:image/svg+xml;base64,';
        const image64 = b64Start + svg64;

        img.onload = () => {
            if (ctx) {
                ctx.fillStyle = 'white'; // Background for PNG
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                const url = canvas.toDataURL('image/png');
                const a = document.createElement('a');
                a.href = url;
                a.download = 'diagram.png';
                a.click();
            }
        };
        img.src = image64;
    }
};

</script>

<template>
  <a-layout class="layout">
    <a-layout-header class="header">
      <div class="logo">Mermaid Tool</div>
      <div class="header-actions">
        <span class="label">Theme:</span>
        <a-select v-model:value="theme" style="width: 150px" :options="themeOptions" size="small" />
        <ExportActions @export="handleExport" />
      </div>
    </a-layout-header>
    <a-layout-content class="content">
      <div class="main-container">
        <SplitLayout>
          <template #editor>
            <CodeEditor v-model="code" />
          </template>
          <template #preview>
            <MermaidPreview :code="code" :theme="theme" @rendered="onRendered" />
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
    gap: 16px;
}
.label {
    color: rgba(255, 255, 255, 0.85);
}
.logo {
  font-size: 1.5rem;
  font-weight: bold;
}
.content {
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
