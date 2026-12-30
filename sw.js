// Keeps the app working without internet. The page itself always tries the internet first, so updates show up right away.
const CODE = 'code-1798671894831'; // the build puts its own number here
const FILES = ["assets/index-C8MfSaZO.js","assets/ahead-xHM9h3CM.js","assets/analysis-rMlhoX3u.js","assets/answers-qvlAPX3c.js","assets/attack-VTSxWOU9.js","assets/basics-BQcjoPTU.js","assets/blackd4-Niken3L-.js","assets/blacke4-B1_DEvzx.js","assets/board-DW8IjiI3.js","assets/bots-B3ewQyJB.js","assets/brain-T8MW7Wdg.js","assets/bundler-BbR_oGW1.js","assets/card-B_kEsQhM.js","assets/cards-DKXqtsZJ.js","assets/challenge-BmX6Ojve.js","assets/challenge-CZaTTjad.js","assets/chart-CrUcfP7S.js","assets/chesscom-BW5JHRG0.js","assets/d4-BQXlU7IC.js","assets/daily-Dq3FAhS_.js","assets/develop-CblZuSSW.js","assets/duel-DMaklfYB.js","assets/e4-DThn3azO.js","assets/endgames-BFjOCwx2.js","assets/endings-BE6kHAJB.js","assets/engine-BE8JZU3R.js","assets/engine-jEg-2NMD.js","assets/explain-B1-2gf60.js","assets/eyes-0_t1vuCy.js","assets/famous-CesodfT-.js","assets/friend-BZzpjTuR.js","assets/friends-BHq_bOEJ.js","assets/friends-T7rryxR8.js","assets/gambits-BdDc8GUZ.js","assets/gambits-viaZoIS5.js","assets/games-CgotEdEI.js","assets/hard-C1i_6PT2.js","assets/heat-n6AGwpwP.js","assets/history-7KxwERbr.js","assets/home-C2g0rduf.js","assets/learn-CTdHo0Wd.js","assets/legends-CQuxParQ.js","assets/lesson-Hz5y1Reh.js","assets/lichess-Cl6xHBrT.js","assets/like-DYB7Jcxk.js","assets/make-Bv_kERiX.js","assets/meter-BAmGoHm0.js","assets/middlegames-CcpMOOEB.js","assets/mind-CS6uvT7v.js","assets/missed-CHin_w_T.js","assets/mistakes-D101fhFP.js","assets/morph-BuxShHzQ.js","assets/move-B2p5shzS.js","assets/moves-BPDxrOSq.js","assets/odds-C0tU0rFZ.js","assets/opening-X0femqag.js","assets/openings-CYQBUUwS.js","assets/openings-Dp676mvk.js","assets/plan-CnO6DsOF.js","assets/plan-IIx5s2r8.js","assets/planmake-Cbc9lM-4.js","assets/plans-DJhf4kve.js","assets/play-B127oJ1E.js","assets/praise-DAB9dNiu.js","assets/puzzles-bO14XQBo.js","assets/race-BUhW_fd7.js","assets/react-CuevckY6.js","assets/relay-r-fd9qgp.js","assets/report-CrEfdMkH.js","assets/report-DFawVk2Y.js","assets/results-CBPLlFEJ.js","assets/review-CQIWNwpb.js","assets/review-DsCI1VDn.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/rules-DO-sH3CX.js","assets/rush-BgizVPCK.js","assets/scan-_k3IqQjy.js","assets/scout-Ahg9WCrg.js","assets/settings-BPhEk9bP.js","assets/shield-BattZe2t.js","assets/solve-SiPO-gXc.js","assets/solver-BkdzkspW.js","assets/spoils-hQiso2AI.js","assets/start-B8warF0A.js","assets/step-DkwfsZ_M.js","assets/table-BgSns5Ia.js","assets/tactics-Cn5iheKj.js","assets/threat-qo98I71P.js","assets/traps-BD3Et1mi.js","assets/tree-B0a92-_o.js","assets/tree-Cg5ZyCLB.js","assets/trophies-BE15m095.js","assets/twin-CLu5w9lg.js","assets/unfinished-D4VcDOtW.js","assets/verdict-CRXG_w0Z.js","assets/wood-DwU1EuOo.js","assets/words-TZo3kbqK.js","assets/you-HxpB0P6H.js","assets/archivo-latin-wdth-normal-DY7AcnAa.woff2","assets/cards-Ck5tMhzB.css","assets/index-SuUPXPec.css"]; // and the files it's made of here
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
