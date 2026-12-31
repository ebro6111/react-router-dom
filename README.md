# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.


# Office Management System

A simple office management app built with React and React Router.

## Features

- **Dashboard:** summary cards with sample numbers
- **Employees:** table of employees with department and position
- **Departments:** list of office departments
- **Attendance:** switch each employee between Present and Absent
- **Settings:** company information

The data is sample data stored in the components. Attendance changes are lost when you leave the page or refresh.

## Technologies

React, Vite, react-router-dom and CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`).

## Project Structure

```
src/
├── components/
│   ├── Attendance.jsx
│   ├── Dashboard.jsx
│   ├── Departments.jsx
│   ├── Employees.jsx
│   ├── Layout.jsx
│   └── Settings.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## About react-router-dom

`react-router-dom` is a library for navigation in React web apps. It changes the displayed component when the URL changes, without reloading the whole page.

| Part | Purpose |
| --- | --- |
| `BrowserRouter` | Keeps the app in step with the browser URL |
| `Routes` | Picks the route that matches the URL |
| `Route` | Connects a path to a component |
| `Link` | Navigates without a page reload |
| `Outlet` | Shows the matching child route inside a layout |
| `index` route | The default child shown at the parent path |

## Routes in This App

| Path | Page |
| --- | --- |
| `/` | Dashboard |
| `/employees` | Employees |
| `/departments` | Departments |
| `/attendance` | Attendance |
| `/settings` | Settings |

`Layout` holds the sidebar and header, and every page appears in its `<Outlet />`.