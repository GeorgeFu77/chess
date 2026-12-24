// Keeps the app working without internet. The page itself always tries the internet first, so updates show up right away.
const CODE = 'code-1798120279984'; // the build puts its own number here
const FILES = ["assets/index-C-W56at5.js","assets/ahead-D8yX6t6r.js","assets/analysis-B3XoKIl1.js","assets/answers-DLJrLx0r.js","assets/attack-DoNl_72K.js","assets/basics-BQcjoPTU.js","assets/blackd4-DjT0oKv-.js","assets/blacke4-BqH2tAP5.js","assets/board-CVhzYTpU.js","assets/bots-Bp29QrZe.js","assets/bundler-BbR_oGW1.js","assets/card-DjWW2bBP.js","assets/chart-DFPbIxqW.js","assets/chess-Cg_M_KH7.js","assets/chesscom-Y-Ti31Ca.js","assets/d4-BANO43u9.js","assets/e4-D4JVBcM8.js","assets/endgames-B-3Tm3vx.js","assets/engine-BE8JZU3R.js","assets/engine-CSbfwpjj.js","assets/explain-CuGpadYh.js","assets/eyes-CXfRmZOz.js","assets/famous-CesodfT-.js","assets/friend-DVKdwSXH.js","assets/friends-5pXQQkEI.js","assets/friends-DfOQP86h.js","assets/games-Cgxgo1_I.js","assets/heat-sLar5RYO.js","assets/home-DXUiqc97.js","assets/learn-CDVdNoO4.js","assets/legends-BuQ92JtD.js","assets/lichess-BU47y5iD.js","assets/middlegames-imhCFII6.js","assets/mistakes-CMzpmA65.js","assets/move-S6sMDRhJ.js","assets/opening-TI71q6V-.js","assets/openings-DpzrWkci.js","assets/openings-uHbm_9zV.js","assets/plans-CScnzv82.js","assets/play-Dm8qkxn6.js","assets/praise-D8jse8s_.js","assets/puzzles-B-9ivyLs.js","assets/puzzles-HuqHPP17.js","assets/race-GGlvwuFv.js","assets/report-BJm1G3lA.js","assets/report-CL5ElgBf.js","assets/results-K8GzeriZ.js","assets/review-22boXl5_.js","assets/review-BaZXxMCt.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/rules-DO-sH3CX.js","assets/rush-D1B_Gipx.js","assets/scout-D_ZCWkoF.js","assets/shield-DJMTBGXF.js","assets/solve-Ch5G2KY5.js","assets/solver-BsQeIc5W.js","assets/start-DTVybLY6.js","assets/tactics-C8jm01Gz.js","assets/traps-DL9kqWzn.js","assets/tree-BiKh4dXq.js","assets/tree-DPOrC-cZ.js","assets/trophies-CVUDL8lc.js","assets/unfinished-BGGY3Yqo.js","assets/unfinished-CXxJqb6u.js","assets/wood-CdUcbp_7.js","assets/you-BqDlvppH.js","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/index-NU81rgpl.css"]; // and the files it's made of here
const LATER = ["puzzles/daily.txt","puzzles/index.json","engine/stockfish-19-lite-single.js","engine/stockfish-19-lite-single.wasm","art/tiles/bishop-black.webp","art/tiles/bishop-white.webp","art/tiles/duel-black.webp","art/tiles/duel-white.webp","art/tiles/fallen-black.webp","art/tiles/fallen-white.webp","art/tiles/knight-black.webp","art/tiles/knight-white.webp","art/tiles/pawns-black.webp","art/tiles/pawns-white.webp","art/tiles/queen-black.webp","art/tiles/queen-white.webp","art/tiles/rook-black.webp","art/tiles/rook-white.webp","art/pieces/wood/bB.webp","art/pieces/wood/bK.webp","art/pieces/wood/bN.webp","art/pieces/wood/bP.webp","art/pieces/wood/bQ.webp","art/pieces/wood/bR.webp","art/pieces/wood/wB.webp","art/pieces/wood/wK.webp","art/pieces/wood/wN.webp","art/pieces/wood/wP.webp","art/pieces/wood/wQ.webp","art/pieces/wood/wR.webp","art/pieces/ivory/bB.webp","art/pieces/ivory/bK.webp","art/pieces/ivory/bN.webp","art/pieces/ivory/bP.webp","art/pieces/ivory/bQ.webp","art/pieces/ivory/bR.webp","art/pieces/ivory/wB.webp","art/pieces/ivory/wK.webp","art/pieces/ivory/wN.webp","art/pieces/ivory/wP.webp","art/pieces/ivory/wQ.webp","art/pieces/ivory/wR.webp","art/pieces/gold/bB.webp","art/pieces/gold/bK.webp","art/pieces/gold/bN.webp","art/pieces/gold/bP.webp","art/pieces/gold/bQ.webp","art/pieces/gold/bR.webp","art/pieces/gold/wB.webp","art/pieces/gold/wK.webp","art/pieces/gold/wN.webp","art/pieces/gold/wP.webp","art/pieces/gold/wQ.webp","art/pieces/gold/wR.webp","art/pieces/frost/bB.webp","art/pieces/frost/bK.webp","art/pieces/frost/bN.webp","art/pieces/frost/bP.webp","art/pieces/frost/bQ.webp","art/pieces/frost/bR.webp","art/pieces/frost/wB.webp","art/pieces/frost/wK.webp","art/pieces/frost/wN.webp","art/pieces/frost/wP.webp","art/pieces/frost/wQ.webp","art/pieces/frost/wR.webp","art/pieces/chrome/bB.webp","art/pieces/chrome/bK.webp","art/pieces/chrome/bN.webp","art/pieces/chrome/bP.webp","art/pieces/chrome/bQ.webp","art/pieces/chrome/bR.webp","art/pieces/chrome/wB.webp","art/pieces/chrome/wK.webp","art/pieces/chrome/wN.webp","art/pieces/chrome/wP.webp","art/pieces/chrome/wQ.webp","art/pieces/chrome/wR.webp","art/pieces/candy/bB.webp","art/pieces/candy/bK.webp","art/pieces/candy/bN.webp","art/pieces/candy/bP.webp","art/pieces/candy/bQ.webp","art/pieces/candy/bR.webp","art/pieces/candy/wB.webp","art/pieces/candy/wK.webp","art/pieces/candy/wN.webp","art/pieces/candy/wP.webp","art/pieces/candy/wQ.webp","art/pieces/candy/wR.webp","art/kings/0-s.webp","art/kings/0.webp","art/kings/1-s.webp","art/kings/1.webp","art/kings/2-s.webp","art/kings/2.webp","art/kings/3-s.webp","art/kings/3.webp","art/kings/4-s.webp","art/kings/4.webp","art/kings/5-s.webp","art/kings/5.webp","art/kings/6-s.webp","art/kings/6.webp","art/kings/7-s.webp","art/kings/7.webp","art/kings/mask-base.webp","art/kings/mask-body.webp","art/kings/mask-collar.webp","art/kings/mask-cross.webp","art/kings/mask-crown.webp","art/kings/mask-waist.webp","art/bots/bandit.webp","art/bots/checkers.webp","art/bots/copycat.webp","art/bots/doc.webp","art/bots/frost.webp","art/bots/gallop.webp","art/bots/london.webp","art/bots/machine.webp","art/bots/nibbles.webp","art/bots/pip.webp","art/bots/shelly.webp","art/bots/snooze.webp","art/bots/stockfish.webp","art/bots/vex.webp","art/boards/marble.webp","art/boards/slate.webp","art/boards/walnut.webp"]; // the engine and the pictures, which it gets when nothing else is going on
const STUFF = 'stuff-1'; // pictures, puzzles and the engine: used from here, refreshed quietly

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CODE).then((c) => c.addAll(['./', ...FILES])).catch(() => {}));
});
// The page says when it's done loading, and which puzzles are at your level.
self.addEventListener('message', (e) => e.waitUntil(stockUp([...e.data.puzzles.map((n) => `puzzles/${Number(n)}.txt`), ...(e.data.all ? LATER : [])])));
async function stockUp(files) {
  const c = await caches.open(STUFF);
  for (const f of files) if (!(await c.match(f))) await c.add(f).catch(() => {});
}
self.addEventListener('activate', (e) => {
  e.waitUntil(Promise.all([self.clients.claim(), caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CODE && k !== STUFF).map((k) => caches.delete(k))))]));
});
self.addEventListener('fetch', (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  if (request.mode === 'navigate') return e.respondWith(page(request));
  e.respondWith(url.pathname.includes('/assets/') ? kept(request) : quick(e, request));
});

const keep = async (name, key, res) => {
  if (res.ok && res.status === 200) await (await caches.open(name)).put(key, res);
};
async function page(request) {
  try {
    const res = await fetch(request);
    keep(CODE, './', res.clone());
    return res;
  } catch {
    return (await caches.match('./')) ?? Response.error();
  }
}
/** Files whose name changes when they change. */
async function kept(request) {
  const hit = await caches.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  keep(CODE, request, res.clone());
  return res;
}
async function quick(e, request) {
  const hit = await caches.match(request);
  const fresh = fetch(request).then((res) => (keep(STUFF, request, res.clone()), res));
  if (!hit) return fresh;
  e.waitUntil(fresh.catch(() => {}));
  return hit;
}
