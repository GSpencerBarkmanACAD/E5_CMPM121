import { Controller } from "./controllers.ts";
import { Direction, Position } from "../core/mod.ts";

function DirectionHelper(
  currentPosition: Position,
  clickedPosition: Position,
): Direction | undefined {
  const diffX = clickedPosition.x - currentPosition.x;
  const diffY = clickedPosition.y - currentPosition.y;

  if (diffX === 1 && diffY === 0) {
    return "right";
  }
  if (diffX === -1 && diffY === 0) {
    return "left";
  }
  if (diffX === 0 && diffY === 1) {
    return "down";
  }
  if (diffX === 0 && diffY === -1) {
    return "up";
  }
  return undefined;
}

export const clickToMove: Controller = {
  label: "Click Neighboring Tiles",
  attach(session, board) {
    const stop = board.onTileClick((at) => {
      const player = session.getState().puzzle.player;
      const direction = DirectionHelper(player, at);
      if (direction) {
        session.dispatch({ kind: "move", direction });
      }
    });
    return stop;
  },
};
