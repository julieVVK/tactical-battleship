// File was created by Yuliia Vovk

// module for sending chat messages to all clients in a game
// called by chatRoutes.js after creating, editing or deleting a message

import { getGameForPlayer } from "./games.js";

export default function publishChatMessage(io, message) {
  const gameId = message.gameId;    // check for membership

  for (const socket of io.sockets.sockets.values()) { // client may have multiple sockets open, so check each one
    if (socket.data.gameId !== gameId) { continue; }  // ignore clients subscribed to a different game
    try { getGameForPlayer(gameId, socket.data.userId); }   // client still belongs to the game? 
    catch { continue; }
    socket.emit("chat:message", message);
  }
}