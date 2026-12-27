# NUET Prep server

## Run

Use Node.js 20 or newer:

```bash
npm ci
npm run dev
```

The server runs at `http://localhost:3000` by default. Set `PORT` to use another port.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/questions` | List questions; supports `search`, `topic`, and `difficulty` |
| GET | `/api/questions/:id` | Get one question |
| POST | `/api/questions` | Create a question |
| PATCH | `/api/questions/:id` | Update a question |
| DELETE | `/api/questions/:id` | Delete a question |

Successful objects use `{ "data": ... }`. Errors use `{ "message": "..." }`.

## Structure

- `src/app.js` configures Express and middleware.
- `src/server.js` starts the server.
- `routes/` connects URLs to controllers.
- `controllers/` validates requests and sends responses.
- `models/` stores and changes questions.
- `middleware/` contains logging, ID validation, and error handling.

Questions are currently stored in memory, so changes reset when the server restarts.
