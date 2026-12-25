# Lab 4 — Your First API Endpoint

This lab uses Node.js and Express to create one API endpoint, `GET /api/products`, and a plain HTML page that loads and displays the returned products with the Fetch API.

## Folder structure

```text
lab-4/
├── server/
│   ├── package.json
│   ├── server.js
│   └── public/
│       ├── index.html
│       └── styles.css
├── README.md
└── Lab4_Completion.pdf
```

## Requirements

- Node.js and npm installed.
- An internet connection for the product images.

## How to run

1. Open the `lab-4/server` folder in the terminal.
2. Install the Express dependency:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open the frontend in your browser:

   ```text
   http://localhost:3000
   ```

5. Open the API endpoint directly to see the raw JSON response:

   ```text
   http://localhost:3000/api/products
   ```

## API details

| Method | Endpoint | Response |
|---|---|---|
| GET | /api/products | JSON array of 8 products, HTTP 200 |

The products are hardcoded in `server.js`, as permitted by the Lab 4 statement. Express serves the frontend files from the `public` folder. The only explicitly defined API route is `GET /api/products`.

## Completion PDF

Before submission, add `Lab4_Completion.pdf` in this folder. It should contain your full name and roll number, the complete lab statement, screenshots of the running frontend and raw JSON response, and readable copies of the source code.
