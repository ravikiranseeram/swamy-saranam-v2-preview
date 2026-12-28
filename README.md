# swamy-saranam-v2-preview[index.html](https://github.com/user-attachments/files/36927611/index.html)
<!doctype html><html lang="te"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no"><meta name="theme-color" content="#211605"><title>SWAMY SARANAM - 1 Lakh Handwriting Tracker</title>
<style>
:root{--bg:#100d08;--p:#241b10;--g:#f2cf82;--m:#c4b69b;--l:#634b28}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top,#39270e,#100d08 60%);color:#fff7e7;font-family:system-ui,"Noto Sans Telugu",sans-serif}main{max-width:760px;margin:auto;padding:12px}.hero{text-align:center;padding:12px}.hero h1{color:var(--g);font-size:28px;margin:7px}.muted,.small{color:var(--m);font-size:12px;line-height:1.5}.card{background:linear-gradient(145deg,#2b2112,#1b150c);border:1px solid var(--l);border-radius:16px;padding:13px;margin:10px 0}.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.metric small{display:block;color:var(--m);font-size:11px}.metric b{display:block;color:var(--g);font-size:24px;margin-top:4px;font-variant-numeric:tabular-nums}h2{font-size:16px;color:var(--g);margin:0 0 9px}.bar{height:9px;background:#49391f;border-radius:10px;overflow:hidden;margin:9px 0}.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#b47a26,#ffe39b)}button{border:0;border-radius:11px;padding:12px;background:linear-gradient(135deg,#f1ce7d,#c28b35);color:#241706;font-weight:800;font-size:14px}button.alt{background:#382a16;color:var(--g);border:1px solid var(--l)}button:disabled{opacity:.4}.actions{display:flex;gap:8px;margin-top:9px}.actions button{flex:1}.live{background:#2a200f;border:1px solid #9b7638;border-radius:14px;padding:11px;margin:9px 0}.livegrid{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;text-align:center}.livegrid small{display:block;color:var(--m);font-size:10px}.livegrid b{display:block;color:var(--g);font-size:16px;margin-top:4px}#pad{width:100%;height:175px;background:#fffdf6;border:2px solid #d7b56c;border-radius:12px;display:block;touch-action:none}.row{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.pill{border:1px solid var(--l);border-radius:20px;padding:4px 8px;color:var(--g);font-size:11px}.timer{font-size:24px;color:var(--g);font-weight:800;font-variant-numeric:tabular-nums}input[type=number]{width:65px;background:#120e08;border:1px solid var(--l);color:white;padding:7px;border-radius:8px}#pageList{height:300px;overflow:auto;background:#171108;border:1px solid var(--l);border-radius:9px;position:relative}#inner{position:relative}.written{height:43px;position:absolute;left:0;right:0;display:flex;align-items:center;gap:8px;background:#fffdf6;border-bottom:1px solid #ddd;color:#87652b;padding:2px 7px}.written .countLabel{font-size:13px;color:#87652b;font-weight:700}.written span{font-size:10px;min-width:26px}.writingbox{display:grid;grid-template-columns:1fr;gap:12px;background:transparent;border:0;padding:0;overflow:visible;touch-action:pan-y}.handline{height:150px;background:#fffdf6;border:2px solid #d7b56c;border-radius:12px;position:relative;overflow:hidden}.handline:after{content:'';position:absolute;left:8px;right:8px;bottom:28px;border-bottom:1px solid #dce5f0;pointer-events:none}.writecanvas{width:100%;height:146px;display:block;touch-action:none;position:relative;z-index:1}.writehint{font-size:11px;color:#c4b69b;margin-top:7px}@media(min-width:560px){.grid{grid-template-columns:repeat(4,1fr)}}

#loginGate{max-width:440px;margin:7vh auto 24px;padding:22px;background:linear-gradient(145deg,#2b2112,#171108);border:1px solid #9b7638;border-radius:20px;box-shadow:0 18px 55px #0008}
#loginGate h2{text-align:center;font-size:23px;margin:8px 0;color:var(--g)}
#loginGate label{display:block;color:var(--m);font-size:13px;margin:14px 0 6px}
#loginGate input{width:100%;padding:13px;border-radius:10px;border:1px solid var(--l);background:#100d08;color:#fff7e7;font-size:16px}
#loginGate button{width:100%;margin-top:16px;cursor:pointer}
#loginMsg{min-height:22px;margin-top:12px;color:#ffd58a;font-size:13px;text-align:center}
#appShell[hidden],#loginGate[hidden]{display:none!important}

#adminDashboard{max-width:1100px;margin:12px auto;padding:12px}
.adminNav{display:flex;gap:8px;overflow:auto;padding:8px 0;position:sticky;top:0;background:#100d08;z-index:5}
.adminNav button{white-space:nowrap;flex:0 0 auto}.adminNav button.active{outline:2px solid #ffe39b}
.adminPanel{display:none}.adminPanel.active{display:block}
.adminTable{width:100%;border-collapse:collapse;font-size:13px}.adminTable th,.adminTable td{padding:10px 7px;border-bottom:1px solid #634b28;text-align:left;vertical-align:top}.adminTable th{color:#f2cf82}
.adminNotice{padding:10px;border:1px solid #634b28;border-radius:10px;color:#c4b69b;font-size:12px;line-height:1.5}
.adminPanel input{display:block;width:100%;max-width:420px;padding:11px;border-radius:9px;border:1px solid var(--l);background:#100d08;color:#fff7e7;margin:6px 0 12px;font-size:15px}.adminPanel label{display:block;color:var(--m);font-size:12px;margin-top:8px}
@media(max-width:560px){.adminTable{font-size:11px}.adminTable th,.adminTable td{padding:8px 4px}}

/* Ayyappa Sahasranamavali immersive full-screen view */
#sahasraFullscreen{position:fixed;inset:0;z-index:9998;overflow:auto;display:flex;align-items:center;justify-content:center;padding:68px 16px 28px;background:radial-gradient(ellipse at 50% 38%,rgba(255,184,55,.24),transparent 42%),radial-gradient(ellipse at 15% 0%,rgba(67,133,255,.22),transparent 40%),linear-gradient(160deg,#07152b,#10152f 55%,#090e1d)}
#sahasraFullscreen[hidden]{display:none!important}.sahasraBack{position:fixed;z-index:2;top:14px;left:14px;width:auto;min-height:42px;padding:9px 16px;border:1px solid rgba(255,215,135,.45);border-radius:999px;background:rgba(7,20,39,.82);color:#ffe7b0;font-weight:700}
.sahasraContent{position:relative;z-index:1;width:min(100%,650px);min-height:calc(100vh - 100px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.sahasraHeading{font-size:clamp(24px,4vw,38px);font-weight:900;letter-spacing:.03em;color:#ffe5a6;text-shadow:0 0 18px rgba(255,188,65,.45);margin:0 0 8px}
.sahasraHalo{position:absolute;top:17%;left:50%;width:min(78vw,500px);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:conic-gradient(from 0deg,rgba(255,191,65,.08),rgba(255,235,165,.34),rgba(120,170,255,.15),rgba(255,191,65,.08));filter:blur(22px);animation:sahasraHaloSpin 18s linear infinite;pointer-events:none}
@keyframes sahasraHaloSpin{to{transform:translateX(-50%) rotate(360deg)}}
.sahasraDeity{position:relative;z-index:1;width:min(82vw,440px);max-height:67vh;object-fit:contain;filter:drop-shadow(0 0 18px rgba(255,190,55,.78)) drop-shadow(0 0 48px rgba(255,177,48,.36));animation:sahasraDeityFloat 5s ease-in-out infinite}
@keyframes sahasraDeityFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.manikantaButton{position:relative;z-index:2;width:min(90%,420px);min-height:62px;margin:12px auto 0;border:1px solid #ffe0a0;border-radius:18px;background:linear-gradient(110deg,#9a5a12,#f4cb70,#9a5a12);color:#271707;font-size:clamp(18px,3vw,23px);font-weight:900;box-shadow:0 0 24px rgba(255,187,63,.38),inset 0 1px rgba(255,255,255,.5)}
.manikantaButton.chantPulse{animation:chantPulse .55s ease}@keyframes chantPulse{50%{transform:scale(1.055);box-shadow:0 0 42px rgba(255,215,100,.9)}}
.manikantaCount{color:#f4dca9;font-size:13px;margin-top:12px}
body.sahasraOpen{overflow:hidden}
#globalFlowerShower{position:fixed;inset:0;z-index:9997;overflow:hidden;pointer-events:none}
.globalPairFlower{position:absolute;bottom:-110px;left:var(--x);width:var(--w);height:var(--h);object-fit:contain;opacity:0;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45));animation:globalFlowerRise var(--dur) cubic-bezier(.12,.68,.22,1) forwards;will-change:transform,opacity}
@keyframes globalFlowerRise{0%{opacity:0;transform:translate3d(0,0,0) rotate(var(--rot)) scale(.55)}10%{opacity:1}35%{opacity:1;transform:translate3d(var(--drift),-42vh,0) rotate(calc(var(--rot) + 115deg)) scale(1.05)}68%{opacity:1;transform:translate3d(calc(var(--drift) * -.45),-78vh,0) rotate(calc(var(--rot) + 240deg)) scale(.96)}100%{opacity:0;transform:translate3d(var(--drift),-112vh,0) rotate(calc(var(--rot) + 360deg)) scale(.82)}}
@media(max-width:600px){.sahasraDeity{width:min(92vw,390px);max-height:64vh}.sahasraHeading{margin-top:10px}.sahasraContent{min-height:calc(100vh - 80px)}}

.sahasraDeityWrap{position:relative;z-index:1;width:min(82vw,440px);display:flex;justify-content:center;align-items:center}
.sahasraDeityWrap .sahasraDeity{width:100%;max-height:67vh}
#sahasraFlowerLayer{position:absolute;inset:4% 0 0;z-index:3;pointer-events:none;overflow:visible}
.sahasraOfferFlower{position:absolute;width:var(--w);height:var(--h);object-fit:contain;opacity:0;filter:drop-shadow(0 3px 6px rgba(0,0,0,.48));animation:sahasraSideOffer 1.15s cubic-bezier(.18,.72,.24,1) forwards;will-change:transform,opacity}
.sahasraOfferFlower.settled{opacity:1;animation:none;transform:rotate(var(--land-rot));filter:drop-shadow(0 3px 5px rgba(0,0,0,.5))}
/* Sahasra uses the same natural four-direction offering motion as Pair Tap Mode. */
.sahasraOfferFlower{z-index:5;pointer-events:none;will-change:transform,opacity;animation:pairFlowerSideOffer 1.55s cubic-bezier(.18,.72,.24,1) forwards}
.sahasraOfferFlower.settled{opacity:1;animation:none;transform:rotate(var(--land-rot))}
.sahasraOfferFlower.flowerVariant5{filter:hue-rotate(22deg) saturate(1.25) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.sahasraOfferFlower.flowerVariant6{filter:hue-rotate(48deg) saturate(1.35) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.sahasraOfferFlower.flowerVariant7{filter:hue-rotate(92deg) saturate(1.2) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.sahasraOfferFlower.flowerVariant8{filter:hue-rotate(145deg) saturate(1.3) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.sahasraOfferFlower.flowerVariant9{filter:hue-rotate(205deg) saturate(1.25) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
@keyframes sahasraSideOffer{0%{opacity:0;transform:translate3d(0,0,0) rotate(var(--rot)) scale(.72)}15%{opacity:1}100%{opacity:1;transform:translate3d(var(--dx),var(--dy),0) rotate(var(--land-rot)) scale(1)}}
@media(max-width:600px){.sahasraDeityWrap{width:min(92vw,390px)}.sahasraDeityWrap .sahasraDeity{max-height:64vh}}

.manikantaReset{margin-top:10px;min-height:42px;padding:8px 18px;border:1px solid rgba(255,218,145,.5);border-radius:999px;background:rgba(7,20,39,.68);color:#ffe8bb;font-weight:800}
.sahasraCompleteModal{position:fixed;inset:0;z-index:10010;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(3,8,18,.88);backdrop-filter:blur(10px)}
.sahasraCompleteModal[hidden]{display:none!important}
.sahasraCompleteCard{position:relative;overflow:hidden;width:min(100%,560px);padding:28px 22px 24px;border:1px solid rgba(255,220,145,.72);border-radius:28px;text-align:center;background:linear-gradient(155deg,#101d38,#252044 65%,#10182c);box-shadow:0 0 35px rgba(255,190,65,.25),inset 0 0 35px rgba(255,207,105,.08);animation:completeCardIn .8s cubic-bezier(.2,.8,.2,1) both}
@keyframes completeCardIn{0%{opacity:0;transform:scale(.72)}70%{opacity:1;transform:scale(1.045)}100%{opacity:1;transform:scale(1)}}
.completeAura{position:absolute;inset:10% 15%;border-radius:50%;background:radial-gradient(circle,rgba(255,194,65,.38),rgba(255,177,45,.08) 48%,transparent 72%);filter:blur(22px);animation:completeAuraPulse 2s ease-in-out infinite;pointer-events:none}
@keyframes completeAuraPulse{50%{transform:scale(1.22);opacity:.65}}
.completeDeityWrap{position:relative;width:min(58vw,240px);height:min(40vh,250px);margin:0 auto 12px;display:flex;align-items:center;justify-content:center}
.completeDeityWrap img{max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 0 16px #ffd16a) drop-shadow(0 0 42px rgba(255,174,38,.9));animation:completeDeityGrow 1.8s ease-in-out infinite alternate}
@keyframes completeDeityGrow{from{transform:scale(.94)}to{transform:scale(1.12)}}
.sahasraCompleteCard h2{position:relative;color:#ffe6a8;font-size:clamp(23px,5vw,32px);margin:8px 0 12px;text-shadow:0 0 18px rgba(255,196,75,.65)}
.sahasraCompleteCard p{position:relative;color:#fff0cf;font-size:17px;line-height:1.6;margin:7px 0}
#sahasraCompleteRestart{position:relative;width:100%;min-height:56px;margin-top:16px;border:1px solid #ffe5a5;border-radius:16px;background:linear-gradient(110deg,#9a5a12,#f8d987,#a56517);color:#241606;font-weight:900;font-size:16px;box-shadow:0 0 24px rgba(255,195,75,.35)}

/* Ten natural-looking flower colour variations for richer offerings */
.pairFlower.flowerVariant5{filter:hue-rotate(22deg) saturate(1.25) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.pairFlower.flowerVariant6{filter:hue-rotate(48deg) saturate(1.35) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.pairFlower.flowerVariant7{filter:hue-rotate(92deg) saturate(1.2) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.pairFlower.flowerVariant8{filter:hue-rotate(145deg) saturate(1.3) drop-shadow(0 3px 5px rgba(0,0,0,.48))}
.pairFlower.flowerVariant9{filter:hue-rotate(205deg) saturate(1.25) drop-shadow(0 3px 5px rgba(0,0,0,.48))}

/* Sahasranamavali flower pile: aligned within deity silhouette, narrow at the feet */
#sahasraFlowerLayer{inset:5% 2% 0;overflow:hidden}
.sahasraOfferFlower{max-width:9%;max-height:8%;filter:drop-shadow(0 2px 4px rgba(0,0,0,.42))}

#sahasraFlowerLayer{inset:3% 1% 0;overflow:hidden}
.sahasraOfferFlower{max-width:14%;max-height:11%;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45))}
.sahasraOfferFlower.newDrop{animation:sahasraBunchFall .85s cubic-bezier(.16,.76,.24,1) both}
@keyframes sahasraBunchFall{0%{opacity:0;transform:translate3d(var(--start-x),var(--start-y),0) scale(.72) rotate(-35deg)}65%{opacity:1}100%{opacity:1;transform:translate3d(0,0,0) rotate(var(--land-rot)) scale(1)}}

/* Inline Sahasra Namavali: same devotional stage and flower motion as Pair Tap Mode */
#sahasraStage{position:relative;min-height:300px;display:flex;align-items:center;justify-content:center;margin:4px auto 12px;isolation:isolate;overflow:visible;max-width:560px}
#sahasraDeityInline{position:relative;z-index:1;width:min(78vw,270px);max-height:310px;object-fit:contain;filter:drop-shadow(0 0 16px rgba(255,196,75,.42));transition:filter .25s,transform .25s}
#sahasraStage:active #sahasraDeityInline{filter:drop-shadow(0 0 18px rgba(255,208,90,.78)) drop-shadow(0 0 34px rgba(83,169,255,.45));transform:scale(1.015)}
#sahasraFlowerLayer{position:absolute;inset:0;z-index:5;overflow:visible;pointer-events:none}
.sahasraOfferFlower{position:absolute;z-index:5;width:var(--w);height:var(--h);object-fit:contain;pointer-events:none;opacity:0;filter:drop-shadow(0 3px 5px rgba(0,0,0,.48));animation:pairFlowerSideOffer 1.55s cubic-bezier(.18,.72,.24,1) forwards;will-change:transform,opacity}
.sahasraOfferFlower.settled{opacity:1;animation:none;transform:rotate(var(--land-rot))}
.manikantaButton{width:min(100%,520px);min-height:58px;font-size:17px;margin:4px auto 10px}
.manikantaCount{color:#d9eaff;font-weight:800;margin:6px 0 10px;font-variant-numeric:tabular-nums}
.manikantaReset{display:block;margin:0 auto;background:rgba(10,25,48,.65);color:#ffe1a0;border:1px solid rgba(255,215,135,.42)}
@media(max-width:620px){#sahasraStage{min-height:270px}#sahasraDeityInline{width:min(78vw,250px);max-height:280px}}


/* Shared live devotee leaderboard */
.leaderboardCard{background:linear-gradient(145deg,#17243a,#101a2b);border:1px solid rgba(143,190,255,.28);border-radius:16px;padding:14px;margin:12px 0;color:#edf5ff}
.leaderboardHead{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.leaderboardList{display:grid;gap:10px;margin-top:12px}
.leaderRow{display:grid;grid-template-columns:34px minmax(90px,1fr) minmax(110px,2fr);gap:9px;align-items:center;padding:9px;border-radius:12px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.07)}
.leaderRow.isMe{border-color:#ffd779;background:rgba(255,215,121,.11);box-shadow:0 0 0 1px rgba(255,215,121,.12)}
.leaderRank{font-weight:900;color:#ffd779;text-align:center;font-size:15px}
.leaderName{font-weight:800;overflow-wrap:anywhere}.leaderMeta{font-size:11px;color:#b7c9e1;margin-top:2px}
.leaderTrack{height:13px;background:#27354b;border-radius:20px;overflow:hidden;margin:4px 0}.leaderFill{height:100%;width:0;border-radius:20px;transition:width .65s ease,background .3s}
.leaderPct{font-size:12px;font-weight:900;color:#ffe2a0;text-align:right;font-variant-numeric:tabular-nums}
.leaderEmpty{color:#b7c9e1;font-size:12px;padding:12px;text-align:center}
@media(max-width:520px){.leaderRow{grid-template-columns:28px minmax(85px,1fr)}.leaderProgress{grid-column:2}.leaderPct{text-align:left}}

</style>
<style id="mindcloud-inspired-redesign">
/* Complete visual refresh: MindCloud-inspired SaaS layout with Ayyappa devotional identity.
   CSS-only by design: authentication, Supabase, IndexedDB and tracker logic remain untouched. */
:root{
 --bg:#071326;--p:#10233f;--g:#a9d7ff;--m:#a9bdd5;--l:#28486e;
 --ink:#edf6ff;--blue:#4ea6ff;--violet:#8b7bff;--cyan:#65e1e8;
}
html{background:#071326;scroll-behavior:smooth}
body{
 color:var(--ink);
 background:
  radial-gradient(ellipse at 12% -10%,rgba(65,135,255,.30),transparent 42%),
  radial-gradient(ellipse at 95% 5%,rgba(122,95,255,.22),transparent 34%),
  linear-gradient(180deg,#08172c 0%,#071326 55%,#0a1b32 100%);
 font-family:Inter,ui-sans-serif,system-ui,"Noto Sans Telugu",sans-serif;
 min-height:100vh;
}
main{max-width:1120px;padding:22px 18px 60px}
.hero{
 position:relative;overflow:hidden;text-align:left;
 padding:28px 30px;margin:12px 0 20px;border-radius:26px;
 border:1px solid rgba(137,190,255,.22);
 background:linear-gradient(118deg,rgba(26,76,133,.88),rgba(49,48,116,.82) 58%,rgba(17,44,78,.9));
 box-shadow:0 22px 65px rgba(0,0,0,.24),inset 0 1px rgba(255,255,255,.12);
}
.hero:after{content:"";position:absolute;width:260px;height:260px;right:-65px;top:-130px;border-radius:50%;border:1px solid rgba(190,224,255,.20);box-shadow:0 0 0 28px rgba(190,224,255,.035),0 0 0 58px rgba(190,224,255,.025);pointer-events:none}
.hero>div:first-child{font-size:12px;letter-spacing:.16em;color:#c5e4ff;font-weight:800}
.hero h1{position:relative;z-index:1;color:#fff;font-size:clamp(25px,4vw,38px);line-height:1.2;margin:12px 0 7px;letter-spacing:-.035em}
.hero .muted{color:#c2d9f2}
.card,.live{
 background:linear-gradient(145deg,rgba(19,42,72,.94),rgba(12,29,52,.96));
 border:1px solid rgba(128,177,226,.18);border-radius:20px;
 padding:19px;margin:12px 0;
 box-shadow:0 12px 35px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.035);
}
h2{color:#d7edff;font-size:16px;letter-spacing:-.01em}
.muted,.small{color:#a9bdd5}
.metric{min-height:108px;position:relative;overflow:hidden}
.metric:after{content:"";position:absolute;width:82px;height:82px;border-radius:50%;right:-28px;bottom:-42px;background:rgba(76,166,255,.10)}
.metric small{color:#a9c3df;font-size:11px;letter-spacing:.035em}
.metric b{color:#f1f8ff;font-size:clamp(23px,3vw,30px);letter-spacing:-.04em}
.grid{gap:12px}
.bar{height:10px;background:#203a5b;border-radius:20px;margin:13px 0}
.bar i{background:linear-gradient(90deg,#48a8ff,#8b83ff 58%,#69e0e7);border-radius:20px;box-shadow:0 0 16px rgba(83,167,255,.35)}
button{
 cursor:pointer;border-radius:12px;padding:12px 17px;
 color:#07182b;background:linear-gradient(110deg,#8ed5ff,#9d9aff);
 box-shadow:0 7px 18px rgba(67,145,232,.18);
 transition:transform .18s ease,filter .18s ease,box-shadow .18s ease;
}
button:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.07);box-shadow:0 10px 24px rgba(67,145,232,.25)}
button:active:not(:disabled){transform:translateY(0)}
button.alt{color:#d8eaff;background:rgba(41,73,111,.55);border:1px solid rgba(137,190,255,.24);box-shadow:none}
button:disabled{opacity:.42;cursor:not-allowed}
.actions{gap:10px}
.pill{color:#c5e3ff;border:1px solid rgba(130,183,235,.3);background:rgba(46,91,143,.22);padding:5px 10px}
.live{background:linear-gradient(135deg,rgba(30,69,108,.88),rgba(22,43,76,.9));border-color:rgba(98,193,226,.25)}
.livegrid b{color:#e7f5ff;font-size:18px}
.timer{color:#b8dfff;font-size:30px}
#pad{border:2px solid #8bbfe9;border-radius:16px}
.writingbox{gap:14px}
.handline{border:2px solid #9cc9ee;border-radius:16px;box-shadow:0 6px 18px rgba(0,0,0,.12)}
.writehint{color:#b3c8df}
#pageList{background:#0a1a2e;border:1px solid rgba(137,190,255,.2);border-radius:14px}
#pageList .written{background:#fffdf6}
#loginGate{
 max-width:480px;margin:7vh auto 30px;padding:30px;
 border:1px solid rgba(143,193,245,.28);border-radius:26px;
 background:linear-gradient(145deg,rgba(22,51,88,.97),rgba(12,28,51,.98));
 box-shadow:0 28px 90px rgba(0,0,0,.38),inset 0 1px rgba(255,255,255,.08);
}
#loginGate>div:first-child{display:grid;place-items:center;width:62px;height:62px;margin:0 auto 12px;border-radius:20px;font-size:30px!important;background:linear-gradient(145deg,rgba(94,176,255,.25),rgba(135,116,255,.22));border:1px solid rgba(160,208,255,.28)}
#loginGate h2{text-align:center;color:#f2f8ff;font-size:25px;letter-spacing:-.03em}
#loginGate label{color:#c0d5ec;font-size:12px;font-weight:700}
#loginGate input,.adminPanel input{
 color:#f2f8ff;background:#091a30;border:1px solid rgba(139,188,237,.27);
 border-radius:12px;padding:13px 14px;outline:none;transition:border-color .18s,box-shadow .18s;
}
#loginGate input:focus,.adminPanel input:focus{border-color:#65baff;box-shadow:0 0 0 3px rgba(76,166,255,.14)}
#loginGate button{min-height:46px}
#loginMsg{color:#bfe4ff}
#adminDashboard{max-width:1240px;margin:12px auto;padding:18px}
#adminDashboard>.hero{margin-bottom:16px}
.adminNav{
 gap:9px;padding:10px;margin:0 0 18px;top:8px;
 border:1px solid rgba(133,185,238,.16);border-radius:16px;
 background:rgba(8,24,44,.88);backdrop-filter:blur(16px);
 box-shadow:0 12px 28px rgba(0,0,0,.2)
}
.adminNav button{font-size:12px;padding:10px 14px}
.adminNav button.active{outline:0;background:linear-gradient(110deg,#8ed5ff,#a29aff);color:#08182c;box-shadow:0 0 0 3px rgba(102,177,255,.15)}
.adminPanel .card{margin:12px 0}
.adminTable{color:#dcecff}
.adminTable th,.adminTable td{border-bottom:1px solid rgba(130,180,230,.15);padding:12px 9px}
.adminTable th{color:#a9d7ff;background:rgba(52,102,153,.12)}
.adminNotice{color:#b8cce2;border:1px solid rgba(131,180,229,.2);background:rgba(34,68,106,.2);border-radius:14px;padding:13px}
.adminPanel label{color:#b8cce2}
#pairTapCard{border-color:rgba(104,194,235,.32);background:linear-gradient(135deg,rgba(25,66,108,.95),rgba(37,43,94,.95))}
#pairTapCard h2{font-size:18px}
#pairSaranam,#pairAyyappa{min-height:82px!important;font-size:21px!important;border-radius:17px}
#pairTapStatus{padding:9px 12px;border-radius:11px;background:rgba(5,19,36,.35);margin-top:12px}
#appShell{animation:softEnter .45s ease both}
@keyframes softEnter{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@media(min-width:900px){
 #trackerMain{display:block}
 #trackerMain>.hero{padding:34px 38px}
 #trackerMain>.grid:first-of-type{grid-template-columns:repeat(4,minmax(0,1fr))}
 #writingBox{grid-template-columns:1fr 1fr}
}
@media(max-width:700px){
 main{padding:12px 12px 42px}
 .hero{padding:22px 19px;border-radius:21px}
 .card,.live{padding:15px;border-radius:17px}
 #loginGate{margin:4vh 13px 22px;padding:23px}
 #adminDashboard{padding:10px}
 .adminNav{top:4px;border-radius:13px}
 .adminNav button{padding:9px 12px}
 .metric{min-height:94px}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation:none!important;transition:none!important}}
</style>

<style id="global-visual-settings-style">
.ayyappaPhotoGallery{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:9px;margin:12px 0 20px}
.ayyappaPhotoOption{padding:5px!important;min-height:0!important;border:2px solid rgba(160,190,230,.25)!important;border-radius:13px!important;background:#0b1b30!important;overflow:hidden}
.ayyappaPhotoOption img{display:block;width:100%;height:118px;object-fit:cover;border-radius:8px}
.ayyappaPhotoOption.selected{border-color:#f4c96b!important;box-shadow:0 0 0 2px rgba(244,201,107,.22),0 0 18px rgba(244,201,107,.2)}
.visualChoiceRow{display:flex;gap:10px;flex-wrap:wrap;margin:10px 0 18px}
.visualChoice{min-height:42px!important;padding:9px 16px!important;border:1px solid rgba(150,190,230,.3)!important;background:rgba(10,28,50,.85)!important;color:#dcecff!important}
.visualChoice.active{border-color:#f4c96b!important;background:linear-gradient(110deg,#79501c,#c99b48)!important;color:#1b1307!important}
#settingsPanel select{width:100%;max-width:280px;padding:11px;border-radius:10px;background:#0b1b30;color:#fff;border:1px solid rgba(150,190,230,.3)}
@media(max-width:620px){.ayyappaPhotoGallery{grid-template-columns:repeat(2,minmax(0,1fr))}.ayyappaPhotoOption img{height:145px}}
</style>


<style id="divine-frame-emboss-enhancement">
/* Elegant divine frame and gently embossed Ayyappa presentation */
#pairTapStage, #sahasraStage{
  border:1px solid rgba(255,220,145,.72);
  border-radius:26px;
  padding:18px 12px;
  background:linear-gradient(145deg,rgba(255,220,145,.10),rgba(30,75,130,.12) 42%,rgba(160,110,255,.10));
  box-shadow:0 0 0 3px rgba(255,215,135,.10),
    0 0 22px rgba(80,170,255,.22),
    0 0 38px rgba(190,105,255,.13),
    inset 0 1px 0 rgba(255,255,255,.28),
    inset 0 -10px 24px rgba(3,12,30,.22);
}
#pairTapStage:focus-within, #sahasraStage:focus-within{
  border-color:rgba(255,235,180,.95);
  box-shadow:0 0 0 3px rgba(255,215,135,.16),0 0 30px rgba(90,180,255,.28),inset 0 1px 0 rgba(255,255,255,.3);
}
#pairTapDeity, #sahasraDeityInline{
  transform:translateY(-7px) scale(1.025);
  filter:drop-shadow(0 3px 1px rgba(255,245,205,.48))
    drop-shadow(0 9px 5px rgba(0,0,0,.42))
    drop-shadow(0 0 17px rgba(255,205,105,.62))
    drop-shadow(0 0 30px rgba(90,175,255,.28));
  transition:transform .45s ease,filter .45s ease;
}
#pairTapStage.divine-glow #pairTapDeity,
#sahasraStage.divine-glow #sahasraDeityInline{
  transform:translateY(-10px) scale(1.055);
  filter:drop-shadow(0 3px 1px rgba(255,250,220,.65))
    drop-shadow(0 11px 7px rgba(0,0,0,.46))
    drop-shadow(0 0 22px rgba(255,225,145,.98))
    drop-shadow(0 0 42px rgba(65,185,255,.78))
    drop-shadow(0 0 58px rgba(190,95,255,.58));
}
@media(max-width:620px){
  #pairTapStage,#sahasraStage{border-radius:20px;padding:14px 8px;}
}
@media(prefers-reduced-motion:reduce){
  #pairTapDeity,#sahasraDeityInline{transition:none;}
}
</style>


<style id="divine-fade-border-emboss-v3">
/* Soft fading multicolour frame around both devotional stages */
#pairTapStage,#sahasraStage{
  border:1.5px solid rgba(255,221,160,.42)!important;
  border-radius:28px!important;
  box-shadow:0 0 0 1px rgba(255,255,255,.07),
    0 0 16px rgba(103,184,255,.12),
    inset 0 0 22px rgba(255,255,255,.035)!important;
  transition:border-color .8s ease,box-shadow .8s ease,background .8s ease;
  background:linear-gradient(135deg,rgba(255,219,145,.045),rgba(90,165,255,.055),rgba(183,115,255,.045))!important;
}
#pairTapStage.divine-glow,#sahasraStage.divine-glow{
  animation:divineFrameFade 2.2s ease-in-out both;
}
@keyframes divineFrameFade{
  0%{border-color:rgba(255,225,165,.18);box-shadow:0 0 0 1px rgba(255,255,255,.03),0 0 8px rgba(90,175,255,.08),inset 0 0 10px rgba(255,255,255,.02)}
  22%{border-color:rgba(255,226,165,.95);box-shadow:0 0 0 2px rgba(255,215,145,.18),0 0 25px rgba(80,190,255,.35),0 0 42px rgba(190,105,255,.22),inset 0 0 22px rgba(255,255,255,.12)}
  58%{border-color:rgba(150,220,255,.85);box-shadow:0 0 0 2px rgba(150,220,255,.15),0 0 28px rgba(100,170,255,.32),0 0 38px rgba(205,120,255,.2),inset 0 0 20px rgba(255,255,255,.09)}
  100%{border-color:rgba(255,221,160,.30);box-shadow:0 0 0 1px rgba(255,255,255,.04),0 0 12px rgba(103,184,255,.09),inset 0 0 12px rgba(255,255,255,.025)}
}
/* Raised, embossed devotional image: layered highlights and natural depth */
#pairTapDeity,#sahasraDeityInline{
  transform:translateY(-8px) scale(1.025)!important;
  filter:drop-shadow(0 2px 1px rgba(255,250,224,.72))
    drop-shadow(0 7px 3px rgba(255,194,91,.28))
    drop-shadow(0 13px 8px rgba(0,0,0,.48))
    drop-shadow(0 0 18px rgba(255,211,125,.34))!important;
  transition:transform .55s cubic-bezier(.2,.8,.2,1),filter .55s ease!important;
  will-change:transform,filter;
}
#pairTapStage.divine-glow #pairTapDeity,
#sahasraStage.divine-glow #sahasraDeityInline{
  transform:translateY(-16px) scale(1.065)!important;
  filter:drop-shadow(0 2px 1px rgba(255,255,235,.95))
    drop-shadow(0 9px 4px rgba(255,211,120,.62))
    drop-shadow(0 17px 10px rgba(0,0,0,.52))
    drop-shadow(0 0 25px rgba(255,225,150,.92))
    drop-shadow(0 0 44px rgba(70,190,255,.72))
    drop-shadow(0 0 60px rgba(185,105,255,.48))!important;
}
@media(max-width:620px){
 #pairTapStage,#sahasraStage{border-radius:21px!important}
 #pairTapStage.divine-glow #pairTapDeity,#sahasraStage.divine-glow #sahasraDeityInline{transform:translateY(-11px) scale(1.045)!important}
}
@media(prefers-reduced-motion:reduce){
 #pairTapStage,#sahasraStage,#pairTapDeity,#sahasraDeityInline{animation:none!important;transition:none!important}
}
</style>

<style id="format3-inspired-full-redesign">
/* FORMAT-3-INSPIRED SWAMY SARANAM VISUAL SYSTEM — presentation only */
:root{--bg:#080d18;--p:#101a2b;--g:#f6c96b;--m:#b6c4d8;--l:rgba(177,198,226,.18);--ink:#f5f7fb;--accent:#ff8b45;--blue:#69b9ff;--violet:#a78bfa;--surface:rgba(17,29,48,.82)}
html{scroll-behavior:smooth}body{background:radial-gradient(ellipse at 15% -10%,rgba(41,91,145,.34),transparent 38%),radial-gradient(ellipse at 90% 12%,rgba(122,76,166,.2),transparent 32%),#080d18;color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,"Noto Sans Telugu",sans-serif;letter-spacing:-.01em}
body:before{content:"";position:fixed;inset:0;pointer-events:none;z-index:-1;background:linear-gradient(135deg,transparent 0 48%,rgba(255,255,255,.012) 48% 49%,transparent 49% 100%);background-size:44px 44px;mask-image:linear-gradient(to bottom,#000,transparent 75%)}
main{max-width:1240px;padding:clamp(14px,3vw,34px);margin:0 auto}.hero{padding:clamp(24px,5vw,60px) 12px 30px;text-align:left;border-bottom:1px solid var(--l);margin-bottom:24px}.hero h1{font-size:clamp(30px,6vw,64px);line-height:1.02;letter-spacing:-.055em;max-width:900px;color:#fff;margin:12px 0 16px}.hero:before{content:"SWAMY SARANAM  /  DEVOTIONAL PRACTICE";display:inline-flex;color:#ffbd75;font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;border:1px solid rgba(255,189,117,.32);border-radius:999px;padding:8px 12px}.hero .muted{font-size:14px;max-width:680px;color:#aebed3}
h1,h2,h3{letter-spacing:-.035em}h2{font-size:clamp(19px,2.4vw,26px);color:#fff;margin-bottom:14px}.muted,.small{color:#aebed3}.card,.introFrame,#loginGate,.live,.introMini{background:linear-gradient(145deg,rgba(22,37,60,.94),rgba(12,21,36,.96));border:1px solid rgba(159,190,226,.18);border-radius:22px;box-shadow:0 18px 48px rgba(0,0,0,.22),inset 0 1px rgba(255,255,255,.045)}.card{padding:clamp(16px,2.3vw,26px);margin:14px 0;position:relative;overflow:hidden}.card:before,.introFrame:before{content:"";position:absolute;inset:0 0 auto;height:1px;background:linear-gradient(90deg,transparent,rgba(255,211,137,.55),rgba(105,185,255,.35),transparent);pointer-events:none}.grid{gap:12px}.metric{padding:18px;border:1px solid rgba(163,190,224,.15);border-radius:17px;background:linear-gradient(145deg,rgba(31,51,78,.8),rgba(15,27,44,.86));min-height:104px}.metric small{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#aebed3}.metric b{font-size:clamp(24px,3vw,34px);color:#ffd58a;letter-spacing:-.045em}
.bar{height:10px;background:#263750;border-radius:99px}.bar i{background:linear-gradient(90deg,#ff934e,#f6c96b,#7ac8ff);border-radius:99px;box-shadow:0 0 18px rgba(246,201,107,.25)}button{cursor:pointer;transition:transform .2s ease,filter .2s ease,box-shadow .2s ease;background:linear-gradient(110deg,#ffb56f,#f6d17d 55%,#ffe6ad);color:#182033;border-radius:13px;box-shadow:0 8px 22px rgba(246,169,92,.12);font-weight:800}button:hover{transform:translateY(-2px);filter:brightness(1.06);box-shadow:0 12px 28px rgba(246,169,92,.2)}button:active{transform:translateY(0) scale(.985)}button.alt{background:rgba(28,47,72,.9);color:#d9e9ff;border:1px solid rgba(151,190,231,.26);box-shadow:none}.pill{border-color:rgba(246,201,107,.35);background:rgba(246,201,107,.07);color:#ffd58a}.live{background:linear-gradient(120deg,rgba(21,42,68,.96),rgba(23,29,58,.96));border-color:rgba(105,185,255,.3)}.livegrid b{color:#ffe0a2}
#loginGate{max-width:480px;margin:5vh auto 30px;padding:clamp(24px,4vw,38px);box-shadow:0 28px 90px rgba(0,0,0,.42)}#loginGate h2{font-size:30px;color:#fff}#loginGate label,.adminPanel label{color:#b8c8dd}#loginGate input,.adminPanel input,input[type=number]{background:#091322;border:1px solid rgba(151,190,231,.24);color:#fff;border-radius:12px}#loginGate input:focus,.adminPanel input:focus{outline:2px solid rgba(105,185,255,.5);border-color:#69b9ff}
#adminDashboard{max-width:1240px;margin:20px auto;padding:clamp(12px,2vw,24px)}.adminNav{top:8px;padding:10px;background:rgba(8,13,24,.86);backdrop-filter:blur(18px);border:1px solid rgba(159,190,226,.16);border-radius:18px;box-shadow:0 12px 34px rgba(0,0,0,.28);scrollbar-width:thin}.adminNav button{border-radius:999px;padding:10px 16px;background:transparent;color:#b8c8dd;border:1px solid transparent;box-shadow:none}.adminNav button.active{background:linear-gradient(110deg,#ffb56f,#f6d17d);color:#172033;outline:0;border-color:transparent}.adminPanel{animation:panelEnter .35s ease both}.adminPanel.active{display:block}@keyframes panelEnter{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.adminTable{border-collapse:separate;border-spacing:0;width:100%;overflow:hidden;border:1px solid rgba(159,190,226,.16);border-radius:15px;background:rgba(8,17,30,.45)}.adminTable th{background:rgba(105,185,255,.09);color:#ffd58a;font-size:11px;letter-spacing:.08em;text-transform:uppercase}.adminTable td,.adminTable th{border-bottom:1px solid rgba(159,190,226,.12);padding:13px 11px}.adminTable tr:last-child td{border-bottom:0}.adminTable tr:hover td{background:rgba(105,185,255,.045)}.adminNotice{background:rgba(105,185,255,.06);border-color:rgba(105,185,255,.22);color:#b8c8dd}.leaderboardCard,.leaderboardList{border-radius:18px}.leaderRow,.leaderboardCard{border-color:rgba(159,190,226,.16)}
.introPage{min-height:100svh;padding:clamp(14px,3vw,36px);display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 0%,rgba(57,116,174,.28),transparent 48%),#080d18}.introFrame{width:min(100%,1080px);padding:clamp(22px,5vw,58px);text-align:left;position:relative;overflow:hidden}.introEyebrow{font-size:10px;letter-spacing:.22em;font-weight:900;color:#ffbd75;text-transform:uppercase}.introTitle{font-size:clamp(34px,7vw,76px);line-height:1.02;letter-spacing:-.06em;color:#fff;margin:16px 0}.introSub{max-width:700px;font-size:clamp(14px,1.6vw,18px);line-height:1.8;color:#b7c7dc}.ayyappaVisual{float:right;width:min(36%,310px);margin:0 0 20px 30px;position:relative}.ayyappaVisual:before{content:"";position:absolute;inset:12%;border-radius:50%;background:conic-gradient(#ffb75e,#69b9ff,#a78bfa,#ff8b45,#ffb75e);filter:blur(38px);opacity:.3}.ayyappaVisual img{position:relative;width:100%;max-height:380px;object-fit:contain;filter:drop-shadow(0 18px 35px rgba(0,0,0,.5)) drop-shadow(0 0 24px rgba(246,201,107,.22))}.introActions{justify-content:flex-start;margin-top:28px}.introActions button{min-width:170px}.introCards{grid-template-columns:repeat(2,minmax(0,1fr));max-width:720px}.introMini{padding:20px}.introMini b{color:#fff}.introMini p{color:#aebed3}.introFeature .introMini{min-height:180px}.introFeature .ico{filter:drop-shadow(0 0 15px rgba(105,185,255,.4))}.introDots{justify-content:flex-start}.introDots i{background:#334965}.introDots i.on{background:#ffbd75;box-shadow:0 0 12px rgba(255,189,117,.6)}
#trackerMain{max-width:1100px;margin:20px auto;padding:clamp(12px,3vw,30px)}#trackerMain .card{margin:16px 0}#pairTapCard .pairControls{gap:12px}#pairTapCard button{border-radius:18px;min-height:86px;font-size:clamp(19px,2.5vw,25px)}#pairTapStage,#sahasraStage{border:1px solid rgba(246,201,107,.2);border-radius:24px;background:radial-gradient(ellipse at 50% 55%,rgba(246,201,107,.1),transparent 58%),linear-gradient(145deg,rgba(18,37,61,.55),rgba(13,20,39,.7));overflow:hidden}#pad,.handline{border-radius:16px;border-color:#e2c17d;box-shadow:0 8px 28px rgba(0,0,0,.22)}#pageList{border-radius:15px;background:#101d30;border-color:rgba(159,190,226,.2)}.writingbox{gap:14px}
#sahasraFullscreen{background:radial-gradient(ellipse at 50% 35%,rgba(255,186,72,.17),transparent 42%),radial-gradient(ellipse at 15% 0%,rgba(67,133,255,.24),transparent 40%),linear-gradient(160deg,#07101f,#101a31 55%,#080d18)}.sahasraBack{backdrop-filter:blur(14px)}.manikantaButton{box-shadow:0 12px 34px rgba(255,187,63,.22),inset 0 1px rgba(255,255,255,.5)}
@media(max-width:700px){main{padding:12px}.hero{text-align:left;padding:28px 6px 22px}.hero h1{font-size:36px}.ayyappaVisual{float:none;width:min(70%,260px);margin:0 auto 16px}.introFrame{text-align:center}.introActions,.introDots{justify-content:center}.introCards{grid-template-columns:1fr}.introFeature{grid-template-columns:1fr}.introFeature .introMini{min-height:112px}.adminNav{margin:0 -2px}.adminTable{min-width:620px}.adminPanel{overflow-x:auto}.metric{padding:14px;min-height:90px}.metric b{font-size:25px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}

</style>

<style id="swamy-interactive-network-style">
#swamy-interactive-network{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.52;mix-blend-mode:screen}
body>*:not(#swamy-interactive-network){position:relative;z-index:1}
body{background-color:#090d19}
@media(max-width:700px){#swamy-interactive-network{opacity:.34}}
@media(prefers-reduced-motion:reduce){#swamy-interactive-network{display:none}}
</style>

<link rel="manifest" href="./manifest.webmanifest">
<meta name="application-name" content="SWAMY SARANAM">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="SWAMY SARANAM">
<meta name="mobile-web-app-capable" content="yes">
<link rel="apple-touch-icon" href="./icons/icon-192.png">
</head><body>

<style id="intro-mindcloud-theme">
/* Welcome journey uses the exact same MindCloud blue-violet language as Login. */
#introJourney{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:22px 14px;background:radial-gradient(ellipse at 12% -10%,rgba(65,135,255,.30),transparent 42%),radial-gradient(ellipse at 95% 5%,rgba(122,95,255,.22),transparent 34%),linear-gradient(180deg,#08172c 0%,#071326 55%,#0a1b32 100%)}
#introJourney[hidden]{display:none!important}.introPage{width:min(100%,820px);text-align:center;animation:introFade .65s ease both}.introFrame{position:relative;overflow:hidden;background:linear-gradient(145deg,rgba(22,51,88,.97),rgba(12,28,51,.98));border:1px solid rgba(143,193,245,.28);border-radius:26px;padding:clamp(22px,4vw,38px);box-shadow:0 28px 90px rgba(0,0,0,.38),inset 0 1px rgba(255,255,255,.08)}.introFrame:before{content:"";position:absolute;width:240px;height:240px;right:-110px;top:-140px;border-radius:50%;border:1px solid rgba(190,224,255,.18);box-shadow:0 0 0 28px rgba(190,224,255,.035),0 0 0 58px rgba(190,224,255,.025);pointer-events:none}.introEyebrow{letter-spacing:.18em;color:#a9d7ff;font-size:11px;font-weight:800}.introTitle{font-size:clamp(26px,5vw,42px);line-height:1.35;color:#f2f8ff;margin:14px 0}.introSub{color:#b9cde4;line-height:1.9;font-size:14px;max-width:620px;margin:0 auto 20px}.ayyappaVisual{width:min(78vw,390px);min-height:0;margin:18px auto 10px;position:relative;overflow:visible;background:transparent;border:0;border-radius:0;box-shadow:none;isolation:isolate}.ayyappaVisual img{display:block;width:100%;height:auto;max-height:58vh;object-fit:contain;filter:drop-shadow(0 0 18px rgba(255,190,72,.22));transition:filter .25s ease,transform .25s ease}.ayyappaVisual:hover img{filter:drop-shadow(0 0 14px rgba(255,211,102,.85)) drop-shadow(0 0 32px rgba(75,164,255,.75)) drop-shadow(0 0 58px rgba(178,110,255,.48));transform:translateY(-3px) scale(1.015)}.ayyappaVisual:after{content:"";position:absolute;inset:8% 4%;z-index:-1;pointer-events:none;border-radius:50%;background:radial-gradient(ellipse,rgba(65,151,255,.22),rgba(126,89,255,.12) 45%,transparent 72%);filter:blur(22px);animation:divineHue 7s linear infinite}@keyframes divineHue{0%{filter:blur(22px) hue-rotate(0deg)}100%{filter:blur(22px) hue-rotate(360deg)}}
/* Flower-free devotional stage with a vivid multicolour aura behind Ayyappa */
#pairTapCard{position:relative;overflow:hidden}
#pairTapStage,#sahasraStage{position:relative;isolation:isolate;overflow:visible}
#pairTapStage{min-height:310px;display:flex;align-items:center;justify-content:center;margin:2px auto 10px}
#pairTapDeity{position:relative;z-index:2;width:min(74vw,300px);max-height:340px;object-fit:contain;display:block;filter:drop-shadow(0 0 18px rgba(255,190,72,.25));transition:filter .45s ease,transform .45s ease}
#pairTapStage:before,#sahasraStage:before{content:"";position:absolute;z-index:0;left:50%;top:50%;width:min(88vw,440px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:conic-gradient(from 0deg,rgba(255,70,125,.58),rgba(255,190,55,.62),rgba(70,235,190,.55),rgba(70,155,255,.65),rgba(170,95,255,.62),rgba(255,70,125,.58));filter:blur(34px);opacity:.28;transition:opacity .35s ease,filter .35s ease;pointer-events:none}
#pairTapStage:after,#sahasraStage:after{content:"";position:absolute;z-index:0;left:50%;top:50%;width:min(68vw,340px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,225,145,.52) 0%,rgba(255,180,75,.22) 30%,rgba(85,165,255,.18) 55%,transparent 72%);filter:blur(18px);opacity:.32;pointer-events:none;transition:opacity .35s ease}
#pairTapStage.divine-glow:before,#sahasraStage.divine-glow:before{opacity:.95;filter:blur(27px);animation:divineAuraSpin 4.5s linear infinite}
#pairTapStage.divine-glow:after,#sahasraStage.divine-glow:after{opacity:1;animation:divineAuraPulse 1.6s ease-in-out infinite alternate}
#pairTapStage.divine-glow #pairTapDeity,#sahasraStage.divine-glow #sahasraDeityInline{filter:drop-shadow(0 0 18px rgba(255,225,145,.95)) drop-shadow(0 0 38px rgba(65,185,255,.8)) drop-shadow(0 0 58px rgba(190,95,255,.62));transform:scale(1.035)}
@keyframes divineAuraSpin{to{filter:blur(27px) hue-rotate(360deg)}}
@keyframes divineAuraPulse{from{transform:translate(-50%,-50%) scale(.92);filter:blur(16px)}to{transform:translate(-50%,-50%) scale(1.12);filter:blur(25px)}}
#sahasraStage{min-height:300px;display:flex;align-items:center;justify-content:center;margin:4px auto 12px;max-width:560px}
#sahasraDeityInline{position:relative;z-index:2;width:min(78vw,270px);max-height:310px;object-fit:contain;filter:drop-shadow(0 0 16px rgba(255,196,75,.42));transition:filter .4s ease,transform .4s ease}
@media(max-width:620px){#pairTapStage{min-height:270px}#pairTapDeity{width:min(78vw,260px);max-height:290px}#sahasraStage{min-height:270px}#sahasraDeityInline{width:min(78vw,250px);max-height:280px}}
#pairTapCard .pairControls{display:grid;grid-template-columns:1fr 1fr;gap:10px}#pairTapCard button{min-height:76px;font-size:20px}
@media(max-width:620px){#pairTapStage{min-height:270px}#pairTapDeity{width:min(78vw,260px);max-height:290px}}.introActions{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:22px}.introActions button{min-width:155px;cursor:pointer}.introDots{display:flex;gap:8px;justify-content:center;margin:18px 0 0}.introDots i{width:8px;height:8px;border-radius:50%;background:#385577}.introDots i.on{background:#75bdff;box-shadow:0 0 12px #65baff}.introCards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;text-align:left;margin:22px 0}.introMini{position:relative;overflow:hidden;border:1px solid rgba(128,177,226,.22);background:linear-gradient(145deg,rgba(19,42,72,.94),rgba(12,29,52,.96));border-radius:17px;padding:17px;box-shadow:0 12px 35px rgba(0,0,0,.16),inset 0 1px rgba(255,255,255,.035);transition:transform .22s ease,border-color .22s ease,box-shadow .22s ease,background .22s ease;}.introMini b{display:block;color:#d7edff;margin-bottom:6px}.introMini p{margin:0;color:#a9bdd5;font-size:13px;line-height:1.7}.introMini.interactive{cursor:pointer;outline:none}.introMini.interactive:hover,.introMini.interactive:focus-visible{transform:translateY(-6px) scale(1.015);border-color:rgba(101,186,255,.8);background:linear-gradient(145deg,rgba(29,70,116,.98),rgba(35,43,100,.98));box-shadow:0 0 0 1px rgba(101,186,255,.18),0 16px 38px rgba(0,0,0,.25),0 0 30px rgba(78,166,255,.30),0 0 48px rgba(139,123,255,.18)}.introMini.interactive:active{transform:translateY(-2px) scale(.99)}.introFeature{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:22px 0}.introFeature .introMini{text-align:center;min-height:170px;display:flex;flex-direction:column;align-items:center;justify-content:center}.introFeature .ico{font-size:30px;margin-bottom:10px;filter:drop-shadow(0 0 12px rgba(101,186,255,.35))}.introFeature .introMini b{font-size:15px}.introFeature .introMini p{font-size:12px}@keyframes introFade{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:none}}@media(max-width:620px){.introCards{grid-template-columns:1fr}.introFeature{grid-template-columns:1fr}.introFeature .introMini{min-height:120px;flex-direction:row;gap:14px;text-align:left;justify-content:flex-start}.introFeature .ico{margin:0}.introFrame{padding:20px 15px}}@media(prefers-reduced-motion:reduce){.introMini{transition:none}}
</style>
<section id="introJourney" aria-label="Swamy Saranam welcome">
 <div class="introPage" id="introWelcome"><div class="introFrame">
  <div class="introEyebrow">SWAMY SARANAM • A DEVOTIONAL JOURNEY</div>
  <div class="ayyappaVisual"><img src="ayyappa-cutout.png" alt="Ayyappa Swamy" loading="eager"></div>
  <h1 class="introTitle">స్వామియే శరణం అయ్యప్ప</h1>
  <p class="introSub">భక్తితో ప్రారంభిద్దాం… స్వామి నామస్మరణలో మన ప్రయాణం.</p>
  <div class="introActions"><button id="introStart" type="button">ప్రయాణం ప్రారంభించండి</button></div>
  <div class="introDots"><i class="on"></i><i></i><i></i></div>
 </div></div>
 <div class="introPage" id="introAbout" hidden><div class="introFrame">
  <div class="introEyebrow">THE DIVINE PATH</div><div class="ayyappaVisual"><img src="ayyappa-cutout.png" alt="Ayyappa Swamy" loading="lazy"></div>
  <h1 class="introTitle">అయ్యప్ప స్వామి మహిమ</h1>
  <p class="introSub">ధర్మశాస్తగా పూజలందుకునే అయ్యప్ప స్వామి భక్తి, నియమం, సమానత్వం, ఆత్మనిగ్రహానికి ప్రతీక. శబరిమల యాత్ర భక్తులకు ఆధ్యాత్మిక అనుభూతిని అందిస్తుంది.</p>
  <div class="introCards"><div class="introMini"><b>శబరిమల క్షేత్రం</b><p>భక్తి, శరణుఘోషలతో నిండిన పవిత్ర యాత్రా స్థలం.</p></div><div class="introMini"><b>41 రోజుల దీక్ష</b><p>నియమం, సాత్విక జీవనం, భక్తి సాధనకు మార్గం.</p></div></div>
  <div class="introActions"><button class="alt" id="introBack1" type="button">వెనుకకు</button><button id="introNext" type="button">ముందుకు</button></div><div class="introDots"><i></i><i class="on"></i><i></i></div>
 </div></div>
 <div class="introPage" id="introFeatures" hidden><div class="introFrame">
  <div class="introEyebrow">YOUR DEVOTION WORKSPACE</div><h1 class="introTitle">మీ నామస్మరణ ప్రయాణం</h1><p class="introSub">మీకు నచ్చిన విధంగా నామస్మరణ చేయండి. మీ పురోగతి Cloud‌లో భద్రంగా సమకాలీకరించబడుతుంది.</p>
  <div class="introFeature"><div class="introMini interactive" role="button" tabindex="0" data-feature="tap"><div class="ico">🙏</div><b>Tap to Count</b><p>శరణం – అయ్యప్ప Pair Tap</p></div><div class="introMini interactive" role="button" tabindex="0" data-feature="write"><div class="ico">✍️</div><b>Write Namam</b><p>చేతిరాతతో నామస్మరణ</p></div><div class="introMini interactive" role="button" tabindex="0" data-feature="message"><div class="ico">💬</div><b>Message to Admin</b><p>Admin‌కు సందేశం పంపండి</p></div></div>
  <div class="introActions"><button class="alt" id="introBack2" type="button">వెనుకకు</button><button id="introLogin" type="button">Login‌కు వెళ్లండి</button></div><div class="introDots"><i></i><i></i><i class="on"></i></div>
 </div></div>
</section>

<section id="loginGate" hidden>
  <div style="text-align:center;font-size:30px">🪷</div>
  <h2>స్వామియే శరణం అయ్యప్ప</h2>
  <p class="muted" style="text-align:center">SWAMY SARANAM • SECURE LOGIN</p>
  <div class="actions"><button class="alt" id="adminModeBtn" type="button">Admin</button><button class="alt" id="devoteeModeBtn" type="button">Devotee</button></div>
  <label for="loginIdentity" id="identityLabel">Admin Email</label>
  <input id="loginIdentity" type="text" autocomplete="username" placeholder="మీ Admin email">
  <label for="adminPassword">Password</label>
  <input id="adminPassword" type="password" autocomplete="current-password" placeholder="Password">
  <button id="adminLoginBtn">Login</button>
  <div id="loginMsg" role="status"></div>
  <p class="muted" style="text-align:center">Devotee అకౌంట్లను Admin మాత్రమే సృష్టిస్తారు. Public Signup లేదు.</p>
</section>
<div id="appShell" hidden>
<section id="adminDashboard">
  <header class="hero"><div>🪷 SWAMY SARANAM</div><h1>Admin Dashboard</h1><div class="muted">V2.0 • Mission Control</div></header>
  <nav class="adminNav" aria-label="Admin menu">
    <button class="active" data-panel="overviewPanel">Overview</button>
    <button data-panel="missionPanel">One Crore Mission</button>
    <button data-panel="devoteesPanel">Devotee Management</button>
    <button data-panel="adminHandPanel">Admin Handwriting</button>
    <button data-panel="deletedPanel">Deleted Devotees</button>
    <button data-panel="activityPanel">Login & Activity</button>
    <button data-panel="messagesPanel">Messages</button>
    <button data-panel="settingsPanel">Settings</button>
  </nav>
  <section id="overviewPanel" class="adminPanel active">
    <div class="grid">
      <div class="card metric"><small>Active Devotees</small><b id="dashActive">—</b></div>
      <div class="card metric"><small>Mission Total Namams (Active + Archived)</small><b id="dashTotal">—</b></div>
      <div class="card metric"><small>One Crore Remaining</small><b id="dashRemaining">—</b></div>
      <div class="card metric"><small>Mission Progress</small><b id="dashPercent">—</b></div>
      <div class="card metric"><small>Active in Last 24 Hours</small><b id="dashActive24">—</b></div>
      <div class="card metric"><small>Today's Namams</small><b id="dashToday">—</b></div>
      <div class="card metric"><small>Archived Namams</small><b id="dashArchived">—</b></div>
    </div>
    <div class="card"><div class="row"><h2>Mission Progress</h2><button class="alt" id="refreshDashboard" style="padding:7px 10px">Refresh</button></div><div class="bar"><i id="dashBar"></i></div><p class="small" id="dashStatus">Dashboard data loading…</p></div>
    <section class="leaderboardCard" aria-live="polite"><div class="leaderboardHead"><div><h2>🏆 Live Devotee Progress</h2><div class="leaderMeta">ప్రతి భక్తుడి లక్ష్యం 1,00,000 • గత 24 గంటల్లో ఏదో ఒక విధానంలో కనీసం 30 నామాలు పూర్తి చేసినవారే ఇక్కడ కనిపిస్తారు</div></div><span class="pill" id="adminLeaderboardUpdated">Sync అవుతోంది…</span></div><div id="adminLeaderboardList" class="leaderboardList"><div class="leaderEmpty">Leaderboard లోడ్ అవుతోంది…</div></div></section>
    <div class="adminNotice">Count-only Cloud events మాత్రమే లెక్కించబడతాయి. Handwriting strokes లేదా images సేవ్ కావు.</div>
  </section>
  <section id="missionPanel" class="adminPanel"><div class="card"><h2>One Crore Mission</h2><p id="missionSummary" class="muted">Cloud-synced devotee counts will appear here.</p><div class="bar"><i id="missionBar"></i></div><div class="grid"><div class="card metric"><small>Goal</small><b>1,00,00,000</b></div><div class="card metric"><small>Synced so far</small><b id="missionTotal">—</b></div></div></div></section>
  <section id="devoteesPanel" class="adminPanel"><div class="card"><div class="row"><h2>Devotee Management</h2><span class="pill" id="devoteeCount">—</span></div><p class="muted">Registered devotee accounts visible to this Admin.</p><div style="overflow:auto"><table class="adminTable"><thead><tr><th>Name</th><th>Mobile</th><th>Joined</th><th>Cloud Namams</th><th>Today</th><th>Last Active</th><th>Action</th></tr></thead><tbody id="devoteeRows"><tr><td colspan="7">Loading…</td></tr></tbody></table></div><div class="card"><h2>కొత్త Devotee Account</h2><label>పేరు</label><input id="newDevoteeName" type="text" maxlength="80" placeholder="భక్తుడి పేరు"><label>మొబైల్ నంబర్</label><input id="newDevoteePhone" type="tel" inputmode="numeric" maxlength="15" placeholder="10 అంకెల మొబైల్ నంబర్"><label>తాత్కాలిక Password (కనీసం 8 అక్షరాలు)</label><input id="newDevoteePassword" type="password" minlength="8" autocomplete="new-password" placeholder="కొత్త Password"><button id="createDevoteeBtn">Create Devotee</button><p class="small" id="createDevoteeStatus" role="status"></p></div><div class="card"><h2>Devotee Password Reset</h2><label>మొబైల్ నంబర్</label><input id="resetDevoteePhone" type="tel" inputmode="numeric" placeholder="Devotee mobile"><label>కొత్త Password</label><input id="resetDevoteePassword" type="password" minlength="8" autocomplete="new-password" placeholder="కొత్త Password"><button id="resetDevoteeBtn" class="alt">Reset Password</button><p class="small" id="resetDevoteeStatus" role="status"></p></div><p class="adminNotice">Passwords Supabase Authలోనే ఉంటాయి. Adminకి కూడా అసలు Password కనిపించదు.</p></div></section>
  <section id="adminHandPanel" class="adminPanel"><div class="card"><h2>Admin Handwriting</h2><p class="muted">Canvas రాయడానికి మాత్రమే. Handwriting images లేదా strokes సేవ్ కావు.</p><button id="openTracker">Open Admin Handwriting</button></div></section>
  <section id="deletedPanel" class="adminPanel"><div class="card"><div class="row"><h2>Deleted Devotees Archive</h2><button class="alt" id="refreshDeleted" style="padding:7px 10px">Refresh</button></div><p class="muted">తొలగించిన భక్తుల వ్యక్తిగత వివరాలు మరియు tracker rows తొలగించబడతాయి. వారి మొత్తం నామాల సంఖ్య మాత్రం ఇక్కడ భద్రంగా ఉంటుంది; One Crore Missionలో కలుస్తుంది.</p><p class="small" id="deletedArchiveStatus">Archive వివరాలు లోడ్ అవుతున్నాయి…</p><div style="overflow:auto"><table class="adminTable"><thead><tr><th>Name</th><th>Mobile</th><th>Preserved Namams</th><th>Deleted On</th></tr></thead><tbody id="deletedDevoteeRows"><tr><td colspan="4">Loading…</td></tr></tbody></table></div></div></section>
  <section id="activityPanel" class="adminPanel"><div class="card"><h2>Login & Activity History</h2><p class="muted">Activity audit logging is not enabled yet. We will add server-side audit records before displaying this section.</p></div></section>
  <section id="messagesPanel" class="adminPanel"><div class="card"><h2>Internal Messages</h2><p class="muted">Admin announcements and devotee inbox will be connected after message tables and server-side limits are in place.</p></div></section>
  <section id="settingsPanel" class="adminPanel">
<div class="card"><h2>🙏 Devotional Display Settings</h2><p class="muted">ఇక్కడ Admin చేసే మార్పులు అన్ని Devoteesకి Cloud ద్వారా కనిపిస్తాయి.</p>
<h3>1. Sahasra Namavali Ayyappa Photo</h3><p class="small">ఒక ఫోటో ఎంచుకుని Save చేయండి.</p><div id="ayyappaPhotoGallery" class="ayyappaPhotoGallery"></div>
<button type="button" id="saveVisualSettings">Save Global Settings</button><p id="visualSettingsStatus" class="small" role="status" aria-live="polite">Cloud settings లోడ్ అవుతున్నాయి…</p>
</div></section>
</section>
<main id="trackerMain" hidden>
<header class="hero"><div>🪷 AYYAPPA NAMA LEKHANAM 🪷</div><h1>స్వామియే శరణం అయ్యప్ప</h1><div class="muted">SWAMY SARANAM • LIVE HANDWRITING TRACKER</div></header>
<section class="leaderboardCard" aria-live="polite"><div class="leaderboardHead"><div><h2>🏆 భక్తుల నామస్మరణ ప్రగతి</h2><div class="leaderMeta">గత 24 గంటల్లో ఏదో ఒక విధానంలో కనీసం 30 నామాలు పూర్తి చేసినవారే కనిపిస్తారు • మీ స్థానం Liveగా మారుతుంది</div></div><span class="pill" id="devoteeLeaderboardUpdated">Sync అవుతోంది…</span></div><div id="devoteeLeaderboardList" class="leaderboardList"><div class="leaderEmpty">Leaderboard లోడ్ అవుతోంది…</div></div></section>
<section class="grid">
<div class="card metric"><small>మొత్తం రాసినవి</small><b id="total">0</b></div><div class="card metric"><small>మిగిలినవి</small><b id="remain">1,00,000</b></div><div class="card metric"><small>ఈ రోజు రాసినవి</small><b id="today">0</b></div><div class="card metric"><small>పూర్తి శాతం</small><b id="pct">0%</b></div>
</section>
<section class="card"><div class="row"><h2>లక్ష నామాల ప్రగతి</h2><span class="pill" id="days">—</span></div><div class="bar"><i id="allbar"></i></div><div class="small" id="progress">0 / 1,00,000</div></section>
<!-- Live calculations shown immediately above the drawing canvas -->
<section class="live"><div class="row"><b style="color:var(--g)">⚡ LIVE రాత వేగం</b><span class="pill" id="liveState">Timer ఆఫ్</span></div><div class="livegrid" style="margin-top:9px"><div><small>ఒక్క నామానికి</small><b id="perName">—</b></div><div><small>గంటకు నామాలు</small><b id="perHour">—</b></div><div><small>ఈరోజు మిగిలిన సమయం</small><b id="todayETA">—</b></div></div><div class="bar"><i id="todaybar"></i></div><div class="small" id="liveText">Start నొక్కి చేతితో రాయండి. తర్వాతి లైన్ ప్రారంభించగానే ఆటో సేవ్ అవుతుంది.</div></section>
<section class="card" id="sahasraInlineCard" style="border-color:rgba(255,205,105,.42);background:linear-gradient(145deg,rgba(15,35,66,.98),rgba(31,34,76,.98));text-align:center">
<h2>🪷 అయ్యప్ప సహస్ర నామావళి</h2>
<p class="muted">స్వామివారి దివ్య దర్శనంతో మణికంఠ నామస్మరణ చేయండి.</p>
<div id="sahasraStage" aria-label="అయ్యప్ప స్వామికి సహస్ర నామ పుష్పార్చన">
  <img id="sahasraDeityInline" src="ayyappa-option-01.webp" alt="అయ్యప్ప స్వామి" loading="lazy">
</div>
<button type="button" id="manikantaButton" class="manikantaButton">ఓం మణికంఠాయ నమః</button>
<div id="manikantaCount" class="manikantaCount">నామస్మరణలు: Cloud లెక్క తెరుస్తోంది…</div>
<button type="button" id="manikantaReset" class="manikantaReset">↻ Reset / మళ్లీ మొదలుపెట్టు</button>
</section>
<section class="card" id="pairTapCard">
<h2>🙏 Saranam – Ayyappa Pair Tap Mode</h2>
<p class="muted">ముందుగా శరణం నొక్కండి. తర్వాత అయ్యప్ప నొక్కితే ఒక నామం Cloudలో సేవ్ అవుతుంది.</p>
<div id="pairTapStage" aria-label="అయ్యప్ప స్వామి దివ్య కాంతి దర్శనం">
<img id="pairTapDeity" src="ayyappa-cutout.png" alt="అయ్యప్ప స్వామి" loading="lazy">
</div>
<div class="pairControls">
<button id="pairSaranam" type="button">శరణం</button>
<button id="pairAyyappa" type="button" class="alt" disabled>అయ్యప్ప</button>
</div>
<p class="small" id="pairTapStatus" role="status" aria-live="polite">శరణం నొక్కి ప్రారంభించండి.</p>
</section>
<section class="card"><h2>✍️ రెండు బాక్సుల్లో చేతిరాత</h2>
<p class="muted">రెండు వేర్వేరు బాక్సులు మాత్రమే ఉంటాయి. ఒక బాక్స్‌లో రాసి రెండో బాక్స్‌లో రాయడం ప్రారంభించగానే మొదటి పేరు ఆటో సేవ్ అయి ఆ బాక్స్ ఖాళీ అవుతుంది. స్క్రోల్ ఉండదు; Save బటన్ అవసరం లేదు. డేటా ఈ బ్రౌజర్‌లోనే సేవ్ అవుతుంది; తరచూ Backup Export చేయండి.</p>
<div class="row"><span class="small">ఆటో సేవ్ రాత లైన్లు</span><span class="pill" id="cellProgress">0 లైన్లు</span></div>
<div id="writingBox" class="writingbox"></div>
<div class="writehint" id="writeHint">మొదటి లైన్‌లో SWAMY SARANAM రాయడం ప్రారంభించండి.</div>
</section>
<section class="card"><h2>📊 ఈ రోజు పని లెక్క</h2><div class="grid"><div class="card metric"><small>ఈరోజు లక్ష్యం</small><b id="dayTarget">—</b></div><div class="card metric"><small>ఈరోజు ఇంకా రాయాలి</small><b id="dayRemain">—</b></div><div class="card metric"><small>ఈరోజు రాసిన సమయం</small><b id="spent">0 ని</b></div><div class="card metric"><small>మిగిలిన రాత సమయం</small><b id="workETA">—</b></div></div><div class="row" style="margin-top:8px"><span class="small">రోజుకు కేటాయించే గంటలు</span><input id="hours" type="number" min="1" max="16" value="6"></div><p class="muted" id="dailyAdvice">రాత వేగం నమోదైన తర్వాత లెక్క చూపిస్తాం.</p></section>
<section class="card"><h2>⏱️ Active Writing Timer</h2><div class="row"><div class="timer" id="timer">00:00:00</div><span class="pill" id="timerState">Timer రెడీ</span></div><div class="actions"><button id="start">Start</button><button class="alt" id="pause">Pause</button><button class="alt" id="reset">Reset</button></div><p class="muted">ప్రతి నామం రాసేటప్పుడు Timer నడపండి. Save చేసిన వెంటనే ఆ నామానికి పట్టిన active time నమోదు అవుతుంది. విరామంలో Pause చేయండి.</p></section>
<section class="card"><h2>🎯 మొత్తం లక్ష్యానికి మిగిలిన సమయం</h2><div class="grid"><div class="card metric"><small>ప్రస్తుత వేగం / గంట</small><b id="avgRate">—</b></div><div class="card metric"><small>లక్ష్యానికి మిగిలిన సమయం</small><b id="totalETA">—</b></div></div><p class="muted" id="advice">మొదటి 3 నామాల తర్వాత ప్రారంభ అంచనా; 20–30 నామాల తర్వాత మరింత నమ్మదగిన అంచనా.</p></section>
<section class="card"><div class="row"><h2>📖 చేతిరాత పేజీ</h2><span class="pill" id="pageNo">పేజీ 1</span></div><div class="row"><span class="small" id="pageCount">0 / 5,000</span><div class="actions" style="margin:0"><button class="alt" id="prev">←</button><button class="alt" id="next">→</button></div></div><div id="pageList"><div id="inner"></div></div><p class="small">ఒక్కో పేజీకి 5,000 నామాలు. పూర్తయితే తదుపరి పేజీ ఆటోమేటిక్‌గా మొదలవుతుంది.</p></section>
<section class="card"><h2>💾 Backup</h2><p class="muted">V2.0 కొత్త ప్రారంభం: Live అయిన తర్వాత రాసే నామాలే ఈ అకౌంట్‌లో ఉంటాయి. పాత Tracker డేటా లేదా పాత Backup ఇక్కడికి తీసుకురాదు.</p><div class="actions"><button class="alt" id="export">Backup Export</button><button class="alt" id="importBtn" disabled title="V2 fresh start: old backups are not imported">Backup Import నిలిపివేయబడింది</button><input id="file" type="file" accept="application/json" hidden></div><p class="small" id="dbstatus">Count-only Database సిద్ధమవుతోంది…</p><p class="small" id="cloudStatus">Cloud Sync: Login తర్వాత కనెక్ట్ అవుతుంది.</p></section>
<p class="muted" style="text-align:center">స్వామియే శరణం అయ్యప్ప 🙏</p>
</main>
<script>
const TARGET=100000,PER=5000;let DB='SwamySaranamCountOnly_v4';const S='names', $=id=>document.getElementById(id),fmt=n=>Math.max(0,Math.floor(n)).toLocaleString('en-IN');
let db,total=0,today=0,elapsed=0,started=null,interval=null,dirty=false,draw=false,last=null,page=1,urls=[],lineStates=[];
const day=()=>{let d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const request=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
function openDB(){return new Promise((ok,no)=>{let r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(S,{keyPath:'id',autoIncrement:true});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
const allRows=async()=>{const rows=await request(db.transaction(S).objectStore(S).getAll());return rows.filter(x=>!x.duplicate_of)};
function median(a){if(!a.length)return 0;a=[...a].sort((x,y)=>x-y);let m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2}
function dur(ms){if(!isFinite(ms)||ms<=0)return '—';let s=Math.ceil(ms/1000),h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=s%60;return h?`${h}గం ${m}ని`:`${m}ని ${z}సె`}
async function refresh(){let rows=await allRows();total=rows.length;let tr=rows.filter(x=>x.day===day());today=tr.length;let remain=Math.max(0,TARGET-total),days=Math.max(1,Math.ceil((new Date(2027,0,8,23,59,59)-new Date())/86400000)),dt=Math.ceil(remain/days),dr=Math.max(0,dt-today),samples=rows.filter(x=>x.ms>0).slice(-30).map(x=>x.ms),avg=median(samples),spent=tr.reduce((a,x)=>a+(x.ms||0),0);
$('total').textContent=fmt(total);$('remain').textContent=fmt(remain);$('today').textContent=fmt(today);$('pct').textContent=(total/TARGET*100).toFixed(1)+'%';$('allbar').style.width=Math.min(100,total/TARGET*100)+'%';$('progress').textContent=fmt(total)+' / 1,00,000';$('days').textContent=days+' రోజులు';
$('dayTarget').textContent=fmt(dt);$('dayRemain').textContent=fmt(dr);$('spent').textContent=dur(spent);let need=dr*avg;$('workETA').textContent=avg?dur(need):'—';
$('perName').textContent=avg?dur(avg):'—';$('perHour').textContent=avg?fmt(3600000/avg):'—';$('todayETA').textContent=avg?dur(need):'—';$('todaybar').style.width=(dt?Math.min(100,today/dt*100):100)+'%';
let h=Number($('hours').value)||6,budget=h*3600000,remainBudget=Math.max(0,budget-spent);$('liveText').textContent=avg?`आज ${fmt(dt)} लक्ष्यలో ${fmt(dr)} మిగిలాయి • అంచనా ${dur(need)} • రోజువారీ ${h} గంటల బడ్జెట్‌లో ${dur(remainBudget)} మిగిలింది.`:'మొదటి నామం Save అయిన తర్వాత వేగం, గంటకు నామాలు, మిగిలిన సమయం కనిపిస్తాయి.';
$('dailyAdvice').textContent=avg?`మీ వేగంతో ఈరోజు మిగిలిన ${fmt(dr)} నామాలకు ${dur(need)} అవసరం. రోజువారీ ${h} గంటల బడ్జెట్‌తో పోలిస్తే ${need<=remainBudget?'సమయంలో పూర్తయ్యే అవకాశం ఉంది.':'కేటాయించిన సమయం సరిపోదు; లక్ష్యాన్ని వాస్తవికంగా సర్దుబాటు చేయండి.'}`:'Timer Start చేసి నామం Save చేయండి; అప్పుడు ఈ అంచనా లెక్క మొదలవుతుంది.';
$('avgRate').textContent=avg?fmt(3600000/avg)+' / గంట':'—';$('totalETA').textContent=avg?dur(remain*avg):'—';$('advice').textContent=samples.length>=20?`చివరి ${samples.length} నామాల మధ్యస్థ సమయం ${dur(avg)}. ఇది మీ Save-to-Save active time ఆధారంగా ఉంటుంది.`:`ఇప్పటివరకు ${samples.length} సమయ నమూనాలు. 20–30 నమూనాల తర్వాత అంచనా మరింత స్థిరంగా ఉంటుంది.`;$('liveState').textContent=started?'Timer నడుస్తోంది':'Timer Pause'}

const LINE_H=146;
function setupLineCanvas(c){
 let r=c.getBoundingClientRect(),d=devicePixelRatio||1;
 c.width=Math.round(r.width*d);c.height=Math.round(LINE_H*d);
 let x=c.getContext('2d');x.scale(d,d);x.clearRect(0,0,r.width,LINE_H);
 x.strokeStyle='#251b0d';x.lineWidth=3;x.lineCap='round';x.lineJoin='round';
}
function addWritingLine(idx){
 let box=$('writingBox');
 let row=document.createElement('div');row.className='handline';row.dataset.index=idx;
 let c=document.createElement('canvas');c.className='writecanvas';
 row.append(c);box.append(row);setupLineCanvas(c);
 let st={canvas:c,row,dirty:false,drawing:false,last:null,index:idx};
 function pt(e){let r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
 c.addEventListener('pointerdown',async e=>{
   e.preventDefault();
   let other=lineStates[1-idx];
   if(other.dirty){
     await autoSaveLine(other);
     clearLine(other);
   }
   st.drawing=true;st.dirty=true;c.setPointerCapture(e.pointerId);st.last=pt(e);
   let x=c.getContext('2d');x.beginPath();x.arc(st.last.x,st.last.y,1.3,0,7);x.fill();
   $('writeHint').textContent='రాస్తున్నారు… మరో బాక్స్‌లో ప్రారంభించగానే ఈ పేరు ఆటో సేవ్ అవుతుంది.';
 });
 c.addEventListener('pointermove',e=>{if(!st.drawing)return;e.preventDefault();let q=pt(e),x=c.getContext('2d');x.beginPath();x.moveTo(st.last.x,st.last.y);x.lineTo(q.x,q.y);x.stroke();st.last=q});
 c.addEventListener('pointerup',()=>{st.drawing=false;st.last=null});
 c.addEventListener('pointercancel',()=>{st.drawing=false;st.last=null});
 lineStates[idx]=st;
}
function clearLine(st){
 let c=st.canvas,r=c.getBoundingClientRect(),d=devicePixelRatio||1;
 c.width=Math.round(r.width*d);c.height=Math.round(LINE_H*d);
 let x=c.getContext('2d');x.scale(d,d);x.clearRect(0,0,r.width,LINE_H);
 x.strokeStyle='#251b0d';x.lineWidth=3;x.lineCap='round';x.lineJoin='round';
 st.dirty=false;st.drawing=false;st.last=null;
}
async function autoSaveLine(st){
 // Canvas is display/input only. Never serialize, upload, or persist strokes/images.
 if(!st||!st.dirty||st.saving)return;
 st.saving=true;
 try{
  if(!navigator.onLine||!swamySession||!authClient)throw new Error('Internet connection మరియు Login అవసరం.');
  const ms=elapsed+(started?Date.now()-started:0);
  const eventId=crypto.randomUUID();
  const {error}=await authClient.rpc('record_namam_count_event',{
    p_event_id:eventId,p_mode:'handwriting',p_duration_ms:Math.min(86400000,Math.max(0,Math.floor(ms))),p_occurred_at:new Date().toISOString()
  });
  if(error)throw error;
  const savedAt=Date.now(),savedDay=day();
  await request(db.transaction(S,'readwrite').objectStore(S).add({event_id:eventId,day:savedDay,ts:savedAt,ms,mode:'handwriting',count:1}));
  st.dirty=false;elapsed=0;if(started)started=Date.now();timerShow();
  await refresh();page=Math.max(1,Math.ceil(Math.max(1,total)/PER));await showPage();
  $('cellProgress').textContent=fmt(total)+' నామాలు సేవ్ అయ్యాయి';$('writeHint').textContent='Count Cloudలో సేవ్ అయింది ✓';
 }catch(e){$('writeHint').textContent='Cloud Save కాలేదు: '+(e.message||'మళ్లీ ప్రయత్నించండి');cloudStatus('Save విఫలమైంది — '+(e.message||''));}
 finally{st.saving=false;}
}
function initWritingBox(){
 let box=$('writingBox');box.innerHTML='';lineStates=[];
 addWritingLine(0);addWritingLine(1);
 $('cellProgress').textContent='0 లైన్లు';
}
function timerShow(){let ms=elapsed+(started?Date.now()-started:0),s=Math.floor(ms/1000);$('timer').textContent=[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')}
$('start').onclick=()=>{if(started)return;started=Date.now();$('timerState').textContent='రాస్తున్నారు';interval=setInterval(()=>{timerShow();liveTick()},1000)};
$('pause').onclick=()=>{if(started){elapsed+=Date.now()-started;started=null;clearInterval(interval);interval=null;timerShow();$('timerState').textContent='Pause';refresh()}};
$('reset').onclick=()=>{if(started){clearInterval(interval);started=null}elapsed=0;timerShow();$('timerState').textContent='Timer రెడీ';refresh()};
async function liveTick(){let rows=await allRows(),a=median(rows.filter(x=>x.ms>0).slice(-30).map(x=>x.ms));$('liveState').textContent='Timer నడుస్తోంది';if(a){let days=Math.max(1,Math.ceil((new Date(2027,0,8,23,59,59)-new Date())/86400000)),dr=Math.max(0,Math.ceil((TARGET-rows.length)/days)-rows.filter(x=>x.day===day()).length);$('liveText').textContent=`ప్రస్తుత నామం కోసం timer: ${dur(elapsed+Date.now()-started)} • సగటు ${dur(a)} / నామం • గంటకు ${fmt(3600000/a)} • ఈరోజు మిగిలినవి ${fmt(dr)} • అంచనా ${dur(dr*a)}.`;$('todayETA').textContent=dur(dr*a)}}
async function showPage(){let rows=(await allRows()).slice((page-1)*PER,page*PER),list=$('pageList'),inner=$('inner'),start=(page-1)*PER;inner.innerHTML='';inner.style.height=rows.length*43+'px';$('pageNo').textContent='పేజీ '+page;$('pageCount').textContent=rows.length+' / 5,000';$('prev').disabled=page<=1;$('next').disabled=page*PER>=total;function paint(){inner.innerHTML='';let a=Math.max(0,Math.floor(list.scrollTop/43)-3),b=Math.min(rows.length,a+Math.ceil(list.clientHeight/43)+8);for(let i=a;i<b;i++){let d=document.createElement('div');d.className='written';d.style.top=i*43+'px';let n=document.createElement('span');n.textContent=String(start+i+1).padStart(4,'0');let label=document.createElement('span');label.className='countLabel';label.textContent='స్వామియే శరణం అయ్యప్ప • 1';d.append(n,label);inner.append(d)}}list.onscroll=paint;paint()}
$('prev').onclick=()=>{if(page>1){page--;showPage()}};$('next').onclick=()=>{if(page*PER<total){page++;showPage()}};
$('hours').onchange=refresh;
$('export').onclick=async()=>{let rows=await allRows();let entries=rows.map(x=>({event_id:x.event_id,day:x.day,ts:x.ts,ms:x.ms||0,mode:x.mode||'handwriting',count:1}));let u=URL.createObjectURL(new Blob([JSON.stringify({version:4,storage:'count-only',entries})],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='swamy-saranam-count-backup.json';a.click();URL.revokeObjectURL(u)};
// Backup import intentionally disabled for the clean V2 launch; old data must not enter the new mission.
// V2 fresh launch: discard legacy local handwriting once per browser. No old backup/import is migrated.
const FRESH_START_KEY='swamy_saranam_count_only_v4_initialized';
// Remove the legacy browser database that held PNG handwriting blobs.
try{indexedDB.deleteDatabase('AyyappaHandwritingLive_v3');}catch(e){console.warn('Legacy local cache cleanup:',e);}
window.swamyDbReady=(async()=>{try{
 db=await openDB();
 if(localStorage.getItem(FRESH_START_KEY)!=='done'){
   await request(db.transaction(S,'readwrite').objectStore(S).clear());
   localStorage.setItem(FRESH_START_KEY,'done');
 }
 $('dbstatus').textContent='V2 కొత్త డేటాబేస్ సిద్ధంగా ఉంది ✓';
 await refresh();initWritingBox();page=1;await showPage();return db
 }catch(e){$('dbstatus').textContent='Database error: '+e.message;throw e}})();window.addEventListener('resize',()=>{lineStates.forEach(s=>{if(!s.dirty)setupLineCanvas(s.canvas)})});
</script>
</main></div>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
<script>
// Add the project's public/publishable key here before deployment. Never use a service_role/secret key in this file.
const SUPABASE_URL = 'https://ltvmztkkyeourgxldruj.supabase.co';
const SUPABASE_PUBLIC_KEY = 'sb_publishable_dlXF9hpBo5N-7Y9Ct6Fvow_1Q-9Qm9t';
window.authClient=null;window.swamySession=null;
const loginMsg = document.getElementById('loginMsg');
const loginGate = document.getElementById('loginGate');
const appShell = document.getElementById('appShell');
let authClient = null;
let adminBar = null;
let leaderboardTimer = null;
let leaderboardBusy = false;
let swamyUserRole = null;
let introCompleted=false;
function showLogin(message='') { swamyUserRole=null; if(leaderboardTimer){clearInterval(leaderboardTimer);leaderboardTimer=null;} if(cloudSyncTimer){clearInterval(cloudSyncTimer);cloudSyncTimer=null;} appShell.hidden=true; loginGate.hidden=!introCompleted; document.getElementById('introJourney').hidden=introCompleted; document.getElementById('adminDashboard').hidden=false; document.getElementById('trackerMain').hidden=true; loginMsg.textContent=message; if (adminBar) { adminBar.remove(); adminBar=null; } }
const introJourney=document.getElementById('introJourney');
function introShow(which){['introWelcome','introAbout','introFeatures'].forEach(id=>document.getElementById(id).hidden=id!==which);}
document.getElementById('introStart').addEventListener('click',()=>{openIntroLogin();});
document.getElementById('introBack1').onclick=()=>introShow('introWelcome');
document.getElementById('introNext').onclick=()=>introShow('introFeatures');
document.getElementById('introBack2').onclick=()=>introShow('introAbout');
document.getElementById('introLogin').onclick=()=>{introCompleted=true;introJourney.hidden=true;loginGate.hidden=false;document.getElementById('loginIdentity').focus();};
function openIntroLogin(){introCompleted=true;introJourney.hidden=true;loginGate.hidden=false;document.getElementById('loginIdentity').focus();}
document.querySelectorAll('.introFeature [data-feature]').forEach(tile=>{const go=()=>openIntroLogin();tile.addEventListener('click',go);tile.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
let loginMode='admin';
function setLoginMode(mode){loginMode=mode;const devotee=mode==='devotee';document.getElementById('identityLabel').textContent=devotee?'Mobile Number':'Admin Email';document.getElementById('loginIdentity').type=devotee?'tel':'email';document.getElementById('loginIdentity').placeholder=devotee?'మీ మొబైల్ నంబర్':'మీ Admin email';document.getElementById('adminLoginBtn').textContent=devotee?'Devotee Login':'Admin Login';document.getElementById('adminModeBtn').classList.toggle('active',!devotee);document.getElementById('devoteeModeBtn').classList.toggle('active',devotee);loginMsg.textContent='';}
document.getElementById('adminModeBtn').onclick=()=>setLoginMode('admin');
document.getElementById('devoteeModeBtn').onclick=()=>setLoginMode('devotee');
setLoginMode('admin');
async function activateAccountDatabase(userId){
  const accountDb='AyyappaHandwritingLive_v3_'+String(userId).replace(/[^a-zA-Z0-9_-]/g,'');
  if(db && DB===accountDb)return;
  if(db)db.close();
  DB=accountDb;
  db=await openDB();
  $('dbstatus').textContent='Cloud account cache సిద్ధంగా ఉంది ✓';
  await refresh();initWritingBox();page=1;await showPage();
}
const offlineProfileKey = userId => 'swamy_verified_profile_v1_' + String(userId).replace(/[^a-zA-Z0-9_-]/g,'');
async function allowAdmin(session) {
  // Online-only access: authentication and profile authorization must reach Supabase.
  if(!navigator.onLine){swamySession=null;showLogin('ఈ Tracker ఉపయోగించడానికి Internet తప్పనిసరి.');return;}
  if (!session) {
    if (!navigator.onLine && swamySession) return;
    swamySession=null;window.swamySession=null; showLogin(); return;
  }
  let data=null;
  let profileError=null;
  try {
    const result = await authClient.from('profiles').select('role,full_name,phone').eq('id',session.user.id).maybeSingle();
    data=result.data; profileError=result.error;
  } catch(e) { profileError=e; }
  if (profileError) { showLogin('Cloud profile తెరవలేకపోయాం: '+(profileError.message||'మళ్లీ Login చేయండి.')); return; }
  if (!data || !['admin','devotee'].includes(data.role)) {
    await authClient.auth.signOut();showLogin('ఈ ఖాతాకు Tracker అనుమతి లేదు.');return;
  }
  swamySession=session;window.swamySession=session;swamyUserRole=data.role;
  try{await activateAccountDatabase(session.user.id);}catch(e){showLogin('ఈ అకౌంట్ storage ప్రారంభం కాలేదు: '+e.message);return;}
  loginGate.hidden=true;appShell.hidden=false;
  const isAdmin=data.role==='admin';
  document.getElementById('adminDashboard').hidden=!isAdmin;
  document.getElementById('trackerMain').hidden=isAdmin;
  window.dispatchEvent(new Event('swamy-session-ready'));
  startLeaderboardSync();
  if(isAdmin)loadAdminDashboard();
  cloudStatus('కనెక్ట్ అవుతోంది…');
  await runCloudSync();
  startCloudSyncSchedule();
  if(adminBar)adminBar.remove();
  let badge=document.createElement('div');badge.className='row muted';badge.style.cssText='justify-content:flex-end;padding:4px 12px';
  const who=data.role==='admin'?'Admin: '+(data.full_name||session.user.email||''):(data.full_name||'Devotee');
  let label=document.createElement('span');label.textContent=who;badge.append(label);
  let out=document.createElement('button');out.className='alt';out.textContent='Logout';out.style.padding='7px 10px';out.onclick=async()=>{const uid=swamySession?.user?.id;if(uid)localStorage.removeItem(offlineProfileKey(uid));swamySession=null;window.swamySession=null;swamyUserRole=null;await authClient.auth.signOut();showLogin('Logout అయ్యింది.');};badge.append(out);appShell.prepend(badge);adminBar=badge;
}

const CRORE_GOAL=10000000;
const adminFmt=n=>Math.max(0,Number(n)||0).toLocaleString('en-IN');
function adminEsc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
let swamySession=null;
const deviceKey='swamy_saranam_device_v1';
function getDeviceId(){let v=localStorage.getItem(deviceKey);if(!v){v=(crypto.randomUUID?crypto.randomUUID():('dev-'+Date.now()+'-'+Math.random().toString(16).slice(2)));localStorage.setItem(deviceKey,v)}return v}
function cloudStatus(msg){const el=document.getElementById('cloudStatus');if(el)el.textContent='Cloud Sync: '+msg}
async function syncOneLocal(row){return row.event_id}
async function pushPendingLocalEntries(){return {synced:0,failed:0}}
async function pullCloudEntries(){
 if(!swamySession)return {added:0};
 let from=0,added=0;const all=[];
 while(true){const {data,error}=await authClient.from('namam_count_events').select('event_id,mode,duration_ms,occurred_at').eq('user_id',swamySession.user.id).order('occurred_at',{ascending:true}).range(from,from+499);if(error)throw error;all.push(...(data||[]));if(!data||data.length<500)break;from+=500;}
 const tx=db.transaction(S,'readwrite'),store=tx.objectStore(S);store.clear();
 for(const r of all){const ts=Date.parse(r.occurred_at)||Date.now();store.add({event_id:r.event_id,mode:r.mode,ms:r.duration_ms||0,ts,day:new Date(ts).toISOString().slice(0,10),count:1});}
 await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error('Local count cache update failed'));});
 await refresh();page=Math.max(1,Math.ceil(Math.max(1,total)/PER));await showPage();return {added:all.length};
}
let cloudSyncBusy=false,cloudSyncTimer=null;
async function runCloudSync(){
  if(!swamySession||!db||cloudSyncBusy)return;
  cloudSyncBusy=true;
  try{
    const first=await pullCloudEntries();
    const pushed=await pushPendingLocalEntries();
    const last=await pullCloudEntries();
    cloudStatus(`Sync ✓ • ${first.added+last.added} కొత్తవి వచ్చాయి • ${pushed.synced} పంపించాం${pushed.failed?` • ${pushed.failed} pending`:''}`);
  }catch(e){cloudStatus('Sync సమస్య: '+(e.message||'మళ్లీ ప్రయత్నించండి'));}
  finally{cloudSyncBusy=false;}
}
function startCloudSyncSchedule(){
  if(cloudSyncTimer)clearInterval(cloudSyncTimer);
  cloudSyncTimer=setInterval(runCloudSync,20000);
}
window.addEventListener('online',async()=>{if(swamySession)await allowAdmin(swamySession);else runCloudSync()});
window.addEventListener('offline',()=>{if(swamySession){swamySession=null;window.swamySession=null;showLogin('Internet connection లేదు. Tracker Onlineలో మాత్రమే పనిచేస్తుంది.');}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')runCloudSync()});

window.swamyCloudSync=async row=>{await syncOneLocal(row);cloudStatus('ఈ నామం Cloudలో సేవ్ అయింది ✓')};

// Pair Tap Mode: one complete Saranam -> Ayyappa pair equals exactly one cloud chant.
let pairTapArmed=false,pairTapBusy=false;
function triggerDivineGlow(stageId){
  const stage=$(stageId);
  if(!stage)return;
  stage.classList.remove('divine-glow');
  void stage.offsetWidth;
  stage.classList.add('divine-glow');
  clearTimeout(stage._divineGlowTimer);
  stage._divineGlowTimer=setTimeout(()=>stage.classList.remove('divine-glow'),2200);
}

function pairTapReset(){
  pairTapArmed=false;
  $('pairTapStage')?.classList.remove('armed');
  $('pairSaranam').disabled=false;
  $('pairAyyappa').disabled=true;
}
$('pairSaranam').onclick=()=>{
  if(pairTapBusy||pairTapArmed)return;
  if(!navigator.onLine||!swamySession){$('pairTapStatus').textContent='Internet మరియు Login అవసరం.';return;}
  pairTapArmed=true;
  $('pairTapStage')?.classList.add('armed');
  triggerDivineGlow('pairTapStage');
  $('pairSaranam').disabled=true;
  $('pairAyyappa').disabled=false;
  $('pairTapStatus').textContent='శరణం ✓ ఇప్పుడు అయ్యప్ప నొక్కండి.';
};
$('pairAyyappa').onclick=async()=>{
  if(!pairTapArmed||pairTapBusy)return;
  if(!navigator.onLine||!swamySession){pairTapReset();$('pairTapStatus').textContent='Internet కనెక్షన్ లేదు. మళ్లీ ప్రారంభించండి.';return;}
  pairTapBusy=true;$('pairAyyappa').disabled=true;
  let localId=null;
  try{
    const eventId=crypto.randomUUID(),ts=Date.now();
    const {error}=await authClient.rpc('record_namam_count_event',{p_event_id:eventId,p_mode:'pair_tap',p_duration_ms:0,p_occurred_at:new Date(ts).toISOString()});
    if(error)throw error;
    await request(db.transaction(S,'readwrite').objectStore(S).add({event_id:eventId,day:day(),ts,ms:0,mode:'pair_tap',count:1}));
    $('pairTapStatus').textContent='ఒక నామం Cloudలో సేవ్ అయింది ✓ మళ్లీ శరణం నొక్కండి.';
    // Cloud save is confirmed; release the pair immediately. Refresh the history in background.
    pairTapReset();pairTapBusy=false;
    refresh().then(()=>{page=Math.max(1,Math.ceil(total/PER));return showPage();}).catch(()=>{});
  }catch(e){
    if(localId!==null){try{await request(db.transaction(S,'readwrite').objectStore(S).delete(localId));}catch(_){}}
    $('pairTapStatus').textContent='Save కాలేదు: '+(e.message||'మళ్లీ ప్రయత్నించండి');
  }finally{pairTapReset();pairTapBusy=false;}
};

const LEADERBOARD_TARGET=100000;
function renderLeaderboard(rows,containerId,updatedId){
  const box=document.getElementById(containerId),stamp=document.getElementById(updatedId);if(!box)return;
  const uid=swamySession?.user?.id;
  if(!rows?.length){box.innerHTML='<div class="leaderEmpty">ఇంకా నామస్మరణ లెక్కలు లేవు.</div>';if(stamp)stamp.textContent='Updated';return;}
  const colors=['linear-gradient(90deg,#ffb84d,#ffe39b)','linear-gradient(90deg,#55c7a4,#9af0c8)','linear-gradient(90deg,#62a8ff,#9bd6ff)','linear-gradient(90deg,#b58aff,#e1c4ff)','linear-gradient(90deg,#ff8297,#ffc0cb)'];
  box.innerHTML=rows.map((r,i)=>{
    const n=Math.max(0,Number(r.chant_count)||0),pct=Math.min(100,Math.max(0,Number(r.progress_percent)||0));
    const me=String(r.devotee_id)===String(uid);
    return `<div class="leaderRow${me?' isMe':''}"><div class="leaderRank">#${i+1}</div><div><div class="leaderName">${adminEsc(r.full_name||'భక్తుడు')}${me?' (మీరు)':''}</div><div class="leaderMeta">${adminFmt(n)} / 1,00,000</div></div><div class="leaderProgress"><div class="leaderTrack"><div class="leaderFill" style="width:${pct}%;background:${colors[i%colors.length]}"></div></div><div class="leaderPct">${pct.toFixed(2)}%</div></div></div>`;
  }).join('');
  if(stamp)stamp.textContent='Live • '+new Date().toLocaleTimeString('en-IN');
}
async function loadSharedLeaderboard(){
  if(leaderboardBusy||!authClient||!swamySession)return;leaderboardBusy=true;
  try{
    const {data,error}=await authClient.rpc('get_devotee_leaderboard');
    if(error)throw error;
    const rows=(data||[]).sort((a,b)=>(Number(b.chant_count)||0)-(Number(a.chant_count)||0)||String(a.full_name||'').localeCompare(String(b.full_name||'')));
    renderLeaderboard(rows,'adminLeaderboardList','adminLeaderboardUpdated');
    const activeRows=rows.filter(r=>r.active_last_24h===true);
    renderLeaderboard(activeRows,'devoteeLeaderboardList','devoteeLeaderboardUpdated');
  }catch(e){
    const msg='Leaderboard load కాలేదు: '+(e.message||'RPC / SQL setup అవసరం');
    ['adminLeaderboardList','devoteeLeaderboardList'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=`<div class="leaderEmpty">${adminEsc(msg)}</div>`;});
  }finally{leaderboardBusy=false;}
}
function startLeaderboardSync(){
  if(leaderboardTimer)clearInterval(leaderboardTimer);
  loadSharedLeaderboard();
  leaderboardTimer=setInterval(loadSharedLeaderboard,30000);
}

async function loadAdminDashboard(){
  const status=document.getElementById('dashStatus');
  status.textContent='Supabase నుంచి వివరాలు తీసుకుంటున్నాం…';
  try{
    const [p,profilesResult,archiveResult]=await Promise.all([
      authClient.from('profiles').select('id,full_name,phone,role,created_at').eq('role','devotee').order('created_at',{ascending:false}),
      (async()=>{
        let all=[],from=0;
        while(true){
          const part=await authClient.from('namam_count_events').select('user_id,occurred_at').order('occurred_at',{ascending:true}).range(from,from+999);
          if(part.error)throw part.error;
          all=all.concat(part.data||[]);
          if(!part.data||part.data.length<1000)break;
          from+=1000;
        }
        return all;
      })(),
      authClient.from('deleted_devotees').select('id,original_user_id,full_name,phone,chant_total,deleted_at').order('deleted_at',{ascending:false})
    ]);
    if(p.error) throw p.error;
    if(archiveResult.error) throw archiveResult.error;

    const profiles=p.data||[], entries=profilesResult||[], archived=archiveResult.data||[];
    const counts={}, todayCounts={}, lastActive={};
    let activeTotal=0, archivedTotal=0, todayTotal=0, active24Set=new Set();
    const now=Date.now();
    const todayStart=new Date(); todayStart.setHours(0,0,0,0);
    for(const row of entries){
      const uid=row.user_id;
      counts[uid]=(counts[uid]||0)+1;
      activeTotal++;
      const ts=row.occurred_at ? new Date(row.occurred_at).getTime() : NaN;
      if(Number.isFinite(ts)){
        if(ts>=todayStart.getTime()){
          todayCounts[uid]=(todayCounts[uid]||0)+1;
          todayTotal++;
        }
        if(!lastActive[uid] || ts>lastActive[uid]) lastActive[uid]=ts;
        if(ts>=now-24*60*60*1000) active24Set.add(uid);
      }
    }
    for(const row of archived) archivedTotal+=Math.max(0,Number(row.chant_total)||0);

    // Archived event rows are removed on deletion, so adding these totals does not double-count.
    const total=activeTotal+archivedTotal;
    const pct=Math.min(100,total/CRORE_GOAL*100);
    const remaining=Math.max(0,CRORE_GOAL-total);

    document.getElementById('dashActive').textContent=adminFmt(profiles.length);
    document.getElementById('dashTotal').textContent=adminFmt(total);
    document.getElementById('dashRemaining').textContent=adminFmt(remaining);
    document.getElementById('dashPercent').textContent=pct.toFixed(3)+'%';
    document.getElementById('dashActive24').textContent=adminFmt(active24Set.size);
    document.getElementById('dashToday').textContent=adminFmt(todayTotal);
    document.getElementById('dashArchived').textContent=adminFmt(archivedTotal);
    document.getElementById('dashBar').style.width=pct+'%';
    document.getElementById('missionBar').style.width=pct+'%';
    document.getElementById('missionTotal').textContent=adminFmt(total);
    document.getElementById('missionSummary').textContent=
      `${adminFmt(activeTotal)} active Namams + ${adminFmt(archivedTotal)} archived Namams = ${adminFmt(total)} మొత్తం. ఇంకా ${adminFmt(remaining)} మిగిలి ఉన్నాయి.`;

    document.getElementById('devoteeCount').textContent=profiles.length+' accounts';
    document.getElementById('devoteeRows').innerHTML=profiles.length
      ?profiles.map(x=>{const last=lastActive[x.id];return `<tr><td>${adminEsc(x.full_name||'—')}</td><td>${adminEsc(x.phone||'—')}</td><td>${x.created_at?new Date(x.created_at).toLocaleDateString('en-IN'):'—'}</td><td>${adminFmt(counts[x.id]||0)}</td><td>${adminFmt(todayCounts[x.id]||0)}</td><td>${last?new Date(last).toLocaleString('en-IN'):'No activity'}</td><td><button class="alt deleteDevoteeBtn" data-user-id="${adminEsc(x.id)}" data-name="${adminEsc(x.full_name||x.phone||'Devotee')}">Delete</button></td></tr>`}).join('')
      :'<tr><td colspan="7">ఇంకా devotee accounts లేవు.</td></tr>';

    document.getElementById('deletedDevoteeRows').innerHTML=archived.length
      ?archived.map(x=>`<tr><td>${adminEsc(x.full_name||'—')}</td><td>${adminEsc(x.phone||'—')}</td><td>${adminFmt(x.chant_total)}</td><td>${x.deleted_at?new Date(x.deleted_at).toLocaleString('en-IN'):'—'}</td></tr>`).join('')
      :'<tr><td colspan="4">ఇంకా Deleted Devotees లేరు.</td></tr>';
    document.getElementById('deletedArchiveStatus').textContent=
      `${archived.length} archived accounts • ${adminFmt(archivedTotal)} preserved Namams`;

    document.querySelectorAll('.deleteDevoteeBtn').forEach(btn=>btn.addEventListener('click',async()=>{
      const uid=btn.dataset.userId,name=btn.dataset.name||'Devotee';
      if(!confirm(`${name} account మరియు వ్యక్తిగత tracker వివరాలు తొలగించాలా? మొత్తం Namam count Archiveలో భద్రపడి One Crore Missionలో కొనసాగుతుంది.`))return;
      btn.disabled=true;btn.textContent='Deleting…';
      try{
        const result=await callAdminFunction({action:'delete_devotee',user_id:uid});
        alert(`Account delete అయ్యింది. ${adminFmt(result.preserved_chant_total||0)} Namams Archiveలో భద్రపడ్డాయి.`);
        await loadAdminDashboard();
      }catch(e){
        alert('Delete కాలేదు: '+(e.message||'Unknown error'));
        btn.disabled=false;btn.textContent='Delete';
      }
    }));

    status.textContent=`Updated: ${new Date().toLocaleString('en-IN')} • ${profiles.length} active devotees • ${active24Set.size} active in 24h • ${adminFmt(todayTotal)} today • ${adminFmt(activeTotal)} active + ${adminFmt(archivedTotal)} archived Namams`;
  }catch(err){
    status.textContent='Dashboard data load కాలేదు: '+(err.message||'Unknown error')+'. RLS policies / table access చెక్ చేయాలి.';
    const archiveStatus=document.getElementById('deletedArchiveStatus');
    if(archiveStatus)archiveStatus.textContent='Archive load కాలేదు: '+(err.message||'Unknown error');
  }
}
document.querySelectorAll('.adminNav button').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.adminNav button').forEach(b=>b.classList.toggle('active',b===btn));
  document.querySelectorAll('.adminPanel').forEach(panel=>panel.classList.toggle('active',panel.id===btn.dataset.panel));
}));
document.getElementById('refreshDashboard').addEventListener('click',loadAdminDashboard);
document.getElementById('refreshDeleted')?.addEventListener('click',loadAdminDashboard);
document.getElementById('openTracker').addEventListener('click',()=>{document.getElementById('adminDashboard').hidden=true;document.getElementById('trackerMain').hidden=false;window.scrollTo(0,0)});

async function callAdminFunction(body){
  const {data,error}=await authClient.functions.invoke('admin-create-devotee',{body});
  if(error){
    let detail='';
    try{
      const response=error.context;
      if(response && typeof response.json==='function'){
        const payload=await response.clone().json();
        detail=payload?.details || payload?.error || payload?.message || '';
      }
    }catch(_){}
    throw new Error(detail || error.message || 'Edge Function request failed');
  }
  if(data&&data.error)throw new Error(data.details ? `${data.error}: ${data.details}` : data.error);
  return data;
}
document.getElementById('createDevoteeBtn').addEventListener('click',async()=>{
  const status=document.getElementById('createDevoteeStatus'),btn=document.getElementById('createDevoteeBtn');
  const full_name=document.getElementById('newDevoteeName').value.trim(),phone=document.getElementById('newDevoteePhone').value.replace(/\D/g,''),password=document.getElementById('newDevoteePassword').value;
  if(!full_name||phone.length<10||phone.length>15||password.length<8){status.textContent='పేరు, సరైన మొబైల్, కనీసం 8 అక్షరాల Password ఇవ్వండి.';return;}
  btn.disabled=true;status.textContent='Account సృష్టిస్తున్నాం…';
  try{await callAdminFunction({action:'create_devotee',full_name,phone,password});status.textContent='Devotee account సృష్టించబడింది ✓';document.getElementById('newDevoteeName').value='';document.getElementById('newDevoteePhone').value='';document.getElementById('newDevoteePassword').value='';await loadAdminDashboard();}
  catch(e){status.textContent='Account సృష్టించలేకపోయాం: '+(e.message||'Edge Function error');}finally{btn.disabled=false;}
});
document.getElementById('resetDevoteeBtn').addEventListener('click',async()=>{
  const status=document.getElementById('resetDevoteeStatus'),btn=document.getElementById('resetDevoteeBtn');
  const phone=document.getElementById('resetDevoteePhone').value.replace(/\D/g,''),new_password=document.getElementById('resetDevoteePassword').value;
  if(phone.length<10||phone.length>15||new_password.length<8){status.textContent='సరైన మొబైల్ నంబర్, కనీసం 8 అక్షరాల కొత్త Password ఇవ్వండి.';return;}
  btn.disabled=true;status.textContent='Password reset చేస్తున్నాం…';
  try{await callAdminFunction({action:'reset_password',phone,new_password});status.textContent='Password reset అయింది ✓';document.getElementById('resetDevoteePassword').value='';}
  catch(e){status.textContent='Reset కాలేదు: '+(e.message||'Edge Function error');}finally{btn.disabled=false;}
});

(async()=>{
  if (!window.supabase || SUPABASE_PUBLIC_KEY.includes('PASTE_')) { showLogin('Setup pending: Supabase Publishable/anon key జోడించిన తర్వాత login పనిచేస్తుంది.'); return; }
  authClient=window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLIC_KEY);window.authClient=authClient;
  if(!navigator.onLine){showLogin('Internet connection తప్పనిసరి. Online అయిన తర్వాత Login చేయండి.');return;}
  const {data:{session}}=await authClient.auth.getSession();
  await allowAdmin(session);
  authClient.auth.onAuthStateChange((event,session)=>{
    // Every auth-state change is revalidated against Supabase; offline use is blocked.
    setTimeout(()=>allowAdmin(session),0);
  });
})();
document.getElementById('adminLoginBtn').addEventListener('click',async()=>{
  if(!navigator.onLine){loginMsg.textContent='Internet connection అవసరం. Online అయిన తర్వాత Login చేయండి.';return;}
  if(!authClient){loginMsg.textContent='ముందుగా Supabase Publishable/anon key జోడించాలి.';return;}
  const identity=document.getElementById('loginIdentity').value.trim();
  const password=document.getElementById('adminPassword').value;
  if(!identity||!password){loginMsg.textContent='Login వివరాలు నమోదు చేయండి.';return;}
  let email=identity;
  if(loginMode==='devotee'){
    const phone=identity.replace(/\D/g,'');
    if(phone.length<10||phone.length>15){loginMsg.textContent='సరైన మొబైల్ నంబర్ నమోదు చేయండి.';return;}
    email=`devotee-${phone}@swamysaranam.local`;
  }
  const btn=document.getElementById('adminLoginBtn');btn.disabled=true;loginMsg.textContent='Login చేస్తున్నాం…';
  const {data,error}=await authClient.auth.signInWithPassword({email,password});
  btn.disabled=false;
  if(error){loginMsg.textContent='Login విఫలమైంది: '+error.message;return;}
  const {data:profile,error:profileError}=await authClient.from('profiles').select('role').eq('id',data.user.id).maybeSingle();
  if(profileError||!profile||(loginMode==='admin'?profile.role!=='admin':profile.role!=='devotee')){await authClient.auth.signOut();loginMsg.textContent='ఈ Login విధానానికి ఈ అకౌంట్ అనుమతి లేదు.';return;}
  await allowAdmin(data.session);
});
</script>


<!-- Sahasranamavali controls are now inline above Pair Tap Mode. -->
<section id="sahasraCompleteModal" class="sahasraCompleteModal" hidden role="dialog" aria-modal="true" aria-labelledby="sahasraCompleteTitle">
  <div class="sahasraCompleteCard">
    <div class="completeAura"></div>
    <div class="completeDeityWrap"><img src="ayyappa-sahasranamavali.png" alt="అయ్యప్ప స్వామి" /></div>
    <h2 id="sahasraCompleteTitle">🙏 కృతజ్ఞతలు అయ్యప్ప! 🙏</h2>
    <p>అయ్యప్ప సహస్ర నామావళిని విజయవంతంగా పూర్తి చేశారు.</p>
    <p>ధన్యవాదములు!</p>
    <button id="sahasraCompleteRestart" type="button">✓ Complete · మళ్లీ 1 నుంచి ప్రారంభించండి</button>
  </div>
</section>
<script id="sahasraInteractions">
(()=>{
 const $=id=>document.getElementById(id);
 const panel=$('sahasraInlineCard'),button=$('manikantaButton'),countEl=$('manikantaCount');
 let count=0,loaded=false,busy=false;
 if(button){button.disabled=true;button.setAttribute('aria-busy','true');}
 const completeModal=$('sahasraCompleteModal');
 function showCount(){if(countEl)countEl.textContent='నామస్మరణలు: '+count.toLocaleString('en-IN');}
 function setBusy(v){busy=v;if(button){button.disabled=v||!loaded||count>=1000;button.style.opacity=button.disabled?'.65':'1';button.removeAttribute('aria-busy');}}
 // Flower offering visuals are intentionally removed. Show only a multicolour divine aura.
 function drawFlowerCarpet(){ /* no flower effects */ }
 window.swamyRedrawSahasraFlowers=()=>{if(loaded)drawFlowerCarpet(false);};
 async function loadCloudCount(){
   if(loaded||busy)return;
   if(!window.authClient||!window.swamySession){setBusy(true);if(countEl)countEl.textContent='దయచేసి Login చేసి మళ్లీ తెరవండి';return;}
   setBusy(true);
   try{
     const {data,error}=await authClient.from('sahasra_progress').select('count').eq('user_id',swamySession.user.id).maybeSingle();
     if(error)throw error;
     count=Math.max(0,Math.min(1000,Number(data?.count||0)));loaded=true;showCount();drawFlowerCarpet();
     if(count>=1000&&completeModal)completeModal.hidden=false;
   }catch(e){if(countEl)countEl.textContent='Cloud load failed: '+(e.message||'మళ్లీ ప్రయత్నించండి');loaded=false;}
   finally{setBusy(false);}
 }
 window.swamyLoadSahasraCount=loadCloudCount;
 window.addEventListener('swamy-session-ready',()=>{if(panel&&!panel.hidden)loadCloudCount();});
 if(window.swamySession)loadCloudCount();
 async function resetSahasraCount(){
   if(!window.authClient||!window.swamySession){alert('ముందుగా Login అవ్వండి.');return;}
   setBusy(true);
   try{
     const {error}=await authClient.from('sahasra_progress').upsert({user_id:swamySession.user.id,count:0,updated_at:new Date().toISOString()},{onConflict:'user_id'});
     if(error)throw error;count=0;loaded=true;showCount();drawFlowerCarpet();if(completeModal)completeModal.hidden=true;
   }catch(e){alert('Cloud Reset కాలేదు: '+(e.message||'మళ్లీ ప్రయత్నించండి'));}
   finally{setBusy(false);}
 }
 button?.addEventListener('click',async()=>{
   if(!loaded||busy||count>=1000||!window.authClient||!window.swamySession)return;
   setBusy(true);
   try{
     // Atomic server-side increment prevents laptop/mobile simultaneous taps from overwriting each other.
     const {data,error}=await authClient.rpc('increment_sahasra_count');
     if(error)throw error;
     count=Math.max(0,Math.min(1000,Number(data)));showCount();triggerDivineGlow('sahasraStage');
     try{if(navigator.vibrate)navigator.vibrate(35);}catch(e){}
     button.classList.remove('chantPulse');void button.offsetWidth;button.classList.add('chantPulse');
     if(count>=1000&&completeModal)completeModal.hidden=false;
   }catch(e){alert('ఈ నామం Cloudలో సేవ్ కాలేదు. మళ్లీ ప్రయత్నించండి.\n'+(e.message||''));}
   finally{setBusy(false);}
 });
 $('manikantaReset')?.addEventListener('click',()=>{if(confirm('Cloudలో ఉన్న ప్రస్తుత నామస్మరణ లెక్కను సున్నా చేసి మళ్లీ ప్రారంభించాలా?'))resetSahasraCount();});
 $('sahasraCompleteRestart')?.addEventListener('click',resetSahasraCount);
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&completeModal&&!completeModal.hidden){completeModal.hidden=true;}});
 window.addEventListener('resize',()=>{if(panel&&!panel.hidden&&loaded)drawFlowerCarpet();});
})();
</script>

<style id="premium-interactions-v2">
/* Premium micro-interactions: presentation only; tracker and cloud logic are untouched. */
button,.introMini.interactive{position:relative;isolation:isolate;transition:transform .22s cubic-bezier(.2,.8,.2,1),box-shadow .22s ease,filter .22s ease,border-color .22s ease}
button:not(:disabled):hover{transform:translateY(-2px);filter:saturate(1.12);box-shadow:0 9px 24px rgba(78,166,255,.22),0 0 0 1px rgba(170,210,255,.14)}
button:not(:disabled):active{transform:translateY(1px) scale(.975);box-shadow:0 2px 8px rgba(0,0,0,.22)}
button:focus-visible,input:focus-visible,textarea:focus-visible{outline:2px solid #79c9ff;outline-offset:3px}
button:disabled{cursor:not-allowed;filter:saturate(.55)}
button.is-progress{background-image:linear-gradient(110deg,#8ed5ff,#9d9aff);background-size:200% 100%;animation:premiumProgress 1.2s linear infinite}
@keyframes premiumProgress{to{background-position:-200% 0}}
/* Hold-to-confirm affordance on destructive/reset controls (existing confirmation remains in place). */
#manikantaReset{overflow:hidden}
#manikantaReset:active:after{content:"";position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.12);transform-origin:left;animation:holdSweep .75s linear}
@keyframes holdSweep{from{transform:scaleX(0)}to{transform:scaleX(1)}}
/* Search fields expand smoothly on focus without changing their values or handlers. */
input[type="search"],input[placeholder*="Search" i],input[placeholder*="search" i]{transition:width .25s ease,box-shadow .25s ease,border-color .25s ease}
input[type="search"]:focus,input[placeholder*="Search" i]:focus,input[placeholder*="search" i]:focus{box-shadow:0 0 0 3px rgba(78,166,255,.16),0 0 22px rgba(139,123,255,.16);border-color:#69baff}
/* Tab pill glide: active tab gets a moving luminous pill treatment. */
[role="tablist"]{display:flex;gap:6px;flex-wrap:wrap;padding:5px;border:1px solid rgba(128,177,226,.18);border-radius:16px;background:rgba(5,18,35,.48)}
[role="tablist"] [role="tab"]{border-radius:12px;transition:background .25s ease,transform .25s ease,box-shadow .25s ease}
[role="tablist"] [role="tab"][aria-selected="true"],[role="tablist"] [role="tab"].active{background:linear-gradient(110deg,rgba(78,166,255,.28),rgba(139,123,255,.30));box-shadow:inset 0 0 0 1px rgba(150,205,255,.28),0 4px 16px rgba(78,166,255,.12);transform:translateY(-1px)}
/* Gentle 3D tilt is applied only to dashboard/info cards on pointer devices. */
.card.premium-tilt,.metric.premium-tilt{transform-style:preserve-3d;will-change:transform;transition:transform .18s ease,box-shadow .2s ease}
.card.premium-tilt:hover,.metric.premium-tilt:hover{box-shadow:0 18px 42px rgba(0,0,0,.24),0 0 24px rgba(78,166,255,.10)}
@media(hover:none),(prefers-reduced-motion:reduce){button,.introMini.interactive,.card.premium-tilt,.metric.premium-tilt{transition:none!important;transform:none!important}button:active{transform:scale(.985)!important}}
</style>
<script id="premium-interactions-controller">
(()=>{
 const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Magnetic buttons: tiny cursor-follow movement, desktop only; never intercept clicks.
 if(!reduce&&window.matchMedia&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  document.querySelectorAll('button:not(:disabled)').forEach(btn=>{
   btn.addEventListener('pointermove',e=>{if(btn.disabled)return;const r=btn.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;btn.style.translate=(x*5)+'px '+(y*4)+'px';});
   btn.addEventListener('pointerleave',()=>{btn.style.translate='';});
  });
  document.querySelectorAll('.card,.metric').forEach(card=>{
   if(card.closest('#pairTapStage,#sahasraStage'))return;card.classList.add('premium-tilt');
   card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${-y*2.2}deg) rotateY(${x*2.8}deg) translateY(-2px)`;});
   card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });
 }
 // Button-to-progress feedback for controls already marked busy by existing application logic.
 const watch=new MutationObserver(records=>records.forEach(rec=>{if(rec.type==='attributes'&&rec.attributeName==='aria-busy'){const el=rec.target;if(el.tagName==='BUTTON')el.classList.toggle('is-progress',el.getAttribute('aria-busy')==='true');}}));
 document.querySelectorAll('button[aria-busy]').forEach(el=>watch.observe(el,{attributes:true,attributeFilter:['aria-busy']}));
})();
</script>


<script id="swamyGlobalVisualSettings">
(()=>{
 const PHOTO_FILES=["ayyappa-option-01.webp", "ayyappa-option-02.webp", "ayyappa-option-03.webp", "ayyappa-option-04.webp", "ayyappa-option-05.webp", "ayyappa-option-06.webp", "ayyappa-option-07.webp", "ayyappa-option-08.webp", "ayyappa-option-09.webp", "ayyappa-option-10.webp", "ayyappa-option-11.webp"];
 const defaults={id:1,ayyappa_image:PHOTO_FILES[0],flower_mode:'single',flower_quantity:12,animation_enabled:true};
 let settings={...defaults},isAdmin=false,loading=false;
 const $=id=>document.getElementById(id);
 function applySettings(next){
   settings={...defaults,...(next||{})};
   const img=$('sahasraDeityInline');
   if(img&&PHOTO_FILES.includes(settings.ayyappa_image))img.src=settings.ayyappa_image;
   document.querySelectorAll('[data-flower-mode]').forEach(b=>b.classList.toggle('active',b.dataset.flowerMode===settings.flower_mode));
   document.querySelectorAll('[data-animation]').forEach(b=>b.classList.toggle('active',(b.dataset.animation==='on')===!!settings.animation_enabled));
   const qty=$('visualFlowerQuantity');if(qty)qty.value=String(settings.flower_quantity);
   document.querySelectorAll('.ayyappaPhotoOption').forEach(b=>b.classList.toggle('selected',b.dataset.photo===settings.ayyappa_image));
   window.swamyVisualSettings=settings;
   if(window.swamyRedrawSahasraFlowers)window.swamyRedrawSahasraFlowers();
 }
 function renderPhotoGallery(){
   const wrap=$('ayyappaPhotoGallery');if(!wrap||wrap.dataset.ready)return;
   wrap.dataset.ready='1';
   PHOTO_FILES.forEach((file,i)=>{
     const b=document.createElement('button');b.type='button';b.className='ayyappaPhotoOption';b.dataset.photo=file;
     const img=document.createElement('img');img.src=file;img.alt='Ayyappa photo '+(i+1);img.loading='lazy';
     const cap=document.createElement('span');cap.textContent='Photo '+(i+1);
     b.append(img,cap);b.addEventListener('click',()=>{settings.ayyappa_image=file;applySettings(settings);});wrap.appendChild(b);
   });
 }
 async function loadGlobalSettings(){
   if(loading||!window.authClient||!window.swamySession)return;loading=true;
   try{
     const {data,error}=await window.authClient.from('app_global_settings').select('id,ayyappa_image,flower_mode,flower_quantity,animation_enabled').eq('id',1).maybeSingle();
     if(error)throw error;applySettings(data||defaults);
     const p=await window.authClient.from('profiles').select('role').eq('id',window.swamySession.user.id).maybeSingle();
     isAdmin=p.data?.role==='admin';
     if(isAdmin)renderPhotoGallery();
   }catch(e){const st=$('visualSettingsStatus');if(st)st.textContent='Settings load error: '+(e.message||'Cloud connection issue');}
   finally{loading=false;}
 }
 document.querySelectorAll('[data-flower-mode]').forEach(b=>b.addEventListener('click',()=>{settings.flower_mode=b.dataset.flowerMode;applySettings(settings);}));
 document.querySelectorAll('[data-animation]').forEach(b=>b.addEventListener('click',()=>{settings.animation_enabled=b.dataset.animation==='on';applySettings(settings);}));
 $('visualFlowerQuantity')?.addEventListener('change',e=>{settings.flower_quantity=Number(e.target.value)||12;});
 $('saveVisualSettings')?.addEventListener('click',async()=>{
   const st=$('visualSettingsStatus'),btn=$('saveVisualSettings');
   if(!isAdmin||!window.authClient||!window.swamySession){if(st)st.textContent='Admin login అవసరం.';return;}
   settings.flower_quantity=Number($('visualFlowerQuantity')?.value)||12;btn.disabled=true;if(st)st.textContent='Cloudలో Save చేస్తున్నాం…';
   try{
     const payload={...settings,id:1,updated_at:new Date().toISOString()};
     const {error}=await window.authClient.from('app_global_settings').upsert(payload,{onConflict:'id'});
     if(error)throw error;applySettings(payload);if(st)st.textContent='Global Settings Saved ✓ అన్ని Devoteesకి వర్తిస్తాయి.';
   }catch(e){if(st)st.textContent='Save కాలేదు: '+(e.message||'RLS / SQL setup చెక్ చేయండి.');}
   finally{btn.disabled=false;}
 });
 window.addEventListener('swamy-session-ready',loadGlobalSettings);
 if(window.swamySession)loadGlobalSettings();
 // Poll as a fallback if Realtime is not enabled for this table in Supabase.
 setInterval(()=>{if(window.swamySession)loadGlobalSettings();},30000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&window.swamySession)loadGlobalSettings();});
 window.addEventListener('swamy-global-settings-updated',e=>applySettings(e.detail));
 applySettings(defaults);
})();
</script>


<canvas id="swamy-interactive-network" aria-hidden="true"></canvas>
<script id="swamy-interactive-network-script">
(()=>{
 const canvas=document.getElementById('swamy-interactive-network');
 if(!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const ctx=canvas.getContext('2d',{alpha:true}); if(!ctx)return;
 let w=0,h=0,dpr=1,points=[],raf=0,last=0;
 const pointer={x:-9999,y:-9999,active:false};
 const mobile=matchMedia('(max-width:700px)').matches;
 const count=()=>Math.max(24,Math.min(mobile?38:68,Math.floor(w*h/(mobile?19000:14500))));
 function resize(){dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);const n=count();points=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:Math.random()*1.3+.5,hue:[42,195,265,310][Math.floor(Math.random()*4)]}));}
 function move(e){const t=e.touches&&e.touches[0];pointer.x=t?t.clientX:e.clientX;pointer.y=t?t.clientY:e.clientY;pointer.active=true;}
 function leave(){pointer.active=false;pointer.x=-9999;pointer.y=-9999;}
 addEventListener('resize',resize,{passive:true});addEventListener('pointermove',move,{passive:true});addEventListener('pointerleave',leave,{passive:true});addEventListener('touchstart',move,{passive:true});addEventListener('touchmove',move,{passive:true});addEventListener('touchend',leave,{passive:true});
 const motes=Array.from({length:mobile?24:48},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.18,vy:-(.08+Math.random()*.22),r:.7+Math.random()*1.8,a:.18+Math.random()*.35,hue:[42,48,190,265,315][Math.floor(Math.random()*5)]}));
 function draw(ts){raf=requestAnimationFrame(draw);if(ts-last<32)return;last=ts;ctx.clearRect(0,0,w,h);
  // Soft moving divine god-rays, subtly steered by pointer/touch.
  const drift=pointer.active?(pointer.x/w-.5)*.16:Math.sin(ts*.00018)*.035;
  for(let k=0;k<5;k++){const x=w*(.12+k*.19)+drift*w;const sweep=Math.sin(ts*.00022+k*1.7)*.07*w;const grad=ctx.createLinearGradient(x+sweep,0,x-sweep+90,h*.82);grad.addColorStop(0,'rgba(255,220,145,0)');grad.addColorStop(.42,k%2?'rgba(133,174,255,.025)':'rgba(255,211,128,.045)');grad.addColorStop(1,'rgba(255,220,145,0)');ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(x-18,0);ctx.lineTo(x+34,0);ctx.lineTo(x+sweep+150,h);ctx.lineTo(x+sweep-190,h);ctx.closePath();ctx.fill();}
  // Floating golden and multicolour devotional dust.
  for(const m of motes){if(pointer.active){const dx=m.x-pointer.x,dy=m.y-pointer.y,d=Math.hypot(dx,dy);if(d<175&&d>1){const f=(175-d)/175*.022;m.vx+=(dx/d)*f;m.vy+=(dy/d)*f;}}m.x+=m.vx;m.y+=m.vy;m.vx*=.995;m.vy*=.998;if(m.y< -8){m.y=h+8;m.x=Math.random()*w;}if(m.x<0||m.x>w)m.vx*=-1;ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,Math.PI*2);ctx.fillStyle='hsla('+m.hue+',95%,78%,'+m.a+')';ctx.shadowBlur=12;ctx.shadowColor='hsla('+m.hue+',95%,70%,.55)';ctx.fill();ctx.shadowBlur=0;}
  for(let i=0;i<points.length;i++){const p=points[i];if(pointer.active){const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy);if(d<150&&d>1){const force=(150-d)/150*.012;p.vx+=dx/d*force;p.vy+=dy/d*force;}}p.vx=Math.max(-.42,Math.min(.42,p.vx));p.vy=Math.max(-.42,Math.min(.42,p.vy));p.x+=p.vx;p.y+=p.vy;p.vx*=.999;p.vy*=.999;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
   for(let j=i+1;j<points.length;j++){const q=points[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);if(d<112){const alpha=(1-d/112)*.19;ctx.strokeStyle='hsla('+p.hue+',85%,72%,'+alpha+')';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}
   if(pointer.active){const dx=p.x-pointer.x,dy=p.y-pointer.y,d=Math.hypot(dx,dy);if(d<155){ctx.strokeStyle='rgba(226,190,255,'+((1-d/155)*.38)+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(pointer.x,pointer.y);ctx.stroke();}}
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='hsla('+p.hue+',90%,78%,.55)';ctx.shadowBlur=8;ctx.shadowColor='hsla('+p.hue+',90%,70%,.45)';ctx.fill();ctx.shadowBlur=0;
  }
 }
 resize();raf=requestAnimationFrame(draw);document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);}else{last=0;raf=requestAnimationFrame(draw);}});
})();
</script>

<script>
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(err => console.warn("PWA service worker registration failed:", err));
  });
}
</script>
</body></html>
