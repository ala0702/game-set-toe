import { gameBoard } from "./gameBoard.js";
import { judge } from "./judge.js";
export function gameController(player1, player2){
   // co dzieje sie raz
    gameBoard.resetBoard()
    let currentPlayer = player1;
    let isGameOver = false
    // get current player 
    function getCurrentPlayer(){
        return currentPlayer;
    }
   // play round
   function playRound(row, col){
        if(isGameOver) return {status: "over", winner: null};
        const sign = currentPlayer.getSign()
        const isPlaced = gameBoard.putSign(row, col, sign)
        if(!isPlaced) return {status: "occupied", winner: null};
        const winnerSign = judge.checkWinner(gameBoard.getBoard())
        if(winnerSign === null){
            if(gameBoard.isBoardFull()){
                isGameOver = true;
                return {status: "draw", winner: null}
            }
        }
        else{
            isGameOver = true;
            return {status: "win", winner: currentPlayer};
        }
        // po ruchu plansza nie jest pelna, co robie
        currentPlayer = currentPlayer === player1 ? player2 : player1;
        return {status: "continue", winner: null};
   }
   // co kontroler zwraca na zewnatrz
   return {playRound, getBoard: gameBoard.getBoard, getCurrentPlayer}
}
