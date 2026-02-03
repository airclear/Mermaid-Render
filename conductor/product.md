# Initial Concept
用户想要一个名为 Mermaid Render 的简单网页工具，使用 https://github.com/lukilabs/beautiful-mermaid 来绘制 mermaid 图像。用户输入 mermaid 语法，工具进行渲染。重点是利用 beautiful-mermaid 的渲染功能，因为它生成的图像非常美观。

# Product Definition

## Vision
**Mermaid Render** is a simple, elegant web-based tool for creating and visualizing Mermaid diagrams using the `beautiful-mermaid` library. The primary goal is to leverage the superior rendering capabilities of `beautiful-mermaid` to produce high-quality diagrams for personal use.

## Target Audience
- **Primary:** Developers and technical writers seeking a clean, high-quality Mermaid editor.
- **Secondary:** Open-source community on GitHub.

## Core Features
- **High-Quality Rendering:** Utilize `beautiful-mermaid` to render diagrams with enhanced aesthetics.
- **Real-time Preview:** Instant visualization of the diagram as code is typed.
- **Export Capabilities:** Support for exporting diagrams in PNG and SVG formats.
- **Theme Customization:** Ability to toggle and select different themes provided by `beautiful-mermaid`.
- **Session History:** Automatic saving of sessions with a history feature to revisit previous diagrams.
- **Dual Build Targets:**
    - **Web Application:** Standard development and usage via Vite.
    - **Chrome Extension:** functionality to run as a browser extension.

## User Interface & Experience
- **Layout:** Split-screen design (Code on Left, Preview on Right).
- **Collapsible Editor:** The code editor pane can be collapsed to allow for a full-screen view of the rendered diagram.
- **Visual Style:** Clean, modern aesthetic (Material Design principles) with a focus on usability and clarity.

## Implementation Constraints
- Must use `beautiful-mermaid` for rendering.
- Must support building as a Chrome Extension.
