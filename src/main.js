import { BOARD_SIZE, LADDERS, SNAKES, createGame, takeTurn } from './game.js';

const board = document.querySelector('#board');
const setupView = document.querySelector('#setup-view');
const playView = document.querySelector('#play-view');
const setupForm = document.querySelector('#setup-form');
const playerCount = document.querySelector('#player-count');
const playerNameFields = document.querySelector('#player-name-fields');
const turnHeading = document.querySelector('#turn-heading');
const diceValue = document.querySelector('#dice-value');
const diceCaption = document.querySelector('#dice-caption');
const turnMessage = document.querySelector('#turn-message');
const turnCount = document.querySelector('#turn-count');
const playerList = document.querySelector('#player-list');
const rollButton = document.querySelector('#roll-button');
const newGameButton = document.querySelector('#new-game-button');

const playerColors = ['coral', 'blue', 'gold', 'violet'];
let game = null;
let playerNames = [];

function cellCoordinates(square) {
  const band = Math.floor((square - 1) / 10);
  const offset = (square - 1) % 10;
  return {
    row: 10 - band,
    column: band % 2 === 0 ? offset + 1 : 10 - offset,
  };
}

function buildBoard() {
  for (let square = 1; square <= BOARD_SIZE; square += 1) {
    const cell = document.createElement('li');
    const { row, column } = cellCoordinates(square);
    const ladderEnd = LADDERS[square];
    const snakeEnd = SNAKES[square];
    cell.className = 'board-cell';
    cell.dataset.square = String(square);
    cell.style.gridRow = String(row);
    cell.style.gridColumn = String(column);

    if (ladderEnd) cell.classList.add('board-cell-ladder');
    if (snakeEnd) cell.classList.add('board-cell-snake');
    if (square === 1) cell.classList.add('board-cell-start');
    if (square === BOARD_SIZE) cell.classList.add('board-cell-finish');

    const number = document.createElement('span');
    number.className = 'cell-number';
    number.textContent = String(square);
    cell.append(number);

    if (ladderEnd || snakeEnd) {
      const marker = document.createElement('span');
      marker.className = `cell-marker ${ladderEnd ? 'marker-ladder' : 'marker-snake'}`;
      marker.setAttribute('aria-hidden', 'true');
      marker.textContent = ladderEnd ? `↗${ladderEnd}` : `↘${snakeEnd}`;
      cell.append(marker);
    }

    const tokens = document.createElement('span');
    tokens.className = 'cell-tokens';
    cell.append(tokens);
    board.append(cell);
  }
}

function renderNameFields() {
  playerNameFields.replaceChildren();
  const count = Number(playerCount.value);

  for (let index = 0; index < count; index += 1) {
    const field = document.createElement('div');
    field.className = 'name-field';

    const label = document.createElement('label');
    const input = document.createElement('input');
    const inputId = `player-name-${index + 1}`;
    label.className = 'field-label';
    label.htmlFor = inputId;
    label.textContent = `Player ${index + 1}`;
    input.id = inputId;
    input.name = 'player-name';
    input.type = 'text';
    input.maxLength = 16;
    input.autocomplete = 'off';
    input.required = true;
    input.value = playerNames[index] || '';
    input.placeholder = `Player ${index + 1}`;

    field.append(label, input);
    playerNameFields.append(field);
  }
}

function renderBoard() {
  const playerAtSquare = new Map();
  if (game) {
    game.players.forEach((player, index) => {
      if (player.position > 0) {
        const occupants = playerAtSquare.get(player.position) || [];
        occupants.push({ ...player, index });
        playerAtSquare.set(player.position, occupants);
      }
    });
  }

  for (const cell of board.children) {
    const square = Number(cell.dataset.square);
    const tokens = cell.querySelector('.cell-tokens');
    const occupants = playerAtSquare.get(square) || [];
    tokens.replaceChildren();

    for (const player of occupants) {
      const token = document.createElement('span');
      token.className = `player-token token-${playerColors[player.index]}`;
      token.textContent = player.name.slice(0, 1).toLocaleUpperCase();
      token.setAttribute('aria-hidden', 'true');
      tokens.append(token);
    }

    const landmark = LADDERS[square]
      ? ` Ladder to ${LADDERS[square]}.`
      : SNAKES[square]
        ? ` Snake down to ${SNAKES[square]}.`
        : '';
    const occupantNames = occupants.map(({ name }) => name).join(', ');
    const playerDescription = occupantNames ? ` ${occupantNames} here.` : '';
    cell.setAttribute('aria-label', `Square ${square}.${landmark}${playerDescription}`);
  }
}

