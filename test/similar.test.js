// Similar level (run with `npm test`).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { nearLevel } from '../src/rules/similar.js';

const map = { perMinute: 1000, base: { ln: 800, jacks: 200 } };
// players: [ln level, jacks level, ln base, jacks base]
const players = [['ln', 'jacks'], [[80, 50, 900, 100], [90, 60, 700, 300], [82, null, 1000, null]]];

test('only players near your level count, per skill', () => {
	const r = nearLevel(map, players, { ln: 81, jacks: 59 }, 1);
	assert.deepEqual(r.base, { ln: 950, jacks: 300 });
	assert.equal(r.players, 3);
	assert.equal(r.perMinute, 1250);
});

test('nobody near: left out', () => {
	assert.equal(nearLevel(map, players, { ln: 10, jacks: 10 }, 2), null);
	assert.equal(nearLevel(map, undefined, { ln: 80 }, 1), null);
});
