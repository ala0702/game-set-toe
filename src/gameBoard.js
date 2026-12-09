const ROWS = 3;
const COL = 3;

export const gameBoard = (function gameBoradFactory() {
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

