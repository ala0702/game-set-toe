export const judge = (function gameJudge(){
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
