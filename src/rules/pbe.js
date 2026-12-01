// The PBE (the game's test build): its plays end at once (instant skip), so they can't be shared. Plain JavaScript so
// the tests can run it directly (npm test).

/** Whether the game talks to the PBE's server (pbe.oss.idle.rhythmgamers.net), from the addresses it has fetched.
 *  @param {string[]} urls */
export const pbeIn = (urls) => urls.some((u) => {
	try {
		return new URL(u).hostname.startsWith('pbe.');
	} catch {
		return false;
	}
});
