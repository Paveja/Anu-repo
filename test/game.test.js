import test from 'node:test';
import assert from 'node:assert/strict';
import { createGame, takeTurn } from '../src/game.js';

test('creates a game with players waiting off the board', () => {
  const game = createGame(['  Ada ', 'Lin']);

  assert.deepEqual(game.players.map(({ name, position }) => [name, position]), [
    ['Ada', 0],
    ['Lin', 0],
  ]);
  assert.equal(game.currentPlayer, 0);
  assert.equal(game.finished, false);
});

test('moves to the next player after a regular roll', () => {
  const game = takeTurn(createGame(['Ada', 'Lin']), 3);

  assert.equal(game.players[0].position, 3);
  assert.equal(game.currentPlayer, 1);
  assert.equal(game.lastTurn.landed, 3);
});

test('climbs a ladder and slides down a snake', () => {
  const afterLadder = takeTurn(createGame(['Ada', 'Lin']), 4);
  const nearSnake = {
    ...afterLadder,
    players: afterLadder.players.map((player, index) =>
      index === 1 ? { ...player, position: 14 } : player,
    ),
    currentPlayer: 1,
  };
  const afterSnake = takeTurn(nearSnake, 3);

  assert.equal(afterLadder.players[0].position, 14);
  assert.equal(afterLadder.lastTurn.jumpType, 'ladder');
  assert.equal(afterSnake.players[1].position, 7);
  assert.equal(afterSnake.lastTurn.jumpType, 'snake');
});

test('does not move when a roll would overshoot square 100', () => {
  const game = createGame(['Ada', 'Lin']);
  game.players[0].position = 96;
  const afterRoll = takeTurn(game, 5);

  assert.equal(afterRoll.players[0].position, 96);
  assert.equal(afterRoll.lastTurn.overshoot, true);
  assert.equal(afterRoll.lastTurn.position, 96);
});

test('finishes only on an exact roll of square 100 and blocks later turns', () => {
  const game = createGame(['Ada', 'Lin']);
  game.players[0].position = 98;
  const afterRoll = takeTurn(game, 2);

  assert.equal(afterRoll.players[0].position, 100);
  assert.equal(afterRoll.finished, true);
  assert.equal(afterRoll.winner, 'Ada');
  assert.equal(afterRoll.winnerIndex, 0);
  assert.throws(() => takeTurn(afterRoll, 1), /already finished/);
});

test('rejects invalid player lists, names, and dice rolls', () => {
  assert.throws(() => createGame(['Solo']), /2 to 4/);
  assert.throws(() => createGame(['Ada', ' ']), /needs a name/);
  assert.throws(() => takeTurn(createGame(['Ada', 'Lin']), 0), /integer from 1 to 6/);
});
