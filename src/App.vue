<script setup lang="ts">
import { Layout } from 'ant-design-vue';
const { Header, Content } = Layout;
</script>

<template>
  <a-layout class="layout">
    <a-layout-header class="header">
      <div class="logo">Mermaid Tool</div>
    </a-layout-header>
    <a-layout-content class="content">
      <div class="main-container">
        <!-- Content will go here -->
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
}
.main-container {
  background: #fff;
  padding: 24px;
  min-height: 280px;
}
</style>