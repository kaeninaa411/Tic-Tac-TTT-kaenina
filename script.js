document.addEventListener('DOMContentLoaded', () => {
    // Game State Variables
    const cells = document.querySelectorAll('.cell');
    const statusDisplay = document.getElementById('status');
    const resetButton = document.getElementById('reset-btn');

    let gameActive = true;
    let currentPlayer = 'X'; // 'X' starts the game
    let gameState = ['', '', '', '', '', '', '', '', '']; // Represents the 9 cells

    // Winning conditions: all possible lines (rows, columns, diagonals)
    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    // --- Core Functions ---

    /**
     * Updates the status message displayed above the board.
     * @param {string} message - The message to display.
     */
    const updateStatus = (message) => {
        statusDisplay.innerHTML = message;
    };

    /**
     * Handles a single cell click by the player.
     * @param {object} clickedCellEvent - The click event object.
     */
    const handleCellClick = (clickedCellEvent) => {
        const clickedCell = clickedCellEvent.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

        // Check if the cell is already played or if the game is over
        if (gameState[clickedCellIndex] !== '' || !gameActive) {
            return;
        }

        // Place the mark and update state
        gameState[clickedCellIndex] = currentPlayer;
        clickedCell.innerHTML = currentPlayer;
        clickedCell.classList.add(currentPlayer); // Add class for styling (X or O color)

        // Check for win or draw
        handleResultValidation();
    };

    /**
     * Checks if the game has been won or drawn.
     */
    const handleResultValidation = () => {
        let roundWon = false;
        let winningLine = null;

        // Loop through all winning conditions
        for (let i = 0; i < winningConditions.length; i++) {
            const winCondition = winningConditions[i];
            let a = gameState[winCondition[0]];
            let b = gameState[winCondition[1]];
            let c = gameState[winCondition[2]];

            // Skip if any cell in the condition is empty
            if (a === '' || b === '' || c === '') {
                continue;
            }

            // Check for a match
            if (a === b && b === c) {
                roundWon = true;
                winningLine = winCondition;
                break;
            }
        }

        if (roundWon) {
            updateStatus(`Player <span style="color: ${currentPlayer === 'X' ? 'var(--color-player-x)' : 'var(--color-player-o)'}">${currentPlayer}</span> Wins!`);
            gameActive = false;

            // Apply win animation class to the winning cells
            winningLine.forEach(index => {
                cells[index].classList.add('win');
            });
            return;
        }

        // Check for a Draw (no empty cells left)
        let roundDraw = !gameState.includes('');
        if (roundDraw) {
            updateStatus('Game Draw!');
            gameActive = false;
            return;
        }

        // If no win or draw, switch players
        handlePlayerChange();
    };

    /**
     * Switches the current player and updates the status message.
     */
    const handlePlayerChange = () => {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateStatus(`Player <span style="color: ${currentPlayer === 'X' ? 'var(--color-player-x)' : 'var(--color-player-o)'}">${currentPlayer}</span>'s Turn`);
    };

    /**
     * Resets the game to the initial state.
     */
    const handleRestartGame = () => {
        gameActive = true;
        currentPlayer = 'X';
        gameState = ['', '', '', '', '', '', '', '', ''];
        updateStatus("Player X's Turn");

        cells.forEach(cell => {
            cell.innerHTML = '';
            cell.classList.remove('X', 'O', 'win'); // Remove all player/win classes
        });
    };

    // --- Event Listeners ---
    cells.forEach(cell => cell.addEventListener('click', handleCellClick));
    resetButton.addEventListener('click', handleRestartGame);
});