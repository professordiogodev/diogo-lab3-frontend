# Lab 3 — Frontend

A plain HTML/CSS/JS bookmarks manager. No build tooling, no
Dockerfile — that's the exercise. It talks to the backend from
[lab3-backend](../lab3-backend) over HTTP.

See [lab3-instructions](../lab3-instructions) for the full exercise
brief, architecture, and how to wire this up with the backend and
database.

## Files

- `index.html` — page structure
- `style.css` — styling
- `config.js` — sets `API_URL`, the base URL the frontend calls for
  the backend API
- `app.js` — fetches/creates/deletes bookmarks against `API_URL`

## Run locally (without Docker), to see what you're containerizing

This is static content, so any static file server works, e.g.:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`. It won't load any bookmarks until
the backend (see lab3-backend) is also running and `config.js` points
at it correctly.

## Your task

Write a `Dockerfile` that serves these static files (an nginx-based
image is a natural fit, but any static file server works). Expose
whatever port your server listens on.
