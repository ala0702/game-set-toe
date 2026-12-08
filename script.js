"use strict";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

console.log("lets go");

const ROWS = 3;
const COL = 3;

const gameBoard = (function gameBoradFactory() {
    const board = []
    for(let i = 0; i < ROWS; i++){
        board[i] = []
        for(let j = 0; j < COL; j++){
            board[i][j] = ""
        }
    }

    function getBoard(){
        const copyBoard = []
        for (let i = 0; i < ROWS; i++ ){
            copyBoard[i] = []
            for(let j = 0; j < COL; j++){
                copyBoard[i][j] = board[i][j]
            }
        }
        return copyBoard
    }

    function isEmpty(row, col){
        if(board[row][col] != "") return false
        return true
    }

    function putSign(row, col, sign){
        if ((row < 0 || row >= board.length) ||(col < 0 || col >= board[0].length)){
            throw new RangeError("Row or col out of board size!")
        }
        if(isEmpty(row, col)){
            board[row][col] = sign
            return true
        }
        else return false
    }

    function resetBoard(){
        board.forEach(element => {
            element.fill("")
        });
    }
    function isBoardFull(){
        return board.every(row => !row.includes(""))
    }

    return {getBoard, putSign, resetBoard, isBoardFull};

})();


gameBoard.putSign(1,0, 'X')
console.log(gameBoard.getBoard())
gameBoard.putSign(0,0, 'O')
console.log(gameBoard.getBoard())
gameBoard.putSign(0,1, 'O')
console.log(gameBoard.getBoard())
gameBoard.resetBoard()
console.log(gameBoard.getBoard())

const gameboardcopy = gameBoard.getBoard()
gameboardcopy[2][2] = '4'
console.log(gameBoard.getBoard())
console.log(gameboardcopy)


function createPlayer(nick, sign){
    const getNick= () => nick;
    const getSign = () => sign;
    return {getNick, getSign}
} 

const player1 = createPlayer("Ola", "X");
const player2 = createPlayer("Kuba", "O");
console.log(player1.getNick(), player1.getSign());
console.log(player2.getNick(), player2.getSign());
console.log(player1.nick);


const judge = (function gameJudge(){
    function checkRow(board) {
        for (let i = 0; i < board.length; i++) {
            const sign = board[i][0];
            if (sign === "") continue;
            let isWin = true;
            for (let j = 1; j < board.length; j++) {
            if (board[i][j] !== sign) {
                isWin = false;
            }
            }
            if (isWin === true) return sign;
        }
        return null;
    }
    function checkColumn(board) {
        for (let i = 0; i < board.length; i++) {
            const sign = board[0][i];
            if (sign === "") continue;
            let isWin = true;
            for (let j = 1; j < board.length; j++) {
            if (board[j][i] !== sign) {
                isWin = false;
            }
        }
        if (isWin === true) return sign;
    }
    return null;
    } 
    function checkLeftDiagonal(board) {
        const sign = board[0][0]
        if(sign === '') return null
        for(let i = 0; i < board.length; i++){
            if(board[i][i] !== sign) return null
        }
        return sign
    } 
    function checkRightDiagonal(board) {
        const sign = board[0][board.length - 1]
        if(sign === '') return null 
        for(let i = 0; i < board.length; i++){
            let j = board.length - 1 - i
            if(sign !== board[i][j]) return null
        }
        return sign
    }

    function checkWinner(board){ 
    return  checkColumn(board) || checkRightDiagonal(board) ||
    checkLeftDiagonal(board) || checkRow(board)
    }
    return {checkWinner}
})();

function gameController(player1, player2){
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


const game1 = gameController(player1, player2)
console.log(game1.playRound(0,0)) // continue
console.log(game1.playRound(2,0)) // occupied
console.log(game1.playRound(0,1)) // continue
console.log(game1.playRound(1,1)) // continue
console.log(game1.playRound(0,2)) // win
console.log(game1.playRound(0,2)) // over

function isValidCell(row, col, size) {
  if (!Number.isInteger(row) || !Number.isInteger(col)) return false;
  if ((row <0 || row>= size) || (col <0 || col>= size)) return false;
  return true;
}
// nie musi byc modulem bo nie zraca obiektu i nie chowa danych! nikt  z zewnatrz nie wola jej metod
async function runTerminalGame(){
    // pyta o niki 
    //program musi poczekac ale js ma jeden watek wiec operacje asynchroniczne, zpaytaj gracza i jak odpowie to idz dalej
    const rl = readline.createInterface({input, output})

    const nick1 = await rl.question("1st nick:")
    const nick2 = await rl.question("2nd nick:")
    //tworzy dwa obiekty player i i player 2
    const player1 = createPlayer(nick1, "X")
    const player2 = createPlayer(nick2, "O")
    // stworzenie kontrolera
    let game = gameController(player1, player2)
    let result;
    // z get board wyswietla tablice przez kontroler
    do{
        const board = game.getBoard();
        console.table(board);
        //wyswietlam curent player
        let current_nick = game.getCurrentPlayer().getNick()
        console.log(`${current_nick}`)
        // teskt row i col, Number() ale Number("abc") daje NaN! a Number("") daje 0, (number.isintiger)
        const row = Number(await rl.question("row:"))
        const col = Number(await rl.question("column:"))
        if (!isValidCell(row, col, board.length)){
            continue
        }
        // controller play round
        result = game.playRound(row, col)
        if(result?.status === "occupied"){
            console.warn('select one more time!')
        }
    // co robie z tym co zostanie zwrocone?
    // continue -> aaktualizuje plansze i pytam ponownie gracza
    // occupied _> pytam ponownie, pole zajete informacja
    // win -> komunikat koncowy, narysowanie planszy
    // over
    // draw -> kominikat koncowy, 
    // win, draw -> po komunikacie proponuje: jeszcze raz (nowy kontroller z tymi samymi graczami) inaczej program sie konczy

    }while(result?.status !== "win" && result?.status !== "draw")
    //win
    const board = game.getBoard();
    console.table(board)
    if(result?.status === "win") console.log(`${result.winner.getNick()} is the champion!`)
    if(result?.status === "draw") console.log("you were eualy good:)) congrats")
    rl.close()
}


runTerminalGame()





