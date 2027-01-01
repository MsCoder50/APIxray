# APIxray

**APIxray** is a modern, fast, Postman-like desktop application built with Electron, Vite, and JavaScript. It automatically scans your backend projects (Next.js, Express, FastAPI, and Flask) to instantly discover API routes and their required parameters (path, query, body), eliminating the need for manual endpoint configuration. 

---

## Screenshots

<p align="center">
  <img src="screenshots/1.png" width="48%" alt="APIxray Welcome Screen" />
  <img src="screenshots/2.png" width="48%" alt="APIxray Express Workspace and Response Viewer" />
  <img src="screenshots/3.png" width="48%" alt="APIxray Side-by-Side Split Layout with FastAPI" />
  <img src="screenshots/4.png" width="48%" alt="APIxray Request History Drawer" />
</p>

---

## Features

- **Multi-Framework Auto-Discovery:** Instant, automatic detection of your backend framework: **Next.js**, **Express**, **FastAPI**, and **Flask**. No tedious manual route configuration required.
- **Hybrid AI Scanning Engine:** Optionally integrate Google Gemini to map complex, non-standard project structures and deeply extract nested query, path, and body parameters with high precision.
- **Smart Parameter Extraction:** Automatically extracts required query parameters, path variables (e.g., `:id`, `{item_id}`, `<int:user_id>`), and body fields (including Pydantic schemas and JSON payloads) using AST/Regex or advanced AI reasoning.
- **Intelligent Port Switching:** Automatically pre-configures standard development ports based on the detected framework (`8000` for FastAPI, `5000` for Flask, `3000` for Next.js/Express).
- **Flexible Request Methods:** Built-in dropdown selector supporting GET, POST, PUT, PATCH, DELETE, HEAD, and OPTIONS HTTP methods.
- **Multi-View Response Display:** Inspect API responses in four views:
  - **Pretty** - Formatted JSON with syntax highlighting
  - **Raw** - Original response body as received
  - **Headers** - Full table of returned HTTP response headers
  - **Preview** - Renders HTML responses inside a sandboxed iframe
- **Fast, Clean Workspace:** Search and filter endpoints by method, group routes by source file, switch between top/bottom and side-by-side split layouts, copy requests as cURL, browse session request history, and reopen recent projects in one click.
- **Cross-Platform:** Install on Linux via APT (`.deb`) or run on Windows (`.zip` portable / `.exe` setup).

---

## Architecture Flow

The core mechanism of APIxray involves static code analysis paired with an Electron IPC bridge. Here is how it functions under the hood:

```mermaid
sequenceDiagram
    participant User as User
    participant Renderer as UI (Renderer Process)
    participant Main as Backend (Main Process)
    participant Filesystem as Local Filesystem

    User->>Renderer: Select Project Folder
    Renderer->>Main: IPC: api:detectProject(path)
    Main->>Filesystem: Read /package.json or Python configs
    Filesystem-->>Main: Return framework type
    Main-->>Renderer: Return Framework (Next.js/Express/FastAPI/Flask)
    
    Renderer->>Main: IPC: api:scanRoutes(path, type) OR aiScanStructure()
    Main->>Filesystem: Scan directories (e.g. /app/api)
    Filesystem-->>Main: Return route files
    Main-->>Renderer: Return structured route list
    
    User->>Renderer: Click Route
    Renderer->>Main: IPC: api:detectParams() OR aiDetectParams()
    Main->>Filesystem: Read Route Source Code + Local Imports
    Main->>Main: Parse AST / Regex / Gemini AI extraction
    Main-->>Renderer: Return Params (Query, Path, Body)
    
    User->>Renderer: Fill Params & Send
    Renderer->>Main: IPC: api:sendRequest(data)
    Main->>Main: Fetch API Endpoint
    Main-->>Renderer: Return JSON Response
    Renderer->>User: Display Result
```

## User Journey Flow

```mermaid
graph TD
    A[Launch APIxray] --> B(Click 'Select Project Folder')
    B --> C{Project Detected?}
    C -- Yes --> D[Show Available API Routes in Sidebar]
    C -- No --> E[Show Error: 'No Framework Detected']
    
    D --> F(Select a Route)
    F --> G[Auto-populate URL & Method]
    G --> H[Auto-generate Input Fields for Params]
    
    H --> I(Enter Parameter Values & Body)
    I --> J(Click 'Send')
    J --> K[View Response Status, Time, and JSON]
```

---

## Changelog

### v2.2.0 (Latest)

