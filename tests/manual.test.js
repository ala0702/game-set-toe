import { gameBoard } from "../src/gameBoard.js"
import { createPlayer } from "../src/player.js"
import { gameController } from "../src/gameController.js"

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



const player1 = createPlayer("Ola", "X");
const player2 = createPlayer("Kuba", "O");
console.log(player1.getNick(), player1.getSign());
console.log(player2.getNick(), player2.getSign());
console.log(player1.nick);




const game1 = gameController(player1, player2)
console.log(game1.playRound(0,0)) // continue
console.log(game1.playRound(2,0)) // occupied
console.log(game1.playRound(0,1)) // continue
console.log(game1.playRound(1,1)) // continue
console.log(game1.playRound(0,2)) // win
console.log(game1.playRound(0,2)) // over









