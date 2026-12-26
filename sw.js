// Keeps the app working without internet. The page itself always tries the internet first, so updates show up right away.
const CODE = 'code-1798269565605'; // the build puts its own number here
const FILES = ["assets/index-DREHMMFG.js","assets/ahead-M_jI9XJb.js","assets/analysis-tjC9eSfc.js","assets/answers-DLJrLx0r.js","assets/attack-DoNl_72K.js","assets/basics-BQcjoPTU.js","assets/blackd4-DjT0oKv-.js","assets/blacke4-BqH2tAP5.js","assets/board-Bd5sf97P.js","assets/bots-Bp29QrZe.js","assets/brain-Db51LMOI.js","assets/bundler-BbR_oGW1.js","assets/card-D3FhiE77.js","assets/challenge-COzDSq1J.js","assets/challenge-UbB3hnWu.js","assets/chart-DfmJebVg.js","assets/chess-Cg_M_KH7.js","assets/chesscom-BW5JHRG0.js","assets/d4-BANO43u9.js","assets/develop-C2CWBoI2.js","assets/e4-D4JVBcM8.js","assets/endgames-DxVBhPWB.js","assets/engine-BE8JZU3R.js","assets/engine-sb-Bsizv.js","assets/explain-Bu-t0WLu.js","assets/eyes-CPiEh7Ph.js","assets/famous-CesodfT-.js","assets/friend-DSOD6wCs.js","assets/friends-FPHQQn6j.js","assets/friends-hWFpGg85.js","assets/gambits-D4fSZUhc.js","assets/gambits-UE0km8gR.js","assets/games-hgue613Y.js","assets/heat-CqQ0p_vC.js","assets/history-CMt782E1.js","assets/home-D9uhvwAo.js","assets/learn-BDSrWDIX.js","assets/legends-Bdgr2UGG.js","assets/lichess-C1pxwaRX.js","assets/middlegames-Ba2ptH6V.js","assets/mind-B3rAbmCB.js","assets/mistakes-Dincs9AY.js","assets/move-nyyS62_5.js","assets/opening-DKiT383k.js","assets/openings-BK3dee7b.js","assets/openings-uHbm_9zV.js","assets/plans-CScnzv82.js","assets/play-D2R5WpUB.js","assets/praise-D1LF22C1.js","assets/puzzles-BIhOvQF4.js","assets/puzzles-T2WfsuGf.js","assets/race-Dp569Wc1.js","assets/relay-r-fd9qgp.js","assets/report-By6N4qhB.js","assets/report-C2euJNjc.js","assets/results-K8GzeriZ.js","assets/review-B4ZQ0g_9.js","assets/review-DHeLP2lT.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/rules-DO-sH3CX.js","assets/rush-CQ0xrN3t.js","assets/scout-C6_kbzVD.js","assets/shield-BhtKuCyZ.js","assets/solve-DxzkOiv0.js","assets/solver-CMUlDMAM.js","assets/start-m2RpBmPz.js","assets/tactics-C8jm01Gz.js","assets/traps-DL9kqWzn.js","assets/tree-B0a92-_o.js","assets/tree-Cr25w5je.js","assets/trophies-B6QW8sq6.js","assets/twin-CYf2OlS2.js","assets/unfinished-Cl0QAChJ.js","assets/unfinished-zkOwELIU.js","assets/wood-DYxyKmjt.js","assets/you-DbakeDgc.js","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/index-ChlD3Diq.css"]; // and the files it's made of here
const LATER = ["puzzles/daily.txt","puzzles/index.json","engine/stockfish-19-lite-single.js","engine/stockfish-19-lite-single.wasm","art/tiles/bishop-black.webp","art/tiles/bishop-white.webp","art/tiles/duel-black.webp","art/tiles/duel-white.webp","art/tiles/fallen-black.webp","art/tiles/fallen-white.webp","art/tiles/jump-black.webp","art/tiles/jump-white.webp","art/tiles/knight-black.webp","art/tiles/knight-white.webp","art/tiles/look-black.webp","art/tiles/look-white.webp","art/tiles/pawns-black.webp","art/tiles/pawns-white.webp","art/tiles/plan-black.webp","art/tiles/plan-white.webp","art/tiles/queen-black.webp","art/tiles/queen-white.webp","art/tiles/rook-black.webp","art/tiles/rook-white.webp","art/tiles/swords-black.webp","art/tiles/swords-white.webp","art/tiles/table-black.webp","art/tiles/table-white.webp","art/tiles/trap-black.webp","art/tiles/trap-white.webp","art/kings/0-s.webp","art/kings/0.webp","art/kings/1-s.webp","art/kings/1.webp","art/kings/2-s.webp","art/kings/2.webp","art/kings/3-s.webp","art/kings/3.webp","art/kings/4-s.webp","art/kings/4.webp","art/kings/5-s.webp","art/kings/5.webp","art/kings/6-s.webp","art/kings/6.webp","art/kings/7-s.webp","art/kings/7.webp","art/kings/mask-base.webp","art/kings/mask-body.webp","art/kings/mask-collar.webp","art/kings/mask-cross.webp","art/kings/mask-crown.webp","art/kings/mask-waist.webp","art/bots/bandit.webp","art/bots/checkers.webp","art/bots/copycat.webp","art/bots/doc.webp","art/bots/frost.webp","art/bots/gallop.webp","art/bots/london.webp","art/bots/machine.webp","art/bots/morph-bishop-idle.webp","art/bots/morph-bishop-mad.webp","art/bots/morph-bishop-ouch.webp","art/bots/morph-bishop-smug.webp","art/bots/morph-bishop-think.webp","art/bots/morph-bishop-wow.webp","art/bots/morph-bishop.webp","art/bots/morph-king-idle.webp","art/bots/morph-king-mad.webp","art/bots/morph-king-ouch.webp","art/bots/morph-king-smug.webp","art/bots/morph-king-think.webp","art/bots/morph-king-wow.webp","art/bots/morph-king.webp","art/bots/morph-pawn-idle.webp","art/bots/morph-pawn-mad.webp","art/bots/morph-pawn-ouch.webp","art/bots/morph-pawn-smug.webp","art/bots/morph-pawn-think.webp","art/bots/morph-pawn-wow.webp","art/bots/morph-pawn.webp","art/bots/morph-queen-idle.webp","art/bots/morph-queen-mad.webp","art/bots/morph-queen-ouch.webp","art/bots/morph-queen-smug.webp","art/bots/morph-queen-think.webp","art/bots/morph-queen-wow.webp","art/bots/morph-queen.webp","art/bots/morph-rook-idle.webp","art/bots/morph-rook-mad.webp","art/bots/morph-rook-ouch.webp","art/bots/morph-rook-smug.webp","art/bots/morph-rook-think.webp","art/bots/morph-rook-wow.webp","art/bots/morph-rook.webp","art/bots/nibbles.webp","art/bots/pip.webp","art/bots/shelly.webp","art/bots/snooze.webp","art/bots/stockfish.webp","art/bots/vex.webp"]; // the engine and the pictures, which it gets when nothing else is going on
const STUFF = 'stuff-1'; // pictures, puzzles and the engine: used from here, refreshed quietly

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CODE).then((c) => c.addAll([new Request('./', { cache: 'reload' }), ...FILES])).catch(() => {}));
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

const HOME = new URL('./', location).pathname;
const keep = async (name, key, res) => {
  if (res.ok && res.status === 200) await (await caches.open(name)).put(key, res);
};
/** The app is one page. The ones to read (openings and so on) are pages of their own, and without internet you only get those you've seen. */
async function page(request) {
  const app = new URL(request.url).pathname === HOME;
  try {
    const res = await fetch(request.url, { cache: 'no-cache' }); // GitHub lets browsers hold on to a page for ten minutes, so ask if there's a newer one
    if (res.redirected) return Response.redirect(res.url);
    keep(CODE, app ? './' : request, res.clone());
    return res;
  } catch {
    return (await caches.match(app ? './' : request)) ?? (app ? Response.error() : Response.redirect(HOME));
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