**New Features:**
- **Complete UI Redesign:** Cleaner dark theme with a welcome screen, recent projects list, resizable sidebar, and top/bottom or side-by-side split layouts.
- **Better Route Sidebar:** Search endpoints (`Ctrl+K` or `/`), filter by HTTP method, and toggle between grouped-by-file and flat lists.
- **Improved Request Builder:** Live count badges on tabs, enable/disable checkboxes, header presets (`Bearer Token`, `JSON Content-Type`, `X-API-Key`), JSON format/validation tools, and Copy as cURL.
- **Upgraded Response Viewer:** Syntax-highlighted Pretty JSON, Raw view, response Headers table, sandboxed HTML Preview, byte size pill, word wrap toggle, copy button, and clearer error messages with a retry button.
- **Request History Drawer:** View and restore the last 25 requests sent during your session.
- **Keyboard Shortcuts & Toasts:** Added shortcuts (`Ctrl+Enter`, `Ctrl+K`, `Ctrl+O`, `Ctrl+L`, `Ctrl+\`, `?`, `Esc`) and non-blocking toast notifications replacing browser alerts.
- **APT Repository for Linux:** Install and update `apixray` directly via `apt` from GitHub Pages (`https://mscoder50.github.io/APIxray/`).

**Bug Fixes:**
- Fixed stale parameter updates when switching between routes quickly.
- Handled `ANY`, `ALL`, and `UNKNOWN` HTTP methods cleanly in the method selector.
- Escaped dynamic route and parameter names when rendering the UI.

### v2.1.1

**New Features:**
- **FastAPI Support:** Automatic discovery of FastAPI routes, APIRouter prefixes, path variables (`{param}`), function signature query params, and Pydantic request models (`BaseModel`).
- **Flask Support:** Full scanning for Flask route decorators (`@app.route`, `@bp.route`, Flask 2.0+ `@app.get/post`), Blueprint URL prefixes, converter path variables (`<int:id>`, `<string:name>`), and `request.args`/`request.get_json()` parameters.
- **Python Project Detection:** Seamless auto-detection via `requirements.txt`, `Pipfile`, `pyproject.toml`, `setup.py`, or root-level framework imports.
- **Optimized Directory Walking:** Smart exclusion of Python virtual environments (`.venv`, `venv`, `env`), cache directories (`__pycache__`, `.pytest_cache`), and build artifacts for blazing-fast scanning.
- **Dynamic Port Assignment:** Automatically sets the default request port to `8000` for FastAPI, `5000` for Flask, and `3000` for Next.js/Express.
- **Python AI Deep Scanning:** Extended Gemini structure scanning and relative Python module import resolution (`from . import ...`, `from .models import ...`) for comprehensive parameter detection.

### v2.1.0

**New Features:**
- Added HTTP method dropdown selector (GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS)
- Multi-view response display: Raw, JSON, and HTML rendering modes
- HTML responses now render in a sandboxed iframe for safe visual inspection
- Improved response body styling with proper scrolling and padding

**Bug Fixes:**
- Fixed response body text wrapping when content is too large
- Resolved padding and overflow issues in response viewer
- Fixed method selection not persisting when switching between routes
- Improved JSON parsing error handling in response viewer

---

## Downloads & Installation

### Linux (APT - Debian / Ubuntu)

**Quick install (recommended):**
```bash
curl -fsSL https://mscoder50.github.io/APIxray/install.sh | bash
```

**Manual APT repository setup:**
```bash
sudo install -d -m 0755 /etc/apt/keyrings
curl -fsSL https://mscoder50.github.io/APIxray/apt/apixray.gpg | sudo tee /etc/apt/keyrings/apixray.gpg >/dev/null
echo "deb [arch=amd64 signed-by=/etc/apt/keyrings/apixray.gpg] https://mscoder50.github.io/APIxray/apt stable main" | sudo tee /etc/apt/sources.list.d/apixray.list >/dev/null
sudo apt update && sudo apt install apixray
```

Once added, future releases update through standard APT commands:
```bash
sudo apt update && sudo apt upgrade apixray
```

To uninstall APIxray and remove the repository:
```bash
sudo apt remove apixray
sudo rm -f /etc/apt/sources.list.d/apixray.list /etc/apt/keyrings/apixray.gpg
```

### Direct Downloads

Pre-compiled binaries are available for Windows and Linux on GitHub Releases:

- **[Windows (.exe) Setup Installer](https://github.com/MsCoder50/APIxray/releases/latest)**
- **[Windows (.zip) Portable](https://github.com/MsCoder50/APIxray/releases/latest)**
- **[Linux (.deb) Package](https://github.com/MsCoder50/APIxray/releases/latest)**

---

## How to Use

1. **Launch the App:** Open the APIxray application.
2. **Select Project:** Click the **Select Project Folder** button at the top left.
3. **Choose Folder:** Pick the root directory of your Next.js, Express, FastAPI, or Flask project.
4. **Select a Route:** Click on any of the auto-detected endpoints in the left sidebar.
5. **Fill Parameters:** APIxray will dynamically generate input fields for any Query Parameters, Path Variables, or Body Form fields it detects in your code. Fill them out.
6. **Send Request:** Click **Send** to execute the HTTP request and view the response data in the right-hand panel.

---

## Development & Building from Source

To run APIxray locally or build it for your own platform, follow these steps:

### Prerequisites

- Node.js (v16+)
- npm

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/MsCoder50/APIxray.git
cd APIxray
npm install
```

### Running Locally

To start the application in development mode with hot-reloading:

```bash
npm start
```

### Building for Production

APIxray uses Electron Forge to create cross-platform executables.

**To build Windows Setup Installer (`.exe`):**
```bash
npm run build:installer
```

**To build for Windows with Electron Forge:**
```bash
npm run make -- --platform=win32
```

**To build for Linux (.deb / .rpm):**
*(Note: Best run on a Linux machine)*
```bash
npm run make -- --platform=linux
```

The compiled binaries will be output to the `out/` directory in your project folder.

---

## Contributing

We welcome contributions! Whether it's adding support for new backend frameworks (like NestJS, Fastify, Django), fixing bugs, or improving the UI.

Please see our [CONTRIBUTING.md](./CONTRIBUTING.md) for details on our code of conduct, and the process for submitting pull requests to us.

## License

This project is licensed under the MIT License - see the [LICENSE.md](./LICENSE.md) file for details.

---
*Created by [MsCoder50](https://github.com/MsCoder50)*
