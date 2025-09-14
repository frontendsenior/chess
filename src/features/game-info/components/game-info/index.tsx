import { useImperativeHandle, type RefObject } from "react";
import { ChessPieceTeam } from "../../../../interfaces";
import { convertGameTimeWhite, convertGameTimeBlack } from "../../utils";
import type { GameInfoController } from "../../types";
import { useGameTime } from "../../hooks";
import { Timer } from "../timer";
import styles from "./index.module.css";

interface GameInfoProps {
  controller: RefObject<GameInfoController | null>;
  currentPlayer: ChessPieceTeam;
  isCheckmateState: boolean;
  isCheck: boolean;
}

export function GameInfo({
  controller,
  currentPlayer,
  isCheck,
  isCheckmateState,
}: GameInfoProps) {
  const { whiteTime, blackTime, resetTime } = useGameTime(
    currentPlayer,
    isCheckmateState
  );

  useImperativeHandle(controller, () => ({
    onGameReset: resetTime,
  }));

  return (
    <div className={styles.gameInfoContainer}>
      <div className={styles.gameInfo}>
        <h2>
          Ход: {currentPlayer === ChessPieceTeam.WHITE ? "Белые" : "Черные"}
        </h2>
        {isCheckmateState ? <h3>Шах и мат!</h3> : isCheck && <h3>ШАХ!</h3>}
        {whiteTime === 0 && <h3>Время белых истекло!</h3>}
        {blackTime === 0 && <h3>Время черных истекло!</h3>}
      </div>
      <Timer
        whiteTime={convertGameTimeWhite(whiteTime)}
        blackTime={convertGameTimeBlack(blackTime)}
        currentPlayer={currentPlayer}
      />
    </div>
  );
}
