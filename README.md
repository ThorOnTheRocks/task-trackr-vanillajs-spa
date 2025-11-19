# Task Trackr SPA

A simple **Single Page Application (SPA)** built with vanilla JavaScript.

---

## 🚀 Project Goals

- Implement **client-side routing** using the History API to navigate between pages without full reloads.
- Build a **global state management system** inspired by Redux/Context.
- Enable **reactive rendering** of components when state changes.
- Provide a **Not Found page** for unknown routes.
- Keep the project **framework-free** and runnable in a browser with a static server.

---

## 📁 Project Structure

```
src/
├─ core/
│  ├─ router/
│  │  ├─ Router.js
│  │  └─ routes.js
│  └─ store/
│     └─ Store.js
├─ pages/
│  ├─ Home.js
│  ├─ Dashboard.js
│  ├─ Projects.js
│  ├─ Settings.js
│  └─ NotFound.js
├─ styles/
│  └─ global.css
├─ main.js
└─ index.html
```

---

## ⚡ Features

- **History API routing** for SPA behavior.
- **Global state management** with `subscribe()` and `dispatch()`.
- Dynamic rendering of page content based on current route.
- Works with static servers like `http-server`.

---

## 📌 Getting Started

1. Install **serve** globally (if you don’t have it):

```bash
npm install -g serve
```

2. Start the server:

```bash
npx serve . -s
```

> The `-s` flag ensures SPA behavior by serving `index.html` for unknown routes.

3. Open your browser at:

```
http://localhost:3000
```
