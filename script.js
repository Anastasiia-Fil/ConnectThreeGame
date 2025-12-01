// ====== Connect 3 Game Script ======

// Game board state: 6 rows x 3 columns
let board = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
  ["", "", ""],
  ["", "", ""]
];

// Current player: "red" or "yellow"
let currentPlayer = "red";
let gameOver = false; // flag to stop game after win

// DOM elements
const winnerDiv = document.getElementById("winner");
const columns = [
  document.querySelectorAll("#col-0 .cell"),
  document.querySelectorAll("#col-1 .cell"),
  document.querySelectorAll("#col-2 .cell")
];

// ====== Event listeners for clicking columns ======
document.getElementById("col-0").addEventListener("click", () => dropDisc(0));
document.getElementById("col-1").addEventListener("click", () => dropDisc(1));
document.getElementById("col-2").addEventListener("click", () => dropDisc(2));

// ====== Drop disc function (top-down animation) ======
function dropDisc(col) {
  if (gameOver) return;

  // Start from bottom row (row index 5)
  for (let row = 5; row >= 0; row--) {
    if (board[row][col] === "") {
      board[row][col] = currentPlayer;
      updateBoard();

      // Check for winner
      if (checkWinner(row, col)) {
        winnerDiv.textContent = `${currentPlayer.toUpperCase()} WINS! 🎉`;
        gameOver = true;
      } else {
        switchPlayer();
      }
      return;
    }
  }

  alert("Column is full!");
}

// ====== Update board visually ======
function updateBoard() {
  for (let col = 0; col < 3; col++) {
    for (let row = 0; row < 6; row++) {
      const cell = columns[col][row];
      if (board[row][col] === "red") cell.style.backgroundColor = "var(--red-color)";
      else if (board[row][col] === "yellow") cell.style.backgroundColor = "var(--yellow-color)";
      else cell.style.backgroundColor = "var(--empty-color)";
    }
  }
}

// ====== Switch player ======
function switchPlayer() {
  currentPlayer = currentPlayer === "red" ? "yellow" : "red";
}

// ====== Check winner ======
function checkWinner(row, col) {
  const color = board[row][col];

  // Horizontal check
  let count = 0;
  for (let c = 0; c < 3; c++) {
    count = (board[row][c] === color) ? count + 1 : 0;
    if (count === 3) return true;
  }

  // Vertical check
  count = 0;
  for (let r = 0; r < 6; r++) {
    count = (board[r][col] === color) ? count + 1 : 0;
    if (count === 3) return true;
  }

  // Diagonal right check (\)
  count = 0;
  let startRow = row;
  let startCol = col;
  // Move to top-left most
  while (startRow > 0 && startCol > 0) {
    startRow--;
    startCol--;
  }
  // Count along diagonal
  while (startRow < 6 && startCol < 3) {
    count = (board[startRow][startCol] === color) ? count + 1 : 0;
    if (count === 3) return true;
    startRow++;
    startCol++;
  }

  // Diagonal left check (/)
  count = 0;
  startRow = row;
  startCol = col;
  // Move to top-right most
  while (startRow > 0 && startCol < 2) {
    startRow--;
    startCol++;
  }
  // Count along diagonal
  while (startRow < 6 && startCol >= 0) {
    count = (board[startRow][startCol] === color) ? count + 1 : 0;
    if (count === 3) return true;
    startRow++;
    startCol--;
  }

  return false; // no winner
}

// ====== Restart game ======
document.getElementById("restart").addEventListener("click", () => {
  board = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
  ];
  currentPlayer = "red";
  gameOver = false;
  winnerDiv.textContent = "";
  updateBoard();
});
