import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

import { createPlayer } from "../player.js";
import { gameController } from "../gameController.js";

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
