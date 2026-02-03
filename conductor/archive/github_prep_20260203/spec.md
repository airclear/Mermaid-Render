# Specification: GitHub Preparation and Project Renaming

## Overview
This track focuses on preparing the project for open-source publication on GitHub. This involves a comprehensive renaming of the project from its current internal identifiers to **"Mermaid Render"** and the creation of a professional `README.md` that highlights its foundation on `beautiful-mermaid`.

## Functional Requirements

### 1. Project Renaming
- **Internal Identifiers:** Update the `name` field in `package.json` to `mermaid-render`.
- **User-Facing Titles:** Update the `<title>` tag in `index.html` and any other display titles in the UI to "Mermaid Render".
- **Browser Extension:** Update the `name` and `description` in `public/manifest.json` and `dist-extension/manifest.json` (if applicable) to reflect the new name.
- **Code References:** Search and replace "tool-mermaid" or other old project names with "Mermaid Render" where appropriate (excluding paths that might break the build unless necessary).

### 2. README.md Generation
- **Header:** Use "Mermaid Render" as the main title.
- **Attribution:** Clearly state that the project is built upon the [beautiful-mermaid](https://github.com/lukilabs/beautiful-mermaid) library.
- **Visual Preview:** Include a placeholder or dedicated section for an application screenshot/GIF.
- **Features:** List core capabilities:
  - High-quality rendering via `beautiful-mermaid`.
  - Real-time preview with CodeMirror 6.
  - Export to PNG/SVG.
  - Theme customization.
- **Quick Start:** Provide clear instructions for:
  - Local development (`npm install`, `npm run dev`).
  - Building the Chrome extension (`npm run build`).
- **Installation:** Instructions for loading the unpacked extension into Chrome.

### 3. Licensing
- **MIT License:** Include a `LICENSE` file with the MIT license text.

## Non-Functional Requirements
- **Consistency:** Ensure the "Mermaid Render" branding is consistent across all platforms (Web and Extension).
- **Professionalism:** The README should be well-formatted and easy to read for potential GitHub contributors and users.

## Acceptance Criteria
- [ ] `package.json` reflects the name `mermaid-render`.
- [ ] UI and extension manifest use the name "Mermaid Render".
- [ ] `README.md` exists and contains all required sections (Overview, Attribution, Preview, Quick Start, Features).
- [ ] `LICENSE` file is present and contains the MIT license.
- [ ] The project builds and runs successfully after renaming.

## Out of Scope
- Implementing new features not mentioned in the original Product Definition.
- Setting up GitHub Actions/CI for this specific track.
