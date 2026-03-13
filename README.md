# Notes App (MERN-lite)

A simple full-stack notes app with:
- Node.js + Express backend
- MongoDB persistence via Mongoose
- React frontend built with Vite
- CORS support for cross-origin API calls

## 🧩 Project Structure

- `Backend/`
  - `app.js` - Express routes for CRUD on `Node` note model
  - `server.js` - starts server and connects to database
  - `config/database.js` - `mongoose.connect` using `process.env.MONGODB_URL`
  - `models/node.models.js` - note schema: `{ tittle, description }`
  - `.env` - expected caller config (not committed)
  - `package.json` - backend deps: `express`, `mongoose`, `dotenv`, `cors`

- `frontend/vite/`
  - `src/App.jsx` - notes UI, uses Axios to call backend
  - `src/main.jsx` - app bootstrap
  - `package.json` - React, Vite, JSX, lint

## ⚙️ Features

Backend REST API:
- POST `/data` - create note (`{ tittle, description }`)
- GET `/data` - list notes
- DELETE `/data/:id` - delete note
- PATCH `/data/:id` - update note description

Frontend UI:
- Form to add title + description
- List notes, each with Edit + Delete buttons

> Note: current front-end `updateNote` is called on every render due to `useEffect(() => { updateNote(); })` with no dep array. This is a known bug; update is intended when pressing the edit icon.

## 🧱 Environment variables

Create `.env` at `Backend/.env`:

```ini
MONGODB_URL="mongodb://localhost:27017/your-db-name"
```

- if you use MongoDB Atlas, set `MONGODB_URL` to Atlas connection string.

## 🚀 Backend Setup

```bash
cd Backend
npm install
npm run start # (or: node server.js)
```

- server listens on `http://localhost:3000`
- DB connects through `config/database.js`

## 🚀 Frontend Setup

```bash
cd frontend/vite
npm install
npm run dev
```

- opens at `http://localhost:5173` (default)
- API calls `http://localhost:3000/data`

## 🧪 API Usage

### Create note

```bash
curl -X POST http://localhost:3000/data \
  -H "Content-Type: application/json" \
  -d '{"tittle":"Hello","description":"Test"}'
```

### Get notes

```bash
curl http://localhost:3000/data
```

### Update note

```bash
curl -X PATCH http://localhost:3000/data/<id> \
  -H "Content-Type: application/json" \
  -d '{"description":"new text"}'
```

### Delete note

```bash
curl -X DELETE http://localhost:3000/data/<id>
```

## ✅ Validation & Error Handling

- Backend currently does not enforce required fields or type validation.
- For production, add Mongoose schema constraints and request validation (`joi`, `zod`, `express-validator`).

## 🔧 Improvements (future)

- Fix `updateNote` logic in `frontend/vite/src/App.jsx` (currently patch with global state `description` and `useEffect` bug)
- Add form-level validation and non-empty titles/descriptions.
- Add loading/error states in UI.
- Secure endpoint via authorization.

## 🧹 Cleanup

- Add `Backend/.gitignore` and `frontend/vite/.gitignore`.
- Exclude node_modules and `.env`.

## 🎯 Notes for testers

1. Start backend first.
2. Start frontend.
3. Add notes, then test delete/edit from UI.

---

Thank you for the project! This README reflects current code paths and provides direct commands for local development and API testing.
