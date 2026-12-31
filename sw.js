// Keeps the app working without internet. The page itself always tries the internet first, so updates show up right away.
const CODE = 'code-1798681400032'; // the build puts its own number here
const FILES = ["assets/index-CrbMDnLa.js","assets/ahead-Dd-v02aI.js","assets/analysis-uLBbY1Go.js","assets/answers-qvlAPX3c.js","assets/attack-VTSxWOU9.js","assets/basics-BQcjoPTU.js","assets/blackd4-Niken3L-.js","assets/blacke4-B1_DEvzx.js","assets/board-DFvqSeU_.js","assets/bots-B3ewQyJB.js","assets/brain-MOtrDRFP.js","assets/bundler-BbR_oGW1.js","assets/card-BRSHPeNj.js","assets/cards-DWSpHYOV.js","assets/challenge-BeHaFO_5.js","assets/challenge-DuwEt7jv.js","assets/chart-CPjmYPZi.js","assets/chesscom-BW5JHRG0.js","assets/d4-BQXlU7IC.js","assets/daily-C1F6Y4fR.js","assets/develop-B7T-m3ej.js","assets/duel-CBqJ6Nyp.js","assets/e4-DThn3azO.js","assets/endgames-Ch8JnZ65.js","assets/endings-BE6kHAJB.js","assets/engine-BE8JZU3R.js","assets/engine-jEg-2NMD.js","assets/explain-CZKMbc6T.js","assets/eyes-DL4ZIeiE.js","assets/famous-CesodfT-.js","assets/friend-D8_l6Knx.js","assets/friends-0fTVkrAQ.js","assets/friends-CFsTO0pw.js","assets/gambits-DsuoLpcs.js","assets/gambits-viaZoIS5.js","assets/games-BBDzTFEp.js","assets/hard-eREItd1g.js","assets/heat-VeLiNbOL.js","assets/history-xv-h1H69.js","assets/home-Bm-9jmzK.js","assets/learn-D7uiB74m.js","assets/legends-KQczvf3T.js","assets/lesson-DxLXkIVR.js","assets/lichess-Bq5zHvAs.js","assets/like-DYB7Jcxk.js","assets/make-C4cVc16X.js","assets/meter-DtqR-Cja.js","assets/middlegames-BAs7lbCC.js","assets/mind-CAxPh5wO.js","assets/missed-DgNd2RQv.js","assets/mistakes-DfHIH4kK.js","assets/morph-CWzWyCwT.js","assets/move-CzkiDXUT.js","assets/moves-BPDxrOSq.js","assets/odds-C0tU0rFZ.js","assets/opening-X0femqag.js","assets/openings-B21tne_D.js","assets/openings-Dp676mvk.js","assets/plan-BwvY1Bhj.js","assets/plan-Crilvt_o.js","assets/planmake-5kYNHN4H.js","assets/plans-DJhf4kve.js","assets/play-DyFtx_BI.js","assets/praise-CNF4B5mb.js","assets/puzzles-D4egDJ_3.js","assets/race-BathzHMW.js","assets/react-CKTxLiA1.js","assets/relay-r-fd9qgp.js","assets/report-4MF6afGZ.js","assets/report-neqhU7Ck.js","assets/results-CBPLlFEJ.js","assets/review-DB0h8pUm.js","assets/review-DR2_f5e3.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/rules-DO-sH3CX.js","assets/rush-31GK9zD_.js","assets/scan-zttzjmBK.js","assets/scout-DyBzYPXt.js","assets/settings-BmU-37r7.js","assets/shield-iuy5zyCs.js","assets/solve-DGIy8lVz.js","assets/solver-BEi_vfQS.js","assets/spoils-DtMP0QMH.js","assets/start-BcOyU-sb.js","assets/step-Do0-O-ZY.js","assets/table-tvpgy1fu.js","assets/tactics-Cn5iheKj.js","assets/threat-Ba4C5p5f.js","assets/traps-BD3Et1mi.js","assets/tree-B0a92-_o.js","assets/tree-P1yIaBoD.js","assets/trophies-DYh6NEbn.js","assets/twin-B1O3IAHf.js","assets/unfinished-B9h6I9up.js","assets/verdict-BX2oV_lH.js","assets/wood-MD-EtrDl.js","assets/words-CFySYZ_c.js","assets/you-BSVQDeRO.js","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/cards-Ck5tMhzB.css","assets/index-SuUPXPec.css"]; // and the files it's made of here
const LATER = ["puzzles/five.txt","puzzles/index.json","puzzles/shield.txt","engine/stockfish-19-lite-single.js","engine/stockfish-19-lite-single.wasm","course/after.json","course/break.json","course/castle.json","course/file.json","course/king.json","course/lift.json","course/outpost.json","course/passed.json","course/pin.json","course/route.json","course/save.json","course/seventh.json","course/small.json","course/stop.json","course/tempo.json","course/trade.json","course/wall.json","course/weak.json","course/worst.json","art/tiles/bishop-black.webp","art/tiles/bishop-white.webp","art/tiles/duel-black.webp","art/tiles/duel-white.webp","art/tiles/fallen-black.webp","art/tiles/fallen-white.webp","art/tiles/jump-black.webp","art/tiles/jump-white.webp","art/tiles/knight-black.webp","art/tiles/knight-white.webp","art/tiles/look-black.webp","art/tiles/look-white.webp","art/tiles/pawns-black.webp","art/tiles/pawns-white.webp","art/tiles/plan-black.webp","art/tiles/plan-white.webp","art/tiles/queen-black.webp","art/tiles/queen-white.webp","art/tiles/rook-black.webp","art/tiles/rook-white.webp","art/tiles/swords-black.webp","art/tiles/swords-white.webp","art/tiles/table-black.webp","art/tiles/table-white.webp","art/tiles/trap-black.webp","art/tiles/trap-white.webp","art/react/down.webp","art/react/up.webp","art/kings/0-s.webp","art/kings/0.webp","art/kings/1-s.webp","art/kings/1.webp","art/kings/2-s.webp","art/kings/2.webp","art/kings/3-s.webp","art/kings/3.webp","art/kings/4-s.webp","art/kings/4.webp","art/kings/5-s.webp","art/kings/5.webp","art/kings/6-s.webp","art/kings/6.webp","art/kings/7-s.webp","art/kings/7.webp","art/kings/mask-base.webp","art/kings/mask-body.webp","art/kings/mask-collar.webp","art/kings/mask-cross.webp","art/kings/mask-crown.webp","art/kings/mask-waist.webp","art/bots/bandit.webp","art/bots/checkers.webp","art/bots/copycat.webp","art/bots/doc.webp","art/bots/frost.webp","art/bots/gallop.webp","art/bots/london.webp","art/bots/machine.webp","art/bots/morph-bishop-idle.webp","art/bots/morph-bishop-mad.webp","art/bots/morph-bishop-ouch.webp","art/bots/morph-bishop-smug.webp","art/bots/morph-bishop-think.webp","art/bots/morph-bishop-wow.webp","art/bots/morph-bishop.webp","art/bots/morph-king-idle.webp","art/bots/morph-king-mad.webp","art/bots/morph-king-ouch.webp","art/bots/morph-king-smug.webp","art/bots/morph-king-think.webp","art/bots/morph-king-wow.webp","art/bots/morph-king.webp","art/bots/morph-pawn-idle.webp","art/bots/morph-pawn-mad.webp","art/bots/morph-pawn-ouch.webp","art/bots/morph-pawn-smug.webp","art/bots/morph-pawn-think.webp","art/bots/morph-pawn-wow.webp","art/bots/morph-pawn.webp","art/bots/morph-queen-idle.webp","art/bots/morph-queen-mad.webp","art/bots/morph-queen-ouch.webp","art/bots/morph-queen-smug.webp","art/bots/morph-queen-think.webp","art/bots/morph-queen-wow.webp","art/bots/morph-queen.webp","art/bots/morph-rook-idle.webp","art/bots/morph-rook-mad.webp","art/bots/morph-rook-ouch.webp","art/bots/morph-rook-smug.webp","art/bots/morph-rook-think.webp","art/bots/morph-rook-wow.webp","art/bots/morph-rook.webp","art/bots/nibbles.webp","art/bots/pip.webp","art/bots/shelly.webp","art/bots/snooze.webp","art/bots/stockfish.webp","art/bots/vex.webp"]; // the engine and the pictures, which it gets when nothing else is going on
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
