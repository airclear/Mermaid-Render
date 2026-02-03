# Mermaid Render

A simple, elegant web-based tool and Chrome extension for creating and visualizing Mermaid diagrams, powered by the [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid) library.

![Editor Preview](./docs/prototype/editor/editor_example.png)

## Features

- **High-Quality Rendering:** Leverages `beautiful-mermaid` for superior diagram aesthetics.
- **Real-time Preview:** Instant visualization as you type your Mermaid code.
- **Advanced Editor:** Powered by CodeMirror 6 with syntax highlighting.
- **Theme Support:** Toggle between multiple beautiful themes.
- **Export Options:** Save your diagrams as high-resolution PNG or SVG files.
- **History:** Automatically saves your sessions so you can revisit previous work.
- **Chrome Extension:** Use it as a standalone browser tool.

## Tech Stack

- **Framework:** Vue 3 (Composition API)
- **UI Components:** Ant Design Vue
- **Editor:** CodeMirror 6
- **Rendering Engine:** beautiful-mermaid
- **Build Tool:** Vite
- **Language:** TypeScript

## Getting Started

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/mermaid-render.git
   cd mermaid-render
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173`

### Build

To build the web application:
```bash
npm run build
```

To build the Chrome extension:
```bash
npm run build:extension
```
The output will be in the `dist-extension` folder.

## Chrome Extension Installation

1. Build the extension using `npm run build:extension`.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top right.
4. Click **Load unpacked**.
5. Select the `dist-extension` folder in your project directory.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid) for the amazing rendering engine.
- [Mermaid.js](https://mermaid-js.github.io/) community.