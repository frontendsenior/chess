import {
  type IChessBoardElement,
  type IPawnPromotion,
  ChessPieceTeam,
  ChessPieceType,
} from "../../../interfaces";

function getCoordinatesFromString(string: string) {
  return {
    row: parseInt(string.split("-")[0]),
    column: parseInt(string.split("-")[1]),
  };
}

export const promotePawn = (
  elements: IChessBoardElement[][],
  currentPlayer: ChessPieceTeam,
  targetPawn: IPawnPromotion | null,
  selectedPiece: ChessPieceType | null,
  setElements: (elements: IChessBoardElement[][]) => void,
  setSelectedId: (selectedId: string | null) => void,
  setCurrentPlayer: (currentPlayer: ChessPieceTeam) => void
) => {
  if (!targetPawn) {
    return;
  }

  if (!selectedPiece) {
    return;
  }

  const coordsFrom = getCoordinatesFromString(targetPawn.fromId);
  const coordsTo = getCoordinatesFromString(targetPawn.toId);

  const newElements = elements.map((row: IChessBoardElement[]) =>
    row.map((element: IChessBoardElement) => ({ ...element }))
  );

  if (currentPlayer === ChessPieceTeam.WHITE) {
    newElements[coordsTo.row][coordsTo.column].value = {
      type: selectedPiece,
      team: ChessPieceTeam.WHITE,
    };
    newElements[coordsFrom.row][coordsFrom.column].value = null;
  } else {
    newElements[coordsTo.row][coordsTo.column].value = {
      type: selectedPiece,
      team: ChessPieceTeam.BLACK,
    };
    newElements[coordsFrom.row][coordsFrom.column].value = null;
  }

  setSelectedId(null);
  setCurrentPlayer(
    currentPlayer === ChessPieceTeam.WHITE
      ? ChessPieceTeam.BLACK
      : ChessPieceTeam.WHITE
  );
  setElements(newElements);
};
