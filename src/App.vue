<script setup lang="ts">
import { ref, watch } from 'vue';
import { Layout, Select, List, Typography, Button } from 'ant-design-vue';
import { THEMES } from 'beautiful-mermaid';
import { History, Trash2, Layout as LayoutIcon } from 'lucide-vue-next';
import SplitLayout from './components/SplitLayout.vue';
import CodeEditor from './components/CodeEditor.vue';
import MermaidPreview from './components/MermaidPreview.vue';
import ExportActions from './components/ExportActions.vue';
import { useHistory } from './composables/useHistory';

const { Header, Content, Sider } = Layout;
const ASelect = Select;
const AList = List;
const AListItem = List.Item;
const ATypographyText = Typography.Text;
const AButton = Button;

const code = ref(`graph TD
    A[Start] --> B{Is it working?}
    B -- Yes --> C[Great!]
    B -- No --> D[Debug]`);

const theme = ref('zinc-light');
const themeOptions = Object.keys(THEMES).map(key => ({ value: key, label: key }));

const lastSvg = ref('');
const isHistoryVisible = ref(false);

const { history, saveSession, clearHistory } = useHistory();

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
        
        const width = parseInt(svgElement.getAttribute('width') || '800');
        const height = parseInt(svgElement.getAttribute('height') || '600');
        
        canvas.width = width * 2;
        canvas.height = height * 2;
        
        const xml = new XMLSerializer().serializeToString(svgElement);
        const svg64 = btoa(unescape(encodeURIComponent(xml)));
        const b64Start = 'data:image/svg+xml;base64,';
        const image64 = b64Start + svg64;

        img.onload = () => {
            if (ctx) {
                ctx.fillStyle = 'white';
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

let saveTimeout: ReturnType<typeof setTimeout>;
watch([code, theme], () => {
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        saveSession(code.value, theme.value);
    }, 2000);
});

const loadFromHistory = (item: { code: string, theme: string }) => {
    code.value = item.code;
    theme.value = item.theme;
};

const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
};
</script>

<template>
  <a-layout class="layout-container">
    <a-layout-header class="app-header">
      <div class="header-left">
        <LayoutIcon class="logo-icon" :size="24" />
        <h1 class="logo-text">Mermaid Render</h1>
      </div>
      <div class="header-right">
        <a-button type="text" @click="isHistoryVisible = !isHistoryVisible" class="history-btn">
            <template #icon><History :size="18" /></template>
            History
        </a-button>
        <div class="theme-picker">
            <span class="theme-label">Theme:</span>
            <a-select v-model:value="theme" style="width: 150px" :options="themeOptions" size="small" />
        </div>
        <ExportActions @export="handleExport" />
      </div>
    </a-layout-header>
    <a-layout class="main-body">
      <a-layout-sider
        v-if="isHistoryVisible"
        width="300"
        theme="light"
        class="history-sider"
        collapsible
        :trigger="null"
      >
        <div class="history-header">
            <h3>Recent Sessions</h3>
            <a-button type="text" danger @click="clearHistory">
                <template #icon><Trash2 :size="14" /></template>
            </a-button>
        </div>
        <a-list :data-source="history" size="small" class="history-list">
            <template #renderItem="{ item }">
                <a-list-item class="history-item" @click="loadFromHistory(item)">
                    <div class="history-item-content">
                        <a-typography-text strong ellipsis class="history-code-preview">
                            {{ item.code.split('\n')[0] }}
                        </a-typography-text>
                        <a-typography-text type="secondary" class="history-date">
                            {{ formatDate(item.timestamp) }}
                        </a-typography-text>
                    </div>
                </a-list-item>
            </template>
        </a-list>
      </a-layout-sider>
      <a-layout-content class="app-content">
        <div class="split-layout-wrapper">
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
  </a-layout>
</template>

<style scoped>
.layout-container {
  height: 100vh;
  width: 100vw;
}
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background: #001529;
  color: white;
  height: 64px;
  line-height: 64px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 100;
}
.header-left {
    display: flex;
    align-items: center;
    gap: 12px;
}
.logo-icon {
    color: #1890ff;
}
.logo-text {
  margin: 0;
  color: white;
  font-size: 1.25rem;
  font-weight: bold;
  letter-spacing: 0.5px;
}
.header-right {
    display: flex;
    align-items: center;
    gap: 20px;
}
.theme-picker {
    display: flex;
    align-items: center;
    gap: 8px;
}
.theme-label {
    color: rgba(255, 255, 255, 0.85);
    font-size: 14px;
}
.history-btn {
    color: white;
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.history-btn:hover {
    color: #40a9ff;
}

.main-body {
    height: calc(100vh - 64px);
}

.history-sider {
    border-right: 1px solid #f0f0f0;
    height: 100%;
    overflow-y: auto;
}
.history-header {
    padding: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f0f0f0;
}
.history-header h3 {
    margin: 0;
}
.history-item {
    cursor: pointer;
    transition: background 0.3s;
}
.history-item:hover {
    background: #f0f7ff;
}
.history-item-content {
    display: flex;
    flex-direction: column;
    width: 100%;
}
.history-date {
    font-size: 12px;
}

.app-content {
  padding: 0;
  height: 100%;
  background: #fff;
}
.split-layout-wrapper {
  height: 100%;
  width: 100%;
  text-align: left; /* Ensure text alignment is reset */
}
</style>