/* ══════════════════════════════════════════════════════════════════════════
   NETIZEN AWARDS — 기사뷰 하단 LIVE PODIUM · 1~5위 (CBC 본진 라이브용 독립 JS)
   · 원본: work/cbc-main-clean-1225/article_podium_v2/widget_snippet.html (2026-12-25)
   · 공식 widget.js v5.6.1 #p5-root CSS/마크업 100% 이식 + 기사뷰 전용 보조 CSS 2규칙
   · 24시간 정각 시계(KST 0~23시) → 공식 CODES 24부문 자동 순환
   · same-origin fetch /survey/index.html?sc_ym=YYYYMM&sc_category=SV… → 1~5위 파싱
   · 5분 localStorage 캐시(na_art_podium_v1) · 투표하기 VOTE/투표 클릭 → 해당 부문 /survey/
   · 사용법: <div id="p5-root"></div><script src="https://cbcnews-widget.github.io/na-widget/podium/podium_v2.js" defer></script>
══════════════════════════════════════════════════════════════════════════ */
(function(){
  'use strict';
  if (window.__NA_ARTICLE_PODIUM_V2__) { return; }
  window.__NA_ARTICLE_PODIUM_V2__ = true;

  var CSS1 = "\n@font-face{font-family:'NAB Playfair';font-style:normal;font-weight:400 900;font-display:block;src:url(data:font/woff2;base64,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) format('woff2')}\n#p5-root{--p5-acc:#E8C675;--p5-acc-hi:#FFF4D2;--p5-acc-lo:#B08A43;--p5-rgb:232,198,117;--p5-ink:#F4F1EA;--p5-dim:rgba(244,241,234,.55);--p5-line:rgba(232,198,117,.22);display:block;width:100%;max-width:100%;margin:0;padding:0;font-family:\"Apple SD Gothic Neo\",\"Noto Sans KR\",\"Malgun Gothic\",sans-serif;font-size:16px;line-height:1.4;font-weight:400;color:var(--p5-ink);letter-spacing:-.02em;text-align:left;-webkit-text-size-adjust:100%;}\n#p5-root *,#p5-root *::before,#p5-root *::after{box-sizing:border-box;}\n#p5-root a,#p5-root a:link,#p5-root a:visited{color:inherit;text-decoration:none;}\n#p5-root button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;margin:0;}\n#p5-root h3,#p5-root p{margin:0;padding:0;}\n#p5-root img{max-width:none;border:0;display:block;}\n#p5-root .p5-grid[hidden]{display:none !important;}\n#p5-root .p5-p1{--p5-acc:#E8C675;--p5-acc-hi:#FFF4D2;--p5-acc-lo:#B08A43;--p5-rgb:232,198,117;}\n#p5-root .p5-p2{--p5-acc:#D3DCEB;--p5-acc-hi:#FFFFFF;--p5-acc-lo:#8E9BAE;--p5-rgb:210,222,238;}\n#p5-root .p5-p3{--p5-acc:#E3A281;--p5-acc-hi:#FFE1CE;--p5-acc-lo:#9A6048;--p5-rgb:222,160,127;}\n@keyframes p5spin{to{transform:rotate(360deg);}}\n@keyframes p5sheen{0%,56%{left:-72%;opacity:0;}64%{opacity:1;}86%,100%{left:132%;opacity:0;}}\n@keyframes p5pulse{0%,100%{opacity:.45;}50%{opacity:1;}}\n@keyframes p5bob{0%,100%{transform:translateY(0);}50%{transform:translateY(3px);}}\n@keyframes p5sweep{0%,52%{left:-42%;}100%{left:122%;}}\n@keyframes p5hot{0%,100%{box-shadow:0 0 12px rgba(255,120,40,.16);}50%{box-shadow:0 0 24px rgba(255,120,40,.46);}}\n@keyframes p5halo{0%,100%{opacity:.78;}50%{opacity:1;}}\n@keyframes p5barsheen{0%{background-position:190% 0;}55%,100%{background-position:-90% 0;}}\n#p5-root .p5-stage{position:relative;padding:0 0 2px;}\n#p5-root .p5-head{display:flex;align-items:center;gap:10px;padding:0 2px 13px;}\n#p5-root .p5-kicker{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;border:1px solid rgba(232,198,117,.42);background:rgba(232,198,117,.08);font-size:10px;font-weight:800;letter-spacing:.2em;color:#F5DFA8;white-space:nowrap;}\n#p5-root .p5-kicker i{width:6px;height:6px;border-radius:50%;background:#F7E3A8;box-shadow:0 0 0 3px rgba(247,227,168,.18),0 0 10px rgba(247,227,168,.9);animation:p5pulse 2s ease-in-out infinite;}\n#p5-root .p5-ht{font-size:15px;font-weight:700;color:#EDE7DA;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n#p5-root .p5-ht b{font-weight:800;color:#F4DFA6;}\n#p5-root .p5-hr{margin-left:auto;font-size:11.5px;color:var(--p5-dim);white-space:nowrap;}\n#p5-root .p5-podium{display:flex;align-items:flex-end;gap:14px;}\n#p5-root .p5-pod{position:relative;flex:1 1 0;min-width:0;text-align:center;border-radius:22px;padding:36px 15px 16px;background:radial-gradient(120% 62% at 50% -12%,rgba(var(--p5-rgb),.22),rgba(var(--p5-rgb),0) 64%),linear-gradient(180deg,rgba(22,25,33,.94) 0%,rgba(8,10,14,.97) 100%);border:1px solid rgba(var(--p5-rgb),.40);box-shadow:0 34px 60px -32px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07),inset 0 0 44px -26px rgba(var(--p5-rgb),.40);}\n#p5-root .p5-pod.p5-p1{flex:1.30 1 0;padding:42px 20px 20px;border-color:rgba(232,198,117,.62);background:radial-gradient(120% 62% at 50% -12%,rgba(232,198,117,.30),rgba(232,198,117,0) 64%),linear-gradient(180deg,rgba(24,27,35,.96) 0%,rgba(8,10,14,.98) 100%);box-shadow:0 44px 74px -30px rgba(0,0,0,.95),0 0 70px -30px rgba(232,198,117,.5),inset 0 1px 0 rgba(255,255,255,.1),inset 0 0 60px -30px rgba(232,198,117,.5);}\n#p5-root .p5-plaque{position:absolute;top:-15px;left:50%;transform:translateX(-50%);display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 16px;border-radius:999px;white-space:nowrap;font-size:12.5px;font-weight:800;letter-spacing:.1em;color:#F8E7BC;background:linear-gradient(180deg,#232733,#090b10);border:1px solid rgba(var(--p5-rgb),.75);box-shadow:0 10px 22px -10px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.1),0 0 18px -6px rgba(var(--p5-rgb),.7);text-shadow:0 0 14px rgba(var(--p5-rgb),.6);color:var(--p5-acc-hi);}\n#p5-root .p5-plaque i{font-style:normal;font-size:8px;opacity:.75;transform:translateY(-1px);}\n#p5-root .p5-photo{position:relative;width:204px;height:204px;margin:16px auto 13px;}\n#p5-root .p5-p2 .p5-photo,#p5-root .p5-p3 .p5-photo{width:146px;height:146px;margin:12px auto 11px;}\n#p5-root .p5-halo{position:absolute;inset:-44px;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,rgba(var(--p5-rgb),.26),rgba(var(--p5-rgb),.09) 50%,rgba(var(--p5-rgb),0) 74%);animation:p5halo 4.6s ease-in-out infinite;}\n#p5-root .p5-face{position:absolute;inset:13px;border-radius:50%;overflow:hidden;background:#0b0d12;box-shadow:0 0 0 1.5px rgba(var(--p5-rgb),.92),0 0 0 6px rgba(var(--p5-rgb),.10),0 22px 40px -16px rgba(0,0,0,.95),0 0 36px -8px rgba(var(--p5-rgb),.55);}\n#p5-root .p5-p2 .p5-face,#p5-root .p5-p3 .p5-face{inset:11px;}\n#p5-root .p5-face img{width:100%;height:100%;object-fit:cover;object-position:50% 16%;filter:saturate(1.05) contrast(1.03);}\n#p5-root .p5-face::after{content:\"\";position:absolute;top:-30%;bottom:-30%;left:-72%;width:44%;pointer-events:none;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.36) 50%,rgba(255,255,255,0));transform:skewX(-18deg);animation:p5sheen 5.8s ease-in-out infinite;}\n#p5-root .p5-orb{position:absolute;border-radius:50%;pointer-events:none;}\n#p5-root .p5-o1{inset:-1px;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3.6px),#000 calc(100% - 3.1px));mask:radial-gradient(farthest-side,transparent calc(100% - 3.6px),#000 calc(100% - 3.1px));}\n#p5-root .p5-p1 .p5-o1{background:conic-gradient(from 0deg,rgba(232,198,117,0) 0deg,rgba(232,198,117,0) 186deg,rgba(232,198,117,.30) 244deg,rgba(232,198,117,.82) 302deg,#FFF9E8 331deg,rgba(232,198,117,0) 339deg,rgba(232,198,117,0) 360deg);animation:p5spin 7s linear infinite;filter:drop-shadow(0 0 5px rgba(232,198,117,.85));}\n#p5-root .p5-p2 .p5-o1{background:conic-gradient(from 210deg,#8C99AC 0deg,#F8FBFF 42deg,#B5C1D2 84deg,#EDF2F9 140deg,#8C99AC 190deg,#DCE5F0 252deg,#99A7BA 310deg,#8C99AC 360deg);}\n#p5-root .p5-p3 .p5-o1{background:conic-gradient(from 210deg,#9A6048 0deg,#FFD9C4 42deg,#C48668 84deg,#F7CDB8 140deg,#9A6048 190deg,#E9AF93 252deg,#A96B51 310deg,#9A6048 360deg);}\n#p5-root .p5-o2{inset:-13px;opacity:.7;background:repeating-conic-gradient(rgba(var(--p5-rgb),.6) 0deg 1.3deg,rgba(var(--p5-rgb),0) 1.3deg 7.5deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2.2px),#000 calc(100% - 1.7px));mask:radial-gradient(farthest-side,transparent calc(100% - 2.2px),#000 calc(100% - 1.7px));}\n#p5-root .p5-p1 .p5-o2{animation:p5spin 60s linear infinite;}\n#p5-root .p5-o3{inset:-13px;}\n#p5-root .p5-p1 .p5-o3{animation:p5spin 11s linear infinite reverse;}\n#p5-root .p5-o3 i{position:absolute;border-radius:50%;background:#FFF9E8;box-shadow:0 0 8px 2px rgba(var(--p5-rgb),.95),0 0 20px 6px rgba(var(--p5-rgb),.35);}\n#p5-root .p5-o3 i:nth-child(1){top:-3px;left:50%;width:6px;height:6px;margin-left:-3px;}\n#p5-root .p5-o3 i:nth-child(2){right:8%;bottom:15%;width:4px;height:4px;}\n#p5-root .p5-o3 i:nth-child(3){left:1%;top:35%;width:3px;height:3px;opacity:.8;}\n#p5-root .p5-name{margin:12px 0 0;padding:0;font-size:33px;font-weight:900;line-height:1.06;letter-spacing:-.045em;background:linear-gradient(180deg,#FFFFFF 6%,var(--p5-acc-hi) 48%,var(--p5-acc) 88%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:var(--p5-acc-hi);}\n#p5-root .p5-p2 .p5-name,#p5-root .p5-p3 .p5-name{font-size:23px;margin-top:10px;}\n#p5-root .p5-en{margin:6px 0 0;font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(var(--p5-rgb),.62);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n#p5-root .p5-votes{display:flex;align-items:baseline;justify-content:center;gap:5px;margin-top:11px;line-height:1;}\n#p5-root .p5-hrt{font-style:normal;font-size:17px;color:var(--p5-acc);transform:translateY(-3px);filter:drop-shadow(0 0 8px rgba(var(--p5-rgb),.55));}\n#p5-root .p5-vnum{font-family:\"NAB Playfair\",Georgia,\"Noto Sans KR\",serif;font-weight:700;font-size:44px;letter-spacing:.005em;line-height:1;font-variant-numeric:tabular-nums lining-nums;background:linear-gradient(180deg,#FFFFFF 0%,var(--p5-acc-hi) 44%,var(--p5-acc) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:var(--p5-acc-hi);}\n#p5-root .p5-p2 .p5-vnum,#p5-root .p5-p3 .p5-vnum{font-size:30px;}\n#p5-root .p5-p2 .p5-hrt,#p5-root .p5-p3 .p5-hrt{font-size:14px;}\n#p5-root .p5-vunit{font-size:14px;font-weight:700;color:rgba(244,241,234,.72);margin-left:2px;}\n#p5-root .p5-p2 .p5-vunit,#p5-root .p5-p3 .p5-vunit{font-size:12px;}\n#p5-root .p5-sub{display:flex;justify-content:center;align-items:center;gap:6px;margin-top:8px;font-size:12px;color:var(--p5-dim);font-weight:500;white-space:nowrap;}\n#p5-root .p5-sub b{color:rgba(244,241,234,.84);font-weight:600;}\n#p5-root .p5-pct{display:inline-block;padding:2px 8px 1px;border-radius:999px;border:1px solid rgba(var(--p5-rgb),.36);color:var(--p5-acc-hi);font-weight:700;font-size:11.5px;font-variant-numeric:tabular-nums;}\n#p5-root .p5-p2 .p5-sub,#p5-root .p5-p3 .p5-sub{font-size:11px;}\n#p5-root .p5-gap{display:inline-flex;align-items:center;gap:4px;margin-top:11px;padding:4px 12px 3px;border-radius:999px;font-size:11.5px;font-weight:600;color:rgba(244,241,234,.82);border:1px solid rgba(var(--p5-rgb),.30);background:rgba(var(--p5-rgb),.07);white-space:nowrap;letter-spacing:-.01em;}\n#p5-root .p5-gap b{color:var(--p5-acc-hi);font-weight:800;font-variant-numeric:tabular-nums;}\n#p5-root .p5-gap.p5-hot{border-color:rgba(255,148,72,.68);background:rgba(255,120,40,.12);animation:p5hot 1.8s ease-in-out infinite;}\n#p5-root .p5-gap.p5-hot b{color:#FFD9A8;}\n#p5-root .p5-hot-tag{font-style:normal;font-weight:800;font-size:10px;letter-spacing:0;padding:2px 6px 1px;border-radius:999px;margin-left:2px;background:linear-gradient(180deg,#FFB25C,#FF7A2F);color:#1b0d02;}\n#p5-root .p5-bar{height:3px;width:100%;border-radius:2px;margin:13px auto 0;background:rgba(var(--p5-rgb),.14);overflow:hidden;}\n#p5-root .p5-bar i{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,var(--p5-acc-lo),var(--p5-acc) 55%,var(--p5-acc-hi));box-shadow:0 0 10px rgba(var(--p5-rgb),.6);}\n#p5-root .p5-p2 .p5-bar,#p5-root .p5-p3 .p5-bar{margin-top:11px;}\n#p5-root .p5-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:12px;}\n#p5-root .p5-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 8px 3px;border-radius:7px;white-space:nowrap;border:1px solid rgba(232,198,117,.24);background:rgba(255,255,255,.025);font-size:11px;font-weight:600;color:rgba(244,241,234,.86);letter-spacing:-.02em;line-height:1.25;}\n#p5-root .p5-chip::before{content:\"\";width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.9;flex:0 0 auto;}\n#p5-root .p5-chip.p5-c-article{color:#EAD9AB;}\n#p5-root .p5-chip.p5-c-stage{color:#B4C6EE;}\n#p5-root .p5-chip.p5-c-bday{color:#F0B4C4;}\n#p5-root .p5-chip.p5-c-letter{color:#A6E3C4;}\n#p5-root .p5-chip.p5-off{opacity:.35;}\n#p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{flex-wrap:nowrap;}\n#p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{font-size:10.5px;padding:4px 6px 3px;}\n#p5-root .p5-p2 .p5-chip::before,#p5-root .p5-p3 .p5-chip::before{display:none;}\n#p5-root .p5-chip:hover{border-color:rgba(232,198,117,.6);background:rgba(232,198,117,.08);}\n#p5-root .p5-cta{margin-top:12px;width:100%;height:46px;border-radius:13px;border:1px solid rgba(255,242,205,.72);background:linear-gradient(180deg,#FBEEC5 0%,#E8C675 42%,#BD9447 100%);color:#1B1305;display:flex;align-items:center;justify-content:center;gap:8px;font-size:15.5px;font-weight:900;letter-spacing:.01em;line-height:1;box-shadow:0 14px 30px -14px rgba(232,198,117,.72),inset 0 1px 0 rgba(255,255,255,.66),inset 0 -2px 0 rgba(0,0,0,.14);}\n#p5-root .p5-cta b{font-weight:900;}\n#p5-root .p5-cta em{font-style:normal;font-size:9.5px;letter-spacing:.18em;opacity:.6;font-weight:800;}\n#p5-root .p5-p2 .p5-cta,#p5-root .p5-p3 .p5-cta{height:40px;font-size:14px;border-radius:11px;margin-top:11px;}\n#p5-root .p5-cardssec{margin-top:30px;}\n#p5-root .p5-subhead{display:flex;align-items:center;gap:9px;padding:0 2px 11px;border-bottom:1px solid rgba(232,198,117,.16);margin-bottom:13px;}\n#p5-root .p5-subk{font-size:10.5px;font-weight:800;letter-spacing:.14em;color:#F0D79B;}\n#p5-root .p5-subt{font-size:15px;font-weight:800;color:#F1ECE0;}\n#p5-root .p5-subr{margin-left:auto;font-size:11px;color:rgba(244,241,234,.42);white-space:nowrap;}\n#p5-root .p5-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;}\n#p5-root .p5-grid + .p5-grid{margin-top:12px;}\n#p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1){grid-column:2;}\n#p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:2;}\n#p5-root .p5-card{position:relative;border-radius:16px;padding:13px 13px 12px;min-width:0;background:linear-gradient(180deg,rgba(20,23,31,.92),rgba(8,10,14,.96));border:1px solid rgba(232,198,117,.18);box-shadow:0 18px 34px -24px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);}\n#p5-root .p5-card:hover{border-color:rgba(232,198,117,.42);}\n#p5-root .p5-ctop{display:flex;align-items:center;gap:9px;min-width:0;}\n#p5-root .p5-crk{flex:0 0 22px;text-align:center;font-family:\"NAB Playfair\",Georgia,serif;font-weight:700;font-size:23px;line-height:1;background:linear-gradient(180deg,#FFF3D0,#E8C675 60%,#B58E46);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#E8C675;}\n#p5-root .p5-cph{flex:0 0 46px;width:46px;height:46px;border-radius:50%;overflow:hidden;background:#0b0d12;box-shadow:0 0 0 1.5px rgba(232,198,117,.52),0 0 16px -4px rgba(232,198,117,.4);}\n#p5-root .p5-cph img{width:100%;height:100%;object-fit:cover;object-position:50% 16%;}\n#p5-root .p5-cnm{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;line-height:1.1;}\n#p5-root .p5-cnm b{font-size:16.5px;font-weight:800;color:#fff;letter-spacing:-.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n#p5-root .p5-cnm i{font-style:normal;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(244,241,234,.4);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n#p5-root .p5-cpct{flex:0 0 auto;font-size:12px;font-weight:700;color:#F2DCA4;font-variant-numeric:tabular-nums;}\n#p5-root .p5-cmid{display:flex;align-items:baseline;gap:6px;margin-top:9px;}\n#p5-root .p5-rchip{display:inline-flex;align-items:center;justify-content:center;align-self:center;flex:0 1 auto;min-width:0;max-width:100%;height:21px;padding:0 7px 1px;margin-left:auto;border-radius:999px;border:1px solid rgba(232,198,117,.42);background:linear-gradient(180deg,rgba(232,198,117,.18) 0%,rgba(232,198,117,.05) 100%);color:#F7E4B0;font-size:10px;font-weight:700;letter-spacing:-.02em;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;overflow:visible;box-shadow:0 8px 16px -12px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,244,214,.16);}\n#p5-root .p5-rchip.p5-hot{color:#FFE6C0;border-color:rgba(255,152,72,.72);background:linear-gradient(180deg,rgba(255,146,62,.30) 0%,rgba(232,198,117,.13) 100%);animation:p5hot 1.9s ease-in-out infinite;}\n#p5-root .p5-cv{display:inline-flex;align-items:baseline;gap:3px;flex:0 0 auto;}\n#p5-root .p5-cv i{font-style:normal;font-size:11px;color:#E8C675;}\n#p5-root .p5-cv b{font-family:\"NAB Playfair\",Georgia,serif;font-weight:700;font-size:21px;line-height:1;color:#FFF3D6;font-variant-numeric:tabular-nums lining-nums;}\n#p5-root .p5-cv em{font-style:normal;font-size:11px;color:rgba(244,241,234,.55);}\n#p5-root .p5-cj{margin-left:auto;font-size:11px;color:rgba(244,241,234,.45);font-variant-numeric:tabular-nums;white-space:nowrap;flex:0 0 auto;}\n#p5-root .p5-cbar{position:relative;height:6px;margin-top:9px;border-radius:999px;overflow:hidden;background:rgba(232,198,117,.09);box-shadow:inset 0 0 0 1px rgba(232,198,117,.13),inset 0 1px 2px rgba(0,0,0,.6);}\n#p5-root .p5-cbar i{position:relative;display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#8B6B31 0%,#C6A158 32%,#E8C675 64%,#FFF2CE 100%);box-shadow:0 0 10px rgba(232,198,117,.55);}\n#p5-root .p5-cbar i::after{content:\"\";position:absolute;inset:0;border-radius:999px;pointer-events:none;background:linear-gradient(100deg,rgba(255,255,255,0) 32%,rgba(255,255,255,.5) 50%,rgba(255,255,255,0) 68%);background-size:260% 100%;background-repeat:no-repeat;animation:p5barsheen 5.4s ease-in-out infinite;}\n#p5-root .p5-cbar.p5-hot i{box-shadow:0 0 12px rgba(255,156,80,.8);}\n#p5-root .p5-crow{display:flex;align-items:center;gap:6px;margin-top:10px;}\n#p5-root .p5-cchips{display:flex;gap:4px;flex-wrap:nowrap;min-width:0;}\n#p5-root .p5-card .p5-chip{padding:4px 6px 3px;font-size:10.5px;}\n#p5-root .p5-card .p5-chip::before{display:none;}\n#p5-root .p5-vote{flex:0 0 auto;margin-left:auto;height:28px;padding:0 11px;border-radius:8px;border:1px solid rgba(255,242,205,.7);background:linear-gradient(180deg,#FBEEC5 0%,#E8C675 42%,#BD9447 100%);color:#1B1305;font-size:12px;font-weight:800;letter-spacing:-.01em;line-height:1;box-shadow:0 8px 16px -8px rgba(232,198,117,.65),inset 0 1px 0 rgba(255,255,255,.6);}\n#p5-root .p5-more{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:58px;margin-top:14px;border-radius:16px;border:1px solid rgba(232,198,117,.44);color:#F2DCA4;background:linear-gradient(180deg,rgba(26,29,38,.96),rgba(9,11,16,.98));box-shadow:0 22px 42px -26px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.06);font-size:15px;font-weight:700;letter-spacing:-.01em;}\n#p5-root .p5-more::before{content:\"\";position:absolute;top:0;bottom:0;left:-42%;width:30%;pointer-events:none;background:linear-gradient(100deg,rgba(232,198,117,0),rgba(232,198,117,.16) 50%,rgba(232,198,117,0));transform:skewX(-20deg);animation:p5sweep 4.4s ease-in-out infinite;}\n#p5-root .p5-more:hover{border-color:rgba(232,198,117,.78);background:linear-gradient(180deg,rgba(34,37,47,.96),rgba(12,14,20,.98));}\n#p5-root .p5-mt{color:#FFF1C9;font-weight:800;}\n#p5-root .p5-mn{font-size:11px;font-weight:600;color:rgba(244,241,234,.42);letter-spacing:-.01em;}\n#p5-root .p5-mchev{display:inline-block;font-size:11px;color:#E8C675;animation:p5bob 1.8s ease-in-out infinite;}\n@media screen and (max-width:768px){#p5-root .p5-head{gap:7px;padding-bottom:11px;}#p5-root .p5-kicker{height:23px;padding:0 9px;font-size:9px;letter-spacing:.16em;}#p5-root .p5-ht{font-size:12.5px;}#p5-root .p5-hr{display:none;}#p5-root .p5-podium{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:\"one one\" \"two three\";gap:14px 10px;align-items:stretch;}#p5-root .p5-pod{flex:none;padding:32px 12px 14px;border-radius:19px;}#p5-root .p5-p1{grid-area:one;padding:40px 16px 17px;}#p5-root .p5-p2{grid-area:two;}#p5-root .p5-p3{grid-area:three;}#p5-root .p5-photo{width:158px;height:158px;margin:12px auto 10px;}#p5-root .p5-p2 .p5-photo,#p5-root .p5-p3 .p5-photo{width:104px;height:104px;margin:8px auto 8px;}#p5-root .p5-face{inset:11px;}#p5-root .p5-p2 .p5-face,#p5-root .p5-p3 .p5-face{inset:9px;}#p5-root .p5-halo{inset:-30px;}#p5-root .p5-name{font-size:25px;margin-top:9px;}#p5-root .p5-p2 .p5-name,#p5-root .p5-p3 .p5-name{font-size:17px;margin-top:8px;}#p5-root .p5-en{font-size:8.5px;letter-spacing:.16em;margin-top:4px;}#p5-root .p5-votes{margin-top:8px;}#p5-root .p5-vnum{font-size:32px;}#p5-root .p5-p2 .p5-vnum,#p5-root .p5-p3 .p5-vnum{font-size:21px;}#p5-root .p5-vunit{font-size:12px;}#p5-root .p5-p2 .p5-vunit,#p5-root .p5-p3 .p5-vunit{font-size:10.5px;}#p5-root .p5-sub{margin-top:6px;font-size:11px;gap:5px;}#p5-root .p5-p2 .p5-sub,#p5-root .p5-p3 .p5-sub{font-size:10px;gap:4px;}#p5-root .p5-pct{font-size:10.5px;padding:2px 6px 1px;}#p5-root .p5-gap{margin-top:8px;font-size:10.5px;padding:4px 10px 3px;}#p5-root .p5-p2 .p5-gap,#p5-root .p5-p3 .p5-gap{font-size:9.5px;padding:3px 8px 2px;white-space:normal;line-height:1.3;}#p5-root .p5-hot-tag{font-size:9px;padding:2px 5px 1px;}#p5-root .p5-bar{margin-top:10px;}#p5-root .p5-chips{gap:4px;margin-top:10px;}#p5-root .p5-chip{font-size:10px;padding:3px 6px 2px;gap:3px;}#p5-root .p5-chip::before{width:4px;height:4px;}#p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{gap:4px;}#p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{font-size:9.5px;padding:3px 5px 2px;}#p5-root .p5-p2 .p5-chip::before,#p5-root .p5-p3 .p5-chip::before{display:none;}#p5-root .p5-cta{height:42px;font-size:14px;margin-top:10px;}#p5-root .p5-p2 .p5-cta,#p5-root .p5-p3 .p5-cta{height:36px;font-size:12.5px;margin-top:9px;border-radius:10px;}#p5-root .p5-p2 .p5-cta em,#p5-root .p5-p3 .p5-cta em{display:none;}#p5-root .p5-plaque{height:26px;font-size:11px;padding:0 13px;top:-13px;}#p5-root .p5-cardssec{margin-top:24px;}#p5-root .p5-subhead{padding-bottom:9px;margin-bottom:10px;gap:7px;}#p5-root .p5-subk{font-size:9.5px;}#p5-root .p5-subt{font-size:13.5px;}#p5-root .p5-subr{display:none;}#p5-root .p5-grid{grid-template-columns:minmax(0,1fr);gap:9px;}#p5-root .p5-grid + .p5-grid{margin-top:9px;}#p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1){grid-column:auto;}#p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:auto;}#p5-root .p5-card{padding:11px 11px 10px;}#p5-root .p5-ctop{gap:8px;}#p5-root .p5-crk{flex-basis:19px;font-size:20px;}#p5-root .p5-cph{flex-basis:42px;width:42px;height:42px;}#p5-root .p5-cnm b{font-size:15.5px;}#p5-root .p5-cnm i{font-size:8.5px;}#p5-root .p5-cmid{margin-top:8px;}#p5-root .p5-rchip{height:23px;padding:0 10px 1px;font-size:11.5px;letter-spacing:-.03em;}#p5-root .p5-cbar{height:7px;margin-top:9px;}#p5-root .p5-cv b{font-size:20px;}#p5-root .p5-card .p5-chip{font-size:10.5px;padding:5px 7px 4px;}#p5-root .p5-card .p5-chip::before{display:inline-block;width:4px;height:4px;}#p5-root .p5-vote{height:30px;padding:0 13px;font-size:12.5px;}#p5-root .p5-more{height:52px;font-size:14px;margin-top:11px;border-radius:14px;}#p5-root .p5-mn{font-size:10px;}}\n#p5-root .p5-cpct2,#p5-root .p5-cjoin{display:none;}\n@media (min-width:769px){#p5-root .p5-grid{grid-template-columns:minmax(0,1fr) !important;gap:10px !important;}#p5-root .p5-grid + .p5-grid{margin-top:10px !important;}#p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1),#p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:auto !important;}#p5-root .p5-card{display:grid;grid-template-columns:26px 54px minmax(min-content,.6fr) minmax(0,1.6fr) auto;grid-template-areas:\"rk ph nm mid row\" \"rk ph nm bar row\";align-items:center;column-gap:13px;row-gap:0;padding:13px 16px 12px;border-radius:18px;}#p5-root .p5-ctop{display:contents;}#p5-root .p5-crk{grid-area:rk;align-self:center;flex:none;font-size:26px;text-align:center;}#p5-root .p5-cph{grid-area:ph;align-self:center;flex:none;width:54px;height:54px;box-shadow:0 0 0 1.5px rgba(232,198,117,.52),0 0 18px -4px rgba(232,198,117,.42);}#p5-root .p5-cnm{grid-area:nm;align-self:center;flex:none;min-width:0;}#p5-root .p5-cnm b{font-size:18px;}#p5-root .p5-cnm i{font-size:9.5px;letter-spacing:.1em;}#p5-root .p5-cjoin{display:block;font-style:normal;font-size:10px;font-weight:600;letter-spacing:-.01em;text-transform:none;color:rgba(244,241,234,.42);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;}#p5-root .p5-ctop .p5-cpct{display:none !important;}#p5-root .p5-cmid{grid-area:mid;margin-top:0;display:flex;align-items:center;gap:9px;min-width:0;}#p5-root .p5-cpct2{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;height:24px;padding:0 8px;border-radius:999px;border:1px solid rgba(232,198,117,.32);background:rgba(232,198,117,.09);font-size:12px;font-weight:800;letter-spacing:-.01em;color:#F2DCA4;font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap;}#p5-root .p5-cmid .p5-rchip{margin-left:0 !important;flex:0 1 auto;max-width:100%;}#p5-root .p5-cmid .p5-cj{display:none !important;}#p5-root .p5-cbar{grid-area:bar;margin-top:8px !important;align-self:start;}#p5-root .p5-crow{grid-area:row;margin-top:0 !important;gap:8px;}#p5-root .p5-card .p5-chip{font-size:10px;padding:4px 7px 3px;}#p5-root .p5-card .p5-chip::before{display:inline-block;width:4px;height:4px;}#p5-root .p5-cmid .p5-rchip{font-size:11.5px;height:23px;padding:0 9px 1px;}#p5-root .p5-vote{height:34px;padding:0 15px;font-size:13px;border-radius:10px;}}\n@media (min-width:769px) and (max-width:1099px){#p5-root .p5-card{grid-template-columns:24px 46px minmax(min-content,.55fr) minmax(0,1.6fr) auto;column-gap:10px;padding:11px 12px 10px;}#p5-root .p5-crk{font-size:22px;}#p5-root .p5-cph{width:46px;height:46px;}#p5-root .p5-cnm b{font-size:15px;}#p5-root .p5-cnm i{font-size:8.5px;}#p5-root .p5-cjoin{font-size:9px;margin-top:3px;}#p5-root .p5-cmid{gap:6px;}#p5-root .p5-cv b{font-size:18px;}#p5-root .p5-cpct2{height:21px;padding:0 6px;font-size:10.5px;}#p5-root .p5-rchip{height:20px;padding:0 7px 1px;font-size:9.5px;}#p5-root .p5-card .p5-chip{font-size:9px;padding:3px 5px 2px;gap:2px;}#p5-root .p5-vote{height:30px;padding:0 11px;font-size:12px;}}\n#p5-root .p5-cta.is-voted,#p5-root .p5-vote.is-voted{opacity:1 !important;cursor:default;}\n#p5-root .p5-cta.is-voted{border-color:rgba(126,231,180,.85) !important;background:linear-gradient(180deg,#22443c 0%,#12302a 46%,#0a1b17 100%) !important;color:#E8FFF2 !important;box-shadow:0 14px 30px -16px rgba(0,0,0,.95),0 0 26px -10px rgba(90,230,170,.6),inset 0 1px 0 rgba(210,255,235,.22),inset 0 -2px 0 rgba(0,0,0,.35) !important;text-shadow:0 0 12px rgba(120,255,200,.3);}\n#p5-root .p5-cta.is-voted em{opacity:.78;color:#9FF3CB !important;}\n#p5-root .p5-vote.is-voted{display:inline-flex !important;align-items:center;justify-content:center;gap:6px;border-color:rgba(126,231,180,.85) !important;background:linear-gradient(180deg,#22443c 0%,#12302a 46%,#0a1b17 100%) !important;color:#E8FFF2 !important;box-shadow:0 8px 16px -10px rgba(0,0,0,.95),0 0 18px -8px rgba(90,230,170,.55),inset 0 1px 0 rgba(210,255,235,.22) !important;}\n#p5-root .p5-vote.is-voted b{font-weight:800;white-space:nowrap;}\n#p5-root .p5-vote.is-voted em{font-style:normal;font-size:8.5px;letter-spacing:.12em;font-weight:800;opacity:.72;color:#9FF3CB;}\n#p5-root .p5-card:has(.p5-vote.is-voted){border-color:rgba(126,231,180,.34);}\n#p5-root .p5-pod:has(.p5-cta.is-voted){border-color:rgba(126,231,180,.5);}\n@media (max-width:768px){#p5-root .p5-vote.is-voted em{display:none;}#p5-root .p5-vote.is-voted{padding:0 9px;font-size:11.5px;}}\n@media (min-width:769px){#p5-root .p5-vote.is-voted{flex-direction:column;gap:0;padding:0 9px;line-height:1.05;}#p5-root .p5-vote.is-voted b{font-size:10.5px;letter-spacing:-.02em;}#p5-root .p5-vote.is-voted em{font-size:7px;letter-spacing:.08em;margin-top:1px;}}\n@media screen and (max-width:1099px){#p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%;}#p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{justify-content:center;width:100%;}}\n#p5-root .p5-pod{display:flex;flex-direction:column;}\n#p5-root .p5-gapslot{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;height:26px;margin-top:11px;}\n#p5-root .p5-gapslot .p5-gap{margin-top:0;}\n#p5-root .p5-pod .p5-chips{margin-bottom:11px;}\n#p5-root .p5-pod .p5-cta{margin-top:auto;}\n@media screen and (max-width:768px){#p5-root .p5-gapslot{height:22px;margin-top:8px;}#p5-root .p5-pod .p5-chips{margin-bottom:9px;}#p5-root .p5-pod .p5-cta{margin-top:auto;}#p5-root .p5-p2 .p5-gap,#p5-root .p5-p3 .p5-gap{white-space:nowrap;line-height:1;}#p5-root .p5-p2 .p5-gap .p5-hot-tag{display:none;}}\n#p5-root .p5-head{margin-bottom:37px;}\n@media screen and (max-width:768px){#p5-root .p5-head{margin-bottom:31px;}}\n#p5-root .p5-card.p5-beat{border-color:rgba(232,198,117,.6);animation:na52_beat 1.7s ease-in-out infinite;}\n#p5-root .p5-pod.p5-beat{animation:na52_beatPod 1.7s ease-in-out infinite;}\n@media (prefers-reduced-motion:reduce){#p5-root .p5-card.p5-beat,#p5-root .p5-pod.p5-beat{animation:none !important;border-color:rgba(255,226,155,.8) !important;}}\n#p5-root .p5-cta.is-mypick,#p5-root .p5-vote.is-mypick{cursor:pointer;opacity:1 !important;border:1px solid rgba(255,232,170,.95) !important;color:#2A1B02 !important;background:linear-gradient(100deg,#E3BC6A 0%,#FFF3C4 16%,#D9A84E 34%,#FFF6D8 52%,#E8C675 70%,#FFF3C4 86%,#D9A84E 100%) !important;background-size:220% 100% !important;box-shadow:0 14px 30px -14px rgba(232,198,117,.85),0 0 22px -6px rgba(255,226,155,.8),inset 0 1px 0 rgba(255,255,255,.72) !important;animation:na53_shimmer 2.8s linear infinite;}\n#p5-root .p5-vote.is-mypick{display:inline-flex !important;align-items:center;justify-content:center;}\n#p5-root .p5-cta.is-mypick b,#p5-root .p5-vote.is-mypick b{font-weight:900;color:#2A1B02 !important;white-space:nowrap;text-shadow:0 1px 0 rgba(255,247,220,.55);}\n#p5-root .p5-cta.is-mypick em,#p5-root .p5-vote.is-mypick em{display:none !important;}\n#p5-root .p5-cta.is-done,#p5-root .p5-vote.is-done{display:inline-flex !important;align-items:center;justify-content:center;cursor:pointer;opacity:1 !important;border:1px solid rgba(148,155,170,.38) !important;color:#C9CFDC !important;background:linear-gradient(180deg,#2B2F39 0%,#1B1E26 55%,#14161C 100%) !important;box-shadow:0 8px 16px -12px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07) !important;}\n#p5-root .p5-cta.is-done b,#p5-root .p5-vote.is-done b{font-weight:800;white-space:nowrap;color:#C9CFDC !important;}\n#p5-root .p5-cta.is-done em,#p5-root .p5-vote.is-done em{display:none !important;}\n#p5-root .p5-card:has(.p5-vote.is-mypick){border-color:rgba(255,226,155,.55) !important;}\n#p5-root .p5-pod:has(.p5-cta.is-mypick){border-color:rgba(255,226,155,.66) !important;}\n#p5-root .p5-card:has(.p5-vote.is-done){border-color:rgba(255,255,255,.10) !important;}\n@media (prefers-reduced-motion:reduce){#p5-root .p5-cta.is-mypick,#p5-root .p5-vote.is-mypick{animation:none !important;}}\n#p5-root .p5-en:empty{display:none;}\n#p5-root .p5-cnm i:empty{display:none;}\n#p5-root .p5-name{overflow-wrap:anywhere;max-width:100%;text-wrap:balance;}\n#p5-root .p5-cnm b{min-width:0;}\nhtml.na531-in #na-v4tv-wrap,html.na531-in #na51-total,html.na531-in #p5-root,html.na531-in #na-bot-v1{animation:na531_fadein .17s ease-out both;}\n@media (prefers-reduced-motion:reduce){html.na531-in #na-v4tv-wrap,html.na531-in #na51-total,html.na531-in #p5-root,html.na531-in #na-bot-v1{animation:none !important;}}\n /* ===== v5.6 스티어링 추가 (2026-12-25): ① 내 픽 완료 = 선명한 레드(#dc2626~#ef4444)+흰 글씨+레드 글로우 ② 투표 팝업 줄바꿈 단어 단위 ===== */ #p5-root .p5-cta.is-mypick,#p5-root .p5-vote.is-mypick{border:1px solid rgba(255,255,255,.85) !important;color:#ffffff !important;background:linear-gradient(100deg,#dc2626 0%,#ef4444 22%,#f05252 42%,#ef4444 62%,#dc2626 82%,#ef4444 100%) !important;background-size:220% 100% !important;box-shadow:0 14px 30px -14px rgba(239,68,68,.95),0 0 24px -6px rgba(239,68,68,.8),inset 0 1px 0 rgba(255,255,255,.4) !important;animation:na53_shimmer 2.8s linear infinite;}\n #p5-root .p5-cta.is-mypick b,#p5-root .p5-vote.is-mypick b{color:#ffffff !important;font-weight:900 !important;text-shadow:0 1px 2px rgba(127,29,29,.6) !important;}\n #p5-root .p5-card:has(.p5-vote.is-mypick){border-color:rgba(239,68,68,.62) !important;}\n #p5-root .p5-pod:has(.p5-cta.is-mypick){border-color:rgba(239,68,68,.7) !important;}\n@media (min-width:769px) and (max-width:1099px){ #p5-root .p5-card{grid-template-columns:44px 46px minmax(min-content,.55fr) minmax(0,1.6fr) auto !important;column-gap:12px !important;} #p5-root .p5-crk{font-size:21px !important;}}\n@media screen and (max-width:768px){ #p5-root .p5-crk{flex:0 0 26px !important;font-size:19px !important;white-space:nowrap;} #p5-root .p5-ctop{gap:10px !important;}}\n@keyframes na52_beat{0%,100%{border-color:rgba(232,198,117,.45);box-shadow:0 0 0 1px rgba(232,198,117,.18),0 0 0 0 rgba(232,198,117,0),0 18px 34px -24px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);}50%{border-color:rgba(255,226,155,.95);box-shadow:0 0 0 1px rgba(255,226,155,.72),0 0 22px 2px rgba(232,198,117,.42),0 18px 34px -24px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.08);}}\n@keyframes na52_beatPod{0%,100%{border-color:rgba(var(--p5-rgb),.40);box-shadow:0 34px 60px -32px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07),inset 0 0 44px -26px rgba(var(--p5-rgb),.40),0 0 0 0 rgba(232,198,117,0);}50%{border-color:rgba(255,226,155,.9);box-shadow:0 34px 60px -32px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07),inset 0 0 44px -26px rgba(var(--p5-rgb),.40),0 0 0 1px rgba(255,226,155,.78),0 0 28px 2px rgba(232,198,117,.45);}}\n@keyframes na531_fadein{from{opacity:0}to{opacity:1}}\n@keyframes na53_shimmer{0%{background-position:0% 0;}100%{background-position:220% 0;}}\n";
  var CSS2 = "\n/* 스니펫 자체 규칙 — widget.js v5.6.1 에는 없는 2가지(기사뷰 전용) */\n/* ① 흰 기사뷰 바탕 위에서도 공식 LIVE PODIUM 검정 무대 그대로 보이게 무대 배경·여백만 감쌈 (내부 CSS/마크업은 원본 그대로) */\n#p5-root{box-sizing:border-box;padding:26px 24px 28px;border-radius:22px;background:radial-gradient(120% 80% at 50% 0%,rgba(232,198,117,.075) 0%,rgba(232,198,117,0) 62%),linear-gradient(180deg,#0b0c10 0%,#06070a 100%);border:1px solid rgba(232,198,117,.18);box-shadow:0 26px 50px -34px rgba(0,0,0,.6);}\n@media (max-width:768px){#p5-root{padding:20px 14px 22px;border-radius:18px;}}\n/* ② 상태 문구(로딩·실패) */\n#p5-root .p5-msg{margin:0;padding:34px 16px;border-radius:18px;border:1px solid rgba(232,198,117,.22);background:linear-gradient(180deg,rgba(20,23,31,.92),rgba(8,10,14,.96));color:rgba(244,241,234,.8);font-size:13.5px;line-height:1.5;text-align:center;letter-spacing:-.01em;}\n#p5-root .p5-msg a{color:#F2DCA4;text-decoration:underline;text-underline-offset:3px;}\n";
  var INIT = "\n  <div class=\"p5-msg\">LIVE PODIUM 실시간 순위를 불러오는 중…</div>\n";

  if (!document.getElementById('na-p5-css')) {
    var st1 = document.createElement('style');
    st1.id = 'na-p5-css';
    st1.textContent = CSS1;
    document.head.appendChild(st1);
  }
  if (!document.getElementById('na-p5-css-aux')) {
    var st2 = document.createElement('style');
    st2.id = 'na-p5-css-aux';
    st2.textContent = CSS2;
    document.head.appendChild(st2);
  }

  var root = document.getElementById('p5-root');
  if (!root) {
    root = document.createElement('div');
    root.id = 'p5-root';
    root.setAttribute('role', 'region');
    root.setAttribute('aria-label', '네티즌 어워즈 LIVE PODIUM — 실시간 1~5위');
    var cs = document.currentScript;
    if (cs && cs.parentNode) { cs.parentNode.insertBefore(root, cs.nextSibling); }
    else { (document.body || document.documentElement).appendChild(root); }
  }
  if (!root.innerHTML || !root.innerHTML.replace(/\s+/g, '')) { root.innerHTML = INIT; }


(function(){
  'use strict';
  var root=document.getElementById('p5-root');
  if(!root||root.getAttribute('data-na-podium')==='1'){return;}
  root.setAttribute('data-na-podium','1');

  /* ── 24시간 정각 시계 → 24개 부문 코드표 (공식 widget.js v5.3 CODES 와 동일 순서) ── */
  var CODES=['SV244','SV223','SV238','SV247','SV248','SV230','SV231','SV224','SV245','SV218','SV228','SV225','SV216','SV215','SV226','SV210','SV29','SV222','SV24','SV25','SV221','SV27','SV28','SV243'];
  var CATS={
    SV244:['연기부문','명작대상'],SV223:['베스트부문','교양대상'],SV238:['브랜드부문','팬북대상'],SV247:['명예의전당','불멸의스타'],
    SV248:['명예의전당','불멸의총수'],SV230:['기업부문','기업대상'],SV231:['기업부문','기업인대상'],SV224:['베스트부문','방송대상'],
    SV245:['스포츠부문','프로야구상'],SV218:['스포츠부문','스포츠대상'],SV228:['광고부문','CF모델상'],SV225:['베스트부문','셀럽대상'],
    SV216:['연기부문','영화대상'],SV215:['연기부문','드라마대상'],SV226:['대스타부문','대배우상'],SV210:['대스타부문','대스타상'],
    SV29:['가수부문','최고그룹상'],SV222:['가수부문','음반대상'],SV24:['가수부문','남자가수상'],SV25:['가수부문','여자가수상'],
    SV221:['가수부문','네오스타상'],SV27:['연기부문','남자연기상'],SV28:['연기부문','여자연기상'],SV243:['네티즌대상','넷그랑프리']
  };
  /* 부문별 후보명 보정 — 공식 widget.js v5.6.1 na531FixNames(NA531_MAP·NA531_EFIX) 와 동일 규칙 */
  var MAP={
    SV215:{'19023':'21세기 대군부인','19022':'굿파트너2','19021':'재혼 황후','19020':'오싹한 연애','19019':'탁류','19017':'태풍상사','19016':'우주메리미','19014':'문무','19015':'옆자리, 프란체스카'},
    SV216:{'19012':'20세기 소녀','19013':'살목지','19011':'어쩔수가없다','19010':'암살자들','19009':'귀공자','19008':'30일','19007':'좀비딸','19006':'전지적 독자 시점','19005':'슬픈열대','19004':'세계의 주인'},
    SV244:{'19033':'선재 업고 튀어','19030':'열녀박씨 계약결혼뎐','19032':'이상한 변호사 우영우','19031':'연인','19029':'킹더랜드','19028':'사랑의 불시착','19027':'마이 데몬','19026':'옷소매 붉은 끝동','19025':'갯마을 차차차','19024':'사랑 후에 오는 것들'},
    SV225:{'19093':'정서주','19092':'장한별','19091':'정동원','19090':'펭수','19089':'이찬원','19088':'덱스','19086':'아이키','19087':'추성훈','19085':'김국진','19084':'쯔양'}
  };
  var EFIX={SV216:{'19011':'NO OTHER CHOICE'}};
  var CHIPS=[['article','기사'],['stage','공연방'],['bday','생일방'],['letter','팬레터']];
  var LETTER_GENERIC='https://www.cbci.co.kr/bbs/list.html?table=bbs_12&sc_category=9';

  var CKEY='na_art_podium_v1', TTL=5*60*1000;
  var state={code:'',ym:'',busy:false};

  function E(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function fmt(n){return Number(n||0).toLocaleString('en-US');}
  function num(s){return parseInt(String(s==null?'':s).replace(/[^0-9]/g,''),10)||0;}
  function pad2(n){return (n<10?'0':'')+n;}
  function kst(){ /* KST = UTC+9 (고정 오프셋) */
    var n=new Date(Date.now()+9*3600*1000);
    return {hr:n.getUTCHours(),mi:n.getUTCMinutes(),ym:String(n.getUTCFullYear())+pad2(n.getUTCMonth()+1)};
  }
  function surveyHref(code,ym){return '/survey/index.html?sc_ym='+ym+'&sc_category='+code;}
  function imgUrl(src){ if(!src){return '';} if(/^https?:\/\//i.test(src)){return src;} return 'https://www.cbci.co.kr'+(src.charAt(0)==='/'?'':'/')+src; }
  function ymLabel(ym){ var s=String(ym||''); return s.length===6 ? (s.slice(2,4)+'.'+s.slice(4,6)) : s; }

  /* ── 5분 localStorage 캐시 (서버 부하 0) ── */
  function cacheGet(key){
    try{
      var all=JSON.parse(localStorage.getItem(CKEY)||'{}');
      var r=all&&all[key];
      if(r&&r.rows&&r.rows.length&&(Date.now()-r.t)<TTL){return r;}
    }catch(e){}
    return null;
  }
  function cachePut(key,payload){
    try{
      var all={}; try{ all=JSON.parse(localStorage.getItem(CKEY)||'{}')||{}; }catch(e1){}
      payload.t=Date.now();
      all[key]=payload;
      var ks=Object.keys(all);
      if(ks.length>4){ ks.sort(function(a,b){return (all[a].t||0)-(all[b].t||0);}); for(var i=0;i<ks.length-4;i++){ delete all[ks[i]]; } }
      localStorage.setItem(CKEY,JSON.stringify(all));
    }catch(e){}
  }

  /* ── /survey/index.html?sc_ym=…&sc_category=SV… same-origin fetch → DOMParser → 1~5위 ── */
  function parseSurvey(html,code){
    try{
      var doc=new DOMParser().parseFromString(html,'text/html');
      var rl=doc.querySelector('#rank-list'); if(!rl){return null;}
      var catName=(CATS[code]||['',''])[1];
      var map=MAP[code]||null, efix=EFIX[code]||null;
      var items=rl.querySelectorAll('.list-item'), data=[], i;
      for(i=0;i<items.length;i++){
        var el=items[i];
        var numEl=el.querySelector('.num'), nmEl=el.querySelector('.title strong'), enEl=el.querySelector('.en-title'), imgEl=el.querySelector('.frame img');
        if(!numEl||!nmEl){continue;} /* 광고 등 부문 후보가 아닌 list-item 제외 */
        var n=num(numEl.textContent); if(!n){continue;}
        var cntEls=el.querySelectorAll('.counter .vote-count .count'), cnt=[], c;
        for(c=0;c<cntEls.length;c++){ cnt.push((cntEls[c].textContent||'').replace(/\s+/g,' ').trim()); }
        var vote=num(cnt[0]), join=num(cnt[1]);
        var pct=parseFloat(String(cnt[2]||'0').replace(/[^0-9.]/g,''))||0;
        var links={}, as=el.querySelectorAll('a'), ai;
        for(ai=0;ai<as.length;ai++){
          var a=as[ai], t=(a.textContent||'').replace(/\s+/g,' ').trim(), h=a.getAttribute('href');
          if(!h){continue;}
          if(t.indexOf('[기사]')>=0){links.article=imgUrl(h);}
          else if(t.indexOf('[공연방]')>=0){links.stage=imgUrl(h);}
          else if(t.indexOf('[생일방]')>=0||t.indexOf('[응원방]')>=0){links.bday=imgUrl(h);}
          else if(t.indexOf('팬레터')>=0){links.letter=imgUrl(h);}
        }
        var vb=el.querySelector('.vote-btn, .vote-btn_ok, button[data-answer]');
        var ans=vb?(vb.getAttribute('data-answer')||''):'';
        var barEl=el.querySelector('.graph .bar'), bar=pct;
        if(barEl){var bm=(barEl.getAttribute('style')||'').match(/[\d.]+/); if(bm){bar=parseFloat(bm[0]);}}
        var name=(nmEl.textContent||'').replace(/\s+/g,' ').trim();
        var en=enEl?(enEl.textContent||'').replace(/\s+/g,' ').trim():'';
        /* na531FixNames — strong 이 부문명인 부문만 후보명 보정 */
        if(catName&&name===catName){
          var kr=map&&map[String(ans)]?map[String(ans)]:null;
          if(kr){
            name=kr; en=(efix&&efix[String(ans)])?efix[String(ans)]:en;
          }else if(en&&en.toUpperCase()!=='YOUTUBE'){
            var clean=en.replace(/\u7a7a/g,'공');
            var mm=clean.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
            if(mm&&mm[1].trim()&&!/[\uac00-\ud7a3]/.test(mm[2])){ name=mm[1].trim(); en=mm[2].trim(); }
            else{ name=clean; en=''; }
          }
        }
        data.push({n:n,name:name,en:en,img:imgUrl(imgEl?(imgEl.getAttribute('src')||''):''),vote:vote,join:join,pct:pct,bar:bar,links:links,ans:ans||null});
      }
      data=data.filter(function(d){return d.n>0&&d.name;}).sort(function(a,b){return a.n-b.n;});
      if(data.length<3){return null;}
      /* 상단 제목: 공식 페이지 #awards-container .awards-title 텍스트에서 month·awardName 추출 (widget.js v5.6.1 podV49 와 동일) */
      var atEl=doc.querySelector('#awards-container .awards-title');
      var titleTxt=atEl?(atEl.textContent||'').replace(/\s+/g,' ').trim():'';
      var mm2=titleTxt.match(/(\d{2}\.\d{2})/);
      var month=mm2?mm2[1]:'';
      var awardName=titleTxt.replace(/^.*?\d{2}\.\d{2}\s*/,'').replace(/\s*진행중\s*/g,' ').trim();
      if(!month){ month=ymLabel(state.ym); }
      if(!awardName){ var cc=CATS[code]||['','']; awardName=(cc[0]+' '+cc[1]).trim(); }
      return {rows:data.slice(0,5),month:month,awardName:awardName||'네티즌 어워즈'};
    }catch(e){ return null; }
  }

  /* ── 렌더 — widget.js v5.6.1 podV49 / podHTML / cardHTML / gap 마크업 100% 동일 ── */
  function chipHTML(d,letterGeneric){
    var o='',ci;
    for(ci=0;ci<CHIPS.length;ci++){
      var k=CHIPS[ci][0], label=CHIPS[ci][1];
      var h=d.links[k]||(k==='letter'?letterGeneric:null);
      o+= h ? '<a class="p5-chip p5-c-'+k+'" href="'+E(h)+'" target="_blank" rel="noopener">'+label+'</a>'
            : '<span class="p5-chip p5-c-'+k+' p5-off">'+label+'</span>';
    }
    return o;
  }
  function podHTML(d,cls,gapHTML,letterGeneric){
    return '<article class="p5-pod '+cls+'" data-rank="'+d.n+'">'
      +'<span class="p5-plaque"><i>✦</i>'+d.n+'위<i>✦</i></span>'
      +'<div class="p5-photo"><div class="p5-halo"></div><div class="p5-orb p5-o2"></div><div class="p5-orb p5-o1"></div><div class="p5-orb p5-o3"><i></i><i></i><i></i></div>'
      +'<div class="p5-face"><img src="'+E(d.img)+'" alt="'+E(d.name)+'" loading="eager"></div></div>'
      +'<h3 class="p5-name">'+E(d.name)+'</h3>'
      +'<div class="p5-en">'+E(d.en)+'</div>'
      +'<div class="p5-votes"><i class="p5-hrt">♥</i><b class="p5-vnum">'+fmt(d.vote)+'</b><span class="p5-vunit">표</span></div>'
      +'<div class="p5-sub"><span>참여 <b>'+fmt(d.join)+'</b></span><span>·</span><span class="p5-pct">'+d.pct+'%</span></div>'
      +'<div class="p5-gapslot">'+(gapHTML||'')+'</div>'
      +'<div class="p5-bar"><i style="width:'+Math.max(d.bar,2)+'%"></i></div>'
      +'<div class="p5-chips">'+chipHTML(d,letterGeneric)+'</div>'
      +'<button type="button" class="p5-cta" data-answer="'+E(d.ans||'')+'"><b>투표하기</b><em>VOTE</em></button>'
      +'</article>';
  }
  function cardHTML(d,byN,letterGeneric){
    function gapChip(dd){
      var prev=byN[dd.n-1];
      if(!prev||dd.n<=1){return '';}
      var gap=prev.vote-dd.vote; if(gap<0){gap=0;}
      var hot=gap<=50;
      var txt = gap<=0 ? ('🔥 '+prev.n+'위와 동률! 1표만 더!')
              : (hot ? ('🔥 '+prev.n+'위 코앞! '+fmt(gap)+'표만 더!')
                     : ('↑ '+prev.n+'위 역전까지 '+fmt(gap)+'표!'));
      return '<span class="p5-rchip'+(hot?' p5-hot':'')+'">'+txt+'</span>';
    }
    return '<article class="p5-card" data-rank="'+d.n+'" data-answer="'+E(d.ans||'')+'">'
      +'<div class="p5-ctop"><span class="p5-crk">'+d.n+'</span>'
      +'<span class="p5-cph"><img src="'+E(d.img)+'" alt="'+E(d.name)+'" loading="eager"></span>'
      +'<span class="p5-cnm"><b>'+E(d.name)+'</b><i>'+E(d.en)+'</i><i class="p5-cjoin">참여 '+fmt(d.join)+'</i></span>'
      +'<span class="p5-cpct">'+d.pct+'%</span></div>'
      +'<div class="p5-cmid"><span class="p5-cv"><i>♥</i><b>'+fmt(d.vote)+'</b><em>표</em></span><span class="p5-cpct2">'+d.pct+'%</span>'
      +gapChip(d)
      +'<span class="p5-cj">참여 '+fmt(d.join)+'</span></div>'
      +'<div class="p5-cbar"><i style="width:'+Math.max(d.bar,2)+'%"></i></div>'
      +'<div class="p5-crow"><span class="p5-cchips">'+chipHTML(d,letterGeneric)+'</span>'
      +'<button type="button" class="p5-vote" data-answer="'+E(d.ans||'')+'">투표</button></div>'
      +'</article>';
  }
  function buildHTML(p){
    var data=p.rows, i;
    var byN={}; for(i=0;i<data.length;i++){byN[data[i].n]=data[i];}
    var letterGeneric=LETTER_GENERIC;
    for(i=0;i<data.length;i++){if(data[i].links&&data[i].links.letter){letterGeneric=data[i].links.letter;break;}}
    var g12=Math.max(0,data[0].vote-data[1].vote), g23=Math.max(0,data[1].vote-data[2].vote);
    var hot23=g23>=0&&g23<=Math.max(60,Math.round(data[1].vote*0.02));
    var hot12=g12>=0&&g12<=Math.max(60,Math.round(data[0].vote*0.02));
    var gap1='<div class="p5-gap'+(hot12?' p5-hot':'')+'">1·2위 <b>'+fmt(g12)+'표</b> 차'+(hot12?'<em class="p5-hot-tag">초박빙</em>':'')+'</div>';
    var gap2='<div class="p5-gap'+(hot23?' p5-hot':'')+'">2·3위 <b>'+fmt(g23)+'표</b> 차'+(hot23?'<em class="p5-hot-tag">초박빙</em>':'')+'</div>';
    var gap3=(typeof g23==='number'&&g23>=0)?('<div class="p5-gap'+(hot23?' p5-hot':'')+'">'+(g23===0?'<span>2위와 동률!</span><b>1표만 더!</b>':'<span>↑ 2위 역전까지</span><b>'+fmt(g23)+'표!</b>')+'</div>'):'';
    var top3=data.slice(0,3), card45=data.slice(3,5);
    var month=p.month||ymLabel(state.ym), awardName=p.awardName||'';
    var h='';
    h+='<section class="p5-stage" id="p5-stage">';
    h+='<div class="p5-head"><span class="p5-kicker"><i></i>LIVE PODIUM</span><span class="p5-ht">'+E(month)+' <b>'+E(awardName)+'</b> · TOP 3</span><span class="p5-hr">실시간 득표 기준 · 60초 갱신</span></div>';
    h+='<div class="p5-podium">'+podHTML(top3[1],'p5-p2',gap2,letterGeneric)+podHTML(top3[0],'p5-p1',gap1,letterGeneric)+podHTML(top3[2],'p5-p3',gap3,letterGeneric)+'</div>';
    h+='</section>';
    if(card45.length){
      h+='<section class="p5-cardssec" id="p5-cardssec">';
      h+='<div class="p5-subhead"><span class="p5-subk">4위 ~ '+(card45[card45.length-1].n)+'위</span><span class="p5-subt">후보 카드</span><span class="p5-subr">기사 · 공연방 · 생일방 · 팬레터</span></div>';
      h+='<div class="p5-grid p5-gmain" id="p5-grid-main">'+card45.map(function(d){return cardHTML(d,byN,letterGeneric);}).join('')+'</div>';
      h+='</section>';
    }
    root.innerHTML=h;
    try{
      var p2el=root.querySelector('.p5-p2'), p3el=root.querySelector('.p5-p3');
      if(p2el&&p3el){var h23=Math.max(p2el.offsetHeight,p3el.offsetHeight); p2el.style.minHeight=h23+'px'; p3el.style.minHeight=h23+'px';}
    }catch(e2){}
  }
  function showMsg(inner){
    root.innerHTML='<div class="p5-msg">'+inner+'</div>';
  }
  function showFail(code,ym){
    showMsg('실시간 순위를 불러오지 못했습니다. <a href="'+E(surveyHref(code,ym))+'">네티즌 어워즈에서 바로 보기 →</a>');
  }

  /* ── 로드: 캐시(5분) → same-origin fetch → 파싱 → 렌더 ── */
  function load(code,ym){
    var key=ym+'_'+code;
    var cached=cacheGet(key);
    if(cached){ buildHTML(cached); return; }
    showMsg('LIVE PODIUM 실시간 순위를 불러오는 중…');
    var url=surveyHref(code,ym);
    if(location.protocol==='file:'){ url='https://www.cbci.co.kr'+url; }
    try{
      fetch(url,{credentials:'same-origin',cache:'no-store'}).then(function(r){
        if(!r.ok){ throw new Error('HTTP '+r.status); }
        return r.text();
      }).then(function(html){
        if(state.code!==code||state.ym!==ym){ return; }
        var payload=parseSurvey(html,code);
        if(!payload||!payload.rows||payload.rows.length<3){ throw new Error('parse'); }
        cachePut(key,payload);
        buildHTML(payload);
      }).catch(function(){
        if(state.code!==code||state.ym!==ym){ return; }
        showFail(code,ym);
      });
    }catch(e){ showFail(code,ym); }
  }

  /* ── 투표하기 VOTE · 후보 카드 투표 → 해당 부문 /survey/ 로 바로 이동 ── */
  root.addEventListener('click',function(ev){
    try{
      var t=ev.target, btn=null;
      while(t&&t!==root){
        if(t.classList&&(t.classList.contains('p5-cta')||t.classList.contains('p5-vote'))){ btn=t; break; }
        t=t.parentNode;
      }
      if(!btn){ return; }
      ev.preventDefault();
      if(state.code&&state.ym){ location.href=surveyHref(state.code,state.ym); }
    }catch(e){}
  },false);

  /* ── 매시 정각(KST) 부문 자동 순환: 30초마다 시계 확인 ── */
  function tick(){
    var k=kst(), code=CODES[k.hr%24];
    if(code!==state.code||k.ym!==state.ym){
      state.code=code; state.ym=k.ym;
      load(code,k.ym);
    }
  }
  tick();
  setInterval(tick,30000);
})();


})();
