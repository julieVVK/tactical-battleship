# Tactical Battleship

A browser battleship game with gadgets: radar, mines and ship relocation. You can play against the computer or against another person.

## Requirements

Node.js 20.19+ or 22.12+ with npm. No database is needed, the server keeps all data in memory.

## Running the project

The game has a server and a client, and each of them runs in its own terminal.

Terminal 1, the server:

```bash
cd server
npm install
npm start
```

It starts on http://localhost:3000.

Terminal 2, the client:

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in your browser and keep both terminals running while you play.
