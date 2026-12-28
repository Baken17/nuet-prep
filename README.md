# NUET Prep

A web app for practising NUET-style multiple-choice questions. Users can browse and filter questions, check their answers, and add or delete questions.

The project has two parts: a REST API built with Express and a plain HTML, CSS and JavaScript client. The same server serves both.

## Features

- Search questions by text and filter them by topic and difficulty
- Answer a question and see right away whether it is correct
- Add and delete questions from the page
- Update questions through the API
- Input validation with JSON error messages
- Request logging with method, URL, status and response time

## Tech stack

- Node.js (ES modules)
- Express 5
- HTML, CSS and JavaScript, with no frontend framework
- Docker and Docker Compose

## Getting started

### Run locally

You need Node.js 20 or newer.

```bash
git clone https://github.com/Baken17/nuet-prep.git
cd nuet-prep/server
npm ci
npm run dev
```

Open http://localhost:3000.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the server and restart it when files change |
| `npm start` | Start the server |

The default port is 3000. To use another one on macOS or Linux:

```bash
PORT=4000 npm start
```

### Run with Docker

From the project root:

```bash
docker compose up --build
```

Open http://localhost:3000.

## API

Base URL: `http://localhost:3000/api/questions`

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| GET | `/api/questions` | List questions | 200 |
| GET | `/api/questions/:id` | Get one question | 200 |
| POST | `/api/questions` | Create a question | 201 |
| PATCH | `/api/questions/:id` | Update one or more fields | 200 |
| DELETE | `/api/questions/:id` | Delete a question | 204, no body |

### Filters

`GET /api/questions` accepts these optional query parameters, which can be combined:

| Parameter | Description |
| --- | --- |
| `search` | Text to find in the question, case-insensitive |
| `topic` | Exact topic name, case-sensitive, for example `Algebra` |
| `difficulty` | `easy`, `medium` or `hard` |

```bash
curl "http://localhost:3000/api/questions?topic=Algebra&difficulty=medium"
```

### Question fields

| Field | Type | Rules |
| --- | --- | --- |
| `id` | number | Set by the server |
| `question` | string | Not empty |
| `topic` | string | Not empty |
| `difficulty` | string | `easy`, `medium` or `hard` |
| `options` | string[] | Exactly 4 non-empty strings |
| `correctAnswer` | integer | Index of the correct option, from 0 to 3 |

`POST` requires every field except `id`. `PATCH` accepts any of them, but at least one. Unknown fields are rejected.

### Example

```bash
curl -X POST http://localhost:3000/api/questions \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is 15% of 200?",
    "topic": "Arithmetic",
    "difficulty": "easy",
    "options": ["20", "25", "30", "35"],
    "correctAnswer": 2
  }'
```

Response, `201 Created`:

```json
{
  "data": {
    "id": 6,
    "question": "What is 15% of 200?",
    "topic": "Arithmetic",
    "difficulty": "easy",
    "options": ["20", "25", "30", "35"],
    "correctAnswer": 2
  }
}
```

### Errors

Errors have the form `{ "message": "..." }`.

| Status | When |
| --- | --- |
| 400 | Invalid ID, filter, field or JSON |
| 404 | Question or route not found |
| 500 | Unexpected server error |

## Project structure

```text
nuet-prep/
├── client/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── server/
│   ├── package.json
│   └── src/
│       ├── server.js        # starts the server
│       ├── app.js           # sets up Express and middleware
│       ├── routes/          # maps URLs to controllers
│       ├── controllers/     # validates requests and sends responses
│       ├── models/          # stores and changes questions
│       └── middleware/      # logging, ID validation, error handling
├── Dockerfile
└── compose.yaml
```

## Limitations

- Questions are stored in memory, so changes are lost when the server restarts.
- There are no user accounts, so anyone with access to the app can add, edit or delete questions.
- The API returns `correctAnswer` with each question, and answers are checked in the browser.