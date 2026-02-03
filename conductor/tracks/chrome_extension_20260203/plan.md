# Implementation Plan: Chrome Extension Implementation

This plan outlines the steps to adapt the `Mermaid Render` application into a Chrome Extension (Manifest V3) that opens in a new tab.

## Phase 1: Infrastructure & Configuration [checkpoint: d88bb37]

- [x] Task: Configure Vite for multi-target builds. 3ca0e83
    - [x] Update `vite.config.ts` to support building both the web app and the extension.
    - [x] Add a specific build command for the extension in `package.json`.
- [x] Task: Create Extension Manifest and Assets. 4b92006
    - [x] Create `public/manifest.json` following Manifest V3 standards.
    - [x] Set `action` to open `index.html` in a new tab (using a background script if necessary, or `default_popup` if we were using a popup, but since we want a new tab, we'll likely use a background worker).
    - [x] Source or create placeholder icons (16, 48, 128) in `public/icons/`.
- [x] Task: Implement Background Service Worker. 279b2bf
    - [x] Create `src/background.ts` to handle the `action.onClicked` event to open `index.html` in a new tab.
    - [x] Ensure the background script is bundled correctly by Vite.
- [x] Task: Conductor - User Manual Verification 'Phase 1: Infrastructure & Configuration' (Protocol in workflow.md) d88bb37

## Phase 2: Environment Adaptation & Testing

- [x] Task: Environment Detection & Storage Abstraction. 63e932a
    - [x] Create a utility to detect if the app is running as an extension or a web app.
    - [x] Ensure `LocalStorage` usage is robust for both environments.
- [x] Task: Content Security Policy (CSP) Verification. 40a53a9
    - [x] Verify that `beautiful-mermaid` and `CodeMirror` function correctly under the extension's default CSP.
    - [x] Adjust `manifest.json` CSP if required for external assets or script execution.
- [x] Task: Build and Load Test.
    - [x] Execute the extension build.
    - [x] Manually load the extension in `chrome://extensions`.
    - [x] Verify that clicking the icon opens the editor in a new tab.
- [x] Task: Feature Verification.
    - [x] Verify Mermaid rendering works.
    - [x] Verify SVG/PNG export works in the extension context.
    - [x] Verify history persistence works.
- [~] Task: Conductor - User Manual Verification 'Phase 2: Environment Adaptation & Testing' (Protocol in workflow.md)
