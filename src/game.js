export const BOARD_SIZE = 100;

export const LADDERS = Object.freeze({
  4: 14,
  9: 31,
  20: 38,
  28: 84,
  40: 59,
  51: 67,
  63: 81,
  71: 91,
});

export const SNAKES = Object.freeze({
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 24,
  93: 73,
  95: 75,
  99: 78,
});

export function createGame(playerNames) {
  if (!Array.isArray(playerNames) || playerNames.length < 2 || playerNames.length > 4) {
    throw new RangeError('A game needs 2 to 4 players.');
  }

  const players = playerNames.map((name, index) => {
    if (typeof name !== 'string' || !name.trim()) {
      throw new TypeError('Every player needs a name.');
    }

    return {
      id: `player-${index + 1}`,
      name: name.trim(),
      position: 0,
    };
  });

  return {
    players,
    currentPlayer: 0,
    finished: false,
    winner: null,
    winnerIndex: null,
    lastTurn: null,
    turnNumber: 0,
  };
}

export function takeTurn(game, roll) {
  if (game.finished) {
    throw new Error('The game is already finished.');
  }
  if (!Number.isInteger(roll) || roll < 1 || roll > 6) {
    throw new RangeError('A dice roll must be an integer from 1 to 6.');
  }

  const player = game.players[game.currentPlayer];
  const from = player.position;
  const landed = from + roll;
  const overshoot = landed > BOARD_SIZE;
  let position = overshoot ? from : landed;
  let jumpType = null;
  let jumpFrom = null;

  if (!overshoot && Object.hasOwn(LADDERS, position)) {
    jumpFrom = position;
    position = LADDERS[position];
    jumpType = 'ladder';
  } else if (!overshoot && Object.hasOwn(SNAKES, position)) {
    jumpFrom = position;
    position = SNAKES[position];
    jumpType = 'snake';
  }

  const players = game.players.map((entry, index) =>
    index === game.currentPlayer ? { ...entry, position } : entry,
  );
  const won = position === BOARD_SIZE;
  const lastTurn = {
    playerIndex: game.currentPlayer,
    playerName: player.name,
    roll,
    from,
    landed: overshoot ? null : landed,
    position,
    jumpType,
    jumpFrom,
    overshoot,
    won,
  };

  return {
    ...game,
    players,
    currentPlayer: won ? game.currentPlayer : (game.currentPlayer + 1) % players.length,
    finished: won,
    winner: won ? player.name : null,
    winnerIndex: won ? game.currentPlayer : null,
    lastTurn,
    turnNumber: game.turnNumber + 1,
  };
}
