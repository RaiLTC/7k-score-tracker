// Similar level (Shared): each map's base XP from only the players whose level, in each skill, was near yours. Plain
// JavaScript so the tests can run it directly (npm test).

import { num, totalOf } from './logic.js';

/** A map's players as the server keeps them: the skills once, then per player [level, …, base XP, …] in that order.
 *  @typedef {[skills: string[], players: (number | null)[][]]} Players */

/** @param {number[]} xs */
const median = (xs) => {
	const s = [...xs].sort((a, b) => a - b), mid = s.length >> 1;
	return s.length % 2 ? /** @type {number} */ (s[mid]) : (/** @type {number} */ (s[mid - 1]) + /** @type {number} */ (s[mid])) / 2;
};

/**
 * A map at a rate from only the players near your levels: per skill, the players whose level in it was within `range`
 * of yours (their median base XP); its XP per minute scaled by what's left of its base XP. Null when nobody was near.
 * @param {{ perMinute: number, base: Record<string, number> }} m the map as everyone's plays make it
 * @param {Players | undefined} players @param {Record<string, number>} mine your level in each skill
 * @param {number} range @returns {{ base: Record<string, number>, players: number, perMinute: number } | null}
 */
export const nearLevel = (m, players, mine, range) => {
	if (!players || !Array.isArray(players[0]) || !Array.isArray(players[1])) return null;
	const [skills, list] = players, n = skills.length;
	/** @type {Record<string, number>} */
	const base = {};
	const near = new Set();
	skills.forEach((sk, i) => {
		const my = mine[sk];
		if (typeof my !== 'number') return;
		/** @type {number[]} */
		const values = [];
		list.forEach((p, j) => {
			const lv = p[i], b = p[n + i];
			if (lv == null || b == null || Math.abs(lv - my) > range) return;
			values.push(b);
			near.add(j);
		});
		if (values.length) base[sk] = median(values);
	});
	if (!near.size) return null;
	const all = totalOf(m.base);
	return { base, players: near.size, perMinute: all > 0 ? (num(m.perMinute) * totalOf(base)) / all : 0 };
};