function renderPlayerList() {
  playerList.replaceChildren();
  game.players.forEach((player, index) => {
    const item = document.createElement('li');
    const badge = document.createElement('span');
    const details = document.createElement('span');
    const name = document.createElement('span');
    const position = document.createElement('span');
    const isCurrent = index === game.currentPlayer && !game.finished;

    item.className = `player-item${isCurrent ? ' player-item-current' : ''}`;
    badge.className = `player-badge token-${playerColors[index]}`;
    badge.textContent = player.name.slice(0, 1).toLocaleUpperCase();
    badge.setAttribute('aria-hidden', 'true');
    details.className = 'player-details';
    name.className = 'player-name';
    name.textContent = player.name;
    position.className = 'player-position';
    position.textContent = player.position === 0 ? 'At the start' : `Square ${player.position}`;
    details.append(name, position);
    item.append(badge, details);

    if (isCurrent) {
      const turnTag = document.createElement('span');
      turnTag.className = 'turn-tag';
      turnTag.textContent = 'UP';
      item.append(turnTag);
    } else if (game.winnerIndex === index) {
      const winnerTag = document.createElement('span');
      winnerTag.className = 'turn-tag winner-tag';
      winnerTag.textContent = 'WINNER';
      item.append(winnerTag);
    }

    playerList.append(item);
  });
}

function turnSummary(lastTurn) {
  const { playerName, roll, from, position, jumpType, jumpFrom, won, overshoot } = lastTurn;
  if (won) return `${playerName} rolled ${roll} and reached square 100 — what a win!`;
  if (jumpType === 'ladder') return `${playerName} rolled ${roll}, landed on ${jumpFrom}, and climbed to ${position}.`;
  if (jumpType === 'snake') return `${playerName} rolled ${roll}, landed on ${jumpFrom}, and slid back to ${position}.`;
  if (overshoot) return `${playerName} rolled ${roll}, but needs an exact roll to finish. Staying on ${from}.`;
  if (from === 0) return `${playerName} rolled ${roll} and stepped onto square ${position}.`;
  return `${playerName} rolled ${roll} and moved to square ${position}.`;
}

function renderGame() {
  if (!game) return;
  const currentPlayer = game.players[game.currentPlayer];
  turnHeading.textContent = game.finished ? `${game.winner} wins!` : `${currentPlayer.name}'s turn`;
  turnCount.textContent = `${game.turnNumber} ${game.turnNumber === 1 ? 'turn' : 'turns'}`;
  rollButton.disabled = game.finished;
  rollButton.innerHTML = game.finished
    ? 'Game finished <span aria-hidden="true">✦</span>'
    : 'Roll the dice <span aria-hidden="true">⚄</span>';

  if (game.lastTurn) {
    diceValue.textContent = String(game.lastTurn.roll);
    diceCaption.textContent = game.finished ? 'We have a winner!' : 'That was the roll';
    turnMessage.textContent = turnSummary(game.lastTurn);
  } else {
    diceValue.textContent = '—';
    diceCaption.textContent = 'Tap the button to roll';
    turnMessage.textContent = `${currentPlayer.name} is up first. Good luck!`;
  }

  renderPlayerList();
  renderBoard();
}

playerCount.addEventListener('change', renderNameFields);

setupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  playerNames = [...playerNameFields.querySelectorAll('input')].map((input) => input.value.trim());
  game = createGame(playerNames);
  setupView.hidden = true;
  playView.hidden = false;
  renderGame();
  rollButton.focus();
});

rollButton.addEventListener('click', () => {
  if (!game || game.finished) return;
  const roll = Math.floor(Math.random() * 6) + 1;
  game = takeTurn(game, roll);
  renderGame();
});

newGameButton.addEventListener('click', () => {
  if (!playerNames.length) return;
  game = createGame(playerNames);
  renderGame();
  rollButton.focus();
});

buildBoard();
renderNameFields();
renderBoard();
