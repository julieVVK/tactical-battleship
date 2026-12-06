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

## Playing against the computer

On the main page click **Play → With PC**. Drag your ships onto the board, then click **Start battle**. R rotates the ship you are holding, and when you hold no ship it places the whole fleet at random. The robot fires back right after each of your shots.

## Playing against another player

You can try it on one computer with two browser tabs. Each tab joins as a separate guest.

1. In the first tab click **2 Players → Create** and copy the lobby code or the invitation link.
2. In the second tab click **2 Players → Join**, paste the code and click **Join lobby**.
3. Both players place their ships and click **Start battle**.

The server only listens on 127.0.0.1, so both players need to open the game on the computer where it runs.
