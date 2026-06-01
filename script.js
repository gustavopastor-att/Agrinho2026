const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const cells = document.querySelectorAll('.cell');

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

// Combinações possíveis para vencer (linhas, colunas e diagonais)
const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
    [0, 4, 8], [2, 4, 6]             // Diagonais
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // Impede o clique se a célula já estiver ocupada ou o jogo tiver acabado
    if (board[clickedCellIndex] !== "" || !isGameActive) {
        return;
    }

    // Atualiza o estado interno e o visual da célula
    board[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());

    checkResult();
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        let a = board[winCondition[0]];
        let b = board[winCondition[1]];
        let c = board[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusElement.textContent = `Jogador ${currentPlayer} Venceu! 🎉`;
        statusElement.style.color = "#2ecc71";
        isGameActive = false;
        return;
    }

    // Verifica se deu empate (velha)
    let roundDraw = !board.includes("");
    if (roundDraw) {
        statusElement.textContent = "Empate! 🤝";
        statusElement.style.color = "#f39c12";
        isGameActive = false;
        return;
    }

    // Alterna o turno do jogador
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusElement.textContent = `Vez do jogador ${currentPlayer}`;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    isGameActive = true;
    statusElement.textContent = `Vez do jogador ${currentPlayer}`;
    statusElement.style.color = "#fff";
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('x', 'o');
    });
}

// Ouvintes de eventos (Event Listeners)
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);