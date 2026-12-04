/**
 * @file board.js
 * @description Board helpers shared by the setup screen, the battle screen and Battlefield.
 * Coordinates: `x` = ROW, `y` = COLUMN.
 *
 * @author xhaziyh00, xslobok00
 */

import { BOARD_SIZE } from "./constants.js";

/**
 * Returns true if the cell (row x, column y) is inside the board.
 * @author xhaziyh00
 */
export const isInBounds = (x, y) => x >= 0 && x < BOARD_SIZE && y >= 0 && y < BOARD_SIZE;

/**
 * Creates an empty board (no ships, no shots).
 * @author xhaziyh00
 */
export const createEmptyBoard = () =>
  Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => ({
      hasShip: false,
      shipId: null,
      hit: false,
      miss: false,
    })),
  );

/**
 * Returns a copy of the board, so the state is never changed directly.
 * @author xhaziyh00
 */
export const copyBoard = (board) => board.map((row) => row.map((cell) => ({ ...cell })));

/**
 * Checks if a ship can be placed: inside the board, not on a mine or a shot cell,
 * not touching other ships (also diagonally).
 * The setup board has no mines and no shots, so the same check works there too.
 * @author xhaziyh00, xslobok00
 */
export const canPlaceShip = (startX, startY, size, isVertical, board) => {
  if (!board) return false;

  for (let i = 0; i < size; i++) {
    const currentX = isVertical ? startX + i : startX;
    const currentY = isVertical ? startY : startY + i;

    // Out of the board, on a mine or on an already shot cell
    if (!isInBounds(currentX, currentY)) return false;
    const cell = board[currentX][currentY];
    if (cell.hasMine || cell.miss || cell.hit) return false;

    // Any of 8 neighbours belongs to another ship
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        const checkX = currentX + dx;
        const checkY = currentY + dy;
        if (isInBounds(checkX, checkY) && board[checkX][checkY].hasShip) return false;
      }
    }
  }

  return true;
};
