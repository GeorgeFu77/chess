// Keeps the app working without internet. The page itself always tries the internet first, so updates show up right away.
const CODE = 'code-1798398421093'; // the build puts its own number here
const FILES = ["assets/index-DOePJzSS.js","assets/ahead-jmGcVpkX.js","assets/analysis-B_0Mir90.js","assets/answers-qvlAPX3c.js","assets/attack-VTSxWOU9.js","assets/basics-BQcjoPTU.js","assets/blackd4-Niken3L-.js","assets/blacke4-B1_DEvzx.js","assets/board-Qk-WiLp3.js","assets/bots-Bp29QrZe.js","assets/brain-BKAiEJAq.js","assets/bundler-BbR_oGW1.js","assets/card-BRRE8lQM.js","assets/cards-DjSsk_DZ.js","assets/challenge-CL3QzR_2.js","assets/challenge-D-tRhWw3.js","assets/chart-DR39wuI_.js","assets/chesscom-BW5JHRG0.js","assets/d4-BQXlU7IC.js","assets/develop-RKk3ygnA.js","assets/duel-B6ub66Ah.js","assets/e4-DThn3azO.js","assets/endgames-Bpa0009z.js","assets/endings-BE6kHAJB.js","assets/engine-BE8JZU3R.js","assets/engine-sb-Bsizv.js","assets/explain-D7loEPZg.js","assets/eyes-Dzyc6JgU.js","assets/famous-CesodfT-.js","assets/friend-CbuF5GoS.js","assets/friends-C6RhOurM.js","assets/friends-GaCxJUyR.js","assets/gambits-BtgQqKTo.js","assets/gambits-viaZoIS5.js","assets/games-DBaQkWiZ.js","assets/heat-BtDJ0FcR.js","assets/history-Pl5WYb21.js","assets/home-BgFz457R.js","assets/learn-BAp2KMdZ.js","assets/legends-Bn2Uo2CG.js","assets/lesson-BdL1L3-p.js","assets/lichess-DJ_4KyLu.js","assets/make-DsGeozqz.js","assets/middlegames-K4F4a7dZ.js","assets/mind-B83am3Gj.js","assets/mistakes-0j5OHgzZ.js","assets/morph-BiQMNui3.js","assets/move-Go9oeSnV.js","assets/moves-BPDxrOSq.js","assets/opening-X0femqag.js","assets/openings-B6WMTCVy.js","assets/openings-DWLXhipK.js","assets/plan-BJJfAvY0.js","assets/plan-BopsUigB.js","assets/planmake-CHGRudGl.js","assets/plans-DJhf4kve.js","assets/play-BqoSuz4P.js","assets/praise-Ti0xqxZw.js","assets/puzzles-CPZhTF9x.js","assets/race-C9WbwOJV.js","assets/relay-r-fd9qgp.js","assets/report-BkMp0OBa.js","assets/report-DL2ZoANJ.js","assets/results-CBPLlFEJ.js","assets/review-B020CFUV.js","assets/review-B23n7OuD.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/rules-DO-sH3CX.js","assets/rush-t8UJAImA.js","assets/scan-_B-FrX5r.js","assets/scout-DxMxlCBA.js","assets/shield-CL38BXOD.js","assets/solve-Blzx_Rh0.js","assets/solver-Cr4ctnE8.js","assets/start-B26CMT24.js","assets/step-BWSsxMAv.js","assets/tactics-Cn5iheKj.js","assets/traps-BD3Et1mi.js","assets/tree-B0a92-_o.js","assets/tree-Bf1KMENs.js","assets/trophies-WhpJNoeF.js","assets/twin-BqnxmkZn.js","assets/unfinished-D286v8MJ.js","assets/wood-Dojrj7iG.js","assets/you-DQav4OZW.js","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/cards-3ChPANIF.css","assets/index-DxhycPmi.css"]; // and the files it's made of here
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
