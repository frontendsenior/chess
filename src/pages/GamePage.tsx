import { useRef } from "react";
import Button from "../components/Button/Button";
import MyBoard from "../components/MyBoard/MyBoard";
import Modal from "../components/Modal/Modal";
import { useChessGame } from "../hooks/use-chess-game";
import { GameInfo, type GameInfoController } from "../features/game-info";

function GamePage() {
  const gameInfoController = useRef<GameInfoController>(null);

  const {
    resetGame,
    currentPlayer,
    isCheckmateState,
    isCheck,
    elements,
    selectedId,
    castleRights,
    modalVisible,
    setSelectedId,
    handleMove,
    onPieceSelect,
  } = useChessGame({
    gameInfoController,
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: "100px",
      }}
    >
      <Button onClick={resetGame}>Reset</Button>
      <Modal modalVisible={modalVisible} onPieceSelect={onPieceSelect} />
      <MyBoard
        elements={elements}
        selectedId={selectedId}
        currentPlayer={currentPlayer}
        isCheck={isCheck}
        castleRights={castleRights}
        isCheckmateState={isCheckmateState}
        whiteTime={123}
        blackTime={123}
        setSelectedId={setSelectedId}
        handleMove={handleMove}
      />
      <GameInfo
        controller={gameInfoController}
        currentPlayer={currentPlayer}
        isCheckmateState={isCheckmateState}
        isCheck={isCheck}
      />
    </div>
  );
}

export default GamePage;
