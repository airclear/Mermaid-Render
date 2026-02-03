<template>
  <div class="split-container">
    <div class="editor-pane">
      <slot name="editor"></slot>
    </div>
    <div class="preview-pane">
      <slot name="preview"></slot>
    </div>
  </div>
</template>

<style scoped>
.split-container {
  display: flex;
  height: 100%;
  width: 100%;
}

.editor-pane,
.preview-pane {
  flex: 1;
  overflow: auto;
  height: 100%;
  border: 1px solid #e8e8e8;
}

.editor-pane {
  border-right: none;
}
</style>
