# Updating the stats

1. In a browser signed in to ESPN, open fantasy.espn.com and run in the console:
   load `tools/engine.min.js` (from raw.githubusercontent.com), then
   `GridironEngine.fetchLeague(get, 339804)` with a `get` that fetches
   `https://lm-api-reads.fantasy.espn.com/apis/v3/games/ffl` + path using `credentials: 'include'`.
   Save the result as JSON (gzip is fine).
2. Update `tools/blurbs2026.json` (hand-written 2026 draft and trade write-ups; trades by index).
3. `node tools/build.mjs raw.json.gz ../league-grader "Nov. 26, 2026"` (needs a checkout of league-grader for the engine).
4. Commit `index.html`. GitHub Pages serves it at https://msilverberg1401.github.io/gridiron/.
