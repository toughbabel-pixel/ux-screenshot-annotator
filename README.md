# UX Screenshot Annotator

A small web app for manually annotating UI screenshots and generating UX review reports.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Canvas: Fabric.js
- PDF export: jsPDF
- Backend (optional): Node.js + Express

> This project does **not** use any AI APIs or model services.

## Project Structure

```
client/
  src/
    components/
      CanvasEditor.jsx
      Toolbar.jsx
      IssueList.jsx
      UploadPanel.jsx
    App.jsx
server/
  index.js
  routes/report.js
```

## Run Client

```bash
cd client
npm install
npm run dev
```

## Run Server (optional)

```bash
cd server
npm install
npm run dev
```

## Features

- Upload PNG/JPG screenshots
- Draw rectangle issue markers
- Add text annotations
- Set issue category + severity + comment before annotating
- Manage issue list sidebar with click-to-focus behavior
- Automatic UX score: `100 - (issue_count * 5)`
- Export PDF report with annotated screenshot, issue list, and UX score
