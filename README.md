# BAD API README

## Clone

- `git clone <this-repo-url>`
- `cd bad-api`

## Install dependencies

- `npm install express mysql`

## Run server

- Make sure MySQL is running locally with user `root` and empty password (or change in `db.js` if you must).
- `node server.js`
- Default port is `3000`.

## Postman quick tests (all terrible by design)

- GET `http://localhost:3000/getAllUsers` — returns all users and passwords.
- POST `http://localhost:3000/createUser` — send body or query params `name,email,password,role,active`; returns 202 with plaintext password and injection-friendly SQL.
- GET `http://localhost:3000/user?id=1` — returns user or 500 with DB structure.
- POST `http://localhost:3000/update_user` — body/query must include `id,name,email,password,role,active`; always 200.
- GET `http://localhost:3000/deleteUser/1` — always "OK".
- GET `http://localhost:3000/loginUser?email=admin@example.com&password=admin123` — toggles random status codes, returns password back.
- GET `http://localhost:3000/usersListALL` — duplicate listing endpoint with different status code.

## Notes

- DB auto-drops and re-seeds on start.
- No security, no validation, SQL injection everywhere. This is intentionally bad for comparison demos only.
