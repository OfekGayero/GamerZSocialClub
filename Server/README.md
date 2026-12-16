# GamerZ Social Club - Server

Node.js + Express REST API (course 10266, sessions 6-7).

## Run

Requirements: Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

The server listens on http://localhost:3000. Test it with `requests.http`
(WebStorm HTTP Client), Postman or Thunder Client.

## Structure

| Folder / file   | What is in it                                   |
|-----------------|-------------------------------------------------|
| `server.js`     | Middleware, routers, 404 and error middleware   |
| `routes/`       | Which URL goes to which function                |
| `controllers/`  | The logic: validation, data, status codes       |
| `data/`         | In-memory arrays (until MySQL)                  |
| `utils/`        | The match score                                 |
| `validation.js` | The input rules in one place                    |

## Not done yet

- The data is in memory, so it resets when the server restarts. MySQL replaces it.
- There is no login. The client sends the player id in the request, so anyone can
  act as anyone. Authentication and permissions come later in the course.
- The React client still uses its own sample data.
- Posts, reports and private messages have no endpoints yet.

## Match score weights

Shared games 40, platform 20, active hours 20, level gap 10, previous rating 10
(a player with no ratings gets a neutral 2.5 of 5).
