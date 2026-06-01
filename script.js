const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const cells = document.querySelectorAll('.cell');

// Estado do Jogo
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "☀️"; // ☀️ = Solar, 💨 = Eólica
let isGameActive = true;

const winningConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
    [0, 4, 8], [2, 4, 6]             // Diagonais
];

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    if (board[clickedCellIndex] !== "" || !isGameActive) {
        return;
    }

    board[clickedCellIndex] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    
    // Aplica a classe certa para a cor do tema
    if (currentPlayer === "☀️") {
        clickedCell.classList.add('solar');
    } else {
        clickedCell.classList.add('eolica');
    }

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
        const nomeEnergia = currentPlayer === "☀️" ? "Energia Solar" : "Energia Eólica";
        statusElement.textContent = `${nomeEnergia} abasteceu a rede! 🌍🌱`;
        statusElement.style.color = "#10b981";
        isGameActive = false;
        return;
    }

    let roundDraw = !board.includes("");
    if (roundDraw) {
        statusElement.textContent = "Matriz equilibrada! Empate limpo 🤝";
        statusElement.style.color = "#fbbf24";
        isGameActive = false;
        return;
    }

    // Alterna o turno
    currentPlayer = currentPlayer === "☀️" ? "💨" : "☀️";
    const proximaEnergia = currentPlayer === "☀️" ? "Energia Solar (☀️)" : "Energia Eólica (💨)";
    statusElement.textContent = `Vez da ${proximaEnergia}`;
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "☀️";
    isGameActive = true;
    statusElement.textContent = `Vez da Energia Solar (☀️)`;
    statusElement.style.color = "#f1f5f9";
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('solar', 'eolica');
    });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);