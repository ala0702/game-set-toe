// tests/judge.test.js
import { judge } from "../src/judge.js";

function test(name, board, expected) {
  const actual = judge.checkWinner(board);
  const ok = actual === expected;
  console.log(`${ok ? "OK  " : "FAIL"} ${name}: expected ${expected}, got ${actual}`);
}

// puste i bez zwycięzcy
test("pusta plansza", [["","",""],["","",""],["","",""]], null);
test("remis (pełna, brak linii)", [["X","O","X"],["X","O","O"],["O","X","X"]], null);
test("pełna, brak linii 2", [["X","O","X"],["O","X","O"],["O","X","O"]], null);
test("prawie przekątna", [["X","O",""],["O","X",""],["","","O"]], null);

// rzędy
test("górny rząd X", [["X","X","X"],["O","O",""],["","",""]], "X");
test("górny rząd O", [["O","O","O"],["X","",""],["X","O","O"]], "O");

// kolumny
test("lewa kolumna O", [["O","X",""],["O","X",""],["O","","X"]], "O");
test("lewa kolumna X", [["X","O",""],["X","O",""],["X","","O"]], "X");

// przekątne
test("lewa przekątna X", [["X","O",""],["O","X",""],["","","X"]], "X");
test("prawa przekątna O", [["","","O"],["","O",""],["O","",""]], "O");
test("obie przekątne zaczęte, wygrywa lewa", [["X","","O"],["","X",""],["O","","X"]], "X");

// plansza N×N
test("4×4 przekątna X", [["X","","",""],["","X","",""],["","","X",""],["","","","X"]], "X");
test("4×4 rząd niepełny", [["O","O","O",""],["","","",""],["","","",""],["","","",""]], null);