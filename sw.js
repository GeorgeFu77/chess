// Keeps the app working without internet. The page itself always tries the internet first, so updates show up right away.
const CODE = 'code-1798397833364'; // the build puts its own number here
const FILES = ["assets/index-D0Xk6rGR.js","assets/ahead-DFjImg09.js","assets/analysis-D6rfxPvx.js","assets/answers-qvlAPX3c.js","assets/attack-VTSxWOU9.js","assets/basics-BQcjoPTU.js","assets/blackd4-Niken3L-.js","assets/blacke4-B1_DEvzx.js","assets/board-D8mL5tIC.js","assets/bots-Bp29QrZe.js","assets/brain-BiFVHQQp.js","assets/bundler-BbR_oGW1.js","assets/card-DNG-gDeH.js","assets/cards-Dj3095iv.js","assets/challenge-Bmtc36XY.js","assets/challenge-DWk94GLr.js","assets/chart-D2rjDAct.js","assets/chesscom-BW5JHRG0.js","assets/d4-BQXlU7IC.js","assets/develop-C2Aw8hN5.js","assets/duel-B4H-ScwW.js","assets/e4-DThn3azO.js","assets/endgames-CamqWcC8.js","assets/endings-BE6kHAJB.js","assets/engine-BE8JZU3R.js","assets/engine-sb-Bsizv.js","assets/explain-DxZ8lOLV.js","assets/eyes-BX8oXiRr.js","assets/famous-CesodfT-.js","assets/friend-C6GEwVa5.js","assets/friends-DJWGpKNh.js","assets/friends-DQ-3z5ir.js","assets/gambits-Ddj9wQgB.js","assets/gambits-viaZoIS5.js","assets/games-CIeq99s2.js","assets/heat-fhbqauBA.js","assets/history-DbcqKN0g.js","assets/home-S2IBFLGM.js","assets/learn-azepY3Xe.js","assets/legends-B3HyiF3n.js","assets/lesson-CCstJgs2.js","assets/lichess-DIjsvH3I.js","assets/make-BSURn6xZ.js","assets/middlegames-DCfJqcyR.js","assets/mind-C59aoPys.js","assets/mistakes-D4O4Fpt7.js","assets/morph-TddLtTWx.js","assets/move-BRO2KPpb.js","assets/moves-BPDxrOSq.js","assets/opening-X0femqag.js","assets/openings-B6WMTCVy.js","assets/openings-CFmWXdt6.js","assets/plan-BDA_fwsY.js","assets/plan-C6ONFzXz.js","assets/planmake-CIqCpPjf.js","assets/plans-DJhf4kve.js","assets/play-CyaZrhoH.js","assets/praise-BH4vmTkK.js","assets/puzzles-BDSnnzxC.js","assets/race-DmAtFx_D.js","assets/relay-r-fd9qgp.js","assets/report-B6k3CScr.js","assets/report-C70D1o6l.js","assets/results-CBPLlFEJ.js","assets/review-DA0oKWYU.js","assets/review-DnjSJsIX.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/rules-DO-sH3CX.js","assets/rush-An6r4gnY.js","assets/scan-e0377vwN.js","assets/scout-CHV1wiqC.js","assets/shield-CieOikyy.js","assets/solve-Dc3cKGFA.js","assets/solver-1iOmvFs6.js","assets/start-CKhBjzQF.js","assets/step-xXa3SZgd.js","assets/tactics-Cn5iheKj.js","assets/traps-BD3Et1mi.js","assets/tree-B0a92-_o.js","assets/tree-D2fUPzQ4.js","assets/trophies-DAlmzr76.js","assets/twin-BYSKTkqK.js","assets/unfinished-FLb1NetV.js","assets/wood-X213xAtQ.js","assets/you-D1HFbJRX.js","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/cards-3ChPANIF.css","assets/index-DxhycPmi.css"]; // and the files it's made of here
const LATER = ["puzzles/daily.txt","puzzles/index.json","puzzles/shield.txt","engine/stockfish-19-lite-single.js","engine/stockfish-19-lite-single.wasm","course/after.json","course/break.json","course/castle.json","course/file.json","course/king.json","course/lift.json","course/outpost.json","course/passed.json","course/pin.json","course/route.json","course/save.json","course/seventh.json","course/small.json","course/stop.json","course/tempo.json","course/trade.json","course/wall.json","course/weak.json","course/worst.json","art/tiles/bishop-black.webp","art/tiles/bishop-white.webp","art/tiles/duel-black.webp","art/tiles/duel-white.webp","art/tiles/fallen-black.webp","art/tiles/fallen-white.webp","art/tiles/jump-black.webp","art/tiles/jump-white.webp","art/tiles/knight-black.webp","art/tiles/knight-white.webp","art/tiles/look-black.webp","art/tiles/look-white.webp","art/tiles/pawns-black.webp","art/tiles/pawns-white.webp","art/tiles/plan-black.webp","art/tiles/plan-white.webp","art/tiles/queen-black.webp","art/tiles/queen-white.webp","art/tiles/rook-black.webp","art/tiles/rook-white.webp","art/tiles/swords-black.webp","art/tiles/swords-white.webp","art/tiles/table-black.webp","art/tiles/table-white.webp","art/tiles/trap-black.webp","art/tiles/trap-white.webp","art/kings/0-s.webp","art/kings/0.webp","art/kings/1-s.webp","art/kings/1.webp","art/kings/2-s.webp","art/kings/2.webp","art/kings/3-s.webp","art/kings/3.webp","art/kings/4-s.webp","art/kings/4.webp","art/kings/5-s.webp","art/kings/5.webp","art/kings/6-s.webp","art/kings/6.webp","art/kings/7-s.webp","art/kings/7.webp","art/kings/mask-base.webp","art/kings/mask-body.webp","art/kings/mask-collar.webp","art/kings/mask-cross.webp","art/kings/mask-crown.webp","art/kings/mask-waist.webp","art/bots/bandit.webp","art/bots/checkers.webp","art/bots/copycat.webp","art/bots/doc.webp","art/bots/frost.webp","art/bots/gallop.webp","art/bots/london.webp","art/bots/machine.webp","art/bots/morph-bishop-idle.webp","art/bots/morph-bishop-mad.webp","art/bots/morph-bishop-ouch.webp","art/bots/morph-bishop-smug.webp","art/bots/morph-bishop-think.webp","art/bots/morph-bishop-wow.webp","art/bots/morph-bishop.webp","art/bots/morph-king-idle.webp","art/bots/morph-king-mad.webp","art/bots/morph-king-ouch.webp","art/bots/morph-king-smug.webp","art/bots/morph-king-think.webp","art/bots/morph-king-wow.webp","art/bots/morph-king.webp","art/bots/morph-pawn-idle.webp","art/bots/morph-pawn-mad.webp","art/bots/morph-pawn-ouch.webp","art/bots/morph-pawn-smug.webp","art/bots/morph-pawn-think.webp","art/bots/morph-pawn-wow.webp","art/bots/morph-pawn.webp","art/bots/morph-queen-idle.webp","art/bots/morph-queen-mad.webp","art/bots/morph-queen-ouch.webp","art/bots/morph-queen-smug.webp","art/bots/morph-queen-think.webp","art/bots/morph-queen-wow.webp","art/bots/morph-queen.webp","art/bots/morph-rook-idle.webp","art/bots/morph-rook-mad.webp","art/bots/morph-rook-ouch.webp","art/bots/morph-rook-smug.webp","art/bots/morph-rook-think.webp","art/bots/morph-rook-wow.webp","art/bots/morph-rook.webp","art/bots/nibbles.webp","art/bots/pip.webp","art/bots/shelly.webp","art/bots/snooze.webp","art/bots/stockfish.webp","art/bots/vex.webp"]; // the engine and the pictures, which it gets when nothing else is going on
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
