// Keeps the app working without internet. The page itself always tries the internet first, so updates show up right away.
const CODE = 'code-1798152057224'; // the build puts its own number here
const FILES = ["assets/index-IdLX9_02.js","assets/ahead-C0_rr_YH.js","assets/analysis-BQwPTyA6.js","assets/answers-DLJrLx0r.js","assets/attack-DoNl_72K.js","assets/basics-BQcjoPTU.js","assets/blackd4-DjT0oKv-.js","assets/blacke4-BqH2tAP5.js","assets/board-8nqOLwWE.js","assets/bots-Bp29QrZe.js","assets/brain-Dv3QeNgU.js","assets/bundler-BbR_oGW1.js","assets/card-iZQk54Uu.js","assets/chart-DI0m6OmA.js","assets/chess-Cg_M_KH7.js","assets/chesscom-Y-Ti31Ca.js","assets/d4-BANO43u9.js","assets/develop-BXq4v3Hr.js","assets/e4-D4JVBcM8.js","assets/endgames-DXzbSXCu.js","assets/engine-BE8JZU3R.js","assets/engine-sb-Bsizv.js","assets/explain-Bu-t0WLu.js","assets/eyes-BxigzyrS.js","assets/famous-CesodfT-.js","assets/friend-DS7YGP2_.js","assets/friends-BuFAt6xK.js","assets/friends-DELJio-z.js","assets/gambits-CVt-FjmM.js","assets/gambits-DKtEvRoN.js","assets/games-DncTOIoT.js","assets/heat-BChLC7o8.js","assets/home-DQY_C3GL.js","assets/learn-BEx0czOs.js","assets/legends-DK8IkSSo.js","assets/lichess-C2myDexk.js","assets/middlegames-BYNOzBWV.js","assets/mind-BpA2u-S7.js","assets/mistakes-Dlc3fISz.js","assets/move-BSmcx0py.js","assets/opening-DKiT383k.js","assets/openings-CnOiRR54.js","assets/openings-uHbm_9zV.js","assets/plans-CScnzv82.js","assets/play-CRK25PN7.js","assets/praise-D1LF22C1.js","assets/puzzles-Bd8CnO_s.js","assets/puzzles-ByRxmDjk.js","assets/race-CJACjhrs.js","assets/relay-r-fd9qgp.js","assets/report-0pwltx0H.js","assets/report-D2QNVdIe.js","assets/results-K8GzeriZ.js","assets/review-CtpcKinw.js","assets/review-DEnDsYu_.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/rules-DO-sH3CX.js","assets/rush-Bv8FEgYB.js","assets/scout-DiH_uHly.js","assets/shield-BX8_4y_o.js","assets/solve-wLc0e53I.js","assets/solver-BzoQ2x49.js","assets/start-DZD6AxXN.js","assets/tactics-C8jm01Gz.js","assets/traps-DL9kqWzn.js","assets/tree-B2nW9epu.js","assets/tree-Dgu0uEQA.js","assets/trophies-QBz5-R2O.js","assets/twin-Ba5-bcEB.js","assets/unfinished-BbuFqyEy.js","assets/unfinished-DJ2SxYWF.js","assets/wood-BbLX6bMl.js","assets/you-RCpxBJ8q.js","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/index-CRiwrxiI.css"]; // and the files it's made of here
const LATER = ["puzzles/daily.txt","puzzles/index.json","engine/stockfish-19-lite-single.js","engine/stockfish-19-lite-single.wasm","art/tiles/bishop-black.webp","art/tiles/bishop-white.webp","art/tiles/duel-black.webp","art/tiles/duel-white.webp","art/tiles/fallen-black.webp","art/tiles/fallen-white.webp","art/tiles/jump-black.webp","art/tiles/jump-white.webp","art/tiles/knight-black.webp","art/tiles/knight-white.webp","art/tiles/look-black.webp","art/tiles/look-white.webp","art/tiles/pawns-black.webp","art/tiles/pawns-white.webp","art/tiles/plan-black.webp","art/tiles/plan-white.webp","art/tiles/queen-black.webp","art/tiles/queen-white.webp","art/tiles/rook-black.webp","art/tiles/rook-white.webp","art/tiles/table-black.webp","art/tiles/table-white.webp","art/tiles/trap-black.webp","art/tiles/trap-white.webp","art/pieces/wood/bB.webp","art/pieces/wood/bK.webp","art/pieces/wood/bN.webp","art/pieces/wood/bP.webp","art/pieces/wood/bQ.webp","art/pieces/wood/bR.webp","art/pieces/wood/wB.webp","art/pieces/wood/wK.webp","art/pieces/wood/wN.webp","art/pieces/wood/wP.webp","art/pieces/wood/wQ.webp","art/pieces/wood/wR.webp","art/pieces/ivory/bB.webp","art/pieces/ivory/bK.webp","art/pieces/ivory/bN.webp","art/pieces/ivory/bP.webp","art/pieces/ivory/bQ.webp","art/pieces/ivory/bR.webp","art/pieces/ivory/wB.webp","art/pieces/ivory/wK.webp","art/pieces/ivory/wN.webp","art/pieces/ivory/wP.webp","art/pieces/ivory/wQ.webp","art/pieces/ivory/wR.webp","art/pieces/gold/bB.webp","art/pieces/gold/bK.webp","art/pieces/gold/bN.webp","art/pieces/gold/bP.webp","art/pieces/gold/bQ.webp","art/pieces/gold/bR.webp","art/pieces/gold/wB.webp","art/pieces/gold/wK.webp","art/pieces/gold/wN.webp","art/pieces/gold/wP.webp","art/pieces/gold/wQ.webp","art/pieces/gold/wR.webp","art/pieces/frost/bB.webp","art/pieces/frost/bK.webp","art/pieces/frost/bN.webp","art/pieces/frost/bP.webp","art/pieces/frost/bQ.webp","art/pieces/frost/bR.webp","art/pieces/frost/wB.webp","art/pieces/frost/wK.webp","art/pieces/frost/wN.webp","art/pieces/frost/wP.webp","art/pieces/frost/wQ.webp","art/pieces/frost/wR.webp","art/pieces/chrome/bB.webp","art/pieces/chrome/bK.webp","art/pieces/chrome/bN.webp","art/pieces/chrome/bP.webp","art/pieces/chrome/bQ.webp","art/pieces/chrome/bR.webp","art/pieces/chrome/wB.webp","art/pieces/chrome/wK.webp","art/pieces/chrome/wN.webp","art/pieces/chrome/wP.webp","art/pieces/chrome/wQ.webp","art/pieces/chrome/wR.webp","art/pieces/candy/bB.webp","art/pieces/candy/bK.webp","art/pieces/candy/bN.webp","art/pieces/candy/bP.webp","art/pieces/candy/bQ.webp","art/pieces/candy/bR.webp","art/pieces/candy/wB.webp","art/pieces/candy/wK.webp","art/pieces/candy/wN.webp","art/pieces/candy/wP.webp","art/pieces/candy/wQ.webp","art/pieces/candy/wR.webp","art/kings/0-s.webp","art/kings/0.webp","art/kings/1-s.webp","art/kings/1.webp","art/kings/2-s.webp","art/kings/2.webp","art/kings/3-s.webp","art/kings/3.webp","art/kings/4-s.webp","art/kings/4.webp","art/kings/5-s.webp","art/kings/5.webp","art/kings/6-s.webp","art/kings/6.webp","art/kings/7-s.webp","art/kings/7.webp","art/kings/mask-base.webp","art/kings/mask-body.webp","art/kings/mask-collar.webp","art/kings/mask-cross.webp","art/kings/mask-crown.webp","art/kings/mask-waist.webp","art/bots/bandit.webp","art/bots/checkers.webp","art/bots/copycat.webp","art/bots/doc.webp","art/bots/frost.webp","art/bots/gallop.webp","art/bots/london.webp","art/bots/machine.webp","art/bots/morph-bishop-idle.webp","art/bots/morph-bishop-mad.webp","art/bots/morph-bishop-ouch.webp","art/bots/morph-bishop-smug.webp","art/bots/morph-bishop-think.webp","art/bots/morph-bishop-wow.webp","art/bots/morph-bishop.webp","art/bots/morph-king-idle.webp","art/bots/morph-king-mad.webp","art/bots/morph-king-ouch.webp","art/bots/morph-king-smug.webp","art/bots/morph-king-think.webp","art/bots/morph-king-wow.webp","art/bots/morph-king.webp","art/bots/morph-pawn-idle.webp","art/bots/morph-pawn-mad.webp","art/bots/morph-pawn-ouch.webp","art/bots/morph-pawn-smug.webp","art/bots/morph-pawn-think.webp","art/bots/morph-pawn-wow.webp","art/bots/morph-pawn.webp","art/bots/morph-queen-idle.webp","art/bots/morph-queen-mad.webp","art/bots/morph-queen-ouch.webp","art/bots/morph-queen-smug.webp","art/bots/morph-queen-think.webp","art/bots/morph-queen-wow.webp","art/bots/morph-queen.webp","art/bots/morph-rook-idle.webp","art/bots/morph-rook-mad.webp","art/bots/morph-rook-ouch.webp","art/bots/morph-rook-smug.webp","art/bots/morph-rook-think.webp","art/bots/morph-rook-wow.webp","art/bots/morph-rook.webp","art/bots/nibbles.webp","art/bots/pip.webp","art/bots/shelly.webp","art/bots/snooze.webp","art/bots/stockfish.webp","art/bots/vex.webp","art/boards/marble.webp","art/boards/slate.webp","art/boards/walnut.webp"]; // the engine and the pictures, which it gets when nothing else is going on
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
