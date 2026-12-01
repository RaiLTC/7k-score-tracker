// The PBE check (run with `npm test`).

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pbeIn } from '../src/rules/pbe.js';

test('the PBE is told by its server', () => {
	assert.equal(pbeIn(['https://a.ppy.sh/1', 'https://pbe.oss.idle.rhythmgamers.net/v1/me', 'https://oss.idle.rhythmgamers.net/x']), true);
	assert.equal(pbeIn(['https://api.oss.idle.rhythmgamers.net/v1/me', 'https://na.oss.idle.rhythmgamers.net/v1/me', 'https://a.ppy.sh/1']), false);
	assert.equal(pbeIn(['not a url', '']), false);
});
