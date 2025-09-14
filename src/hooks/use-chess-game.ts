import { useEffect, useState, type RefObject } from "react";
import { usePawnPromotion } from "./use-pawn-promotion";
import {
  type IChessBoardElement,
  ChessPieceTeam,
  type ICastleRights,
} from "../interfaces";
import { initialElements } from "../utils/initial-elements";
import { isValidMoveForChecks } from "../utils/game-rules/move-validation/is-valid-move-for-checks";
import { movePiece } from "../utils/game-rules/move-piece";
import { isKingChecked } from "../utils/game-rules/is-king-checked";
import { fillChessBoard } from "../utils/fill-chess-board";
import { isCheckmate } from "../utils/checkmate-logic/is-checkmate";
import { initialCastleMovements } from "../models/initial-castle-movements";
import { isPawnToBePromoted } from "../utils/game-rules/pawn-promotion";
import type { GameInfoController } from "../features/game-info";

export const useChessGame = ({
  gameInfoController,
}: {
  gameInfoController: RefObject<GameInfoController | null>;
}) => {
  const [elements, setElements] =
    useState<IChessBoardElement[][]>(initialElements);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currentPlayer, setCurrentPlayer] = useState<ChessPieceTeam>(
    ChessPieceTeam.WHITE
  );
  const [isCheck, setIsCheck] = useState<boolean>(false);
  const [isCheckmateState, setIsCheckmateState] = useState<boolean>(false);
  const [castleRights, setCastleRights] = useState<ICastleRights>({
    white: initialCastleMovements,
    black: initialCastleMovements,
  });

  const { modalVisible, setTargetPawn, onPieceSelect } = usePawnPromotion(
    elements,
    currentPlayer,
    setElements,
    setSelectedId,
    setCurrentPlayer
  );

  const handleMove = (fromId: string, toId: string) => {
    if (!isValidMoveForChecks(elements, currentPlayer, fromId, toId)) {
      setSelectedId(null);
      return;
    }

    if (isPawnToBePromoted(elements, currentPlayer, fromId, toId)) {
      setTargetPawn({ fromId, toId });
      return;
    }

    movePiece(fromId, toId, setElements, setCastleRights, currentPlayer);
    setSelectedId(null);
    setCurrentPlayer(
      currentPlayer === ChessPieceTeam.WHITE
        ? ChessPieceTeam.BLACK
        : ChessPieceTeam.WHITE
    );
  };

  const resetGame = () => {
    gameInfoController.current?.onGameReset();
    setElements(fillChessBoard(initialElements));
    setSelectedId(null);
    setCurrentPlayer(ChessPieceTeam.WHITE);
    setIsCheck(false);
    setIsCheckmateState(false);
    setCastleRights({
      white: initialCastleMovements,
      black: initialCastleMovements,
    });
    setTargetPawn(null);
  };

  useEffect(() => {
    setIsCheck(isKingChecked(elements, currentPlayer));
    if (isCheck) {
      setIsCheckmateState(isCheckmate(elements, currentPlayer, isCheck));
    } else {
      setIsCheckmateState(false);
    }
  }, [elements, currentPlayer, isCheck]);

  useEffect(() => {
    setElements(fillChessBoard(initialElements));
  }, []);

  return {
    elements,
    selectedId,
    currentPlayer,
    isCheck,
    castleRights,
    isCheckmateState,
    modalVisible,
    onPieceSelect,
    setSelectedId,
    handleMove,
    resetGame,
  };
};
