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

console.log(checkRow([["X","X","X"],["O","O",""],["","",""]]));
console.log(checkRow([["","",""],["","",""],["","",""]]));
console.log(checkRow([["X","O","X"],["O","X","O"],["O","X","O"]]));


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




console.log(checkColumn([["O","X",""],["O","X",""],["O","","X"]])); // "O"
console.log(checkColumn([["","",""],["","",""],["","",""]]));      // null
console.log(checkColumn([["X","X","X"],["O","O",""],["","",""]])); // null





function checkLeftDiagonal(board) {
  let isWin = true
  const sign = board[0][0]
  console.log(board.length)
  if(sign === '') return null
  for(let i = 0; i < board.length; i++){
    if(board[i][i] !== sign) return null
  }
  return sign
}
console.log(checkLeftDiagonal([["X","O",""],["O","X",""],["","","X"]])); // "X"
console.log(checkLeftDiagonal([["","",""],["","",""],["","",""]]));      // null
console.log(checkLeftDiagonal([["X","O",""],["O","X",""],["","","O"]])); // null

function checkRightDiagonal(board) {
  const sign = board[0][board.length - 1]
  if(sign === '') return null 
  for(let i = 0; i < board.length; i++){
    let j = board.length - 1 - i
    if(sign !== board[i][j]) return null
  }
  return sign
}
console.log(checkRightDiagonal([["","","O"],["","O",""],["O","",""]])); // "O"
console.log(checkRightDiagonal([["","",""],["","",""],["","",""]]));    // null
console.log(checkRightDiagonal([["X","","O"],["","X",""],["O","","X"]])); // null


function isBoardFull(board){
  return board.every(row => !row.includes(""))
}

console.log(isBoardFull([["","","O"],["","O",""],["O","",""]])) //false
console.log(isBoardFull([["X","X","X"],["X","X","X"],["X","X","X"]])) //true



function checkWinner(board){ 
 return  checkColumn(board) || checkRightDiagonal(board) ||
   checkLeftDiagonal(board) || checkRow(board)
}

console.log(checkWinner([["X","O",""],["X","O",""],["X","","O"]])); // X
console.log(checkWinner([["O","O","O"],["X","",""],["X","O","O"]])); // O
