/* CBC뉴스 · 네티즌 어워즈 「v4 티타늄 스탠드 TV + 오늘의 경제 1줄 롤링 OSD 바」 (정적 스크립트 · 2026-12-24 밤)
 * <script src="https://cbcnews-widget.github.io/na-widget/widget.js"></script> 한 줄로
 * /survey/ 상단(헤더 아래 본문 컬럼 최상단)에 TV 위젯을 그립니다.
 * - 디자인: work/survey-transfer/mockup_v4_rolling_B.html 그대로 (스코프 CSS #na-v4tv-v1 · <style id="na-v4tv-css"> 1개)
 * - CH1~3: 16:9 가로형 롱폼 3편 · 7.5초마다 0.3초 페이드 자동 순환
 *   · 마우스 호버 / 모바일 터치 / CH 칩 클릭 / 재생·화면 클릭 / 포커스 시 자동 순환 즉시 정지(사용자 제어 우선)
 * - 하단 「오늘의 경제」 1줄 롤링 OSD 바 (14.1s 루프 · 호버/터치 정지)
 * - 클릭 추적: 표준 UTM + window.gtag('event','na_widget_click',{tier,target,label,link_url})
 * - 중복 가드: #na-v4tv-v1 이 이미 있으면 아무 것도 하지 않습니다.
 * - 전체 try/catch 샌드박스 — 설문 HTML/폼/투표 버튼/JS 이벤트는 건드리지 않습니다.
 * - v4.3 (2026-12-25): 카페·블로그 버튼 숨김 · TV 아래 전광판 다크 글래스/샴페인 골드 슬림 티커 · 썸네일 ?v=43 캐시 버스터.
 * - v4.4 (2026-12-25): TV 아래 전광판 → 진짜 4종 나스닥 티커 (생일·공연·어워즈·초박빙/알짜 · 실데이터 링크 파싱 재구성 · LIVE 랩 · 컬러 뱃지 · › · tabular-nums).
 * - v4.5 (2026-12-25): 3줄 교차 통합 나스닥 보드 (1줄 공연·생일 ← / 2줄 어워즈·초박빙·알짜 → 역방향 / 3줄 응원 ← · 하단 중복 Re 댓글 전광판 숨김 · 2.5초 블루 펄스 LIVE).
 * - v4.5+ (2026-12-25): TV 래퍼 z-index:5·overflow:hidden + 위 간격 PC 18px·모바일 14px (로고 배너가 상단 둥근 모서리를 덮지 않게).
 * - v4.5.1 (2026-12-25): 3줄 스크롤 속도 2.5~3배 느리고 우아하게 (사이클 135~175s · PC 42px/s·모바일 35px/s · 호텔 로비 템포).
 * - v4.5.2+: ❤️BOSS 추가 30% 감속 → PC 29px/s·모바일 24px/s (사이클 190~250s 클램프 · 반대 방향 교차라도 속도감 유지).
 * - v4.5.2 (2026-12-25): 보드를 TV 아래 → 월 선택 탭 아래(#month-select > #rank-list 바로 앞 = 1등 후보 바로 위)로 DOM 이동.
 * - v4.6 (2026-12-25): TV CH2 → 〈비 오는 카페 피아노〉(jfwqIWDnj4I · 55:54) · thumb_v4_ch2.jpg?v=46 캐시 버스터 · CH2 문구·aria·툴팁 갱신.
 * - v4.6.1 (2026-12-25): [긴급] 모바일 3줄 교차 보드 좌우 잘림 수정 — #awards-container overflow:hidden 안에서 100vw·음수마진으로 20px씩 잘리던 것 → width:100%·margin 0·좌우 골드 헤어라인 복원(PC 1280/1440 무변경).
 * - v4.7 (2026-12-25): 상단 가로 2열 24K 샴페인 골드 정면 로고 배너(PC 1140×152·모바일 310×84 · official_trophy_v4.png?v=53 · nab-sheen 6.2s · nab-spark 3.8s · 옛 먼지/곡선 로고 CSS 숨김) · TV CH3 → 〈작은 아씨들〉 겨울밤 낭독(fW1IsAyUQCo · 34:35 · thumb_v4_ch3.jpg?v=47) · 모바일 OSD `ON AIR · CBC TV` 잘림 0.
 * - v4.8 (2026-12-25): 4번 하단 올인원 + 다크 골드 5알약 바 — #na-bot-v1 통합 탭 박스 [많이 본 뉴스 | 팬레터 | 생일·스케줄] · 생일·스케줄 4장 카드 페이징(PC 4×1·모바일 2×2·KST 오늘 이후 D-day순) · .awards-content2 → #na-pillbar-v1 다크 골드 5알약(가수·연기·대스타·스포츠·셀럽 드롭다운) · 옛 하단 4섹션·select 2개 CSS 숨김(DOM 무손실) · 광고·투표폼 무변경(botV48).
 * - v4.9 (2026-12-25): ① 로고 갈색 박스 완전 삭제(투명 풀와이드 한 줄 · TV 위 간격 16/12) ② unfilled 빈 광고 슬롯만 안전 접기 ③ LIVE 카운트다운 디지털 세그먼트 4칸 계기판 + 24K 골드 총 투표수 + ● 집계 중 ④ 3줄 보드 36/40px/s · 터치 후 자동 재개 ⑤ 5번 유성 빛 링 1·2·3등 시상대 + 4~10위 팬심 표차 칩 + 11위 더보기(podV49 · cdV49).
 * - v5.0 (2026-12-25): ① 원색 SNS 공유 5개 → 다크 골드 '↗ 공유' 접힘 알약 + 5색 다크 글래스 팝오버(shareV50 · 노드 이동으로 클릭 위임 보존) ② 투표 클릭 황금 축포(0KB CSS/JS) + 안드로이드 미세 진동 + 맞춤 응원 토스트(fxV50 · bangV50 · toastV50 · 원본 .vote-btn 위임 무충돌) ③ PC(>=769px) 4~20위 후보 카드 1열 와이드 리스트(순위·54px 사진·이름/영문/참여 · 득표수·득표율·표차칩·진행바 · 칩 1줄·투표 버튼) · 모바일 768 이하 기존 그대로.
 * - v5.1 (2026-12-25): ① 손그림 통짜 나스닥 전광판(계기판+3줄 보드를 단 하나의 다크 골드 프레임 #na51-total 로 합체 · 좌측 세로 LIVE 바 · 헤더 남은시간 4칸 + 총 투표수 + ● 집계 중 + ↗ 공유 알약 · 얇은 구분선 · 3줄 보드 · plateV51) ② 보드 양끝 mask 페이드 제거(칼선명) ③ 골드벨 + 황금 하트 + 별풍선 축하(fxV51 · 0KB · 인라인 SVG · #na51-fx · 투표 클릭·투표완료 전환 순간) ④ 모바일 2·3위 시상대 칩 2×2 ⑤ 2·3위 표차 칩 슬롯 고정 높이 + 3위 ↑ 2위 역전까지 칩 + 투표하기 수평 칼각 ⑥ 상단 로고 원조 산세리프 워드마크(Unite the World / NETIZEN AWARDS) · 트로피 +13% · 정중앙 ⑦ LIVE PODIUM 헤더 ↔ ✦ 1위 ✦ 뱃지 간격(PC 22 / 모바일 18).
 * - v5.2 (2026-12-25): ① ↗ 공유하기 — 전광판 위 폴더 탭 제거 → PC 왼쪽 사이드바 '공지사항' 바로 위 다크 골드 버튼 / 모바일 🧭 부문 이동 시트 머리 ② 왼쪽 사이드바 입주 청소 — 핫딜 · N - Tube 숨김(데이터 무손실 · data-na52-gone) ③ 하단 구식 5알약 바 제거 ④ 손그림 풀와이드 나스닥 전광판 — 좌측 세로 LIVE 칸·세로 구분선·가로 구분선 0개 · 헤더 한 줄(좌 ● LIVE · 우 남은시간 · ● 집계 중 N표 · 우측 정렬) · 3줄 보드 100% 풀와이드(mask none · 속도 보존 · plateV52) ⑤ 게임형 4대 요소(localStorage · 0원) — ① 오늘의 투표 도장판(KST 날짜별 완료 부문 · 연속 출석일) ② 초박빙 버저비터(50표 이하 · 동률 포함 황금 심장박동 p5-beat) ③ 내 팬 등급 자동 승급(루키 팬→실버 서포터→골드 에이스→전설의 서포터) ④ 황금 투표 인증서 1초 복사 + 모바일 🧭 부문 이동 FAB(우하단 74px) · 다크 글래스 바텀 시트(사이드바 전체 부문 자동 파싱 · 완료 ✓) · '펑!' 다음 부문 플로팅 바(✨ 다음 부문도 투표하러 가기 → · ✕) · 모바일 드롭다운 2개 다크 골드 옷(sideV52 · pillKillV52 · shareMoveV52 · gameV52 · gameVoteV52 · hotV52).
 * - v5.3 (2026-12-25) 그랜드 파이널: ① 24시간 24부문 정각 자동 순환 시계(무쿼리 /survey/·index.html 에만 · KST 시각 0~23 → sc_category · location.replace · sessionStorage 1회 가드) ② 전체 잠금 & 내 픽 강조(localStorage na53_pick_v1 + 서버 vote-btn_ok · 4시간 쿨타임 · ✓ 내 픽 완료 골드 / 나머지 19명 참여 완료 다크 그레이 · 잠금 클릭에도 골드벨+하트+별풍선) ③ 게스트 흰 alert → 다크 골드 유리 팝업(게스트 판별 #login a[href*=login.html] 일 때만 · 로그인 투표 AJAX 무개입) ④ 1위 전용 황금 종이꽃가루 24~32조각(3.6s 자동 청소) ⑤ 전광판 정밀 배치(윗줄 우측 남은시간↔집계 중 40/20px · 바로 아래 왼쪽 ● LIVE · 구분선 0 · 3행 양끝 22px 실크 페더) ⑥ PC 사이드바 다크 글래스 아코디언(활성 부문만 골드 막대+발광 펼침) ⑦ 24K 황금 스포트라이트 문 열림 0.33s ⑧ 상단 로고·aria·주석 문구 전수 → Unite the World(official_trophy_v4.png · footer 다크 골드 HTML 배지) ⑨ 실시간 팬레터 미니 유리 알림(35초마다 5초 · 욕설·비속어 100% 필터 · 클린 키워드 우선) ⑩ 토스트 큐(복사 완료! 최우선 2.5초 보호) + 전광판 3행 응원 티커 욕설 필터.
 * - v5.3.1 (2026-12-25) 초깔끔 패치: 후보 <strong> 이 현재 부문명(드라마대상·영화대상·명작대상·셀럽대상·음반대상·교양대상)과 같으면 부문명 단어를 완전히 숨기고 곡명·프로그램명(en-title)을 메인 주인공 제목으로 승격 · 드라마(SV215 9)·영화(SV216 10)·명작(SV244 10)·셀럽(SV225 10) 39개는 실제 한국어 공식 이름을 메인으로, 영문 원제(셀럽은 YOUTUBE)는 작은 부제 · 음반(SV222)·교양(SV223)은 곡명·프로그램명이 주인공(부제 비움) · 시상대 1~3위 + 4~20위 리스트 카드 동일 · 'NO OTEHR CHOICE' → 'NO OTHER CHOICE' · 한자 표기 제목 → '공 : [공]'.
 * - 개인정보 수집 0 · 외부 서버 전송 0.
 */
(function(){try{
  if(document.getElementById('na-v4tv-v1')){return;}
  /* v5.3 ① 24시간 24부문 정각 자동 순환 시계 — 순수 메인(/survey/ · /survey/index.html · sc_category 없음)에만 · KST 시각(0~23) → 부문 코드 · sessionStorage 루프 가드 1회 */
  try{
    (function(){
      try{
        var pth=String(location.pathname||'');
        if(!/(\/survey\/|\/survey\/index\.html)$/.test(pth)){return;}
        var qs=String(location.search||'');
        if(/[?&]sc_category=/.test(qs)){return;}
        var now=new Date(Date.now()+9*3600*1000);
        var hr=now.getUTCHours();
        var ym=now.getUTCFullYear()+('0'+(now.getUTCMonth()+1)).slice(-2);
        var CODES=['SV244','SV223','SV238','SV247','SV248','SV230','SV231','SV224','SV245','SV218','SV228','SV225','SV216','SV215','SV226','SV210','SV29','SV222','SV24','SV25','SV221','SV27','SV28','SV243'];
        var code=CODES[hr%24];
        var stamp=ym+('0'+now.getUTCDate()).slice(-2)+('0'+hr).slice(-2)+code;
        var KEY='na53_clock_v1';
        var prev=null;
        try{ prev=sessionStorage.getItem(KEY); }catch(e1){}
        if(prev===stamp){ return; }
        try{ sessionStorage.setItem(KEY, stamp); }catch(e2){}
        location.replace('/survey/index.html?sc_ym='+ym+'&sc_category='+code);
      }catch(e){}
    })();
  }catch(eC){}
  try{ doorV53(); }catch(eD){}
  var CSS="#na-v4tv-v1,#na-v4tv-v1 *,#na-v4tv-v1 *::before,#na-v4tv-v1 *::after{box-sizing:border-box}\n#na-v4tv-v1{display:block;width:100%;max-width:860px;margin:14px auto 0;padding:0;position:relative;z-index:1;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;color:#fff;text-align:left;-webkit-text-size-adjust:100%;font-size:14px;line-height:1.4;font-weight:400}\n#na-v4tv-v1 button{-webkit-appearance:none;appearance:none;margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;letter-spacing:inherit;text-transform:none;box-shadow:none;min-width:0}\n#na-v4tv-v1 img{max-width:none}\n/* ===== 실물 TV 공용 ===== */\n#na-v4tv-v1{--lime:#94FC13;position:relative;z-index:1;margin:0 auto;letter-spacing:-.02em;color:#fff;text-align:left}\n#na-v4tv-v1 a{color:inherit;text-decoration:none}\n#na-v4tv-v1 a::before,#na-v4tv-v1 a::after{content:none !important;display:none !important}\n#na-v4tv-v1 a:focus-visible{outline:2px solid #94FC13;outline-offset:2px}\n#na-v4tv-v1 svg{display:block}\n\n/* ---- 유리 스크린 ---- */\n#na-v4tv-v1 .screen{position:relative;display:block;width:100%;aspect-ratio:16/9;overflow:hidden;background:#000;isolation:isolate;color:#fff}\n#na-v4tv-v1 .screen-img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:50% 50%;transition:filter .22s ease,transform .28s ease;will-change:filter}\n#na-v4tv-v1 .glass{position:absolute;inset:0;z-index:1;pointer-events:none;\n  background:\n    linear-gradient(114deg,rgba(255,255,255,.115) 0%,rgba(255,255,255,.035) 8%,rgba(255,255,255,0) 19%,rgba(255,255,255,0) 74%,rgba(255,255,255,.028) 89%,rgba(255,255,255,.08) 100%),\n    radial-gradient(130% 80% at 50% -10%,rgba(255,255,255,.085) 0%,rgba(255,255,255,0) 34%),\n    linear-gradient(180deg,rgba(0,0,0,.30) 0%,rgba(0,0,0,0) 17%,rgba(0,0,0,0) 60%,rgba(0,0,0,.52) 100%);\n  box-shadow:inset 0 0 100px rgba(0,0,0,.42),inset 0 0 0 1px rgba(255,255,255,.05),inset 0 2px 12px rgba(0,0,0,.65)}\n#na-v4tv-v1 .glass-sweep{position:absolute;top:-14%;bottom:-14%;left:-44%;width:30%;z-index:2;pointer-events:none;\n  background:linear-gradient(100deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.05) 32%,rgba(255,255,255,.13) 50%,rgba(255,255,255,.05) 68%,rgba(255,255,255,0) 100%);\n  transform:translateX(0) skewX(-14deg);opacity:0;animation:na4_glassSweep 9.5s linear infinite;will-change:transform,opacity}\n@keyframes na4_glassSweep{0%{transform:translateX(0) skewX(-14deg);opacity:0}3%{opacity:.9}14%{opacity:.7}22%{transform:translateX(450%) skewX(-14deg);opacity:0}100%{transform:translateX(450%) skewX(-14deg);opacity:0}}\n#na-v4tv-v1 .chan-flash{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .2s ease;\n  background:radial-gradient(90% 90% at 50% 50%,rgba(255,255,255,.5),rgba(255,255,255,.16))}\n#na-v4tv-v1:has(.ch-chip:hover) .chan-flash,#na-v4tv-v1:has(.ch-chip:focus-visible) .chan-flash{opacity:.085}\n#na-v4tv-v1:has(.ch-chip:hover) .screen-img,#na-v4tv-v1:has(.ch-chip:focus-visible) .screen-img{filter:brightness(1.16) saturate(1.08) contrast(1.02);transform:scale(1.006)}\n#na-v4tv-v1 .hit{position:absolute;inset:0;z-index:3;display:block;border-radius:inherit;cursor:pointer}\n#na-v4tv-v1 .foot-shade{position:absolute;left:0;right:0;bottom:0;height:38%;z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.42) 55%,rgba(0,0,0,.84) 100%)}\n\n/* ---- 상단 OSD (ON AIR · 채널 바) ---- */\n#na-v4tv-v1 .osd{position:absolute;left:16px;right:16px;top:13px;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:10px;pointer-events:none}\n#na-v4tv-v1 .osd-brand{pointer-events:none;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 13px 0 11px;border-radius:999px;background:rgba(5,7,9,.52);border:1px solid rgba(255,255,255,.13);-webkit-backdrop-filter:blur(10px) saturate(1.15);backdrop-filter:blur(10px) saturate(1.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 6px 18px rgba(0,0,0,.35);white-space:nowrap;min-width:0}\n#na-v4tv-v1 .onair-dot{flex:0 0 auto;width:6px;height:6px;border-radius:50%;background:#ff453a;box-shadow:0 0 9px rgba(255,69,58,.95),0 0 0 3px rgba(255,69,58,.15);animation:na4_onAirPulse 2.6s ease-in-out infinite}\n@keyframes na4_onAirPulse{0%,100%{opacity:1}50%{opacity:.38}}\n#na-v4tv-v1 .onair-txt{font-size:10px;font-weight:800;letter-spacing:.1em;line-height:1;color:#fff;white-space:nowrap}\n#na-v4tv-v1 .osd-sep{flex:0 0 auto;width:3px;height:3px;border-radius:50%;background:rgba(255,255,255,.36)}\n#na-v4tv-v1 .osd-name{font-size:12px;font-weight:700;line-height:1;letter-spacing:-.01em;color:rgba(255,255,255,.9);white-space:nowrap}\n#na-v4tv-v1 .chbar{pointer-events:auto;display:inline-flex;align-items:center;height:30px;border-radius:999px;background:rgba(5,7,9,.52);border:1px solid rgba(255,255,255,.13);-webkit-backdrop-filter:blur(10px) saturate(1.15);backdrop-filter:blur(10px) saturate(1.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 6px 18px rgba(0,0,0,.35);overflow:hidden;flex:0 0 auto}\n#na-v4tv-v1 .ch-chip{position:relative;display:inline-flex;align-items:center;gap:5px;height:100%;padding:0 11px;font-size:10.5px;font-weight:700;line-height:1;letter-spacing:-.01em;color:rgba(255,255,255,.86);white-space:nowrap;transition:transform .2s ease,background .2s ease,color .2s ease,box-shadow .2s ease,text-shadow .2s ease}\n#na-v4tv-v1 .ch-chip + .ch-chip{border-left:1px solid rgba(255,255,255,.10)}\n#na-v4tv-v1 .ch-dot{flex:0 0 auto;width:5px;height:5px;border-radius:50%;background:var(--ac,#94FC13);box-shadow:0 0 6px var(--ac,#94FC13)}\n#na-v4tv-v1 .ch-num{font-size:8.5px;font-weight:800;letter-spacing:.05em;color:#94FC13}\n#na-v4tv-v1 .ch-name{font-weight:700}\n#na-v4tv-v1 .ch-chip:hover,#na-v4tv-v1 .ch-chip:focus-visible{background:linear-gradient(180deg,rgba(148,252,19,.26) 0%,rgba(148,252,19,.07) 100%);color:#fff;transform:scale(1.07);box-shadow:inset 0 0 14px rgba(148,252,19,.20),0 0 14px rgba(148,252,19,.25);text-shadow:0 0 10px rgba(148,252,19,.6)}\n\n/* ---- 화면 위 '오늘의 화제' 태그 ---- */\n#na-v4tv-v1 .screen-tag{position:absolute;left:16px;top:56px;z-index:4;display:inline-flex;align-items:center;gap:6px;padding:4px 10px 5px 8px;border-radius:999px;background:rgba(6,8,10,.55);border:1px solid rgba(148,252,19,.46);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:11px;font-weight:800;line-height:1.2;letter-spacing:-.01em;color:#94FC13;white-space:nowrap;pointer-events:none}\n#na-v4tv-v1 .screen-tag i{width:5px;height:5px;border-radius:50%;background:#94FC13;box-shadow:0 0 6px rgba(148,252,19,.9)}\n\n/* ---- 화면 하단 제목·재생 ---- */\n#na-v4tv-v1 .screen-foot{position:absolute;left:18px;right:18px;bottom:16px;z-index:4;display:flex;align-items:flex-end;gap:14px;pointer-events:none}\n#na-v4tv-v1 .screen-txt{flex:1 1 auto;min-width:0;display:block}\n#na-v4tv-v1 .screen-title{display:block;font-size:21px;font-weight:800;line-height:1.3;letter-spacing:-.035em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 2px 14px rgba(0,0,0,.85)}\n#na-v4tv-v1 .screen-title .t-short{display:none}\n#na-v4tv-v1 .screen-meta{display:block;margin-top:5px;font-size:12.5px;font-weight:500;line-height:1.4;letter-spacing:-.01em;color:rgba(255,255,255,.82);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n#na-v4tv-v1 .screen-meta b{font-weight:800;color:#94FC13}\n#na-v4tv-v1 .play{flex:0 0 auto;width:50px;height:50px;border-radius:50%;background:radial-gradient(120% 120% at 32% 24%,#c8ff7a 0%,#94FC13 45%,#6fd308 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.55),0 0 0 5px rgba(148,252,19,.15),0 0 26px rgba(148,252,19,.28),inset 0 1px 0 rgba(255,255,255,.55);transition:transform .18s ease,box-shadow .18s ease}\n#na-v4tv-v1 .play svg{display:block;width:20px;height:20px;margin-left:3px;fill:#04120a}\n#na-v4tv-v1 .screen:hover .play{transform:scale(1.07);box-shadow:0 10px 24px rgba(0,0,0,.55),0 0 0 6px rgba(148,252,19,.2),0 0 30px rgba(148,252,19,.45),inset 0 1px 0 rgba(255,255,255,.55)}\n#na-v4tv-v1 .screen:hover .screen-title{text-decoration:underline;text-decoration-color:rgba(148,252,19,.8);text-underline-offset:4px;text-decoration-thickness:2px}\n\n/* ---- SNS 물리 버튼 공용 ---- */\n#na-v4tv-v1 .sns{display:flex;align-items:center;gap:7px}\n#na-v4tv-v1 .sbtn{position:relative;flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.74);transition:color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .1s ease}\n#na-v4tv-v1 .sbtn-ico{display:flex;align-items:center;justify-content:center;width:100%;height:100%}\n#na-v4tv-v1 .sbtn-ico svg{display:block;width:13px;height:13px}\n#na-v4tv-v1 .sbtn:active{transform:translateY(1px)}\n\n/* ---- 전원 LED (파란 호흡) ---- */\n@keyframes na4_pwrBreath{0%,100%{opacity:.34;box-shadow:0 0 3px rgba(56,189,248,.5),0 0 8px rgba(14,165,233,.2)}50%{opacity:1;box-shadow:0 0 5px rgba(56,189,248,.95),0 0 16px rgba(14,165,233,.65)}}\n\n@media (prefers-reduced-motion:reduce){\n  #na-v4tv-v1 .glass-sweep,#na-v4tv-v1 .onair-dot,#na-v4tv-v1 .halo,#na-v4tv-v1 .haloB,#na-v4tv-v1 .led::after,#na-v4tv-v1 .pwr,#na-v4tv-v1 .pwr-led{animation:none !important}\n  #na-v4tv-v1 .glass-sweep{opacity:0}\n  #na-v4tv-v1 .screen-img,#na-v4tv-v1 .ch-chip,#na-v4tv-v1 .chan-flash,#na-v4tv-v1 .sbtn,#na-v4tv-v1 .play{transition:none}\n}\n\n/* ===== 모바일 공용 (≤640px) ===== */\n@media (max-width:640px){\n  .stage{padding:14px 0 0}\n  .mk-bar{padding:0 14px;margin-bottom:12px;gap:8px}\n  .mk-var{height:24px;font-size:10.5px;padding:0 9px}\n  .mk-ctx{font-size:10.5px;gap:5px}\n  .mk-foot{padding:20px 12px 30px}\n  #na-v4tv-v1 .osd{left:7px;right:7px;top:7px;gap:5px}\n  #na-v4tv-v1 .osd-brand{height:22px;padding:0 8px 0 7px;gap:4px}\n  #na-v4tv-v1 .onair-dot{width:5px;height:5px;box-shadow:0 0 7px rgba(255,69,58,.95),0 0 0 2px rgba(255,69,58,.15)}\n  #na-v4tv-v1 .onair-txt{font-size:8px;letter-spacing:.06em}\n  #na-v4tv-v1 .osd-sep{width:2px;height:2px}\n  #na-v4tv-v1 .osd-name{font-size:9.5px;letter-spacing:-.02em}\n  #na-v4tv-v1 .chbar{height:22px}\n  #na-v4tv-v1 .ch-chip{padding:0 6px;gap:3px;font-size:8.8px}\n  #na-v4tv-v1 .ch-dot{width:4px;height:4px}\n  #na-v4tv-v1 .ch-num{font-size:7px;letter-spacing:.02em}\n  #na-v4tv-v1 .screen-tag{left:7px;top:34px;padding:2px 7px 3px 6px;font-size:9px;gap:4px}\n  #na-v4tv-v1 .screen-tag i{width:4px;height:4px}\n  #na-v4tv-v1 .screen-foot{left:10px;right:10px;bottom:9px;gap:8px}\n  #na-v4tv-v1 .screen-title{font-size:13px;letter-spacing:-.04em}\n  #na-v4tv-v1 .screen-title .t-full{display:none}\n  #na-v4tv-v1 .screen-title .t-short{display:inline}\n  #na-v4tv-v1 .screen-meta{margin-top:2px;font-size:10px}\n  #na-v4tv-v1 .play{width:38px;height:38px;box-shadow:0 6px 14px rgba(0,0,0,.55),0 0 0 4px rgba(148,252,19,.15),0 0 16px rgba(148,252,19,.22),inset 0 1px 0 rgba(255,255,255,.5)}\n  #na-v4tv-v1 .play svg{width:15px;height:15px;margin-left:2px}\n  #na-v4tv-v1 .sns{gap:6px}\n  #na-v4tv-v1 .sbtn{width:28px;height:28px}\n  #na-v4tv-v1 .sbtn-ico svg{width:12px;height:12px}\n}\n\n\n#na-v4tv-v1{max-width:100%;padding-top:0}\n\n/* 벽면 앰비언트 백라이트 (호흡) */\n#na-v4tv-v1 .haloB{position:absolute;z-index:0;left:-6%;right:-6%;top:-9%;height:66%;pointer-events:none;filter:blur(32px);\n  background:\n    radial-gradient(46% 52% at 50% 46%,rgba(255,205,135,.24) 0%,rgba(255,196,120,.115) 34%,rgba(0,0,0,0) 72%),\n    radial-gradient(72% 64% at 50% 50%,rgba(148,252,19,.11) 0%,rgba(56,189,248,.08) 42%,rgba(0,0,0,0) 72%);\n  animation:na4_ambBreathB 7.6s ease-in-out infinite;will-change:opacity,transform}\n@keyframes na4_ambBreathB{0%,100%{opacity:.6;transform:scale(.99)}50%{opacity:1;transform:scale(1.018)}}\n\n/* 거대한 베젤리스 유리 스크린 */\n#na-v4tv-v1 .panelB{position:relative;z-index:1;padding:3px;border:1px solid transparent;border-radius:9px 9px 2px 2px;\n  background:\n    linear-gradient(180deg,#1e2125 0%,#0a0b0d 22%,#040506 60%,#060708 100%) padding-box,\n    linear-gradient(100deg,rgba(255,255,255,.58) 0%,rgba(255,255,255,.10) 7%,rgba(255,255,255,.02) 18%,rgba(255,255,255,.02) 60%,rgba(255,255,255,.10) 88%,rgba(255,255,255,.52) 100%) border-box;\n  box-shadow:\n    0 46px 84px -30px rgba(0,0,0,.95),\n    0 16px 36px -14px rgba(0,0,0,.75),\n    0 0 0 1px rgba(0,0,0,.9),\n    0 0 70px rgba(255,210,150,.06)}\n#na-v4tv-v1 .panelB::before{content:\"\";position:absolute;left:6%;right:6%;top:0;height:1px;z-index:3;pointer-events:none;\n  background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.72) 30%,rgba(255,255,255,.72) 70%,rgba(255,255,255,0))}\n#na-v4tv-v1 .screen{--tkh:54px;border-radius:6px 6px 0 0}\n\n/* ===== v4 · 오늘의 경제 — 1줄 롤링 속보 OSD 바 (TV 하단 유리면에 일체화된 초슬림 다크 글래스) ===== */\n#na-v4tv-v1 .econ{position:absolute;left:0;right:0;bottom:0;z-index:4;height:var(--tkh);display:flex;align-items:center;\n  padding:0 16px 0 20px;\n  background:\n    linear-gradient(180deg,rgba(255,255,255,.05) 0%,rgba(255,255,255,0) 36%),\n    linear-gradient(180deg,rgba(8,10,12,.30) 0%,rgba(5,7,9,.58) 46%,rgba(3,5,7,.80) 100%);\n  -webkit-backdrop-filter:blur(22px) saturate(1.28);backdrop-filter:blur(22px) saturate(1.28);\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.05),inset 0 -1px 0 rgba(0,0,0,.55),0 -20px 36px rgba(0,0,0,.28)}\n/* 상단 1px 메탈 헤어라인 (샴페인) */\n#na-v4tv-v1 .econ::before{content:\"\";position:absolute;left:0;right:0;top:0;height:1px;pointer-events:none;\n  background:linear-gradient(90deg,rgba(233,214,171,0) 0%,rgba(233,214,171,.16) 5%,rgba(246,235,212,.56) 26%,rgba(233,214,171,.22) 58%,rgba(233,214,171,.08) 86%,rgba(233,214,171,0) 100%)}\n/* 유리면을 따라 은은하게 흐르는 빛 한 줄 */\n#na-v4tv-v1 .econ::after{content:\"\";position:absolute;left:0;top:0;height:1px;width:20%;pointer-events:none;\n  background:linear-gradient(90deg,rgba(255,246,228,0) 0%,rgba(255,246,228,.88) 50%,rgba(255,246,228,0) 100%);\n  transform:translateX(-30%);opacity:0;animation:na4_econEdge 14.1s linear infinite;will-change:transform,opacity}\n@keyframes na4_econEdge{0%{transform:translateX(-30%);opacity:0}1.5%{opacity:.9}12%{opacity:.65}21%{transform:translateX(520%);opacity:0}100%{transform:translateX(520%);opacity:0}}\n\n/* 좌측 — 오늘의 경제 (슬림 마이크로 라벨 + 얇은 세로 구분선, 은은한 1회 글린트) */\n#na-v4tv-v1 .econ-label{position:relative;flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;margin-right:16px;padding-right:16px;\n  font-size:12.5px;font-weight:800;letter-spacing:.02em;line-height:1;color:#EAD7AC;white-space:nowrap;\n  text-shadow:0 1px 12px rgba(0,0,0,.65)}\n#na-v4tv-v1 .econ-label::before{content:\"\";flex:0 0 auto;width:4px;height:4px;border-radius:50%;background:#EAD7AC;box-shadow:0 0 9px rgba(234,215,172,.9),0 0 0 2.5px rgba(234,215,172,.13)}\n#na-v4tv-v1 .econ-label::after{content:\"\";position:absolute;right:0;top:50%;width:1px;height:16px;margin-top:-8px;\n  background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.34) 50%,rgba(255,255,255,0))}\n#na-v4tv-v1 .econ-glint{position:absolute;inset:0;overflow:hidden;pointer-events:none}\n#na-v4tv-v1 .econ-glint::after{content:\"\";position:absolute;top:0;bottom:0;left:0;width:60%;\n  background:linear-gradient(100deg,rgba(255,247,230,0) 0%,rgba(255,247,230,.16) 30%,rgba(255,250,240,.62) 50%,rgba(255,247,230,.16) 70%,rgba(255,247,230,0) 100%);\n  transform:translateX(-150%);opacity:0;animation:na4_econLabelGlint 14.1s linear infinite;will-change:transform,opacity}\n@keyframes na4_econLabelGlint{0%{transform:translateX(-150%);opacity:0}1.5%{opacity:0}3.5%{opacity:.95}8.5%{transform:translateX(240%);opacity:0}100%{transform:translateX(240%);opacity:0}}\n\n/* 중앙 — 기사 딱 1줄만 롤링 (0.35s in → 4.0s 유지 → 0.35s out) */\n#na-v4tv-v1 .econ-stage{position:relative;flex:1 1 auto;min-width:0;height:100%;overflow:hidden}\n#na-v4tv-v1 .econ-item{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;gap:9px;width:100%;overflow:hidden;\n  color:#fff;text-decoration:none;white-space:nowrap;opacity:0;transform:translate3d(0,58%,0);\n  animation:na4_econRoll 14.1s linear infinite both;will-change:transform,opacity}\n#na-v4tv-v1 .econ-item:nth-of-type(1){animation-delay:0s}\n#na-v4tv-v1 .econ-item:nth-of-type(2){animation-delay:-9.4s}\n#na-v4tv-v1 .econ-item:nth-of-type(3){animation-delay:-4.7s}\n@keyframes na4_econRoll{\n  0%{opacity:0;transform:translate3d(0,58%,0)}\n  2.48%{opacity:1;transform:translate3d(0,0,0)}\n  30.85%{opacity:1;transform:translate3d(0,0,0)}\n  33.33%{opacity:0;transform:translate3d(0,-58%,0)}\n  100%{opacity:0;transform:translate3d(0,-58%,0)}\n}\n#na-v4tv-v1 .econ-cat{flex:0 0 auto;font-size:12px;font-weight:800;line-height:1;letter-spacing:.01em;color:#EAD7AC}\n#na-v4tv-v1 .econ-cat::after{content:\"\";display:inline-block;width:1px;height:11px;margin:0 0 -2px 9px;\n  background:linear-gradient(180deg,rgba(234,215,172,.05),rgba(234,215,172,.5),rgba(234,215,172,.05))}\n#na-v4tv-v1 .econ-txt{flex:1 1 auto;min-width:0;font-size:15.5px;font-weight:700;line-height:1.25;letter-spacing:-.03em;color:#F8F6F0;\n  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 14px rgba(0,0,0,.72)}\n#na-v4tv-v1 .econ-item:hover .econ-txt,#na-v4tv-v1 .econ-item:focus-visible .econ-txt{color:#FFF9EA}\n#na-v4tv-v1 .econ-item:focus-visible{outline:none}\n#na-v4tv-v1 .econ-item:focus-visible .econ-txt{text-decoration:underline;text-decoration-color:rgba(234,215,172,.65);text-underline-offset:4px;text-decoration-thickness:1px}\n/* 4초 유지 중 유리 위로 은은하게 스쳐 가는 빛 스윕 (1회) */\n#na-v4tv-v1 .econ-sheen{position:absolute;left:-6%;top:0;bottom:0;width:34%;pointer-events:none;\n  background:linear-gradient(100deg,rgba(255,241,216,0) 0%,rgba(255,241,216,.11) 34%,rgba(255,247,232,.34) 50%,rgba(255,241,216,.11) 66%,rgba(255,241,216,0) 100%);\n  transform:translateX(-170%) skewX(-14deg);opacity:0;\n  animation:na4_econSheen 14.1s linear infinite both;will-change:transform,opacity}\n#na-v4tv-v1 .econ-item:nth-of-type(1) .econ-sheen{animation-delay:0s}\n#na-v4tv-v1 .econ-item:nth-of-type(2) .econ-sheen{animation-delay:-9.4s}\n#na-v4tv-v1 .econ-item:nth-of-type(3) .econ-sheen{animation-delay:-4.7s}\n@keyframes na4_econSheen{\n  0%{transform:translateX(-170%) skewX(-14deg);opacity:0}\n  3.2%{opacity:0}\n  4.8%{opacity:1}\n  15%{opacity:0;transform:translateX(340%) skewX(-14deg)}\n  100%{opacity:0;transform:translateX(340%) skewX(-14deg)}\n}\n\n/* 우측 — 인디케이터 점 ● ○ ○ + 화살표 */\n#na-v4tv-v1 .econ-dots{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;margin-left:14px}\n#na-v4tv-v1 .econ-dots i{display:block;width:5px;height:5px;border-radius:50%;border:1px solid rgba(255,255,255,.30);background:transparent;\n  animation:na4_econDot 14.1s linear infinite both}\n#na-v4tv-v1 .econ-dots i:nth-child(1){animation-delay:0s}\n#na-v4tv-v1 .econ-dots i:nth-child(2){animation-delay:-9.4s}\n#na-v4tv-v1 .econ-dots i:nth-child(3){animation-delay:-4.7s}\n@keyframes na4_econDot{\n  0%{background:#EAD7AC;border-color:#EAD7AC;box-shadow:0 0 8px rgba(234,215,172,.9),0 0 0 2.5px rgba(234,215,172,.13)}\n  31%{background:#EAD7AC;border-color:#EAD7AC;box-shadow:0 0 8px rgba(234,215,172,.9),0 0 0 2.5px rgba(234,215,172,.13)}\n  33.33%{background:rgba(234,215,172,0);border-color:rgba(255,255,255,.30);box-shadow:0 0 0 2.5px rgba(234,215,172,0)}\n  100%{background:rgba(234,215,172,0);border-color:rgba(255,255,255,.30);box-shadow:0 0 0 2.5px rgba(234,215,172,0)}\n}\n#na-v4tv-v1 .econ-go{flex:0 0 auto;margin-left:8px;font-size:17px;line-height:1;font-weight:600;color:rgba(255,255,255,.46)}\n\n/* 호버(CSS) · 터치/포커스(.is-hold) → 그 자리에서 롤링 일시정지 */\n#na-v4tv-v1 .econ:hover, #na-v4tv-v1 .econ:hover *, #na-v4tv-v1 .econ:hover *::before, #na-v4tv-v1 .econ:hover *::after,\n#na-v4tv-v1 .econ.is-hold, #na-v4tv-v1 .econ.is-hold *, #na-v4tv-v1 .econ.is-hold *::before, #na-v4tv-v1 .econ.is-hold *::after{animation-play-state:paused !important}\n\n/* 자막 바 위 제목 줄 (한 줄 컴팩트) */\n#na-v4tv-v1 .screen-foot{left:18px;right:18px;bottom:calc(var(--tkh) + 8px);align-items:center;gap:12px}\n#na-v4tv-v1 .screen-txt{display:flex;align-items:center;gap:10px}\n#na-v4tv-v1 .foot-tag{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:4px 9px 5px 8px;border-radius:999px;background:rgba(6,8,10,.66);border:1px solid rgba(148,252,19,.5);font-size:11px;font-weight:800;line-height:1.2;color:#94FC13;white-space:nowrap;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n#na-v4tv-v1 .foot-tag i{width:5px;height:5px;border-radius:50%;background:#94FC13;box-shadow:0 0 6px rgba(148,252,19,.9)}\n#na-v4tv-v1 .screen-title{flex:0 1 auto;font-size:18px;line-height:1.3}\n#na-v4tv-v1 .screen-meta{flex:0 0 auto;margin-top:0;font-size:12px;line-height:1.3}\n\n/* 하단 콘솔 베젤 (CBC OFFICIAL + 파란 전원 LED + 5대 SNS 물리 버튼) */\n#na-v4tv-v1 .chinB{position:relative;z-index:2;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:46px;padding:0 16px;border-radius:0 0 11px 11px;\n  background:\n    repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 1px,rgba(0,0,0,.05) 1px 2px,rgba(0,0,0,0) 2px 5px),\n    linear-gradient(180deg,#4d5359 0%,#2c3035 20%,#1a1d20 58%,#0d0f11 100%);\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -1px 0 rgba(255,255,255,.05),0 12px 22px -8px rgba(0,0,0,.75)}\n#na-v4tv-v1 .chin-mid{display:flex;align-items:center;gap:6px;justify-self:center;white-space:nowrap}\n#na-v4tv-v1 .pwr-led{flex:0 0 auto;width:4px;height:4px;border-radius:50%;background:#38BDF8;animation:na4_pwrBreath 3.4s ease-in-out infinite;will-change:opacity}\n#na-v4tv-v1 .chin-brand{font-size:9.5px;font-weight:700;letter-spacing:.24em;color:rgba(255,255,255,.58);line-height:1;white-space:nowrap;text-shadow:0 1px 0 rgba(0,0,0,.7)}\n#na-v4tv-v1 .chin-mark{flex:0 0 auto;display:block;width:auto;height:13px;opacity:.97;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.6))}\n#na-v4tv-v1 .chinB .sns{justify-self:end}\n#na-v4tv-v1 .sbtn{width:32px;height:32px;border:1px solid rgba(255,255,255,.18);\n  background:radial-gradient(130% 130% at 30% 20%,#474d54 0%,#23272c 48%,#101215 100%);\n  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -1px 1px rgba(0,0,0,.7),0 2px 4px rgba(0,0,0,.8),0 0 0 1px rgba(0,0,0,.5)}\n#na-v4tv-v1 .sbtn:hover{color:#94FC13;border-color:rgba(148,252,19,.62);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -1px 1px rgba(0,0,0,.5),0 0 0 3px rgba(148,252,19,.1),0 0 14px rgba(148,252,19,.4)}\n\n\n@media (max-width:640px){\n  #na-v4tv-v1{max-width:100%;padding-top:0}\n  #na-v4tv-v1 .panelB{padding:2px;border-radius:7px 7px 1px 1px}\n  #na-v4tv-v1 .screen{--tkh:34px;border-radius:4px 4px 0 0}\n  #na-v4tv-v1 .econ{padding:0 9px 0 10px}\n  #na-v4tv-v1 .econ-label{font-size:9px;gap:4px;margin-right:8px;padding-right:8px}\n  #na-v4tv-v1 .econ-label::before{width:3px;height:3px;box-shadow:0 0 6px rgba(234,215,172,.85),0 0 0 1.5px rgba(234,215,172,.12)}\n  #na-v4tv-v1 .econ-label::after{height:10px;margin-top:-5px}\n  #na-v4tv-v1 .econ-item{gap:5px}\n  #na-v4tv-v1 .econ-cat{font-size:8.5px}\n  #na-v4tv-v1 .econ-cat::after{height:8px;margin:0 0 -1px 5px}\n  #na-v4tv-v1 .econ-txt{font-size:10.5px;letter-spacing:-.04em}\n  #na-v4tv-v1 .econ-dots{gap:3.5px;margin-left:6px}\n  #na-v4tv-v1 .econ-dots i{width:3.5px;height:3.5px}\n  #na-v4tv-v1 .econ-go{margin-left:4px;font-size:11px}\n  #na-v4tv-v1 .screen-foot{left:8px;right:8px;bottom:calc(var(--tkh) + 5px);gap:6px;align-items:flex-end;justify-content:space-between}\n  #na-v4tv-v1 .screen-txt{display:block;flex:0 1 auto;max-width:37%;min-width:0}\n  #na-v4tv-v1 .foot-tag{display:none}\n  #na-v4tv-v1 .screen-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;overflow:hidden;font-size:10.5px;line-height:1.32;letter-spacing:-.04em}\n  #na-v4tv-v1 .screen-meta{display:none}\n  #na-v4tv-v1 .screen-foot .play{width:34px;height:34px;box-shadow:0 5px 12px rgba(0,0,0,.55),0 0 0 3px rgba(148,252,19,.15),0 0 14px rgba(148,252,19,.22),inset 0 1px 0 rgba(255,255,255,.5)}\n  #na-v4tv-v1 .screen-foot .play svg{width:13px;height:13px;margin-left:2px}\n  #na-v4tv-v1 .chinB{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 10px;border-radius:0 0 8px 8px}\n  #na-v4tv-v1 .chin-side{display:none}\n  #na-v4tv-v1 .chin-mid{gap:4px}\n  #na-v4tv-v1 .pwr-led{width:3.5px;height:3.5px}\n  #na-v4tv-v1 .chin-brand{font-size:8px;letter-spacing:.18em}\n  #na-v4tv-v1 .chin-mark{height:9px}\n  #na-v4tv-v1 .chinB .sns{gap:5px}\n  #na-v4tv-v1 .sbtn{width:28px;height:28px}\n  #na-v4tv-v1 .sbtn-ico svg{width:12px;height:12px}\n}\n\n\n/* v4 — 모션 최소화 환경: 롤링 정지, 첫 기사 고정 */\n@media (prefers-reduced-motion:reduce){\n  #na-v4tv-v1 .econ::after,#na-v4tv-v1 .econ-item,#na-v4tv-v1 .econ-sheen,#na-v4tv-v1 .econ-dots i,#na-v4tv-v1 .econ-glint::after{animation:none !important}\n  #na-v4tv-v1 .econ-item:first-of-type{opacity:1;transform:none}\n  #na-v4tv-v1 .econ-sheen{display:none}\n  #na-v4tv-v1 .econ-dots i:first-of-type{background:#EAD7AC;border-color:#EAD7AC;box-shadow:0 0 8px rgba(234,215,172,.9)}\n}\n\n/* ===== widget 전용 (v4 라이브) ===== */\n#na-v4tv-v1 .screen-img{opacity:0;z-index:0;transition:opacity .3s ease,filter .22s ease,transform .28s ease}\n#na-v4tv-v1 .screen-img.is-on{opacity:1}\n#na-v4tv-v1.is-switching .chan-flash{opacity:.085}\n#na-v4tv-v1.is-switching .screen-title,#na-v4tv-v1.is-switching .screen-meta{opacity:.55}\n#na-v4tv-v1 .screen-title,#na-v4tv-v1 .screen-meta{transition:opacity .3s ease}\n#na-v4tv-v1 .ch-chip.is-on{background:linear-gradient(180deg,rgba(148,252,19,.24) 0%,rgba(148,252,19,.06) 100%);color:#fff;box-shadow:inset 0 0 14px rgba(148,252,19,.20),0 0 12px rgba(148,252,19,.20);text-shadow:0 0 10px rgba(148,252,19,.6)}\n#na-v4tv-v1 .ch-chip.is-on .ch-num{color:#fff}\n#na-v4tv-v1 .ch-chip .ch-short{display:none}\n#na-v4tv-v1 .econ-item{color:#F8F6F0}\n@media (max-width:640px){\n#na-v4tv-v1{max-width:100%;margin:0 auto 0}\n#na-v4tv-v1 .haloB{left:0;right:0}\n#na-v4tv-v1 .osd-brand{overflow:hidden}\n#na-v4tv-v1 .ch-chip{padding:0 4px;gap:2px}\n#na-v4tv-v1 .ch-chip .ch-long{display:none}\n#na-v4tv-v1 .ch-chip .ch-short{display:inline}\n}\n@media (prefers-reduced-motion:reduce){\n#na-v4tv-v1 .screen-img{transition:none}\n#na-v4tv-v1 .screen-title,#na-v4tv-v1 .screen-meta{transition:none}\n}\n\n/* ===== v4.1 (2026-12-25) : 쫀쫀 간격 · 클린 스크린 · 정중앙 ▶ · 인라인 재생 ===== */\n/* na-v45-tvfix: 위쪽 로고 배너가 TV 상단 둥근 모서리를 덮지 않게 래퍼 z-index·overflow + 위 간격 18px */\n#na-v4tv-wrap{position:relative;z-index:5;overflow:hidden}\nbody:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:18px !important;margin-bottom:0 !important}\n#na-v4tv-v1{margin-top:0}\n#na-v4tv-wrap + div:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}\n#na-v4tv-v1 .screen-txt,#na-v4tv-v1 .foot-shade{display:none !important}\n#na-v4tv-v1 .screen-foot{left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:0;z-index:4;pointer-events:none}\n#na-v4tv-v1 .screen-foot .play{width:68px;height:68px;pointer-events:none;background:radial-gradient(120% 120% at 32% 22%,rgba(46,50,56,.46) 0%,rgba(12,14,18,.58) 55%,rgba(4,5,8,.70) 100%);border:1.5px solid rgba(234,215,172,.66);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2);box-shadow:0 18px 44px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.24),0 0 36px rgba(234,215,172,.14);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}\n#na-v4tv-v1 .screen-foot .play svg{width:26px;height:26px;margin-left:4px;fill:#F7F0DE;filter:drop-shadow(0 1px 4px rgba(0,0,0,.55))}\n#na-v4tv-v1 .screen:hover .screen-foot .play{transform:scale(1.08);border-color:rgba(246,238,220,.9);box-shadow:0 20px 48px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.3),0 0 44px rgba(234,215,172,.3)}\n#na-v4tv-v1 .nframe{position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;border:0;background:#000}\n#na-v4tv-v1.is-playing .hit,#na-v4tv-v1.is-playing .screen-foot{display:none}\n#na-v4tv-v1.is-playing .screen-img{opacity:0}\n#na-v4tv-v1 .pclose{display:none;pointer-events:auto;flex:0 0 auto;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;background:rgba(5,7,9,.72);border:1px solid rgba(234,215,172,.55);color:#F4E7C6;box-shadow:0 6px 16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:transform .18s ease,background .18s ease,color .18s ease,border-color .18s ease}\n#na-v4tv-v1 .pclose svg{display:block;width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}\n#na-v4tv-v1 .pclose:hover,#na-v4tv-v1 .pclose:focus-visible{background:rgba(148,252,19,.2);color:#fff;border-color:rgba(148,252,19,.72);transform:scale(1.08)}\n#na-v4tv-v1.is-playing .pclose{display:inline-flex}\n@media (max-width:640px){\nbody:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:14px !important;margin-bottom:0 !important}\n#na-v4tv-v1.is-playing .osd-name{display:none}\n#na-v4tv-v1 .screen-foot .play{width:50px;height:50px}\n#na-v4tv-v1 .screen-foot .play svg{width:19px;height:19px;margin-left:3px}\n#na-v4tv-v1 .pclose{width:24px;height:24px}\n#na-v4tv-v1 .pclose svg{width:10px;height:10px}\n}\n\n\n/* ===== v4.2 (2026-12-25) : 벽걸이 초슬림 — 스탠드(네크·받침대·바닥) 완전 제거 · 하단 밀착 · 과녁 CBC 워터마크 ===== */\n#na-v4tv-v1{margin-bottom:10px}\n#na-v4tv-v1 .panelB{box-shadow:0 46px 84px -30px rgba(0,0,0,.95),0 16px 36px -14px rgba(0,0,0,.75),0 16px 26px -12px rgba(0,0,0,.86),0 6px 12px -6px rgba(0,0,0,.66),0 0 0 1px rgba(0,0,0,.9),0 0 70px rgba(255,210,150,.06)}\n/* 재생 중 ✕ — 상단 우측 CH 칩 클러스터에 쏙 붙임 (가운데 뜨지 않게) */\n#na-v4tv-v1.is-playing .osd{justify-content:flex-start}\n#na-v4tv-v1.is-playing .pclose{margin-left:auto;width:26px;height:26px;box-shadow:0 4px 12px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12)}\n#na-v4tv-v1.is-playing .pclose svg{width:11px;height:11px}\n@media (max-width:640px){#na-v4tv-v1{margin-bottom:8px}#na-v4tv-v1.is-playing .pclose{width:22px;height:22px}#na-v4tv-v1.is-playing .pclose svg{width:9px;height:9px}}\n\n\n\n/* ===== v4.5.2 (2026-12-25) : 3줄 교차 통합 나스닥 보드 · 월 선택 탭 아래(1등 후보 바로 위) · 속도 190~250s (PC 29px/s·모바일 24px/s) (1줄 공연·생일 ← / 2줄 어워즈·초박빙·알짜 → / 3줄 응원 ← · 하단 중복 댓글 전광판 숨김) ===== */\n#awards-container .awards-info .dn-btn a.navercafe{display:none !important}\n#awards-container .awards-info .dn-btn a.naverblog{display:none !important}\n#awards-container>.survey-board.na-re-hidden{display:none !important}\n#month-select>.survey-board,.flex-cell.body>.survey-board{position:relative;z-index:1;width:100%;max-width:860px;margin:0 auto;padding:0}\n#month-select>.survey-board>#survey-board,.flex-cell.body>.survey-board>#survey-board{position:relative;display:block;padding:0 !important;margin:0 !important;border:0 !important;border-top:1px solid rgba(232,198,117,.58) !important;border-bottom:1px solid rgba(232,198,117,.58) !important;border-radius:12px !important;background:linear-gradient(180deg,#0b0d12 0%,#11151e 100%) !important;box-shadow:0 18px 34px -24px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.10),inset 0 -1px 0 rgba(0,0,0,.6) !important;overflow:hidden}\n#survey-board .na-nq{display:flex;align-items:stretch;width:100%;min-width:0;position:relative;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;-webkit-text-size-adjust:100%}\n#survey-board .na-nq-side{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:0 12px 0 14px;border-right:1px solid rgba(232,198,117,.16);background:linear-gradient(90deg,rgba(232,198,117,.09) 0%,rgba(232,198,117,.02) 70%,rgba(232,198,117,0) 100%);white-space:nowrap}\n#survey-board .na-nq-dot{display:block;width:5px;height:5px;border-radius:50%;background:#4da6ff;box-shadow:0 0 8px rgba(77,166,255,.85),0 0 0 2px rgba(77,166,255,.16);animation:na45_livePulse 2.5s ease-in-out infinite;will-change:opacity,box-shadow}\n@keyframes na45_livePulse{0%,100%{background:#4da6ff;opacity:.62;box-shadow:0 0 4px rgba(77,166,255,.55),0 0 0 1px rgba(77,166,255,.10)}50%{background:#1e6bff;opacity:1;box-shadow:0 0 10px rgba(77,166,255,.95),0 0 0 3px rgba(30,107,255,.20)}}\n#survey-board .na-nq-live{font-size:9.5px;font-weight:800;letter-spacing:.16em;line-height:1;color:#CFE0FF;text-shadow:0 0 10px rgba(77,166,255,.55)}\n#survey-board .na-nq-rows{flex:1 1 auto;min-width:0;display:flex;flex-direction:column}\n#survey-board .na-nq-row{position:relative;display:flex;align-items:center;height:34px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0,#000 22px,#000 calc(100% - 40px),rgba(0,0,0,0) 100%);mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0,#000 22px,#000 calc(100% - 40px),rgba(0,0,0,0) 100%)}\n#survey-board .na-nq-row + .na-nq-row{border-top:1px solid rgba(232,198,117,.12)}\n#survey-board .na-nq-track{display:flex;align-items:center;flex:0 0 auto;width:max-content;will-change:transform;animation:na45_scroll 190s linear infinite}\n#survey-board .na-nq-row.na-nq-rev .na-nq-track{animation-name:na45_scrollR}\n#survey-board .na-nq-group{display:flex;align-items:center;flex:0 0 auto}\n@keyframes na45_scroll{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-50%,0,0)}}\n@keyframes na45_scrollR{0%{transform:translate3d(-50%,0,0)}100%{transform:translate3d(0,0,0)}}\n#survey-board .na-nq-row:hover .na-nq-track,#survey-board .na-nq-row:focus-within .na-nq-track,#survey-board .na-nq-row.is-hold .na-nq-track{animation-play-state:paused}\n#survey-board .na-nq-chip{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:26px;margin:0 7px 0 0;padding:0 8px 0 5px;border-radius:999px;border:1px solid rgba(232,198,117,.16);background:linear-gradient(180deg,rgba(255,255,255,.045) 0%,rgba(255,255,255,.015) 100%);color:#E9E4D6;text-decoration:none !important;white-space:nowrap;cursor:pointer;line-height:1;transition:border-color .16s ease,background .16s ease,box-shadow .16s ease,color .16s ease}\n#survey-board .na-nq-chip:before,#survey-board .na-nq-chip:after{content:none !important;display:none !important}\n#survey-board .na-nq-chip:hover,#survey-board .na-nq-chip:focus-visible,#survey-board .na-nq-chip.is-touch{border-color:rgba(232,198,117,.85);background:linear-gradient(180deg,rgba(232,198,117,.18) 0%,rgba(232,198,117,.05) 100%);box-shadow:0 0 0 1px rgba(232,198,117,.22),0 0 18px rgba(232,198,117,.20);color:#FFF7E2;outline:none}\n#survey-board .na-nq-badge{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;height:17px;padding:0 7px;border-radius:999px;font-size:10px;font-weight:800;line-height:1;letter-spacing:.01em;border:1px solid transparent}\n#survey-board .na-nq-chip.nq-birth .na-nq-badge{color:#F9CDD9;background:rgba(244,180,196,.14);border-color:rgba(244,180,196,.46)}\n#survey-board .na-nq-chip.nq-show .na-nq-badge{color:#C2D4FF;background:rgba(165,196,255,.14);border-color:rgba(165,196,255,.44)}\n#survey-board .na-nq-chip.nq-award .na-nq-badge,#survey-board .na-nq-chip.nq-news .na-nq-badge{color:#F2D58A;background:rgba(232,198,117,.13);border-color:rgba(232,198,117,.46)}\n#survey-board .na-nq-chip.nq-close .na-nq-badge,#survey-board .na-nq-chip.nq-deal .na-nq-badge{color:#8AF5CC;background:rgba(94,234,181,.13);border-color:rgba(94,234,181,.46)}\n#survey-board .na-nq-chip.nq-cheer{border-color:rgba(196,181,253,.20);background:linear-gradient(180deg,rgba(196,181,253,.07) 0%,rgba(196,181,253,.02) 100%)}\n#survey-board .na-nq-chip.nq-cheer .na-nq-badge{color:#D9D0FF;background:rgba(196,181,253,.14);border-color:rgba(196,181,253,.46)}\n#survey-board .na-nq-chip.nq-cheer .na-nq-txt{color:#DFDBF2;max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:middle}\n#survey-board .na-nq-chip.nq-cheer .na-nq-go{color:rgba(196,181,253,.60)}\n#survey-board .na-nq-num{font-variant-numeric:tabular-nums;font-feature-settings:'tnum';font-weight:800;letter-spacing:.01em;color:#F7E3A8}\n#survey-board .na-nq-date{flex:0 0 auto;font-variant-numeric:tabular-nums;font-feature-settings:'tnum';font-size:12.5px;font-weight:800;letter-spacing:.01em;color:#F7E3A8}\n#survey-board .na-nq-chip.nq-close .na-nq-num,#survey-board .na-nq-chip.nq-deal .na-nq-num{color:#8AF5CC}\n#survey-board .na-nq-txt{font-size:13px;font-weight:600;line-height:1;letter-spacing:-.02em;color:#EAE5D8}\n#survey-board .na-nq-chip:hover .na-nq-txt,#survey-board .na-nq-chip.is-touch .na-nq-txt,#survey-board .na-nq-chip.nq-cheer:hover .na-nq-txt,#survey-board .na-nq-chip.nq-cheer.is-touch .na-nq-txt{color:#FFF7E2}\n#survey-board .na-nq-go{flex:0 0 auto;margin-left:1px;font-size:13px;line-height:1;font-weight:700;color:rgba(232,198,117,.55);transition:transform .16s ease,color .16s ease}\n#survey-board .na-nq-chip:hover .na-nq-go,#survey-board .na-nq-chip.is-touch .na-nq-go,#survey-board .na-nq-chip.nq-cheer:hover .na-nq-go,#survey-board .na-nq-chip.nq-cheer.is-touch .na-nq-go{color:#F7E3A8;transform:translateX(2px)}\n@media (max-width:640px){\n#month-select>.survey-board,.flex-cell.body>.survey-board{width:100% !important;max-width:100% !important;min-width:0 !important;margin-left:0 !important;margin-right:0 !important;margin-inline:auto !important;box-sizing:border-box !important;overflow:visible !important}\n#month-select>.survey-board>#survey-board,.flex-cell.body>.survey-board>#survey-board{width:100% !important;max-width:100% !important;box-sizing:border-box !important;border-left:1px solid rgba(232,198,117,.58) !important;border-right:1px solid rgba(232,198,117,.58) !important;border-radius:10px !important;box-shadow:0 16px 30px -22px rgba(0,0,0,.95) !important}\n#survey-board .na-nq-side{gap:4px;padding:0 8px 0 9px}\n#survey-board .na-nq-dot{width:4.5px;height:4.5px}\n#survey-board .na-nq-live{font-size:8px;letter-spacing:.12em}\n#survey-board .na-nq-row{height:32px}\n#survey-board .na-nq-chip{gap:4px;height:25px;margin-right:5px;padding:0 7px 0 4px}\n#survey-board .na-nq-badge{height:16px;padding:0 5.5px;font-size:8.5px}\n#survey-board .na-nq-date{font-size:11.5px}\n#survey-board .na-nq-txt{font-size:11.5px}\n#survey-board .na-nq-num{font-size:11.5px}\n#survey-board .na-nq-go{font-size:12px}\n#survey-board .na-nq-chip.nq-cheer .na-nq-txt{max-width:190px}\n}\n@media (prefers-reduced-motion:reduce){\n#survey-board .na-nq-track{animation:none !important}\n#survey-board .na-nq-row{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;-webkit-mask-image:none;mask-image:none}\n#survey-board .na-nq-row::-webkit-scrollbar{display:none}\n#survey-board .na-nq-group[aria-hidden=\"true\"]{display:none}\n#survey-board .na-nq-dot{animation:none}\n}\n\n\n/* ===== v4.7 (2026-12-25) : 상단 가로 2열 24K 샴페인 골드 정면 로고 배너 (PC 1140×152 · 모바일 310×84) ===== */\n@font-face{font-family:'NAB Playfair';font-style:normal;font-weight:400 900;font-display:block;src:url(data:font/woff2;base64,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) format('woff2')}\n@font-face{font-family:'NAB Cormorant';font-style:normal;font-weight:300 700;font-display:block;src:url(data:font/woff2;base64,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) format('woff2')}\n\n\n#nav-header .nab{\n  --nab-t: var(--nab-trophy, url(\"https://cbcnews-widget.github.io/na-widget/official_trophy_v4.png?v=53\"));\n  position:relative; display:block; width:100%; height:152px; box-sizing:border-box;\n  border-radius:14px; overflow:hidden; isolation:isolate;\n  text-align:left; text-decoration:none; color:#f0d48f;\n  background:\n    radial-gradient(58% 150% at 60% 50%, rgba(255,214,140,.055) 0%, rgba(0,0,0,0) 72%),\n    linear-gradient(180deg,#18150f 0%,#0d0c0a 46%,#070706 100%);\n  box-shadow: 0 20px 44px rgba(0,0,0,.62), inset 0 1px 0 rgba(255,242,206,.15), inset 0 -1px 0 rgba(0,0,0,.78);\n  -webkit-tap-highlight-color: transparent;\n  font-family:'NAB Playfair', Georgia, serif;\n}\n\n\n#nav-header .nab,#nav-header .nab *{box-sizing:border-box;}\n\n\n/* ---- single champagne-gold bottom hairline (no frame, no double hairline) ---- */\n\n#nav-header .nab-base{position:absolute; left:22px; right:22px; bottom:0; height:1px; z-index:3; pointer-events:none;\n  background: linear-gradient(90deg, rgba(226,190,116,0) 0%, rgba(226,190,116,.40) 14%, rgba(255,246,220,.95) 50%, rgba(226,190,116,.40) 86%, rgba(226,190,116,0) 100%);\n  box-shadow: 0 0 10px rgba(240,206,130,.30);}\n\n\n/* ---- light veil along the top edge ---- */\n\n#nav-header .nab-edge{position:absolute; left:0; right:0; top:0; height:1px; z-index:2; pointer-events:none;\n  background: linear-gradient(90deg, rgba(255,240,206,0) 0%, rgba(255,240,206,.20) 30%, rgba(255,246,220,.34) 50%, rgba(255,240,206,.20) 70%, rgba(255,240,206,0) 100%);}\n\n\n/* ---- 2-column lockup: trophy LEFT · 2-line wordmark RIGHT ---- */\n\n#nav-header .nab--H .nab-hwrap{position:absolute; inset:0; z-index:1; display:flex; align-items:center; justify-content:center; gap:32px; padding:0 30px;}\n\n\n/* ---- trophy (official v3 front V-wing) ---- */\n\n#nav-header .nab-trophy{position:relative; flex:0 0 auto; aspect-ratio:609/1140; height:118px;}\n\n\n#nav-header .nab-trophy::before{content:\"\"; position:absolute; left:50%; top:50%; width:300px; height:300px; transform:translate(-50%,-50%); z-index:-1; pointer-events:none;\n  background: radial-gradient(closest-side, rgba(255,214,140,.19) 0%, rgba(255,200,112,.07) 40%, rgba(0,0,0,0) 72%);}\n\n\n#nav-header .nab-trophy::after{content:\"\"; position:absolute; left:50%; bottom:-6px; width:230%; height:14px; transform:translateX(-50%); pointer-events:none;\n  background: radial-gradient(50% 50% at 50% 50%, rgba(255,220,160,.36) 0%, rgba(255,200,120,0) 72%); filter:blur(1px); z-index:-1;}\n\n\n#nav-header .nab-trophy-img{display:block; width:100%; height:100%; object-fit:contain; user-select:none; -webkit-user-drag:none;\n  filter: drop-shadow(0 9px 12px rgba(0,0,0,.62)) drop-shadow(0 0 16px rgba(255,196,110,.12));}\n\n\n#nav-header .nab-sheen{position:absolute; inset:0; pointer-events:none; overflow:hidden;\n  -webkit-mask:var(--nab-t) center/100% 100% no-repeat; mask:var(--nab-t) center/100% 100% no-repeat;}\n\n\n#nav-header .nab-sheen i{position:absolute; top:-12%; bottom:-12%; left:0; width:46%;\n  background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,250,236,.10) 28%, rgba(255,252,240,.58) 50%, rgba(255,250,236,.10) 72%, rgba(255,255,255,0) 100%);\n  transform: translateX(-160%) skewX(-18deg); mix-blend-mode:screen;\n  animation: nab-sheen 6.2s cubic-bezier(.45,.05,.25,1) infinite;}\n\n\n@keyframes nab-sheen{0%{transform:translateX(-160%) skewX(-18deg);} 17%{transform:translateX(330%) skewX(-18deg);} 100%{transform:translateX(330%) skewX(-18deg);}}\n\n\n/* star-tip sparkle (3.8s pulse) */\n\n#nav-header .nab-spark{position:absolute; left:58.6%; top:18.0%; width:34px; height:34px; margin:-17px 0 0 -17px; pointer-events:none; mix-blend-mode:screen;\n  animation: nab-spark 3.8s ease-in-out infinite; transform-origin:50% 50%;}\n\n\n#nav-header .nab-spark::before{content:\"\"; position:absolute; inset:0;\n  background: radial-gradient(circle at 50% 50%, rgba(255,253,244,.98) 0%, rgba(255,244,214,.72) 9%, rgba(255,226,166,.28) 24%, rgba(255,214,150,0) 56%);\n  clip-path: polygon(50% 0%, 54% 42%, 100% 50%, 54% 58%, 50% 100%, 46% 58%, 0% 50%, 46% 42%);}\n\n\n#nav-header .nab-spark::after{content:\"\"; position:absolute; left:50%; top:50%; width:150%; height:150%; transform:translate(-50%,-50%);\n  background: radial-gradient(circle, rgba(255,246,222,.55) 0%, rgba(255,226,166,.28) 32%, rgba(255,220,160,0) 68%);}\n\n\n#nav-header .nab-spark.s2{left:66.5%; top:22.5%; width:14px; height:14px; margin:-7px 0 0 -7px; animation-delay:-1.35s;}\n\n\n#nav-header .nab-spark.s3{left:52.5%; top:15.2%; width:10px; height:10px; margin:-5px 0 0 -5px; animation-delay:-2.5s;}\n\n\n@keyframes nab-spark{\n  0%,100%{opacity:.22; transform:scale(.66) rotate(0deg);}\n  10%{opacity:1; transform:scale(1.12) rotate(10deg);}\n  22%{opacity:.55; transform:scale(.86) rotate(16deg);}\n  36%{opacity:.92; transform:scale(1.0) rotate(22deg);}\n  52%{opacity:.3; transform:scale(.72) rotate(28deg);}\n}\n\n\n/* ---- wordmark ---- */\n\n#nav-header .nab--H .nab-copy{display:flex; flex-direction:column; align-items:flex-start; text-align:left; min-width:0;}\n\n\n#nav-header .nab--H .nab-hrow{display:flex; align-items:center; gap:14px; width:100%;}\n\n\n#nav-header .nab--H .nab-eyebrow{\n  flex:0 0 auto; font-family:'NAB Cormorant', Georgia, serif; font-weight:600; font-size:20px; line-height:1;\n  letter-spacing:.52em; margin-right:-.52em; text-transform:uppercase; white-space:nowrap;\n  color:#ecd2a0; text-shadow: 0 1px 0 rgba(0,0,0,.55), 0 0 14px rgba(255,214,140,.12);\n}\n\n\n#nav-header .nab--H .nab-hrule{position:relative; flex:1 1 auto; min-width:24px; height:1px;\n  background: linear-gradient(90deg, rgba(226,190,116,.62) 0%, rgba(226,190,116,.24) 55%, rgba(226,190,116,0) 100%);}\n\n\n#nav-header .nab--H .nab-hrule::after{content:\"\"; position:absolute; left:-2px; top:50%; width:5px; height:5px; margin-top:-2.5px; transform:rotate(45deg);\n  background:#f0d48f; box-shadow:0 0 8px rgba(255,226,160,.6);}\n\n\n#nav-header .nab--H .nab-title{\n  font-family:'NAB Playfair', Georgia, serif; font-weight:700; font-size:64px; line-height:1;\n  letter-spacing:.055em; text-transform:uppercase; white-space:nowrap; margin-top:11px;\n  background: linear-gradient(180deg, #fffdf6 0%, #fcefcf 15%, #f2d794 33%, #c99a4f 50%, #e8c680 61%, #fff6d8 82%, #fffdf2 100%);\n  -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent;\n  filter: drop-shadow(0 2px 1px rgba(0,0,0,.62)) drop-shadow(0 0 22px rgba(255,208,132,.15));\n}\n\n\n/* ================= mobile (≤ 63.9375em — site breakpoint) ================= */\n\n@media screen and (max-width: 63.9375em){\n  \n#nav-header .nab{height:84px; border-radius:10px;}\n\n  \n#nav-header .nab-base{left:14px; right:14px;}\n\n  \n#nav-header .nab--H .nab-hwrap{gap:11px; padding:0 12px;}\n\n  \n#nav-header .nab--H .nab-trophy{height:56px;}\n\n  \n#nav-header .nab-trophy::before{width:170px; height:170px;}\n\n  \n#nav-header .nab-trophy::after{height:8px; bottom:-3px;}\n\n  \n#nav-header .nab--H .nab-hrow{gap:7px;}\n\n  \n#nav-header .nab--H .nab-eyebrow{font-size:8.6px; letter-spacing:.42em; margin-right:-.42em;}\n\n  \n#nav-header .nab--H .nab-hrule{min-width:10px;}\n\n  \n#nav-header .nab--H .nab-hrule::after{width:4px; height:4px; margin-top:-2px; left:-1.5px;}\n\n  \n#nav-header .nab--H .nab-title{font-size:22px; letter-spacing:.045em; margin-top:6px;\n    filter: drop-shadow(0 1px 1px rgba(0,0,0,.62)) drop-shadow(0 0 10px rgba(255,208,132,.15));}\n\n  \n#nav-header .nab-spark{width:20px; height:20px; margin:-10px 0 0 -10px;}\n\n  \n#nav-header .nab-spark.s2{width:9px; height:9px; margin:-4.5px 0 0 -4.5px;}\n\n  \n#nav-header .nab-spark.s3{width:6px; height:6px; margin:-3px 0 0 -3px;}\n\n}\n\n\n@media (prefers-reduced-motion: reduce){\n  \n#nav-header .nab-sheen i,#nav-header .nab-spark{animation:none !important;}\n\n  \n#nav-header .nab-spark{opacity:.85;}\n\n}\n\n\n/* ===== v4.7 header host overrides — 옛 로고/먼지는 CSS 숨김, 기존 DOM 무손실 보존 ===== */\n#nav-header .user-logo a{display:block !important;width:100% !important;max-width:100% !important;height:auto !important;min-height:0 !important;padding:0 !important;margin:0 !important;line-height:0 !important;text-align:left !important;background:none !important;overflow:visible !important;text-decoration:none !important}\n#nav-header .user-logo a::before,#nav-header .user-logo a::after{display:none !important;content:none !important}\n#nav-header .user-logo a > :not(.nab){display:none !important}\n#nav-header .user-logo .nab img.nab-trophy-img{width:100% !important;height:100% !important;max-width:100% !important;max-height:100% !important;min-width:0 !important;display:block !important;margin:0 !important;padding:0 !important;border:0 !important;border-radius:0 !important;background:none !important;object-fit:contain !important;box-shadow:none !important;opacity:1 !important;position:static !important;transform:none !important}\n\n#na-v4tv-v1 .osd-short{display:none}\n@media (max-width:640px){\n#na-v4tv-v1 .osd-full{display:none}\n#na-v4tv-v1 .osd-short{display:inline}\n}\n@media (max-width:340px){\n#na-v4tv-v1 .osd-brand{padding:0 6px 0 5px;gap:3px}\n#na-v4tv-v1 .onair-txt{letter-spacing:.02em}\n}\n@media screen and (max-width:379px){\n#nav-header .nab--H .nab-hwrap{gap:8px;padding:0 9px}\n#nav-header .nab--H .nab-trophy{height:48px}\n#nav-header .nab--H .nab-title{font-size:19px}\n#nav-header .nab--H .nab-eyebrow{font-size:7.6px;letter-spacing:.36em;margin-right:-.36em}\n#nav-header .nab--H .nab-hrow{gap:6px}\n}\n\n/* ============================================================================\n   v4.8 (2026-12-25) — 4번 하단 올인원 + 다크 골드 5알약 바 (라이브 이식 · 시안 _bottom_v4_1225 그대로)\n   #na-bot-v1     : [많이 본 뉴스 | 팬레터 | 생일·스케줄] 1개 통합 탭 박스\n   #na-pillbar-v1 : 다크 골드 5개 1줄 알약 바 (가수·연기·대스타·스포츠·셀럽)\n   팔레트: 24K 샴페인 골드 #E8C675 / #F7E3A8 × 매트 블랙·차콜 다크 글래스 #0c0e13→#090b10\n   ============================================================================ */\n\n/* ---- old bottom sections hidden — #na-bot-v1 이 만들어진 뒤(body.na-bot-on)에만. DOM 무손실 ---- */\nbody.na-bot-on #awards-news_watched, body.na-bot-on #awards-tv_container, body.na-bot-on #awards-reply, body.na-bot-on #awards-day { display: none !important; }\nbody.na-bot-on [data-na-hide=\"1\"] { display: none !important; }\n\n/* ============================ 통합 탭 박스 ============================ */\n#na-bot-v1{\n  --nb-gold:#E8C675; --nb-gold-hi:#F7E3A8; --nb-gold-0:#FFF7E2;\n  --nb-line:rgba(232,198,117,.30); --nb-line-s:rgba(232,198,117,.15);\n  --nb-tx:#E9E4D6; --nb-tx-dim:rgba(233,228,214,.52);\n  position:relative; box-sizing:border-box; width:100%; max-width:860px;\n  margin:0 auto; color:var(--nb-tx);\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;\n  letter-spacing:-.02em; -webkit-text-size-adjust:100%; text-align:left;\n  border-radius:18px; border:1px solid var(--nb-line);\n  background:\n    radial-gradient(120% 90% at 50% -10%, rgba(232,198,117,.10) 0%, rgba(232,198,117,0) 46%),\n    linear-gradient(180deg, #0c0e13 0%, #090b10 100%);\n  box-shadow: 0 30px 60px -36px rgba(0,0,0,.95), inset 0 1px 0 rgba(246,229,183,.10);\n  overflow:hidden;\n}\n#na-bot-v1 *, #na-pillbar-v1 *{ box-sizing:border-box; }\n#na-bot-v1 a, #na-pillbar-v1 a{ text-decoration:none !important; color:inherit; }\n#na-bot-v1 a::before, #na-bot-v1 a::after, #na-pillbar-v1 a::before, #na-pillbar-v1 a::after{ content:none !important; display:none !important; }\n#na-bot-v1::before{\n  content:\"\"; position:absolute; left:12%; right:12%; top:0; height:1px; pointer-events:none;\n  background:linear-gradient(90deg, rgba(232,198,117,0) 0%, rgba(247,227,168,.85) 50%, rgba(232,198,117,0) 100%);\n}\n\n/* header : brand + 3 tabs */\n#na-bot-v1 .nb-head{\n  display:flex; align-items:center; justify-content:space-between; gap:12px;\n  padding:0 22px; border-bottom:1px solid var(--nb-line-s);\n}\n#na-bot-v1 .nb-id{ display:flex; align-items:center; gap:9px; white-space:nowrap; }\n#na-bot-v1 .nb-mark{ width:6px; height:6px; border-radius:50%; background:var(--nb-gold);\n  box-shadow:0 0 10px rgba(232,198,117,.9), 0 0 0 3px rgba(232,198,117,.12); }\n#na-bot-v1 .nb-id b{ font-size:10.5px; font-weight:800; letter-spacing:.30em; color:var(--nb-gold); }\n#na-bot-v1 .nb-id span{ font-size:11.5px; font-weight:500; color:rgba(233,228,214,.42); letter-spacing:.01em; }\n\n#na-bot-v1 .nb-tabs{ display:flex; align-items:center; gap:26px; }\n#na-bot-v1 .nb-tab{\n  appearance:none; -webkit-appearance:none; background:none; border:0; margin:0;\n  padding:17px 2px 15px; position:relative; cursor:pointer; white-space:nowrap;\n  font-family:inherit; font-size:15px; font-weight:700; letter-spacing:-.01em;\n  color:var(--nb-tx-dim); transition:color .18s ease;\n}\n#na-bot-v1 .nb-tab em{\n  font-style:normal; font-size:11px; font-weight:700; margin-left:6px;\n  color:rgba(232,198,117,.55); font-variant-numeric:tabular-nums; letter-spacing:.01em;\n}\n#na-bot-v1 .nb-tab:hover{ color:#FFF7E2; }\n#na-bot-v1 .nb-tab.is-on{ color:var(--nb-gold-hi); text-shadow:0 0 16px rgba(232,198,117,.35); }\n#na-bot-v1 .nb-tab.is-on em{ color:var(--nb-gold); }\n#na-bot-v1 .nb-tab.is-on::after{\n  content:\"\"; position:absolute; left:0; right:0; bottom:-1px; height:2px; border-radius:2px;\n  background:linear-gradient(90deg, rgba(232,198,117,0), #F7E3A8 22%, #E8C675 78%, rgba(232,198,117,0));\n  box-shadow:0 0 12px rgba(232,198,117,.65);\n}\n\n/* panes */\n#na-bot-v1 .nb-pane{ display:none; padding:4px 22px 20px; }\n#na-bot-v1 .nb-pane.is-on{ display:block; }\n#na-bot-v1 .nb-phead{ display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 2px 12px; }\n#na-bot-v1 .nb-ptitle{ display:flex; align-items:baseline; gap:8px; font-size:15px; font-weight:800; color:#F4EFE2; letter-spacing:-.02em; }\n#na-bot-v1 .nb-ptitle b{ font-size:20px; font-weight:800; color:var(--nb-gold-hi); font-variant-numeric:tabular-nums;\n  font-feature-settings:'tnum'; text-shadow:0 0 14px rgba(232,198,117,.30); letter-spacing:0; }\n#na-bot-v1 .nb-ptitle small{ font-size:12px; font-weight:500; color:var(--nb-tx-dim); letter-spacing:0; }\n\n/* ---- pane 1 : 많이 본 뉴스 ---- */\n#na-bot-v1 .nb-news{ list-style:none; margin:0; padding:0; }\n#na-bot-v1 .nb-news li + li{ border-top:1px solid rgba(255,255,255,.055); }\n#na-bot-v1 .nb-news a{ display:flex; align-items:center; gap:14px; padding:10px 4px; border-radius:8px; transition:background .14s ease; }\n#na-bot-v1 .nb-news a:hover{ background:rgba(232,198,117,.055); }\n#na-bot-v1 .nb-no{ flex:0 0 26px; font-size:13px; font-weight:800; letter-spacing:.02em; font-variant-numeric:tabular-nums;\n  font-feature-settings:'tnum'; color:rgba(255,255,255,.27); text-align:center; }\n#na-bot-v1 .nb-news li:nth-child(-n+3) .nb-no{ color:var(--nb-gold-hi); text-shadow:0 0 12px rgba(232,198,117,.35); }\n#na-bot-v1 .nb-news .nb-t{ flex:1 1 auto; min-width:0; font-size:14.5px; font-weight:600; line-height:1.45; color:var(--nb-tx); letter-spacing:-.02em; }\n#na-bot-v1 .nb-news a:hover .nb-t{ color:#FFF7E2; }\n#na-bot-v1 .nb-go{ flex:0 0 auto; font-size:15px; font-weight:700; line-height:1; color:rgba(232,198,117,.42); transition:transform .16s ease,color .16s ease; }\n#na-bot-v1 .nb-news a:hover .nb-go{ color:var(--nb-gold-hi); transform:translateX(2px); }\n\n/* ---- pane 2 : 팬레터 ---- */\n#na-bot-v1 .nb-acts{ display:flex; align-items:center; gap:10px; }\n#na-bot-v1 .nb-btn{ display:inline-flex; align-items:center; gap:5px; height:30px; padding:0 13px; border-radius:999px;\n  border:1px solid rgba(232,198,117,.42); background:linear-gradient(180deg, rgba(232,198,117,.16), rgba(232,198,117,.04));\n  color:var(--nb-gold-hi); font-size:12px; font-weight:700; letter-spacing:-.01em; transition:border-color .16s, background .16s, color .16s; }\n#na-bot-v1 .nb-btn:hover{ border-color:rgba(247,227,168,.9); background:linear-gradient(180deg, rgba(232,198,117,.28), rgba(232,198,117,.08)); color:#FFF7E2; }\n#na-bot-v1 .nb-link{ font-size:12px; font-weight:600; color:rgba(233,228,214,.6); }\n#na-bot-v1 .nb-link:hover{ color:var(--nb-gold-hi); }\n#na-bot-v1 .nb-fans{ display:grid; grid-template-columns:1fr 1fr; gap:10px; }\n#na-bot-v1 .nb-fan{ display:flex; flex-direction:column; border:1px solid rgba(232,198,117,.15); border-radius:12px; padding:12px 14px 11px;\n  background:linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.012)); transition:border-color .16s, background .16s; }\n#na-bot-v1 .nb-fan:hover{ border-color:rgba(232,198,117,.55); background:linear-gradient(180deg, rgba(232,198,117,.08), rgba(232,198,117,.02)); }\n#na-bot-v1 .nb-fan-top{ display:flex; align-items:center; gap:6px; margin-bottom:8px; }\n#na-bot-v1 .nb-chip{ display:inline-flex; align-items:center; height:19px; padding:0 8px; border-radius:999px; font-size:10.5px; font-weight:800;\n  letter-spacing:.01em; border:1px solid rgba(232,198,117,.40); color:var(--nb-gold-hi); background:rgba(232,198,117,.10); }\n#na-bot-v1 .nb-hot{ display:inline-flex; align-items:center; height:19px; padding:0 7px; border-radius:999px; font-size:10px; font-weight:800;\n  letter-spacing:.04em; color:#FFB7C9; border:1px solid rgba(244,180,196,.48); background:rgba(244,180,196,.12); }\n#na-bot-v1 .nb-fan-t{ font-size:13.5px; font-weight:600; line-height:1.45; color:#EFEADB; letter-spacing:-.02em;\n  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }\n#na-bot-v1 .nb-fan-m{ margin-top:9px; display:flex; align-items:center; gap:6px; font-size:11.5px; color:var(--nb-tx-dim); }\n#na-bot-v1 .nb-fan-m b{ color:rgba(233,228,214,.84); font-weight:600; }\n#na-bot-v1 .nb-fan-m i{ font-style:normal; opacity:.42; }\n\n/* ---- pane 3 : 생일·스케줄 (4장 가로 카드) ---- */\n#na-bot-v1 .nb-pager{ display:flex; align-items:center; gap:6px; }\n#na-bot-v1 .nb-pg{ width:28px; height:28px; padding:0; border-radius:50%; border:1px solid rgba(232,198,117,.34);\n  background:rgba(232,198,117,.06); color:var(--nb-gold-hi); font-size:13px; line-height:1; cursor:pointer;\n  display:inline-flex; align-items:center; justify-content:center; transition:border-color .16s, background .16s, opacity .16s; }\n#na-bot-v1 .nb-pg:hover:not([disabled]){ border-color:rgba(247,227,168,.9); background:rgba(232,198,117,.16); }\n#na-bot-v1 .nb-pg[disabled]{ opacity:.25; cursor:default; }\n#na-bot-v1 .nb-pgno{ min-width:38px; text-align:center; font-size:11.5px; font-weight:700; color:rgba(233,228,214,.6); font-variant-numeric:tabular-nums; }\n#na-bot-v1 .nb-pgno b{ color:var(--nb-gold-hi); font-weight:800; }\n#na-bot-v1 .nb-days{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:10px; }\n#na-bot-v1 .nb-day{ position:relative; display:flex; flex-direction:column; min-height:146px; border-radius:14px; padding:12px 13px 11px;\n  border:1px solid rgba(232,198,117,.16); background:linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012));\n  transition:border-color .16s, transform .16s, box-shadow .16s; }\n#na-bot-v1 .nb-day.k-birth{ border-color:rgba(244,180,196,.32);\n  background:radial-gradient(120% 100% at 100% 0%, rgba(244,180,196,.12), rgba(244,180,196,0) 55%), linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)); }\n#na-bot-v1 .nb-day.k-show{ border-color:rgba(165,196,255,.24);\n  background:radial-gradient(120% 100% at 100% 0%, rgba(165,196,255,.10), rgba(165,196,255,0) 55%), linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,.012)); }\n#na-bot-v1 .nb-day:hover{ transform:translateY(-2px); border-color:rgba(232,198,117,.66); box-shadow:0 16px 30px -20px rgba(0,0,0,.9); }\n#na-bot-v1 .nb-day-top{ display:flex; align-items:center; justify-content:space-between; }\n#na-bot-v1 .nb-day-kind{ font-size:10.5px; font-weight:800; letter-spacing:.02em; padding:2px 7px; border-radius:999px; line-height:1.5; }\n#na-bot-v1 .k-birth .nb-day-kind{ color:#F9CDD9; background:rgba(244,180,196,.14); border:1px solid rgba(244,180,196,.46); }\n#na-bot-v1 .k-show .nb-day-kind{ color:#C2D4FF; background:rgba(165,196,255,.14); border:1px solid rgba(165,196,255,.44); }\n#na-bot-v1 .nb-day-dd{ font-size:11px; font-weight:800; letter-spacing:.06em; color:var(--nb-gold-hi); font-variant-numeric:tabular-nums; }\n#na-bot-v1 .nb-day-name{ margin-top:11px; font-size:15.5px; font-weight:800; color:#FFF9EA; letter-spacing:-.02em; line-height:1.25;\n  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n#na-bot-v1 .nb-day-sub{ margin-top:3px; font-size:11.5px; color:rgba(233,228,214,.62); line-height:1.35;\n  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n#na-bot-v1 .nb-day-date{ margin-top:6px; font-size:12px; font-weight:800; color:var(--nb-gold-hi); font-variant-numeric:tabular-nums; letter-spacing:.01em; }\n#na-bot-v1 .nb-day-cta{ margin-top:auto; padding-top:8px; display:flex; align-items:center; justify-content:space-between;\n  font-size:11.5px; font-weight:600; color:rgba(233,228,214,.72); border-top:1px solid rgba(232,198,117,.14); }\n#na-bot-v1 .nb-day-cta i{ font-style:normal; font-size:13px; color:rgba(232,198,117,.5); transition:transform .16s, color .16s; }\n#na-bot-v1 .nb-day:hover .nb-day-cta i{ color:var(--nb-gold-hi); transform:translateX(2px); }\n#na-bot-v1 .nb-dots{ display:flex; justify-content:center; align-items:center; gap:6px; padding-top:13px; }\n#na-bot-v1 .nb-dot{ width:5px; height:5px; border-radius:50%; border:0; padding:0; cursor:pointer; background:rgba(232,198,117,.24); transition:all .16s ease; }\n#na-bot-v1 .nb-dot.is-on{ width:16px; border-radius:3px; background:linear-gradient(90deg,#F7E3A8,#E8C675); box-shadow:0 0 8px rgba(232,198,117,.55); }\n\n/* ============================ 다크 골드 5개 알약 바 ============================ */\n#na-pillbar-v1{\n  --pb-gold:#E8C675; --pb-gold-hi:#F7E3A8;\n  position:relative; width:100%; margin:0 auto; padding:0; box-sizing:border-box;\n  display:flex; align-items:center; justify-content:center; gap:10px;\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em; -webkit-text-size-adjust:100%;\n  text-align:center;\n}\n#na-pillbar-v1 .nb-pw{ position:relative; display:inline-block; }\n#na-pillbar-v1 .nb-pill{\n  appearance:none; -webkit-appearance:none; margin:0; cursor:pointer;\n  display:inline-flex; align-items:center; gap:9px; height:42px; padding:0 18px 0 22px; border-radius:999px;\n  border:1px solid rgba(232,198,117,.42);\n  background:linear-gradient(180deg, rgba(232,198,117,.16) 0%, rgba(232,198,117,.04) 100%), linear-gradient(180deg, #101219 0%, #0b0d12 100%);\n  color:var(--pb-gold-hi); font-family:inherit; font-size:14.5px; font-weight:700; letter-spacing:-.01em; line-height:1;\n  box-shadow: inset 0 1px 0 rgba(246,229,183,.12), 0 10px 22px -14px rgba(0,0,0,.9);\n  transition: border-color .16s ease, box-shadow .16s ease, color .16s ease, background .16s ease;\n}\n#na-pillbar-v1 .nb-pill:hover, #na-pillbar-v1 .nb-pill[aria-expanded=\"true\"]{\n  border-color:rgba(247,227,168,.92); color:#FFF7E2;\n  background:linear-gradient(180deg, rgba(232,198,117,.30) 0%, rgba(232,198,117,.08) 100%), linear-gradient(180deg, #12151d 0%, #0b0d12 100%);\n  box-shadow: inset 0 1px 0 rgba(246,229,183,.22), 0 0 0 1px rgba(232,198,117,.20), 0 0 22px rgba(232,198,117,.24);\n}\n#na-pillbar-v1 .nb-caret{ display:inline-block; width:6px; height:6px; margin-top:-3px; border-right:1.6px solid currentColor; border-bottom:1.6px solid currentColor; transform:rotate(45deg); opacity:.78; transition:transform .16s ease, margin-top .16s ease; }\n#na-pillbar-v1 .nb-pill[aria-expanded=\"true\"] .nb-caret{ transform:rotate(-135deg); margin-top:3px; }\n\n#na-pillbar-v1 .nb-drop{\n  position:absolute; left:50%; bottom:calc(100% + 10px); transform:translateX(-50%) translateY(5px);\n  min-width:264px; padding:11px 11px 9px; border-radius:14px; z-index:30; text-align:left;\n  border:1px solid rgba(232,198,117,.42); background:linear-gradient(180deg, #12151d 0%, #0a0c11 100%);\n  box-shadow:0 26px 60px -20px rgba(0,0,0,.95), inset 0 1px 0 rgba(246,229,183,.10);\n  opacity:0; visibility:hidden; transition:opacity .14s ease, transform .14s ease, visibility .14s ease;\n}\n#na-pillbar-v1 .nb-pw.is-open .nb-drop{ opacity:1; visibility:visible; transform:translateX(-50%) translateY(0); }\n#na-pillbar-v1 .nb-drop-h{ display:flex; align-items:baseline; justify-content:space-between; padding:2px 6px 8px; border-bottom:1px solid rgba(232,198,117,.15); }\n#na-pillbar-v1 .nb-drop-h b{ font-size:11px; font-weight:800; letter-spacing:.16em; color:var(--pb-gold); }\n#na-pillbar-v1 .nb-drop-h em{ font-style:normal; font-size:10.5px; color:rgba(233,228,214,.45); }\n#na-pillbar-v1 .nb-drop-grid{ display:flex; flex-direction:column; padding:5px 0 2px; }\n#na-pillbar-v1 .nb-drop-grid a{ display:flex; align-items:center; justify-content:space-between; gap:12px; padding:8px 7px; border-radius:8px;\n  font-size:13px; font-weight:600; color:var(--nb-tx, #E9E4D6); white-space:nowrap; transition:background .14s ease, color .14s ease; }\n#na-pillbar-v1 .nb-drop-grid a:hover{ background:rgba(232,198,117,.10); color:#FFF7E2; }\n#na-pillbar-v1 .nb-drop-grid a i{ font-style:normal; font-size:12px; color:rgba(232,198,117,.5); }\n#na-pillbar-v1 .nb-drop-f{ display:flex; align-items:center; justify-content:space-between; gap:8px; padding:8px 6px 1px; border-top:1px solid rgba(232,198,117,.15); }\n#na-pillbar-v1 .nb-drop-f a{ font-size:11px; font-weight:600; color:rgba(233,228,214,.55); }\n#na-pillbar-v1 .nb-drop-f a:hover{ color:var(--pb-gold-hi); }\n\n/* ============================ 모바일 (≤640px) ============================ */\n@media (max-width:640px){\n  #na-bot-v1{ border-radius:14px; }\n  #na-bot-v1 .nb-head{ padding:0 6px; gap:0; }\n  #na-bot-v1 .nb-id{ display:none; }\n  #na-bot-v1 .nb-tabs{ width:100%; gap:0; justify-content:space-between; }\n  #na-bot-v1 .nb-tab{ flex:1 1 0; padding:13px 0 12px; font-size:13px; text-align:center; }\n  #na-bot-v1 .nb-tab em{ display:none; }\n  #na-bot-v1 .nb-pane{ padding:2px 12px 14px; }\n  #na-bot-v1 .nb-phead{ padding:10px 1px 9px; }\n  #na-bot-v1 .nb-ptitle{ font-size:13px; gap:6px; }\n  #na-bot-v1 .nb-ptitle b{ font-size:17px; }\n  #na-bot-v1 .nb-ptitle small{ font-size:11px; }\n  #na-bot-v1 .nb-news a{ gap:9px; padding:8px 1px; }\n  #na-bot-v1 .nb-no{ flex:0 0 20px; font-size:11.5px; }\n  #na-bot-v1 .nb-news .nb-t{ font-size:13px; line-height:1.42; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }\n  #na-bot-v1 .nb-go{ font-size:13px; }\n  #na-bot-v1 .nb-btn{ height:27px; padding:0 10px; font-size:11px; }\n  #na-bot-v1 .nb-link{ font-size:11px; }\n  #na-bot-v1 .nb-acts{ gap:8px; }\n  #na-bot-v1 .nb-fans{ grid-template-columns:1fr; gap:8px; }\n  #na-bot-v1 .nb-fan{ padding:10px 12px 10px; }\n  #na-bot-v1 .nb-fan-t{ font-size:12.5px; }\n  #na-bot-v1 .nb-days{ grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }\n  #na-bot-v1 .nb-day{ min-height:128px; padding:10px 11px 9px; border-radius:12px; }\n  #na-bot-v1 .nb-day-name{ font-size:14px; margin-top:9px; }\n  #na-bot-v1 .nb-day-sub{ font-size:10.5px; }\n  #na-bot-v1 .nb-day-date{ font-size:11px; }\n  #na-bot-v1 .nb-day-cta{ font-size:10.5px; }\n  #na-bot-v1 .nb-pg{ width:26px; height:26px; }\n\n  #na-pillbar-v1{ gap:5px; padding:0 2px; }\n  #na-pillbar-v1 .nb-pill{ height:36px; padding:0 9px 0 11px; font-size:12.5px; gap:5px; }\n  #na-pillbar-v1 .nb-caret{ width:5px; height:5px; margin-top:-2px; border-width:0 1.4px 1.4px 0; }\n  #na-pillbar-v1 .nb-pill[aria-expanded=\"true\"] .nb-caret{ margin-top:2px; }\n  #na-pillbar-v1 .nb-drop{ min-width:236px; }\n}\n\n\n/* ============================================================================\n   v4.9 (2026-12-25) — ① 로고 갈색 박스 완전 삭제 · ② unfilled 빈 광고 접기 · ③ LIVE 카운트다운 계기판\n   · ④ 보드 황금 속도/터치 재개 · ⑤ 5번 시상대(아래 #p5-root 블록)\n   ============================================================================ */\n\n/* ---- ① 상단 로고 — 배경판·그라디언트·둥근 박스·테두리·하단선·그림자 전부 제거 (검은 풀와이드 위 한 줄) ---- */\n#nav-header .nab{background:transparent !important;background-image:none !important;border:none !important;border-radius:0 !important;box-shadow:none !important;overflow:visible !important}\n#nav-header .nab .nab-base,#nav-header .nab .nab-edge{display:none !important}\n#nav-header .nab .nab-trophy::after{display:none !important}\n@media screen and (max-width:63.9375em){\n  #nav-header .nab--H .nab-hwrap{justify-content:flex-start;gap:9px;padding:0 2px}\n}\n@media screen and (max-width:379px){\n  #nav-header .nab--H .nab-hwrap{gap:8px;padding:0 2px}\n}\n/* TV 위 간격 16 / 12 */\nbody:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:16px !important}\n@media (max-width:640px){\n  body:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:12px !important}\n}\n\n/* ---- ② unfilled 빈 광고 슬롯만 구글 공식 안전 접기 — filled / 로딩 중 슬롯은 1px 무침범 ---- */\nbody.na-bot-on ins.adsbygoogle[data-ad-status^=\"unfill\"]{display:none !important}\nbody.na-bot-on div.google-auto-placed:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}\nbody.na-bot-on #rank-list > .list-item:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}\nbody.na-bot-on #month-select > center:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}\n\n/* ---- ③ LIVE 카운트다운 디지털 세그먼트 4칸 계기판 + 24K 골드 총 투표수 + ● 집계 중 ---- */\nbody.na49-on #month-select .awards-info > .info-item.counter[data-na49-src=\"1\"]{display:none !important}\n#na-v49-cd{\n  flex:1 1 100%; box-sizing:border-box; display:flex; align-items:center; justify-content:space-between; gap:12px;\n  width:100%; max-width:860px; margin:0 auto; padding:11px 16px 12px; border-radius:16px;\n  background:\n    radial-gradient(120% 150% at 8% -10%, rgba(232,198,117,.13) 0%, rgba(232,198,117,0) 55%),\n    linear-gradient(180deg, #151821 0%, #080a0f 100%);\n  border:1px solid rgba(232,198,117,.34);\n  box-shadow:0 20px 40px -26px rgba(0,0,0,.95), inset 0 1px 0 rgba(246,229,183,.14), inset 0 -1px 0 rgba(0,0,0,.6);\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em;\n}\n#na-v49-cd *{box-sizing:border-box}\n#na-v49-cd .na49-cd-l{display:flex; align-items:center; gap:12px; min-width:0}\n#na-v49-cd .na49-lab{display:inline-flex; align-items:center; gap:5px; font-size:11px; font-weight:800; letter-spacing:.04em; color:#E8C675; white-space:nowrap}\n#na-v49-cd .na49-lab i{display:inline-block; width:5px; height:5px; border-radius:50%; background:#F7E3A8; box-shadow:0 0 8px rgba(247,227,168,.9), 0 0 0 2.5px rgba(247,227,168,.13)}\n#na-v49-cd .na49-segs{display:flex; align-items:flex-start; gap:4px}\n#na-v49-cd .na49-seg{display:flex; flex-direction:column; align-items:center; gap:3px}\n#na-v49-cd .na49-num{display:flex; align-items:center; justify-content:center; width:46px; height:40px; padding:0 2px 1px; border-radius:9px;\n  background:linear-gradient(180deg,#07090d 0%,#1b2030 48%,#090b10 100%);\n  border:1px solid rgba(232,198,117,.38);\n  box-shadow:inset 0 1px 0 rgba(255,240,200,.16), inset 0 -3px 6px rgba(0,0,0,.72), 0 6px 12px -8px rgba(0,0,0,.9);\n  font-family:'NAB Playfair', Georgia, 'Noto Sans KR', serif; font-weight:700; font-size:26px; line-height:1; letter-spacing:.01em;\n  color:#FFF1C9; font-variant-numeric:tabular-nums lining-nums; text-shadow:0 0 14px rgba(232,198,117,.45);\n  transition:color .2s ease, border-color .2s ease, text-shadow .2s ease;}\n#na-v49-cd .na49-unit{font-style:normal; font-size:9.5px; font-weight:700; letter-spacing:.06em; color:rgba(232,198,117,.72)}\n#na-v49-cd .na49-col{display:flex; align-items:center; height:40px; font-style:normal; font-size:15px; font-weight:700; color:rgba(232,198,117,.46); margin:0 1px}\n#na-v49-cd .na49-cd-r{display:flex; flex-direction:column; align-items:flex-end; gap:2px; flex:0 0 auto}\n#na-v49-cd .na49-vlab{display:inline-flex; align-items:center; gap:5px; font-size:10px; font-weight:800; letter-spacing:.08em; color:#8FB8FF; white-space:nowrap}\n#na-v49-cd .na49-vdot{display:inline-block; width:6px; height:6px; border-radius:50%; background:#4da6ff; box-shadow:0 0 8px rgba(77,166,255,.9), 0 0 0 2.5px rgba(77,166,255,.16); animation:na49_vblink 1.8s ease-in-out infinite}\n@keyframes na49_vblink{0%,100%{opacity:.55; box-shadow:0 0 4px rgba(77,166,255,.6), 0 0 0 1.5px rgba(77,166,255,.1)}50%{opacity:1; box-shadow:0 0 10px rgba(77,166,255,.95), 0 0 0 3px rgba(46,107,255,.2)}}\n#na-v49-cd .na49-vrow{display:inline-flex; align-items:baseline; gap:4px; white-space:nowrap}\n#na-v49-cd .na49-vnum{font-family:'NAB Playfair', Georgia, 'Noto Sans KR', serif; font-weight:700; font-size:30px; line-height:1; letter-spacing:.005em;\n  font-variant-numeric:tabular-nums lining-nums;\n  background:linear-gradient(180deg,#FFFDF6 0%,#FCEFCF 18%,#F2D794 36%,#C99A4F 52%,#E8C680 64%,#FFF6D8 84%,#FFFDF2 100%);\n  -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent;\n  filter:drop-shadow(0 2px 1px rgba(0,0,0,.62)) drop-shadow(0 0 16px rgba(255,208,132,.2));}\n#na-v49-cd .na49-vunit{font-style:normal; font-size:12px; font-weight:700; color:rgba(244,241,234,.62)}\n#na-v49-cd.is-urgent{border-color:rgba(255,142,66,.6); animation:na49_urg 1.7s ease-in-out infinite}\n#na-v49-cd.is-urgent .na49-num{color:#FFD9B4; border-color:rgba(255,142,66,.62); text-shadow:0 0 14px rgba(255,120,50,.62)}\n@keyframes na49_urg{0%,100%{box-shadow:0 20px 40px -26px rgba(0,0,0,.95), inset 0 1px 0 rgba(246,229,183,.14), 0 0 0 1px rgba(255,120,50,.12)}50%{box-shadow:0 20px 40px -26px rgba(0,0,0,.95), inset 0 1px 0 rgba(246,229,183,.14), 0 0 0 1px rgba(255,120,50,.55), 0 0 26px rgba(255,110,40,.32)}}\n@media (max-width:640px){\n  #na-v49-cd{padding:9px 11px 10px; gap:8px; border-radius:13px}\n  #na-v49-cd .na49-cd-l{gap:7px}\n  #na-v49-cd .na49-lab{font-size:9px; gap:4px}\n  #na-v49-cd .na49-lab i{width:4px; height:4px}\n  #na-v49-cd .na49-segs{gap:3px}\n  #na-v49-cd .na49-num{width:34px; height:33px; border-radius:7px; font-size:20px}\n  #na-v49-cd .na49-unit{font-size:8.5px}\n  #na-v49-cd .na49-col{height:33px; font-size:12px; margin:0}\n  #na-v49-cd .na49-vlab{font-size:9px}\n  #na-v49-cd .na49-vdot{width:5px; height:5px}\n  #na-v49-cd .na49-vnum{font-size:24px}\n  #na-v49-cd .na49-vunit{font-size:10.5px}\n}\n@media (max-width:359px){\n  #na-v49-cd .na49-lab{display:none}\n  #na-v49-cd .na49-num{width:30px; height:30px; font-size:18px}\n  #na-v49-cd .na49-col{height:30px}\n}\n@media (prefers-reduced-motion:reduce){\n  #na-v49-cd,#na-v49-cd .na49-vdot{animation:none !important}\n}\n\n/* ---- ④ 보드 — 모바일 터치 스침 후 :hover 고정 정지 방지 (누르고 있을 때만 잠깐 pause · 떼면 재개) ---- */\n@media (hover:none){\n  #survey-board .na-nq-row:not(.is-hold):hover .na-nq-track,\n  #survey-board .na-nq-row:not(.is-hold):focus-within .na-nq-track{animation-play-state:running !important}\n}\n\n\n/* ================= 5번 시안 · 유성 빛 링 시상대 (mock only) ================= */\n#p5-root{\n  --p5-acc:#E8C675; --p5-acc-hi:#FFF4D2; --p5-acc-lo:#B08A43; --p5-rgb:232,198,117;\n  --p5-ink:#F4F1EA; --p5-dim:rgba(244,241,234,.55); --p5-line:rgba(232,198,117,.22);\n  display:block; width:100%; max-width:100%; margin:0; padding:0;\n  font-family:\"Apple SD Gothic Neo\",\"Noto Sans KR\",\"Malgun Gothic\",sans-serif;\n  font-size:16px; line-height:1.4; font-weight:400; color:var(--p5-ink);\n  letter-spacing:-.02em; text-align:left; -webkit-text-size-adjust:100%;\n}\n#p5-root *,#p5-root *::before,#p5-root *::after{box-sizing:border-box;}\n#p5-root a,#p5-root a:link,#p5-root a:visited{color:inherit; text-decoration:none;}\n#p5-root button{font-family:inherit; cursor:pointer; -webkit-tap-highlight-color:transparent; margin:0;}\n#p5-root h3,#p5-root p{margin:0; padding:0;}\n#p5-root img{max-width:none; border:0; display:block;}\n#p5-root .p5-grid[hidden]{display:none !important;}\n#p5-root .p5-p1{--p5-acc:#E8C675; --p5-acc-hi:#FFF4D2; --p5-acc-lo:#B08A43; --p5-rgb:232,198,117;}\n#p5-root .p5-p2{--p5-acc:#D3DCEB; --p5-acc-hi:#FFFFFF; --p5-acc-lo:#8E9BAE; --p5-rgb:210,222,238;}\n#p5-root .p5-p3{--p5-acc:#E3A281; --p5-acc-hi:#FFE1CE; --p5-acc-lo:#9A6048; --p5-rgb:222,160,127;}\n\n@keyframes p5spin{to{transform:rotate(360deg);}}\n@keyframes p5sheen{0%,56%{left:-72%; opacity:0;} 64%{opacity:1;} 86%,100%{left:132%; opacity:0;}}\n@keyframes p5pulse{0%,100%{opacity:.45;} 50%{opacity:1;}}\n@keyframes p5bob{0%,100%{transform:translateY(0);} 50%{transform:translateY(3px);}}\n@keyframes p5sweep{0%,52%{left:-42%;} 100%{left:122%;}}\n@keyframes p5hot{0%,100%{box-shadow:0 0 12px rgba(255,120,40,.16);} 50%{box-shadow:0 0 24px rgba(255,120,40,.46);}}\n@keyframes p5halo{0%,100%{opacity:.78;} 50%{opacity:1;}}\n@keyframes p5barsheen{0%{background-position:190% 0;} 55%,100%{background-position:-90% 0;}}\n\n/* ---------- stage head ---------- */\n#p5-root .p5-stage{position:relative; padding:0 0 2px;}\n#p5-root .p5-head{display:flex; align-items:center; gap:10px; padding:0 2px 13px;}\n#p5-root .p5-kicker{display:inline-flex; align-items:center; gap:6px; height:26px; padding:0 11px; border-radius:999px;\n  border:1px solid rgba(232,198,117,.42); background:rgba(232,198,117,.08);\n  font-size:10px; font-weight:800; letter-spacing:.2em; color:#F5DFA8; white-space:nowrap;}\n#p5-root .p5-kicker i{width:6px; height:6px; border-radius:50%; background:#F7E3A8;\n  box-shadow:0 0 0 3px rgba(247,227,168,.18), 0 0 10px rgba(247,227,168,.9); animation:p5pulse 2s ease-in-out infinite;}\n#p5-root .p5-ht{font-size:15px; font-weight:700; color:#EDE7DA; letter-spacing:-.02em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n#p5-root .p5-ht b{font-weight:800; color:#F4DFA6;}\n#p5-root .p5-hr{margin-left:auto; font-size:11.5px; color:var(--p5-dim); white-space:nowrap;}\n\n/* ---------- podium ---------- */\n#p5-root .p5-podium{display:flex; align-items:flex-end; gap:14px;}\n#p5-root .p5-pod{position:relative; flex:1 1 0; min-width:0; text-align:center; border-radius:22px;\n  padding:36px 15px 16px;\n  background:\n    radial-gradient(120% 62% at 50% -12%, rgba(var(--p5-rgb),.22), rgba(var(--p5-rgb),0) 64%),\n    linear-gradient(180deg, rgba(22,25,33,.94) 0%, rgba(8,10,14,.97) 100%);\n  border:1px solid rgba(var(--p5-rgb),.40);\n  box-shadow:0 34px 60px -32px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,255,255,.07), inset 0 0 44px -26px rgba(var(--p5-rgb),.40);\n}\n#p5-root .p5-pod.p5-p1{flex:1.30 1 0; padding:42px 20px 20px; border-color:rgba(232,198,117,.62);\n  background:\n    radial-gradient(120% 62% at 50% -12%, rgba(232,198,117,.30), rgba(232,198,117,0) 64%),\n    linear-gradient(180deg, rgba(24,27,35,.96) 0%, rgba(8,10,14,.98) 100%);\n  box-shadow:0 44px 74px -30px rgba(0,0,0,.95), 0 0 70px -30px rgba(232,198,117,.5), inset 0 1px 0 rgba(255,255,255,.1), inset 0 0 60px -30px rgba(232,198,117,.5);\n}\n#p5-root .p5-plaque{position:absolute; top:-15px; left:50%; transform:translateX(-50%);\n  display:inline-flex; align-items:center; justify-content:center; gap:6px; height:30px; padding:0 16px; border-radius:999px; white-space:nowrap;\n  font-size:12.5px; font-weight:800; letter-spacing:.1em; color:#F8E7BC;\n  background:linear-gradient(180deg,#232733,#090b10);\n  border:1px solid rgba(var(--p5-rgb),.75);\n  box-shadow:0 10px 22px -10px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,255,255,.1), 0 0 18px -6px rgba(var(--p5-rgb),.7);\n  text-shadow:0 0 14px rgba(var(--p5-rgb),.6);\n  color:var(--p5-acc-hi);\n}\n#p5-root .p5-plaque i{font-style:normal; font-size:8px; opacity:.75; transform:translateY(-1px);}\n\n/* photo + orbit ring */\n#p5-root .p5-photo{position:relative; width:204px; height:204px; margin:16px auto 13px;}\n#p5-root .p5-p2 .p5-photo,#p5-root .p5-p3 .p5-photo{width:146px; height:146px; margin:12px auto 11px;}\n#p5-root .p5-halo{position:absolute; inset:-44px; border-radius:50%; pointer-events:none;\n  background:radial-gradient(closest-side, rgba(var(--p5-rgb),.26), rgba(var(--p5-rgb),.09) 50%, rgba(var(--p5-rgb),0) 74%);\n  animation:p5halo 4.6s ease-in-out infinite;}\n#p5-root .p5-face{position:absolute; inset:13px; border-radius:50%; overflow:hidden; background:#0b0d12;\n  box-shadow:0 0 0 1.5px rgba(var(--p5-rgb),.92), 0 0 0 6px rgba(var(--p5-rgb),.10), 0 22px 40px -16px rgba(0,0,0,.95), 0 0 36px -8px rgba(var(--p5-rgb),.55);}\n#p5-root .p5-p2 .p5-face,#p5-root .p5-p3 .p5-face{inset:11px;}\n#p5-root .p5-face img{width:100%; height:100%; object-fit:cover; object-position:50% 16%; filter:saturate(1.05) contrast(1.03);}\n#p5-root .p5-face::after{content:\"\"; position:absolute; top:-30%; bottom:-30%; left:-72%; width:44%; pointer-events:none;\n  background:linear-gradient(100deg, rgba(255,255,255,0), rgba(255,255,255,.36) 50%, rgba(255,255,255,0));\n  transform:skewX(-18deg); animation:p5sheen 5.8s ease-in-out infinite;}\n\n#p5-root .p5-orb{position:absolute; border-radius:50%; pointer-events:none;}\n#p5-root .p5-o1{inset:-1px;\n  -webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 3.6px), #000 calc(100% - 3.1px));\n  mask:radial-gradient(farthest-side, transparent calc(100% - 3.6px), #000 calc(100% - 3.1px));}\n#p5-root .p5-p1 .p5-o1{\n  background:conic-gradient(from 0deg, rgba(232,198,117,0) 0deg, rgba(232,198,117,0) 186deg, rgba(232,198,117,.30) 244deg, rgba(232,198,117,.82) 302deg, #FFF9E8 331deg, rgba(232,198,117,0) 339deg, rgba(232,198,117,0) 360deg);\n  animation:p5spin 7s linear infinite; filter:drop-shadow(0 0 5px rgba(232,198,117,.85));}\n#p5-root .p5-p2 .p5-o1{\n  background:conic-gradient(from 210deg, #8C99AC 0deg, #F8FBFF 42deg, #B5C1D2 84deg, #EDF2F9 140deg, #8C99AC 190deg, #DCE5F0 252deg, #99A7BA 310deg, #8C99AC 360deg);}\n#p5-root .p5-p3 .p5-o1{\n  background:conic-gradient(from 210deg, #9A6048 0deg, #FFD9C4 42deg, #C48668 84deg, #F7CDB8 140deg, #9A6048 190deg, #E9AF93 252deg, #A96B51 310deg, #9A6048 360deg);}\n#p5-root .p5-o2{inset:-13px; opacity:.7;\n  background:repeating-conic-gradient(rgba(var(--p5-rgb),.6) 0deg 1.3deg, rgba(var(--p5-rgb),0) 1.3deg 7.5deg);\n  -webkit-mask:radial-gradient(farthest-side, transparent calc(100% - 2.2px), #000 calc(100% - 1.7px));\n  mask:radial-gradient(farthest-side, transparent calc(100% - 2.2px), #000 calc(100% - 1.7px));}\n#p5-root .p5-p1 .p5-o2{animation:p5spin 60s linear infinite;}\n#p5-root .p5-o3{inset:-13px;}\n#p5-root .p5-p1 .p5-o3{animation:p5spin 11s linear infinite reverse;}\n#p5-root .p5-o3 i{position:absolute; border-radius:50%; background:#FFF9E8;\n  box-shadow:0 0 8px 2px rgba(var(--p5-rgb),.95), 0 0 20px 6px rgba(var(--p5-rgb),.35);}\n#p5-root .p5-o3 i:nth-child(1){top:-3px; left:50%; width:6px; height:6px; margin-left:-3px;}\n#p5-root .p5-o3 i:nth-child(2){right:8%; bottom:15%; width:4px; height:4px;}\n#p5-root .p5-o3 i:nth-child(3){left:1%; top:35%; width:3px; height:3px; opacity:.8;}\n\n/* name / votes */\n#p5-root .p5-name{margin:12px 0 0; padding:0; font-size:33px; font-weight:900; line-height:1.06; letter-spacing:-.045em;\n  background:linear-gradient(180deg,#FFFFFF 6%, var(--p5-acc-hi) 48%, var(--p5-acc) 88%);\n  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:var(--p5-acc-hi);}\n#p5-root .p5-p2 .p5-name,#p5-root .p5-p3 .p5-name{font-size:23px; margin-top:10px;}\n#p5-root .p5-en{margin:6px 0 0; font-size:10px; font-weight:600; letter-spacing:.2em; text-transform:uppercase; color:rgba(var(--p5-rgb),.62); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n#p5-root .p5-votes{display:flex; align-items:baseline; justify-content:center; gap:5px; margin-top:11px; line-height:1;}\n#p5-root .p5-hrt{font-style:normal; font-size:17px; color:var(--p5-acc); transform:translateY(-3px); filter:drop-shadow(0 0 8px rgba(var(--p5-rgb),.55));}\n#p5-root .p5-vnum{font-family:\"NAB Playfair\", Georgia, \"Noto Sans KR\", serif; font-weight:700; font-size:44px; letter-spacing:.005em; line-height:1;\n  font-variant-numeric:tabular-nums lining-nums;\n  background:linear-gradient(180deg,#FFFFFF 0%, var(--p5-acc-hi) 44%, var(--p5-acc) 100%);\n  -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:var(--p5-acc-hi);}\n#p5-root .p5-p2 .p5-vnum,#p5-root .p5-p3 .p5-vnum{font-size:30px;}\n#p5-root .p5-p2 .p5-hrt,#p5-root .p5-p3 .p5-hrt{font-size:14px;}\n#p5-root .p5-vunit{font-size:14px; font-weight:700; color:rgba(244,241,234,.72); margin-left:2px;}\n#p5-root .p5-p2 .p5-vunit,#p5-root .p5-p3 .p5-vunit{font-size:12px;}\n#p5-root .p5-sub{display:flex; justify-content:center; align-items:center; gap:6px; margin-top:8px; font-size:12px; color:var(--p5-dim); font-weight:500; white-space:nowrap;}\n#p5-root .p5-sub b{color:rgba(244,241,234,.84); font-weight:600;}\n#p5-root .p5-pct{display:inline-block; padding:2px 8px 1px; border-radius:999px; border:1px solid rgba(var(--p5-rgb),.36); color:var(--p5-acc-hi); font-weight:700; font-size:11.5px; font-variant-numeric:tabular-nums;}\n#p5-root .p5-p2 .p5-sub,#p5-root .p5-p3 .p5-sub{font-size:11px;}\n\n/* gap badge */\n#p5-root .p5-gap{display:inline-flex; align-items:center; gap:4px; margin-top:11px; padding:4px 12px 3px; border-radius:999px;\n  font-size:11.5px; font-weight:600; color:rgba(244,241,234,.82); border:1px solid rgba(var(--p5-rgb),.30);\n  background:rgba(var(--p5-rgb),.07); white-space:nowrap; letter-spacing:-.01em;}\n#p5-root .p5-gap b{color:var(--p5-acc-hi); font-weight:800; font-variant-numeric:tabular-nums;}\n#p5-root .p5-gap.p5-hot{border-color:rgba(255,148,72,.68); background:rgba(255,120,40,.12); animation:p5hot 1.8s ease-in-out infinite;}\n#p5-root .p5-gap.p5-hot b{color:#FFD9A8;}\n#p5-root .p5-hot-tag{font-style:normal; font-weight:800; font-size:10px; letter-spacing:0; padding:2px 6px 1px; border-radius:999px; margin-left:2px;\n  background:linear-gradient(180deg,#FFB25C,#FF7A2F); color:#1b0d02;}\n\n#p5-root .p5-bar{height:3px; width:100%; border-radius:2px; margin:13px auto 0; background:rgba(var(--p5-rgb),.14); overflow:hidden;}\n#p5-root .p5-bar i{display:block; height:100%; border-radius:2px;\n  background:linear-gradient(90deg, var(--p5-acc-lo), var(--p5-acc) 55%, var(--p5-acc-hi)); box-shadow:0 0 10px rgba(var(--p5-rgb),.6);}\n#p5-root .p5-p2 .p5-bar,#p5-root .p5-p3 .p5-bar{margin-top:11px;}\n\n/* chips */\n#p5-root .p5-chips{display:flex; flex-wrap:wrap; justify-content:center; gap:5px; margin-top:12px;}\n#p5-root .p5-chip{display:inline-flex; align-items:center; gap:4px; padding:4px 8px 3px; border-radius:7px; white-space:nowrap;\n  border:1px solid rgba(232,198,117,.24); background:rgba(255,255,255,.025);\n  font-size:11px; font-weight:600; color:rgba(244,241,234,.86); letter-spacing:-.02em; line-height:1.25;}\n#p5-root .p5-chip::before{content:\"\"; width:5px; height:5px; border-radius:50%; background:currentColor; opacity:.9; flex:0 0 auto;}\n#p5-root .p5-chip.p5-c-article{color:#EAD9AB;}\n#p5-root .p5-chip.p5-c-stage{color:#B4C6EE;}\n#p5-root .p5-chip.p5-c-bday{color:#F0B4C4;}\n#p5-root .p5-chip.p5-c-letter{color:#A6E3C4;}\n#p5-root .p5-chip.p5-off{opacity:.35;}\n#p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{flex-wrap:nowrap;}\n#p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{font-size:10.5px; padding:4px 6px 3px;}\n#p5-root .p5-p2 .p5-chip::before,#p5-root .p5-p3 .p5-chip::before{display:none;}\n#p5-root .p5-chip:hover{border-color:rgba(232,198,117,.6); background:rgba(232,198,117,.08);}\n\n/* CTA */\n#p5-root .p5-cta{margin-top:12px; width:100%; height:46px; border-radius:13px; border:1px solid rgba(255,242,205,.72);\n  background:linear-gradient(180deg,#FBEEC5 0%, #E8C675 42%, #BD9447 100%); color:#1B1305;\n  display:flex; align-items:center; justify-content:center; gap:8px;\n  font-size:15.5px; font-weight:900; letter-spacing:.01em; line-height:1;\n  box-shadow:0 14px 30px -14px rgba(232,198,117,.72), inset 0 1px 0 rgba(255,255,255,.66), inset 0 -2px 0 rgba(0,0,0,.14);}\n#p5-root .p5-cta b{font-weight:900;}\n#p5-root .p5-cta em{font-style:normal; font-size:9.5px; letter-spacing:.18em; opacity:.6; font-weight:800;}\n#p5-root .p5-p2 .p5-cta,#p5-root .p5-p3 .p5-cta{height:40px; font-size:14px; border-radius:11px; margin-top:11px;}\n\n/* ---------- cards section ---------- */\n#p5-root .p5-cardssec{margin-top:30px;}\n#p5-root .p5-subhead{display:flex; align-items:center; gap:9px; padding:0 2px 11px; border-bottom:1px solid rgba(232,198,117,.16); margin-bottom:13px;}\n#p5-root .p5-subk{font-size:10.5px; font-weight:800; letter-spacing:.14em; color:#F0D79B;}\n#p5-root .p5-subt{font-size:15px; font-weight:800; color:#F1ECE0;}\n#p5-root .p5-subr{margin-left:auto; font-size:11px; color:rgba(244,241,234,.42); white-space:nowrap;}\n\n#p5-root .p5-grid{display:grid; grid-template-columns:repeat(3, minmax(0,1fr)); gap:12px;}\n#p5-root .p5-grid + .p5-grid{margin-top:12px;}\n#p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1){grid-column:2;}\n#p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:2;}\n\n#p5-root .p5-card{position:relative; border-radius:16px; padding:13px 13px 12px; min-width:0;\n  background:linear-gradient(180deg, rgba(20,23,31,.92), rgba(8,10,14,.96));\n  border:1px solid rgba(232,198,117,.18);\n  box-shadow:0 18px 34px -24px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.05);}\n#p5-root .p5-card:hover{border-color:rgba(232,198,117,.42);}\n#p5-root .p5-ctop{display:flex; align-items:center; gap:9px; min-width:0;}\n#p5-root .p5-crk{flex:0 0 22px; text-align:center; font-family:\"NAB Playfair\", Georgia, serif; font-weight:700; font-size:23px; line-height:1;\n  background:linear-gradient(180deg,#FFF3D0,#E8C675 60%,#B58E46); -webkit-background-clip:text; background-clip:text; -webkit-text-fill-color:transparent; color:#E8C675;}\n#p5-root .p5-cph{flex:0 0 46px; width:46px; height:46px; border-radius:50%; overflow:hidden; background:#0b0d12;\n  box-shadow:0 0 0 1.5px rgba(232,198,117,.52), 0 0 16px -4px rgba(232,198,117,.4);}\n#p5-root .p5-cph img{width:100%; height:100%; object-fit:cover; object-position:50% 16%;}\n#p5-root .p5-cnm{flex:1 1 auto; min-width:0; display:flex; flex-direction:column; line-height:1.1;}\n#p5-root .p5-cnm b{font-size:16.5px; font-weight:800; color:#fff; letter-spacing:-.03em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n#p5-root .p5-cnm i{font-style:normal; font-size:9px; letter-spacing:.12em; text-transform:uppercase; color:rgba(244,241,234,.4); margin-top:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n#p5-root .p5-cpct{flex:0 0 auto; font-size:12px; font-weight:700; color:#F2DCA4; font-variant-numeric:tabular-nums;}\n#p5-root .p5-cmid{display:flex; align-items:baseline; gap:6px; margin-top:9px;}\n/* --- 1안: 역전 표차 미니 칩 (가운데 빈 공간) --- */\n#p5-root .p5-rchip{display:inline-flex; align-items:center; justify-content:center; align-self:center;\n  flex:0 1 auto; min-width:0; max-width:100%; height:21px; padding:0 7px 1px; margin-left:auto;\n  border-radius:999px; border:1px solid rgba(232,198,117,.42);\n  background:linear-gradient(180deg, rgba(232,198,117,.18) 0%, rgba(232,198,117,.05) 100%);\n  color:#F7E4B0; font-size:10px; font-weight:700; letter-spacing:-.02em; line-height:1;\n  white-space:nowrap; font-variant-numeric:tabular-nums; overflow:visible;\n  box-shadow:0 8px 16px -12px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,244,214,.16);}\n#p5-root .p5-rchip.p5-hot{color:#FFE6C0; border-color:rgba(255,152,72,.72);\n  background:linear-gradient(180deg, rgba(255,146,62,.30) 0%, rgba(232,198,117,.13) 100%);\n  animation:p5hot 1.9s ease-in-out infinite;}\n#p5-root .p5-cv{display:inline-flex; align-items:baseline; gap:3px; flex:0 0 auto;}\n#p5-root .p5-cv i{font-style:normal; font-size:11px; color:#E8C675;}\n#p5-root .p5-cv b{font-family:\"NAB Playfair\", Georgia, serif; font-weight:700; font-size:21px; line-height:1; color:#FFF3D6; font-variant-numeric:tabular-nums lining-nums;}\n#p5-root .p5-cv em{font-style:normal; font-size:11px; color:rgba(244,241,234,.55);}\n#p5-root .p5-cj{margin-left:auto; font-size:11px; color:rgba(244,241,234,.45); font-variant-numeric:tabular-nums; white-space:nowrap; flex:0 0 auto;}\n/* --- 1안: 샴페인 골드 역전 게이지 (윗순위 득표 대비) --- */\n#p5-root .p5-cbar{position:relative; height:6px; margin-top:9px; border-radius:999px; overflow:hidden;\n  background:rgba(232,198,117,.09);\n  box-shadow:inset 0 0 0 1px rgba(232,198,117,.13), inset 0 1px 2px rgba(0,0,0,.6);}\n#p5-root .p5-cbar i{position:relative; display:block; height:100%; border-radius:999px;\n  background:linear-gradient(90deg,#8B6B31 0%, #C6A158 32%, #E8C675 64%, #FFF2CE 100%);\n  box-shadow:0 0 10px rgba(232,198,117,.55);}\n#p5-root .p5-cbar i::after{content:\"\"; position:absolute; inset:0; border-radius:999px; pointer-events:none;\n  background:linear-gradient(100deg, rgba(255,255,255,0) 32%, rgba(255,255,255,.5) 50%, rgba(255,255,255,0) 68%);\n  background-size:260% 100%; background-repeat:no-repeat; animation:p5barsheen 5.4s ease-in-out infinite;}\n#p5-root .p5-cbar.p5-hot i{box-shadow:0 0 12px rgba(255,156,80,.8);}\n#p5-root .p5-crow{display:flex; align-items:center; gap:6px; margin-top:10px;}\n#p5-root .p5-cchips{display:flex; gap:4px; flex-wrap:nowrap; min-width:0;}\n#p5-root .p5-card .p5-chip{padding:4px 6px 3px; font-size:10.5px;}\n#p5-root .p5-card .p5-chip::before{display:none;}\n#p5-root .p5-vote{flex:0 0 auto; margin-left:auto; height:28px; padding:0 11px; border-radius:8px; border:1px solid rgba(255,242,205,.7);\n  background:linear-gradient(180deg,#FBEEC5 0%, #E8C675 42%, #BD9447 100%); color:#1B1305;\n  font-size:12px; font-weight:800; letter-spacing:-.01em; line-height:1;\n  box-shadow:0 8px 16px -8px rgba(232,198,117,.65), inset 0 1px 0 rgba(255,255,255,.6);}\n\n/* more button */\n#p5-root .p5-more{position:relative; overflow:hidden; display:flex; align-items:center; justify-content:center; gap:9px; width:100%; height:58px; margin-top:14px;\n  border-radius:16px; border:1px solid rgba(232,198,117,.44); color:#F2DCA4;\n  background:linear-gradient(180deg, rgba(26,29,38,.96), rgba(9,11,16,.98));\n  box-shadow:0 22px 42px -26px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,255,255,.06);\n  font-size:15px; font-weight:700; letter-spacing:-.01em;}\n#p5-root .p5-more::before{content:\"\"; position:absolute; top:0; bottom:0; left:-42%; width:30%; pointer-events:none;\n  background:linear-gradient(100deg, rgba(232,198,117,0), rgba(232,198,117,.16) 50%, rgba(232,198,117,0)); transform:skewX(-20deg); animation:p5sweep 4.4s ease-in-out infinite;}\n#p5-root .p5-more:hover{border-color:rgba(232,198,117,.78); background:linear-gradient(180deg, rgba(34,37,47,.96), rgba(12,14,20,.98));}\n#p5-root .p5-mt{color:#FFF1C9; font-weight:800;}\n#p5-root .p5-mn{font-size:11px; font-weight:600; color:rgba(244,241,234,.42); letter-spacing:-.01em;}\n#p5-root .p5-mchev{display:inline-block; font-size:11px; color:#E8C675; animation:p5bob 1.8s ease-in-out infinite;}\n\n/* ---------- mobile ---------- */\n@media screen and (max-width:768px){\n  #p5-root .p5-head{gap:7px; padding-bottom:11px;}\n  #p5-root .p5-kicker{height:23px; padding:0 9px; font-size:9px; letter-spacing:.16em;}\n  #p5-root .p5-ht{font-size:12.5px;}\n  #p5-root .p5-hr{display:none;}\n  #p5-root .p5-podium{display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); grid-template-areas:\"one one\" \"two three\"; gap:14px 10px; align-items:stretch;}\n  #p5-root .p5-pod{flex:none; padding:32px 12px 14px; border-radius:19px;}\n  #p5-root .p5-p1{grid-area:one; padding:40px 16px 17px;}\n  #p5-root .p5-p2{grid-area:two;}\n  #p5-root .p5-p3{grid-area:three;}\n  #p5-root .p5-photo{width:158px; height:158px; margin:12px auto 10px;}\n  #p5-root .p5-p2 .p5-photo,#p5-root .p5-p3 .p5-photo{width:104px; height:104px; margin:8px auto 8px;}\n  #p5-root .p5-face{inset:11px;}\n  #p5-root .p5-p2 .p5-face,#p5-root .p5-p3 .p5-face{inset:9px;}\n  #p5-root .p5-halo{inset:-30px;}\n  #p5-root .p5-name{font-size:25px; margin-top:9px;}\n  #p5-root .p5-p2 .p5-name,#p5-root .p5-p3 .p5-name{font-size:17px; margin-top:8px;}\n  #p5-root .p5-en{font-size:8.5px; letter-spacing:.16em; margin-top:4px;}\n  #p5-root .p5-votes{margin-top:8px;}\n  #p5-root .p5-vnum{font-size:32px;}\n  #p5-root .p5-p2 .p5-vnum,#p5-root .p5-p3 .p5-vnum{font-size:21px;}\n  #p5-root .p5-vunit{font-size:12px;}\n  #p5-root .p5-p2 .p5-vunit,#p5-root .p5-p3 .p5-vunit{font-size:10.5px;}\n  #p5-root .p5-sub{margin-top:6px; font-size:11px; gap:5px;}\n  #p5-root .p5-p2 .p5-sub,#p5-root .p5-p3 .p5-sub{font-size:10px; gap:4px;}\n  #p5-root .p5-pct{font-size:10.5px; padding:2px 6px 1px;}\n  #p5-root .p5-gap{margin-top:8px; font-size:10.5px; padding:4px 10px 3px;}\n  #p5-root .p5-p2 .p5-gap,#p5-root .p5-p3 .p5-gap{font-size:9.5px; padding:3px 8px 2px; white-space:normal; line-height:1.3;}\n  #p5-root .p5-hot-tag{font-size:9px; padding:2px 5px 1px;}\n  #p5-root .p5-bar{margin-top:10px;}\n  #p5-root .p5-chips{gap:4px; margin-top:10px;}\n  #p5-root .p5-chip{font-size:10px; padding:3px 6px 2px; gap:3px;}\n  #p5-root .p5-chip::before{width:4px; height:4px;}\n  #p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{gap:4px;}\n  #p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{font-size:9.5px; padding:3px 5px 2px;}\n  #p5-root .p5-p2 .p5-chip::before,#p5-root .p5-p3 .p5-chip::before{display:none;}\n  #p5-root .p5-cta{height:42px; font-size:14px; margin-top:10px;}\n  #p5-root .p5-p2 .p5-cta,#p5-root .p5-p3 .p5-cta{height:36px; font-size:12.5px; margin-top:9px; border-radius:10px;}\n  #p5-root .p5-p2 .p5-cta em,#p5-root .p5-p3 .p5-cta em{display:none;}\n  #p5-root .p5-plaque{height:26px; font-size:11px; padding:0 13px; top:-13px;}\n  #p5-root .p5-cardssec{margin-top:24px;}\n  #p5-root .p5-subhead{padding-bottom:9px; margin-bottom:10px; gap:7px;}\n  #p5-root .p5-subk{font-size:9.5px;}\n  #p5-root .p5-subt{font-size:13.5px;}\n  #p5-root .p5-subr{display:none;}\n  #p5-root .p5-grid{grid-template-columns:minmax(0,1fr); gap:9px;}\n  #p5-root .p5-grid + .p5-grid{margin-top:9px;}\n  #p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1){grid-column:auto;}\n  #p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:auto;}\n  #p5-root .p5-card{padding:11px 11px 10px;}\n  #p5-root .p5-ctop{gap:8px;}\n  #p5-root .p5-crk{flex-basis:19px; font-size:20px;}\n  #p5-root .p5-cph{flex-basis:42px; width:42px; height:42px;}\n  #p5-root .p5-cnm b{font-size:15.5px;}\n  #p5-root .p5-cnm i{font-size:8.5px;}\n  #p5-root .p5-cmid{margin-top:8px;}\n  #p5-root .p5-rchip{height:23px; padding:0 10px 1px; font-size:11.5px; letter-spacing:-.03em;}\n  #p5-root .p5-cbar{height:7px; margin-top:9px;}\n  #p5-root .p5-cv b{font-size:20px;}\n  #p5-root .p5-card .p5-chip{font-size:10.5px; padding:5px 7px 4px;}\n  #p5-root .p5-card .p5-chip::before{display:inline-block; width:4px; height:4px;}\n  #p5-root .p5-vote{height:30px; padding:0 13px; font-size:12.5px;}\n  #p5-root .p5-more{height:52px; font-size:14px; margin-top:11px; border-radius:14px;}\n  #p5-root .p5-mn{font-size:10px;}\n}\n\n\n/* ============================================================================\n   v5.0 (2026-12-25) — ① 다크 골드 '↗ 공유' 접힘 알약 + 5색 팝오버\n   · ② 투표 클릭 황금 축포(#na50-fx) · 맞춤 응원 토스트(#na50-toast)\n   · ③ PC(>=769px) 4~20위 후보 카드 1열 와이드 리스트 (모바일 768 이하 기존 100% 그대로)\n   ============================================================================ */\n\n/* ---- ① 공유 접힘 — 원색 5개 버튼은 팝오버 안으로 (클릭 위임 100% 보존) ---- */\nbody.na50-on #awards-container .awards-info .info-item.sns-share{height:auto !important; min-height:0 !important; padding:0 !important; margin:0 !important;\n  align-items:center; justify-content:flex-end !important; flex:1 1 100% !important; line-height:1;}\n@media (max-width:768px){\n  body.na50-on #awards-container .awards-info .info-item.sns-share{justify-content:center !important; margin-top:12px !important;}\n}\n#na50-share{position:relative; display:inline-flex; align-items:center; font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em;}\n#na50-share .na50-shbtn{display:inline-flex; align-items:center; gap:6px; height:30px; padding:0 13px 0 11px; border-radius:999px;\n  border:1px solid rgba(212,175,55,.45) !important; background:rgba(10,12,17,.72); color:#F4DFA6;\n  font-family:inherit; font-size:12px; font-weight:800; letter-spacing:-.01em; line-height:1; cursor:pointer; margin:0;\n  box-shadow:0 10px 20px -14px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,244,214,.08);\n  transition:border-color .18s ease, background-color .18s ease, color .18s ease, box-shadow .18s ease;}\n#na50-share .na50-shbtn:hover,#na50-share.is-open .na50-shbtn{border-color:rgba(232,198,117,.82) !important; color:#FFF1C9; background:rgba(22,25,33,.92);\n  box-shadow:0 10px 22px -12px rgba(0,0,0,.95), 0 0 18px -8px rgba(232,198,117,.7), inset 0 1px 0 rgba(255,244,214,.14);}\n#na50-share .na50-shic{font-style:normal; font-size:13px; line-height:1; color:#E8C675;}\n#na50-share .na50-shchev{font-style:normal; display:inline-block; font-size:9px; line-height:1; color:#E8C675; transition:transform .2s ease;}\n#na50-share.is-open .na50-shchev{transform:rotate(180deg);}\n#na50-share .na50-shpop{position:absolute; top:calc(100% + 9px); right:0; z-index:70; display:none; align-items:center; gap:8px; padding:9px 11px; border-radius:16px; width:max-content; max-width:calc(100vw - 16px);}\n#na50-share .na50-shpop::before{content:\"\"; position:absolute; top:-6px; right:22px; width:10px; height:10px; transform:rotate(45deg); background:#181b23; border-left:1px solid rgba(212,175,55,.45); border-top:1px solid rgba(212,175,55,.45);}\n#na50-share .na50-shpop{\n  border:1px solid rgba(212,175,55,.45);\n  background:linear-gradient(180deg, rgba(24,27,35,.98) 0%, rgba(8,10,14,.99) 100%);\n  box-shadow:0 26px 46px -20px rgba(0,0,0,.98), 0 0 22px -12px rgba(232,198,117,.5), inset 0 1px 0 rgba(246,229,183,.12);}\n#na50-share.is-open .na50-shpop{display:flex; animation:na50_pop .18s ease-out both;}\n@keyframes na50_pop{0%{opacity:0; transform:translateY(-5px) scale(.96);} 100%{opacity:1; transform:none;}}\n@media (max-width:768px){\n  #na50-share .na50-shpop{left:50%; right:auto; transform:translateX(-50%);}\n  #na50-share.is-open .na50-shpop{animation:na50_popm .18s ease-out both;}\n  #na50-share .na50-shpop::before{right:auto; left:50%; margin-left:-5px;}\n}\n@keyframes na50_popm{0%{opacity:0; transform:translate(-50%,-5px) scale(.96);} 100%{opacity:1; transform:translate(-50%,0) scale(1);}}\n#na50-share .na50-shpop .sns.sns-btns{display:inline-flex !important; align-items:center !important; justify-content:center !important; flex:0 0 38px !important;\n  width:38px !important; height:38px !important; margin:0 !important; padding:0 !important; border:0 !important; border-radius:50% !important;\n  font-size:19px !important; line-height:1; color:#fff; cursor:pointer;\n  box-shadow:0 6px 14px -8px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.22);}\n#na50-share .na50-shpop .sns.sns-btns i{display:block; line-height:1;}\n#na50-share .na50-shpop .sns.sns-btns.facebook{background:linear-gradient(180deg,#4A6CB5,#3B5998) !important;}\n#na50-share .na50-shpop .sns.sns-btns.twitter{background:linear-gradient(180deg,#57b8e4,#4AA8D8) !important; color:#fff !important;}\n#na50-share .na50-shpop .sns.sns-btns.kakao{background:linear-gradient(180deg,#FFE822,#F7E600) !important; color:#1A1400 !important;}\n#na50-share .na50-shpop .sns.sns-btns.band{background:linear-gradient(180deg,#28d881,#19CE60) !important;}\n#na50-share .na50-shpop .sns.sns-btns.line{background:linear-gradient(180deg,#08d75f,#06C755) !important;}\n#na50-share .na50-shpop .sns.sns-btns:hover{filter:brightness(1.12);}\nbody.na50-on .tooltip{display:none !important;}\n\n/* ---- ② 황금 축포 + 응원 토스트 (0KB · 순수 CSS/JS) ---- */\n#na50-fx{position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:9998; overflow:hidden;}\n#na50-fx .na50-p{position:fixed; display:block; border-radius:50%; opacity:0; pointer-events:none;\n  box-shadow:0 0 6px rgba(255,224,150,.55); animation-name:na50_burst; animation-timing-function:cubic-bezier(.17,.67,.36,1); animation-fill-mode:forwards;}\n#na50-fx .na50-pb{border-radius:1.5px;}\n@keyframes na50_burst{\n  0%{opacity:0; transform:translate(-50%,-50%) translate(0,0) scale(.4) rotate(0deg);}\n  14%{opacity:1;}\n  55%{opacity:1; transform:translate(-50%,-50%) translate(calc(var(--tx)*.8),calc(var(--ty)*.8)) scale(1.05) rotate(calc(var(--rot)*.55));}\n  100%{opacity:0; transform:translate(-50%,-50%) translate(var(--tx),calc(var(--ty) + 30px)) scale(.25) rotate(var(--rot));}\n}\n#na50-fx .na50-flash{position:fixed; display:block; width:18px; height:18px; margin:-9px 0 0 -9px; border-radius:50%; pointer-events:none;\n  border:2px solid rgba(247,227,168,.85); box-shadow:0 0 18px rgba(232,198,117,.85), inset 0 0 12px rgba(255,220,140,.5);\n  animation:na50_flash .5s ease-out forwards;}\n@keyframes na50_flash{0%{opacity:.95; transform:scale(.35);} 100%{opacity:0; transform:scale(4.2);}}\n#na50-toast{position:fixed; left:50%; bottom:calc(22px + env(safe-area-inset-bottom,0px)); transform:translate(-50%,16px); z-index:9999;\n  max-width:min(92vw,560px); padding:11px 18px 10px; border-radius:999px;\n  background:linear-gradient(180deg, rgba(24,27,35,.97) 0%, rgba(8,10,14,.98) 100%);\n  border:1px solid rgba(212,175,55,.58); color:#FFF1C9; text-align:center;\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; font-size:13.5px; font-weight:800; letter-spacing:-.02em; line-height:1.35;\n  box-shadow:0 24px 40px -18px rgba(0,0,0,.98), 0 0 28px -10px rgba(232,198,117,.55), inset 0 1px 0 rgba(255,244,214,.12);\n  opacity:0; pointer-events:none; transition:opacity .22s ease, transform .22s ease; white-space:normal; word-break:keep-all;}\n#na50-toast.is-show{opacity:1; transform:translate(-50%,0);}\n@media (max-width:480px){\n  #na50-toast{bottom:calc(16px + env(safe-area-inset-bottom,0px)); font-size:12.5px; padding:10px 14px 9px;}\n}\n@media (prefers-reduced-motion:reduce){\n  #na50-toast{transition:none;}\n  #na50-share.is-open .na50-shpop{animation:none;}\n  #na50-fx .na50-flash{animation:none; opacity:0;}\n}\n\n/* ---- ③ PC(>=769px) 1열 와이드 후보 카드 — 모바일(<=768px)은 기존 카드 100% 그대로 ---- */\n#p5-root .p5-cpct2,#p5-root .p5-cjoin{display:none;}\n@media (min-width:769px){\n  #p5-root .p5-grid{grid-template-columns:minmax(0,1fr) !important; gap:10px !important;}\n  #p5-root .p5-grid + .p5-grid{margin-top:10px !important;}\n  #p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1),\n  #p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:auto !important;}\n  #p5-root .p5-card{display:grid; grid-template-columns:26px 54px minmax(min-content,.6fr) minmax(0,1.6fr) auto;\n    grid-template-areas:\"rk ph nm mid row\" \"rk ph nm bar row\";\n    align-items:center; column-gap:13px; row-gap:0; padding:13px 16px 12px; border-radius:18px;}\n  #p5-root .p5-ctop{display:contents;}\n  #p5-root .p5-crk{grid-area:rk; align-self:center; flex:none; font-size:26px; text-align:center;}\n  #p5-root .p5-cph{grid-area:ph; align-self:center; flex:none; width:54px; height:54px; box-shadow:0 0 0 1.5px rgba(232,198,117,.52), 0 0 18px -4px rgba(232,198,117,.42);}\n  #p5-root .p5-cnm{grid-area:nm; align-self:center; flex:none; min-width:0;}\n  #p5-root .p5-cnm b{font-size:18px;}\n  #p5-root .p5-cnm i{font-size:9.5px; letter-spacing:.1em;}\n  #p5-root .p5-cjoin{display:block; font-style:normal; font-size:10px; font-weight:600; letter-spacing:-.01em; text-transform:none; color:rgba(244,241,234,.42); margin-top:4px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-variant-numeric:tabular-nums;}\n  #p5-root .p5-ctop .p5-cpct{display:none !important;}\n  #p5-root .p5-cmid{grid-area:mid; margin-top:0; display:flex; align-items:center; gap:9px; min-width:0;}\n  #p5-root .p5-cpct2{display:inline-flex; align-items:center; justify-content:center; flex:0 0 auto; height:24px; padding:0 8px; border-radius:999px;\n    border:1px solid rgba(232,198,117,.32); background:rgba(232,198,117,.09); font-size:12px; font-weight:800; letter-spacing:-.01em;\n    color:#F2DCA4; font-variant-numeric:tabular-nums; line-height:1; white-space:nowrap;}\n  #p5-root .p5-cmid .p5-rchip{margin-left:0 !important; flex:0 1 auto; max-width:100%;}\n  #p5-root .p5-cmid .p5-cj{display:none !important;}\n  #p5-root .p5-cbar{grid-area:bar; margin-top:8px !important; align-self:start;}\n  #p5-root .p5-crow{grid-area:row; margin-top:0 !important; gap:8px;}\n  #p5-root .p5-card .p5-chip{font-size:10px; padding:4px 7px 3px;}\n  #p5-root .p5-card .p5-chip::before{display:inline-block; width:4px; height:4px;}\n  #p5-root .p5-cmid .p5-rchip{font-size:11.5px; height:23px; padding:0 9px 1px;}\n  #p5-root .p5-vote{height:34px; padding:0 15px; font-size:13px; border-radius:10px;}\n}\n@media (min-width:769px) and (max-width:1099px){\n  #p5-root .p5-card{grid-template-columns:24px 46px minmax(min-content,.55fr) minmax(0,1.6fr) auto; column-gap:10px; padding:11px 12px 10px;}\n  #p5-root .p5-crk{font-size:22px;}\n  #p5-root .p5-cph{width:46px; height:46px;}\n  #p5-root .p5-cnm b{font-size:15px;}\n  #p5-root .p5-cnm i{font-size:8.5px;}\n  #p5-root .p5-cjoin{font-size:9px; margin-top:3px;}\n  #p5-root .p5-cmid{gap:6px;}\n  #p5-root .p5-cv b{font-size:18px;}\n  #p5-root .p5-cpct2{height:21px; padding:0 6px; font-size:10.5px;}\n  #p5-root .p5-rchip{height:20px; padding:0 7px 1px; font-size:9.5px;}\n  #p5-root .p5-card .p5-chip{font-size:9px; padding:3px 5px 2px; gap:2px;}\n  #p5-root .p5-vote{height:30px; padding:0 11px; font-size:12px;}\n}\n\n/* ---- ④ 투표 완료 실시간 동기화 (원본 .vote-btn_ok / 투표완료 / VOTED / disabled → 커스텀 버튼) ---- */\n#p5-root .p5-cta.is-voted,#p5-root .p5-vote.is-voted{opacity:1 !important; cursor:default;}\n#p5-root .p5-cta.is-voted{border-color:rgba(126,231,180,.85) !important;\n  background:linear-gradient(180deg,#22443c 0%,#12302a 46%,#0a1b17 100%) !important; color:#E8FFF2 !important;\n  box-shadow:0 14px 30px -16px rgba(0,0,0,.95), 0 0 26px -10px rgba(90,230,170,.6), inset 0 1px 0 rgba(210,255,235,.22), inset 0 -2px 0 rgba(0,0,0,.35) !important;\n  text-shadow:0 0 12px rgba(120,255,200,.3);}\n#p5-root .p5-cta.is-voted em{opacity:.78; color:#9FF3CB !important;}\n#p5-root .p5-vote.is-voted{display:inline-flex !important; align-items:center; justify-content:center; gap:6px; border-color:rgba(126,231,180,.85) !important;\n  background:linear-gradient(180deg,#22443c 0%,#12302a 46%,#0a1b17 100%) !important; color:#E8FFF2 !important;\n  box-shadow:0 8px 16px -10px rgba(0,0,0,.95), 0 0 18px -8px rgba(90,230,170,.55), inset 0 1px 0 rgba(210,255,235,.22) !important;}\n#p5-root .p5-vote.is-voted b{font-weight:800; white-space:nowrap;}\n#p5-root .p5-vote.is-voted em{font-style:normal; font-size:8.5px; letter-spacing:.12em; font-weight:800; opacity:.72; color:#9FF3CB;}\n#p5-root .p5-card:has(.p5-vote.is-voted){border-color:rgba(126,231,180,.34);}\n#p5-root .p5-pod:has(.p5-cta.is-voted){border-color:rgba(126,231,180,.5);}\n@media (max-width:768px){\n  #p5-root .p5-vote.is-voted em{display:none;}\n  #p5-root .p5-vote.is-voted{padding:0 9px; font-size:11.5px;}\n}\n@media (min-width:769px){\n  #p5-root .p5-vote.is-voted{flex-direction:column; gap:0; padding:0 9px; line-height:1.05;}\n  #p5-root .p5-vote.is-voted b{font-size:10.5px; letter-spacing:-.02em;}\n  #p5-root .p5-vote.is-voted em{font-size:7px; letter-spacing:.08em; margin-top:1px;}\n}\n\n\n/* ============================================================================\n   v5.1 (2026-12-25) — ① 통짜 나스닥 전광판 ② 보드 칼선명 ③ 골드벨·하트·별풍선\n   · ④ 모바일 2·3위 2×2 칩 ⑤ 표차 칩 슬롯 고정·투표하기 수평 칼각\n   · ⑥ 원조 산세리프 로고 + 트로피 +13% + 정중앙 ⑦ LIVE PODIUM 헤더 간격\n   ============================================================================ */\n\nbody.na51-on [data-na51-gone]{display:none !important;}\n\n/* ---- ① 통짜 다크 골드 프레임 (#na51-total) ---- */\n#na51-total{\n  position:relative; display:flex; align-items:stretch; box-sizing:border-box;\n  width:100%; max-width:860px; margin:34px auto 0; padding:0; border-radius:16px;\n  border:1px solid rgba(232,198,117,.42);\n  background:\n    radial-gradient(120% 170% at 6% -12%, rgba(232,198,117,.13) 0%, rgba(232,198,117,0) 56%),\n    linear-gradient(180deg, #151821 0%, #080a0f 100%);\n  box-shadow:0 22px 44px -26px rgba(0,0,0,.95), inset 0 1px 0 rgba(246,229,183,.14), inset 0 -1px 0 rgba(0,0,0,.6);\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em;\n}\n#na51-total *{box-sizing:border-box}\n#na51-total .na51-live{\n  flex:0 0 58px; display:flex; align-items:center; justify-content:center; gap:6px; padding:0 4px;\n  border-right:1px solid rgba(232,198,117,.20); border-radius:15px 0 0 15px;\n  background:linear-gradient(90deg, rgba(232,198,117,.10) 0%, rgba(232,198,117,.025) 68%, rgba(232,198,117,0) 100%);\n}\n#na51-total .na51-dot{\n  display:block; flex:0 0 auto; width:5px; height:5px; border-radius:50%; background:#4da6ff;\n  box-shadow:0 0 8px rgba(77,166,255,.85), 0 0 0 2px rgba(77,166,255,.16);\n  animation:na45_livePulse 2.5s ease-in-out infinite; will-change:opacity,box-shadow;\n}\n#na51-total .na51-live-t{font-size:9.5px; font-weight:800; letter-spacing:.16em; line-height:1; color:#CFE0FF; text-shadow:0 0 10px rgba(77,166,255,.55);}\n#na51-total .na51-body{flex:1 1 auto; min-width:0; display:flex; flex-direction:column;}\n#na51-total .na51-head{position:relative; z-index:6; display:flex; align-items:center; gap:12px; min-width:0; padding:11px 16px 10px;}\n#na51-total #na-v49-cd{flex:1 1 auto; width:auto; max-width:none; min-width:0; margin:0; padding:0; border:0; border-radius:0; background:none; box-shadow:none; justify-content:center; gap:56px;}\n#na51-total #na-v49-cd .na49-cd-l{gap:10px;}\n#na51-total #na-v49-cd .na49-num{width:44px; height:38px; font-size:24px;}\n#na51-total #na-v49-cd .na49-col{height:38px;}\n#na51-total #na-v49-cd .na49-vnum{font-size:28px;}\n#na51-total #na-v49-cd.is-urgent{animation:none !important; box-shadow:none !important; border-color:transparent !important;}\n#na51-total:has(#na-v49-cd.is-urgent){border-color:rgba(255,142,66,.55);}\n#na51-total .na51-hr{height:1px; margin:0 16px; background:linear-gradient(90deg, rgba(232,198,117,.34) 0%, rgba(232,198,117,.20) 55%, rgba(232,198,117,0) 100%);}\n#na51-total .na51-board{min-width:0;}\n#na51-total .survey-board{width:100% !important; max-width:none !important; margin:0 !important; padding:0 !important; position:relative; z-index:1;}\n#na51-total #survey-board{\n  display:block !important; border:0 !important; border-radius:0 0 15px 15px !important; background:transparent !important;\n  box-shadow:none !important; padding:0 !important; margin:0 !important; overflow:hidden !important;\n}\n#na51-total #survey-board .na-nq-side{display:none !important;}\n#na51-total #survey-board .na-nq-rows{width:100%;}\n/* ↗ 공유 다크 골드 알약 — 프레임 우측 상단 바깥 모서리에 얹힌 폴더 탭 */\n#na51-total > #na50-share{position:absolute; z-index:8; top:-31px; right:0; display:inline-flex; align-items:center;}\n\n/* ---- ② 보드 양끝 뿌연 mask 페이드 제거 (칼선명) ---- */\n#na51-total #survey-board .na-nq-row{-webkit-mask-image:none !important; mask-image:none !important;}\n\n/* ---- ① 모바일 : 헤더 2줄 (남은시간+투표수 / 그 아래 공유 알약 우측) ---- */\n@media (max-width:640px){\n  #na51-total{border-radius:14px;}\n  #na51-total .na51-live{flex:0 0 38px; gap:3px; padding:0 2px; border-radius:13px 0 0 13px;}\n  #na51-total .na51-dot{width:4px; height:4px;}\n  #na51-total .na51-live-t{font-size:7.5px; letter-spacing:.08em;}\n  #na51-total .na51-head{gap:6px; padding:8px 10px 7px;}\n  #na51-total #na-v49-cd{gap:6px; justify-content:space-between;}\n  #na51-total #na-v49-cd .na49-cd-l{gap:6px;}\n  #na51-total #na-v49-cd .na49-num{width:30px; height:30px; font-size:18.5px;}\n  #na51-total #na-v49-cd .na49-col{height:30px; font-size:11px;}\n  #na51-total #na-v49-cd .na49-vnum{font-size:22px;}\n  #na51-total #na-v49-cd .na49-vlab{font-size:8.5px;}\n  #na51-total #na-v49-cd .na49-vunit{font-size:10px;}\n  #na51-total .na51-hr{margin:0 10px;}\n  #na51-total #na50-share .na50-shpop{left:auto; right:0; transform:none;}\n  #na51-total #na50-share .na50-shpop::before{left:auto; right:22px; margin-left:0;}\n  #na51-total #na50-share.is-open .na50-shpop{animation:na51_pop_r .2s ease-out both;}\n}\n@keyframes na51_pop_r{0%{opacity:0; transform:translateY(-5px) scale(.96);} 100%{opacity:1; transform:none;}}\n@media (max-width:379px){\n  #na51-total #na-v49-cd .na49-lab{display:none;}\n  #na51-total #na-v49-cd .na49-num{width:28px; height:28px; font-size:17px;}\n  #na51-total #na-v49-cd .na49-col{height:28px;}\n  #na51-total .na51-live{flex:0 0 34px;}\n  #na51-total .na51-live-t{font-size:7px; letter-spacing:.04em;}\n}\n\n/* ---- ③ 골드벨 + 황금 하트 + 별풍선 (#na51-fx) ---- */\n#na51-fx{position:fixed; inset:0; width:100%; height:100%; pointer-events:none; z-index:9997; overflow:hidden;}\n#na51-fx *{pointer-events:none;}\n#na51-fx .na51-bell{position:fixed; display:block; width:68px; height:68px; margin:-34px 0 0 -34px; transform-origin:50% 14%;\n  filter:drop-shadow(0 6px 10px rgba(0,0,0,.5)) drop-shadow(0 0 14px rgba(255,206,120,.55));\n  animation:na51_bell .92s cubic-bezier(.22,.68,.3,1) both;}\n#na51-fx .na51-bell svg{display:block; width:100%; height:100%;}\n@keyframes na51_bell{\n  0%{opacity:0; transform:scale(.35) rotate(-16deg);}\n  16%{opacity:1; transform:scale(1.14) rotate(13deg);}\n  32%{transform:scale(1) rotate(-11deg);}\n  48%{transform:rotate(9deg);}\n  64%{transform:rotate(-6deg);}\n  78%{transform:rotate(3deg); opacity:1;}\n  100%{opacity:0; transform:scale(.9) translateY(-12px) rotate(0deg);}\n}\n#na51-fx .na51-h{position:fixed; display:block; font-style:normal; line-height:1; opacity:0; will-change:transform,opacity;\n  transform:translate(-50%,-50%);\n  animation:na51_heart var(--dur,1.8s) cubic-bezier(.22,.62,.32,1) var(--dly,0s) forwards;}\n#na51-fx .na51-h::before{display:block; content:\"♥\"; font-size:var(--sz,18px); line-height:1; font-family:\"Apple SD Gothic Neo\",\"Noto Sans KR\",\"Malgun Gothic\",Arial,sans-serif;\n  background:linear-gradient(180deg,#FFF9E0 0%,#F7DE9C 42%,#D9A84E 100%);\n  -webkit-background-clip:text; background-clip:text; color:transparent; -webkit-text-fill-color:transparent;\n  filter:drop-shadow(0 0 6px rgba(255,214,130,.75));}\n#na51-fx .na51-st::before{content:\"★\";}\n#na51-fx .na51-h-pink::before{background:linear-gradient(180deg,#FFF1F5 0%,#FFC1D2 42%,#FF7FA8 100%); filter:drop-shadow(0 0 6px rgba(255,150,190,.72));}\n#na51-fx .na51-h-flame::before{background:linear-gradient(180deg,#FFF5C8 0%,#FFC062 42%,#FF6A2A 100%); filter:drop-shadow(0 0 8px rgba(255,130,50,.8));}\n@keyframes na51_heart{\n  0%{opacity:0; transform:translate(-50%,-50%) scale(.3) rotate(0deg);}\n  14%{opacity:1; transform:translate(calc(-50% + var(--dx)*.22), calc(-50% + var(--dy)*.16)) scale(1.1) rotate(calc(var(--rot)*.3));}\n  68%{opacity:1;}\n  100%{opacity:0; transform:translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(.8) rotate(var(--rot));}\n}\n#na51-fx .na51-bal{position:fixed; display:block; width:var(--bs,28px); height:var(--bs,28px);\n  margin:calc(var(--bs,28px) / -2) 0 0 calc(var(--bs,28px) / -2); opacity:0; will-change:transform,opacity;\n  animation:na51_balloon var(--dur,2.6s) cubic-bezier(.26,.5,.34,1) var(--dly,0s) forwards;}\n#na51-fx .na51-bal-b{position:absolute; inset:0; display:flex; align-items:center; justify-content:center; border-radius:50%;\n  background:radial-gradient(circle at 34% 28%, #FFFDF2 0%, #FFE9A8 26%, #F0B84E 62%, #A9711F 100%);\n  box-shadow:0 0 14px 2px rgba(255,206,110,.62), 0 4px 10px rgba(0,0,0,.38), inset 0 -3px 6px rgba(120,70,10,.42), inset 0 2px 3px rgba(255,255,255,.72);}\n#na51-fx .na51-bal-b b{font-size:calc(var(--bs,28px) * .5); line-height:1; color:#FFF8DF; text-shadow:0 1px 2px rgba(118,68,10,.6); font-weight:700;}\n#na51-fx .na51-bal-heart .na51-bal-b{background:radial-gradient(circle at 34% 28%, #FFF7FA 0%, #FFC8D9 30%, #F27EA6 64%, #9A3E62 100%);\n  box-shadow:0 0 14px 2px rgba(255,150,190,.58), 0 4px 10px rgba(0,0,0,.38), inset 0 -3px 6px rgba(120,30,70,.4), inset 0 2px 3px rgba(255,255,255,.72);}\n#na51-fx .na51-bal-s{position:absolute; left:50%; top:100%; width:1px; height:calc(var(--bs,28px) * .7); transform:translateX(-50%);\n  background:linear-gradient(180deg, rgba(255,238,190,.85), rgba(255,238,190,0));}\n@keyframes na51_balloon{\n  0%{opacity:0; transform:translate(0,0) scale(.45) rotate(-5deg);}\n  10%{opacity:1; transform:translate(calc(var(--dx)*.12), -12px) scale(1) rotate(4deg);}\n  50%{transform:translate(calc(var(--dx)*.78), calc(var(--dy)*.5)) scale(1.03) rotate(-5deg);}\n  84%{opacity:1;}\n  100%{opacity:0; transform:translate(var(--dx), var(--dy)) scale(1.08) rotate(5deg);}\n}\n@media (max-width:640px){ #na51-fx .na51-bell{width:54px; height:54px; margin:-27px 0 0 -27px;} }\n@media (prefers-reduced-motion:reduce){ #na51-fx .na51-bell,#na51-fx .na51-h,#na51-fx .na51-bal{animation:none !important; opacity:0;} }\n\n/* ---- ④ 2·3위 시상대 칩 2×2 (모바일 ≤768 · 좁은 데스크톱 ≤1099 포함) ---- */\n@media screen and (max-width:1099px){\n  #p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:5px; width:100%;}\n  #p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{justify-content:center; width:100%;}\n}\n\n/* ---- ⑤ 2·3위 표차 칩 슬롯 고정 높이 + 투표하기 버튼 수평 칼각 ---- */\n#p5-root .p5-pod{display:flex; flex-direction:column;}\n#p5-root .p5-gapslot{display:flex; align-items:center; justify-content:center; box-sizing:border-box; width:100%; height:26px; margin-top:11px;}\n#p5-root .p5-gapslot .p5-gap{margin-top:0;}\n#p5-root .p5-pod .p5-chips{margin-bottom:11px;}\n#p5-root .p5-pod .p5-cta{margin-top:auto;}\n@media screen and (max-width:768px){\n  #p5-root .p5-gapslot{height:22px; margin-top:8px;}\n  #p5-root .p5-pod .p5-chips{margin-bottom:9px;}\n  #p5-root .p5-pod .p5-cta{margin-top:auto;}\n  #p5-root .p5-p2 .p5-gap,#p5-root .p5-p3 .p5-gap{white-space:nowrap; line-height:1;}\n  #p5-root .p5-p2 .p5-gap .p5-hot-tag{display:none;}\n}\n\n/* ---- ⑦ LIVE PODIUM 헤더 ↔ ✦ 1위 ✦ 뱃지 간격 (PC 22 / 모바일 18) ---- */\n#p5-root .p5-head{margin-bottom:37px;}\n@media screen and (max-width:768px){\n  #p5-root .p5-head{margin-bottom:31px;}\n}\n\n/* ---- ⑥ 상단 로고 — 원조 산세리프 워드마크 · 트로피 +13% · 정중앙 ---- */\n#nav-header .nab--H .nab-trophy{height:133px;}\n#nav-header .nab--H .nab-eyebrow{\n  font-family:\"Arial Black\",\"Segoe UI Black\",\"Helvetica Neue\",Helvetica,Arial,\"Noto Sans KR\",sans-serif;\n  font-weight:800; font-size:21px; letter-spacing:.01em; margin-right:0; text-transform:none;\n  color:#F7EBD2; text-shadow:0 1px 0 rgba(0,0,0,.55), 0 0 16px rgba(255,214,140,.16);\n}\n#nav-header .nab--H .nab-title{\n  font-family:\"Arial Black\",\"Segoe UI Black\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;\n  font-weight:900; font-size:56px; letter-spacing:.005em; margin-top:10px;\n  background-size:100% 210%; background-position:0% 0%;\n  animation:nab_title_sheen 7.5s ease-in-out infinite;\n}\n@keyframes nab_title_sheen{0%,100%{background-position:0% 0%;} 50%{background-position:0% 100%;}}\n@media screen and (max-width:63.9375em){\n  #nav-header .nab--H .nab-hwrap{justify-content:center;}\n  #nav-header .nab--H .nab-trophy{height:63px;}\n  #nav-header .nab--H .nab-eyebrow{font-size:10px; letter-spacing:.02em; margin-right:0;}\n  #nav-header .nab--H .nab-title{font-size:21px; letter-spacing:.005em; margin-top:6px;}\n}\n@media screen and (max-width:379px){\n  #nav-header .nab--H .nab-trophy{height:54px;}\n  #nav-header .nab--H .nab-title{font-size:19px;}\n  #nav-header .nab--H .nab-eyebrow{font-size:8.6px;}\n}\n@media (prefers-reduced-motion: reduce){\n  #nav-header .nab--H .nab-title{animation:none !important;}\n}\n\n\n/* ============================================================================\n   v5.2 (2026-12-25) — 입주 청소 + 손그림 풀와이드 나스닥 전광판 + 게임형 4대 요소\n   ① ↗ 공유하기 = PC 왼쪽 사이드바(공지사항 바로 위) / 모바일 🧭 시트 안 · 전광판 위 탭 제거\n   ② 사이드바 핫딜 · N - Tube 숨김   ③ 하단 5알약 바 제거\n   ④ 풀와이드 전광판 — 좌측 세로 LIVE 칸·세로 구분선·가로 구분선 0개 · 헤더 한 줄 · 3줄 보드 100%\n   ⑤ 게임형 4대 요소 — 🧭 FAB + 다크 글래스 시트 + '펑!' 다음 부문 바 + 도장판·버저비터·팬 등급·인증서 복사\n   ============================================================================ */\n\n/* ---- ② 사이드바 입주 청소 ---- */\nbody.na52-on .etc-nav li[data-na52-gone]{display:none !important;}\nbody.na52-on [data-na52-hotgone]{display:none !important;}\nbody.na52-on .awards-content2.na-pillhost[data-na52-gone],\nbody.na52-on #na-pillbar-v1{display:none !important;}\nbody.na52-on .awards-content2.na-pillhost[data-na52-gone]{margin:0 !important; padding:0 !important; height:0 !important; min-height:0 !important; border:0 !important; overflow:hidden !important;}\n\n/* ---- ① PC 왼쪽 사이드바 ↗ 공유하기 (공지사항 바로 위 · 같은 톤 다크 골드) ---- */\n#aside-nav .etc-nav li.na52-sideshare{padding:0 !important; border:0 !important; border-radius:0 !important; background:none !important; height:auto !important; min-height:0 !important; margin:0 0 10px !important;}\n#aside-nav .na52-sideshare #na50-share{display:block !important; width:100%;}\n#aside-nav .na52-sideshare .na50-shbtn{display:flex !important; width:100% !important; height:60px; padding:0 28px !important; border-radius:18px !important; justify-content:flex-start; gap:8px;\n  border:1px solid rgba(232,198,117,.55) !important; background:linear-gradient(180deg, rgba(232,198,117,.16) 0%, rgba(232,198,117,.04) 100%) !important; color:#F7E3A8 !important;\n  font-size:15px !important; font-weight:800 !important; letter-spacing:-.01em; box-shadow:0 12px 22px -16px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,244,214,.12) !important;}\n#aside-nav .na52-sideshare .na50-shbtn:hover,#aside-nav .na52-sideshare .na50-shbtn[aria-expanded=\"true\"]{border-color:rgba(255,224,150,.9) !important; color:#FFF4D2 !important;\n  background:linear-gradient(180deg, rgba(232,198,117,.26) 0%, rgba(232,198,117,.08) 100%) !important; box-shadow:0 12px 24px -14px rgba(0,0,0,.95), 0 0 20px -8px rgba(232,198,117,.7), inset 0 1px 0 rgba(255,244,214,.18) !important;}\n#aside-nav .na52-sideshare .na50-shic{font-size:15px; color:#E8C675;}\n#aside-nav .na52-sideshare .na50-shchev{margin-left:auto;}\n#aside-nav .na52-sideshare .na50-shpop{left:0; right:auto; top:calc(100% + 8px);}\n#aside-nav .na52-sideshare .na50-shpop::before{left:24px; right:auto;}\n\n/* ---- ④ 풀와이드 전광판 — 좌측 세로 LIVE 칸·세로 구분선·가로 구분선 제거 ---- */\nbody.na52-on #na51-total{display:block !important; margin-top:0 !important;}\nbody.na52-on #na51-total > .na51-body{width:100%;}\n#na51-total .na51-head{gap:10px; padding:12px 16px 10px;}\n#na51-total .na51-head .na51-live{flex:0 0 auto; display:inline-flex; align-items:center; gap:6px; padding:0; border:0; border-radius:0; background:none;}\n#na51-total .na51-head .na51-live-t{font-size:9.5px; letter-spacing:.16em;}\n#na51-total .na51-head .na51-dot{width:5px; height:5px;}\n#na51-total .na51-head #na-v49-cd{flex:1 1 auto; min-width:0; display:flex; align-items:center; justify-content:flex-end; gap:9px; margin:0; padding:0; border:0; background:none; box-shadow:none;}\n#na51-total #na-v49-cd .na49-cd-l{gap:9px; flex:0 0 auto;}\n#na51-total #na-v49-cd .na49-cd-r{flex-direction:row; align-items:baseline; gap:5px; flex:0 0 auto;}\n#na51-total #na-v49-cd .na49-cd-r::before{content:\"·\"; align-self:center; margin-right:3px; font-size:13px; font-weight:700; line-height:1; color:rgba(232,198,117,.55);}\n#na51-total #na-v49-cd .na49-vrow{gap:3px;}\n#na51-total #na-v49-cd .na49-vnum{font-size:24px;}\n#na51-total #na-v49-cd .na49-vlab{font-size:10px;}\n#na51-total #na-v49-cd .na49-vunit{font-size:11px;}\n#na51-total #na-v49-cd .na49-num{width:42px; height:36px; font-size:23px;}\n#na51-total #na-v49-cd .na49-col{height:36px;}\n#na51-total #na-v49-cd .na49-unit{font-size:9px;}\n#na51-total #survey-board .na-nq-row + .na-nq-row{border-top:0 !important;}\n#na51-total #survey-board .na-nq-row{-webkit-mask-image:none !important; mask-image:none !important;}\n\n@media (max-width:640px){\n  #na51-total .na51-head{gap:5px; padding:8px 10px 8px;}\n  #na51-total .na51-head .na51-live{gap:3px;}\n  #na51-total .na51-head .na51-live-t{font-size:7.5px; letter-spacing:.06em;}\n  #na51-total .na51-head .na51-dot{width:4px; height:4px;}\n  #na51-total .na51-head #na-v49-cd{gap:4px;}\n  #na51-total #na-v49-cd .na49-cd-l{gap:4px;}\n  #na51-total #na-v49-cd .na49-lab{font-size:8.5px; gap:3px;}\n  #na51-total #na-v49-cd .na49-lab i{width:4px; height:4px;}\n  #na51-total #na-v49-cd .na49-segs{gap:2px;}\n  #na51-total #na-v49-cd .na49-num{width:25px; height:26px; font-size:15.5px; border-radius:6px;}\n  #na51-total #na-v49-cd .na49-col{height:26px; font-size:10px; margin:0;}\n  #na51-total #na-v49-cd .na49-unit{font-size:7.5px;}\n  #na51-total #na-v49-cd .na49-cd-r{gap:4px;}\n  #na51-total #na-v49-cd .na49-cd-r::before{font-size:11px; margin-right:1px;}\n  #na51-total #na-v49-cd .na49-vlab{font-size:8.5px; gap:3px;}\n  #na51-total #na-v49-cd .na49-vdot{width:4px; height:4px;}\n  #na51-total #na-v49-cd .na49-vnum{font-size:18px;}\n  #na51-total #na-v49-cd .na49-vunit{font-size:9px;}\n}\n@media (max-width:379px){\n  #na51-total #na-v49-cd .na49-lab{display:none;}\n  #na51-total #na-v49-cd .na49-num{width:23px; height:24px; font-size:14px;}\n  #na51-total #na-v49-cd .na49-col{height:24px;}\n  #na51-total #na-v49-cd .na49-vnum{font-size:16px;}\n  #na51-total .na51-head .na51-live-t{font-size:7px; letter-spacing:.02em;}\n}\n\n/* ---- ⑥ 모바일 드롭다운 2개 (26년 12월 ▾ · 가수부문 네오스타상 ▾) 다크 골드 옷 ---- */\nbody.na52-on .mobile-m-buttn select#mobile_year_month,\nbody.na52-on .mobile-m-buttn select.awards-btn-title2,\nbody.na52-on select.awards-btn-title2{\n  -webkit-appearance:none !important; appearance:none !important;\n  border:1px solid rgba(232,198,117,.52) !important; border-radius:10px !important;\n  background-color:#0e1118 !important;\n  background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='24' viewBox='0 0 32 24'><polygon points='0,0 32,0 16,24' fill='%23E8C675'/></svg>\") !important;\n  background-repeat:no-repeat !important; background-position:right 10px center !important; background-size:10px 8px !important;\n  color:#F7E3A8 !important; font-weight:800 !important; letter-spacing:-.01em;\n  box-shadow:0 10px 20px -16px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,244,214,.10) !important;\n}\nbody.na52-on .mobile-m-buttn select:focus{outline:none !important; border-color:rgba(255,224,150,.85) !important;}\nbody.na52-on .mobile-m-buttn select option{background:#0e1118; color:#F7E3A8;}\n\n/* ---- ② 초박빙 버저비터 — 바로 앞 순위와 50표 이하(동률 포함) 후보 카드 테두리 황금 심장박동 ---- */\n@keyframes na52_beat{\n  0%,100%{border-color:rgba(232,198,117,.45); box-shadow:0 0 0 1px rgba(232,198,117,.18), 0 0 0 0 rgba(232,198,117,0), 0 18px 34px -24px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.05);}\n  50%{border-color:rgba(255,226,155,.95); box-shadow:0 0 0 1px rgba(255,226,155,.72), 0 0 22px 2px rgba(232,198,117,.42), 0 18px 34px -24px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.08);}\n}\n#p5-root .p5-card.p5-beat{border-color:rgba(232,198,117,.6); animation:na52_beat 1.7s ease-in-out infinite;}\n@keyframes na52_beatPod{\n  0%,100%{border-color:rgba(var(--p5-rgb),.40); box-shadow:0 34px 60px -32px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,255,255,.07), inset 0 0 44px -26px rgba(var(--p5-rgb),.40), 0 0 0 0 rgba(232,198,117,0);}\n  50%{border-color:rgba(255,226,155,.9); box-shadow:0 34px 60px -32px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,255,255,.07), inset 0 0 44px -26px rgba(var(--p5-rgb),.40), 0 0 0 1px rgba(255,226,155,.78), 0 0 28px 2px rgba(232,198,117,.45);}\n}\n#p5-root .p5-pod.p5-beat{animation:na52_beatPod 1.7s ease-in-out infinite;}\n@media (prefers-reduced-motion:reduce){\n  #p5-root .p5-card.p5-beat,#p5-root .p5-pod.p5-beat{animation:none !important; border-color:rgba(255,226,155,.8) !important;}\n}\n\n/* ---- ⑤ 모바일 🧭 부문 이동 FAB (우하단 · 하단 Google 앵커 광고 위 안전 위치) ---- */\n#na52-fab{position:fixed; right:12px; bottom:calc(74px + env(safe-area-inset-bottom,0px)); z-index:9988; display:none; align-items:center; gap:5px; height:34px; padding:0 12px 0 10px; margin:0;\n  border-radius:999px; border:1px solid rgba(212,175,55,.5); background:rgba(10,12,17,.84); color:#F4DFA6;\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; font-size:12px; font-weight:800; letter-spacing:-.02em; line-height:1; cursor:pointer;\n  box-shadow:0 12px 24px -14px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,244,214,.10); -webkit-backdrop-filter:blur(6px); backdrop-filter:blur(6px);}\n#na52-fab span{font-size:14px; line-height:1;}\n#na52-fab:active{transform:scale(.97);}\n@media (max-width:1023px){ body.na52-on #na52-fab{display:inline-flex;} }\nbody.na52-sheeton #na52-fab,body.na52-baron #na52-fab{display:none !important;}\n\n/* ---- ⑤ 다크 글래스 바텀 시트 (부문 이동 · 도장판 · 팬 등급 · 완료 ✓ · ↗ 공유하기) ---- */\n#na52-sheet{position:fixed; inset:0; z-index:9990; display:none; font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em; color:#F4EFE2; text-align:left; -webkit-text-size-adjust:100%;}\n#na52-sheet.is-open{display:block;}\n#na52-sheet *{box-sizing:border-box;}\n#na52-sheet .na52-dim{position:absolute; inset:0; background:rgba(0,0,0,.66); -webkit-backdrop-filter:blur(3px); backdrop-filter:blur(3px); animation:na52_fade .22s ease both;}\n@keyframes na52_fade{0%{opacity:0;}100%{opacity:1;}}\n#na52-sheet .na52-panel{position:absolute; left:50%; bottom:0; transform:translateX(-50%); width:min(100vw, 560px); max-height:84vh; overflow-y:auto; -webkit-overflow-scrolling:touch;\n  padding:8px 14px calc(16px + env(safe-area-inset-bottom,0px)); border-radius:22px 22px 0 0;\n  border:1px solid rgba(232,198,117,.45); border-bottom:0;\n  background:radial-gradient(120% 60% at 50% -10%, rgba(232,198,117,.16) 0%, rgba(232,198,117,0) 60%), linear-gradient(180deg, #171a24 0%, #07090d 100%);\n  box-shadow:0 -24px 60px -20px rgba(0,0,0,.98), inset 0 1px 0 rgba(246,229,183,.16);\n  animation:na52_up .28s cubic-bezier(.22,.7,.3,1) both;}\n@keyframes na52_up{0%{opacity:0; transform:translate(-50%, 46px);} 100%{opacity:1; transform:translate(-50%, 0);}}\n#na52-sheet .na52-grab{display:block; width:42px; height:4px; margin:4px auto 10px; border-radius:2px; background:rgba(232,198,117,.38);}\n#na52-sheet .na52-sh-head{display:flex; align-items:center; gap:8px; padding:0 2px 10px; border-bottom:1px solid rgba(232,198,117,.18);}\n#na52-sheet .na52-sh-title{display:inline-flex; align-items:center; gap:6px; font-size:16px; font-weight:800; color:#FCEEC8;}\n#na52-sheet .na52-share-slot{margin-left:auto; display:inline-flex; align-items:center; position:relative;}\n#na52-sheet .na52-sh-x{flex:0 0 32px; width:32px; height:32px; padding:0; border-radius:50%; border:1px solid rgba(232,198,117,.34); background:rgba(255,255,255,.04); color:#F4DFA6; font-size:13px; line-height:1; cursor:pointer;}\n#na52-sheet .na52-share-slot #na50-share .na50-shpop{left:auto; right:0; top:calc(100% + 8px); transform:none;}\n#na52-sheet .na52-share-slot #na50-share .na50-shpop::before{left:auto; right:20px; margin-left:0;}\n#na52-sheet .na52-share-slot #na50-share.is-open .na50-shpop{animation:na52_pop_r .18s ease-out both;}\n@keyframes na52_pop_r{0%{opacity:0; transform:translateY(-5px) scale(.96);} 100%{opacity:1; transform:none;}}\n#na52-sheet .na52-stamp{margin:12px 0 10px; padding:11px 12px 10px; border-radius:14px; border:1px solid rgba(232,198,117,.28); background:linear-gradient(180deg, rgba(232,198,117,.10) 0%, rgba(232,198,117,.02) 100%);}\n#na52-sheet .na52-stamp-top{display:flex; align-items:center; gap:8px; flex-wrap:wrap;}\n#na52-sheet .na52-stamp-t{font-size:11px; font-weight:800; color:#E8C675; letter-spacing:.02em;}\n#na52-sheet .na52-stamp-v{margin-left:auto; font-size:12px; font-weight:700; color:#F7EBD2; white-space:nowrap;}\n#na52-sheet .na52-stamp-v b{color:#FFF4D2; font-weight:900; font-variant-numeric:tabular-nums;}\n#na52-sheet .na52-stamp-b{display:flex; align-items:center; gap:8px; margin-top:8px; flex-wrap:wrap;}\n#na52-sheet .na52-stamp-n{font-size:11px; font-weight:600; color:rgba(244,241,234,.62); white-space:nowrap;}\n.na52-badge{display:inline-flex; align-items:center; gap:4px; height:24px; padding:0 9px; border-radius:999px; border:1px solid rgba(232,198,117,.5); background:linear-gradient(180deg, rgba(232,198,117,.22), rgba(232,198,117,.06)); color:#FFEFC2; font-size:11px; font-weight:800; letter-spacing:-.01em; line-height:1; white-space:nowrap;}\n.na52-badge i{font-style:normal; font-size:12px; line-height:1;}\n.na52-badge[data-g=\"silver\"]{border-color:rgba(214,226,242,.62); background:linear-gradient(180deg, rgba(214,226,242,.24), rgba(214,226,242,.06)); color:#F2F6FF;}\n.na52-badge[data-g=\"gold\"]{border-color:rgba(255,214,120,.78); background:linear-gradient(180deg, rgba(255,214,120,.30), rgba(232,198,117,.10)); color:#FFF6DC;}\n.na52-badge[data-g=\"legend\"]{border-color:rgba(255,196,120,.9); background:linear-gradient(180deg, rgba(255,186,96,.34), rgba(232,198,117,.12)); color:#FFF3D8; box-shadow:0 0 16px -6px rgba(255,196,120,.8);}\n#na52-sheet .na52-cats{display:flex; flex-direction:column; gap:7px; margin-top:4px;}\n#na52-sheet .na52-cat{border:1px solid rgba(232,198,117,.20); border-radius:14px; background:rgba(255,255,255,.025); overflow:hidden;}\n#na52-sheet .na52-cat.is-cur{border-color:rgba(232,198,117,.55); background:linear-gradient(180deg, rgba(232,198,117,.10), rgba(232,198,117,.02));}\n#na52-sheet .na52-cat.is-done{border-color:rgba(232,198,117,.38);}\n#na52-sheet .na52-cat-h{display:flex; align-items:center; gap:8px; width:100%; min-height:44px; padding:9px 12px; margin:0; border:0; background:none; color:#F7EBD2; font-family:inherit; font-size:14px; font-weight:800; letter-spacing:-.02em; text-align:left; line-height:1.2; cursor:pointer;}\n#na52-sheet .na52-cat-n{display:inline-flex; align-items:center; gap:6px;}\n#na52-sheet .na52-chk{display:inline-flex; align-items:center; justify-content:center; width:17px; height:17px; border-radius:50%; background:linear-gradient(180deg,#F7E3A8,#D9A84E); color:#231602; font-size:11px; font-weight:900; font-style:normal; line-height:1;}\n#na52-sheet .na52-cat-c{margin-left:auto; font-size:10.5px; font-weight:600; color:rgba(244,241,234,.5); white-space:nowrap;}\n#na52-sheet .na52-cat-chev{font-style:normal; color:#E8C675; font-size:15px; line-height:1; transition:transform .18s ease;}\n#na52-sheet .na52-cat.is-open .na52-cat-chev{transform:rotate(90deg);}\n#na52-sheet .na52-cat-s{display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:6px; padding:0 10px 10px;}\n#na52-sheet .na52-cat-s[hidden]{display:none !important;}\n#na52-sheet .na52-sub{display:flex; align-items:center; justify-content:space-between; gap:4px; min-height:36px; padding:7px 10px; border-radius:10px; border:1px solid rgba(232,198,117,.22); background:rgba(255,255,255,.03); color:#EDE6D6; font-size:12px; font-weight:700; text-decoration:none !important; line-height:1.15; letter-spacing:-.02em;}\n#na52-sheet .na52-sub.is-done{border-color:rgba(232,198,117,.6); color:#FFF1C9; background:linear-gradient(180deg, rgba(232,198,117,.16), rgba(232,198,117,.04));}\n#na52-sheet .na52-sub.is-cur{border-color:rgba(255,224,150,.8);}\n#na52-sheet .na52-sub i{font-style:normal; color:#E8C675; line-height:1;}\n#na52-sheet .na52-sub .na52-schk{color:#F7E3A8; font-weight:900;}\n#na52-sheet .na52-sub-all{grid-column:1 / -1;}\n#na52-sheet .na52-sheet-foot{margin-top:10px; text-align:center; font-size:10.5px; color:rgba(244,241,234,.42);}\n\n/* ---- ⑤ 투표 완료 '펑!' 다음 부문 플로팅 바 ---- */\n#na52-bar{position:fixed; left:50%; bottom:calc(16px + env(safe-area-inset-bottom,0px)); transform:translate(-50%, 28px); z-index:9995;\n  display:flex; flex-direction:column; gap:7px; width:min(92vw, 460px); box-sizing:border-box; padding:10px 12px 11px; border-radius:18px;\n  border:1px solid rgba(232,198,117,.62);\n  background:radial-gradient(120% 140% at 50% -20%, rgba(232,198,117,.20) 0%, rgba(232,198,117,0) 60%), linear-gradient(180deg, #171a24 0%, #07090d 100%);\n  box-shadow:0 26px 50px -22px rgba(0,0,0,.98), 0 0 30px -12px rgba(232,198,117,.6), inset 0 1px 0 rgba(246,229,183,.16);\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em; color:#F7EBD2; text-align:left;\n  opacity:0; pointer-events:none; transition:opacity .26s ease, transform .26s cubic-bezier(.22,.7,.3,1);}\n#na52-bar.is-show{opacity:1; pointer-events:auto; transform:translate(-50%,0);}\n#na52-bar *{box-sizing:border-box;}\n#na52-bar .na52-bar-top{display:flex; align-items:center; gap:8px;}\n#na52-bar .na52-bar-stamp{flex:1 1 auto; min-width:0; font-size:11.5px; font-weight:700; color:#EBD9A8; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n#na52-bar .na52-bar-stamp b{color:#FFF4D2; font-weight:900;}\n#na52-bar .na52-bar-x{flex:0 0 24px; width:24px; height:24px; padding:0; border-radius:50%; border:1px solid rgba(232,198,117,.34); background:rgba(255,255,255,.04); color:#F4DFA6; font-size:11px; line-height:1; cursor:pointer;}\n#na52-bar .na52-bar-next{display:flex; align-items:center; justify-content:center; gap:6px; width:100%; height:42px; margin:0; border:1px solid rgba(255,224,150,.8) !important; border-radius:12px; cursor:pointer;\n  background:linear-gradient(180deg, #F7E3A8 0%, #E2BC6B 52%, #B98C3C 100%) !important; color:#231602 !important; font-family:inherit; font-size:13.5px; font-weight:900; letter-spacing:-.02em; line-height:1;\n  box-shadow:0 12px 24px -14px rgba(0,0,0,.9), inset 0 1px 0 rgba(255,255,255,.5);}\n#na52-bar .na52-bar-next i{font-style:normal; font-size:14px;}\n#na52-bar .na52-bar-foot{display:flex; align-items:center; gap:8px;}\n#na52-bar .na52-bar-cert{margin-left:auto; display:inline-flex; align-items:center; gap:4px; height:26px; padding:0 10px; margin:0; border-radius:999px; border:1px solid rgba(232,198,117,.45); background:rgba(255,255,255,.04); color:#F4DFA6; font-family:inherit; font-size:11.5px; font-weight:800; letter-spacing:-.01em; line-height:1; cursor:pointer;}\n#na52-bar .na52-bar-cert:active{transform:scale(.97);}\n@media (max-width:1023px){#na52-bar{bottom:calc(74px + env(safe-area-inset-bottom,0px));}}\nbody.na52-baron #na50-toast{bottom:calc(16px + 138px + env(safe-area-inset-bottom,0px));}\n@media (max-width:1023px){body.na52-baron #na50-toast{bottom:calc(74px + 138px + env(safe-area-inset-bottom,0px));}}\n@media (prefers-reduced-motion:reduce){\n  #na52-bar{transition:none;}\n  #na52-sheet .na52-panel,#na52-sheet .na52-dim{animation:none;}\n}\n\n\n/* ============================================================================\n   v5.3 (2026-12-25) — 그랜드 파이널 10종\n   ① 24시간 정각 순환 시계(JS) ② 전체 잠금 & 내 픽 강조 ③ 게스트 다크골드 팝업\n   ④ 1위 황금 콘페티 ⑤ 전광판 정밀 배치(윗줄 우측 · 아랫줄 좌측 LIVE · 구분선 0 · 22px 페더)\n   ⑥ PC 사이드바 다크 글래스 아코디언 ⑦ 24K 스포트라이트 문 열림 ⑧ Unite the World\n   ⑨ 실시간 팬레터 미니 유리 알림 ⑩ 토스트 큐(복사 완료 최우선)\n   ============================================================================ */\n\n/* ---- ⑤ 전광판 최종 정밀 배치 ---- */\n#na51-total .na51-head{flex-wrap:wrap !important; justify-content:flex-end !important; row-gap:5px; column-gap:10px; padding:12px 16px 8px !important;}\n#na51-total .na51-head #na-v49-cd{order:1; flex:1 1 100% !important; justify-content:flex-end !important; gap:40px !important;}\n#na51-total .na51-head .na51-live{order:2; flex:0 0 100% !important; justify-content:flex-start !important; margin-top:1px;}\n#na51-total .na51-head #na-v49-cd .na49-cd-r::before{content:none !important; display:none !important;}\n#na51-total #survey-board .na-nq-row{-webkit-mask-image:linear-gradient(to right, transparent 0, #000 22px, #000 calc(100% - 22px), transparent 100%) !important;\n  mask-image:linear-gradient(to right, transparent 0, #000 22px, #000 calc(100% - 22px), transparent 100%) !important;}\n@media (max-width:640px){\n  #na51-total .na51-head{padding:8px 12px 6px !important; row-gap:4px; column-gap:6px;}\n  #na51-total .na51-head #na-v49-cd{gap:20px !important;}\n}\n@media (max-width:379px){\n  #na51-total .na51-head #na-v49-cd{gap:14px !important;}\n}\n\n/* ---- [steer 12-25] 모바일 드롭다운 [26년 12월▾] 화살표 간격 · 전광판 모바일 여유 · 🧭 FAB 위치 ---- */\n@media (max-width:1023px){\n  body.na52-on #month-select .month-for-mobile{width:132px !important;}\n  body.na52-on #month-select .awards-container2{width:calc(100% - 132px) !important;}\n  body.na52-on .mobile-m-buttn select#mobile_year_month,\n  body.na52-on .mobile-m-buttn select.awards-btn-title2,\n  body.na52-on select.awards-btn-title2{\n    padding:0 30px 0 12px !important; font-size:15px !important;\n    background-position:right 10px center !important; background-size:9px 7px !important;\n    text-overflow:ellipsis !important;\n  }\n  body.na52-on .mobile-m-buttn select option{padding-right:20px;}\n}\n#na52-fab{transition:opacity .18s ease;}\n@media (max-width:1023px){ body.na52-on #na52-fab{bottom:calc(86px + env(safe-area-inset-bottom,0px)) !important;} }\nbody.na53-fabhide #na52-fab{opacity:0 !important; visibility:hidden !important; pointer-events:none !important;}\n\n/* ---- ② 전체 잠금 & 내 픽 강조 ---- */\n#p5-root .p5-cta.is-mypick, #p5-root .p5-vote.is-mypick{cursor:pointer; opacity:1 !important;\n  border:1px solid rgba(255,232,170,.95) !important; color:#2A1B02 !important;\n  background:linear-gradient(100deg,#E3BC6A 0%,#FFF3C4 16%,#D9A84E 34%,#FFF6D8 52%,#E8C675 70%,#FFF3C4 86%,#D9A84E 100%) !important;\n  background-size:220% 100% !important;\n  box-shadow:0 14px 30px -14px rgba(232,198,117,.85), 0 0 22px -6px rgba(255,226,155,.8), inset 0 1px 0 rgba(255,255,255,.72) !important;\n  animation:na53_shimmer 2.8s linear infinite;}\n#p5-root .p5-vote.is-mypick{display:inline-flex !important; align-items:center; justify-content:center;}\n#p5-root .p5-cta.is-mypick b, #p5-root .p5-vote.is-mypick b{font-weight:900; color:#2A1B02 !important; white-space:nowrap; text-shadow:0 1px 0 rgba(255,247,220,.55);}\n#p5-root .p5-cta.is-mypick em, #p5-root .p5-vote.is-mypick em{display:none !important;}\n@keyframes na53_shimmer{0%{background-position:0% 0;} 100%{background-position:220% 0;}}\n#p5-root .p5-cta.is-done, #p5-root .p5-vote.is-done{display:inline-flex !important; align-items:center; justify-content:center; cursor:pointer; opacity:1 !important;\n  border:1px solid rgba(148,155,170,.38) !important; color:#C9CFDC !important;\n  background:linear-gradient(180deg,#2B2F39 0%,#1B1E26 55%,#14161C 100%) !important;\n  box-shadow:0 8px 16px -12px rgba(0,0,0,.95), inset 0 1px 0 rgba(255,255,255,.07) !important;}\n#p5-root .p5-cta.is-done b, #p5-root .p5-vote.is-done b{font-weight:800; white-space:nowrap; color:#C9CFDC !important;}\n#p5-root .p5-cta.is-done em, #p5-root .p5-vote.is-done em{display:none !important;}\n#p5-root .p5-card:has(.p5-vote.is-mypick){border-color:rgba(255,226,155,.55) !important;}\n#p5-root .p5-pod:has(.p5-cta.is-mypick){border-color:rgba(255,226,155,.66) !important;}\n#p5-root .p5-card:has(.p5-vote.is-done){border-color:rgba(255,255,255,.10) !important;}\n@media (prefers-reduced-motion:reduce){\n  #p5-root .p5-cta.is-mypick, #p5-root .p5-vote.is-mypick{animation:none !important;}\n}\n\n/* ---- ③ 게스트 다크 골드 유리 팝업 ---- */\n#na53-guest{position:fixed; inset:0; z-index:10000; display:flex; align-items:center; justify-content:center; font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em; text-align:center;}\n#na53-guest .na53-guest-dim{position:absolute; inset:0; background:rgba(4,6,10,.72); -webkit-backdrop-filter:blur(4px); backdrop-filter:blur(4px);}\n#na53-guest .na53-guest-box{position:relative; width:min(88vw,340px); box-sizing:border-box; padding:26px 22px 18px; border-radius:20px; color:#F7EBD2;\n  border:1px solid rgba(232,198,117,.55);\n  background:radial-gradient(120% 90% at 50% 0%, rgba(232,198,117,.20) 0%, rgba(232,198,117,0) 62%), linear-gradient(180deg,#181b25 0%,#080a0f 100%);\n  box-shadow:0 40px 80px -30px rgba(0,0,0,.98), 0 0 40px -14px rgba(232,198,117,.55), inset 0 1px 0 rgba(246,229,183,.18);\n  animation:na53_pop .22s cubic-bezier(.22,.7,.3,1) both;}\n@keyframes na53_pop{0%{opacity:0; transform:translateY(12px) scale(.96);} 100%{opacity:1; transform:none;}}\n#na53-guest .na53-guest-ic{font-size:34px; line-height:1; text-shadow:0 0 22px rgba(232,198,117,.6);}\n#na53-guest .na53-guest-t{margin-top:10px; font-size:17px; font-weight:900; color:#FFF3D2; letter-spacing:-.02em;}\n#na53-guest .na53-guest-s{margin-top:8px; font-size:12px; font-weight:600; color:rgba(244,241,234,.62); line-height:1.45;}\n#na53-guest .na53-guest-b{display:flex; gap:8px; margin-top:18px;}\n#na53-guest .na53-guest-b button{flex:1 1 0; height:42px; margin:0; border-radius:12px; font-family:inherit; font-size:13.5px; font-weight:900; letter-spacing:-.02em; line-height:1; cursor:pointer;}\n#na53-guest .na53-guest-ok{border:1px solid rgba(255,224,150,.8); background:linear-gradient(180deg,#F7E3A8 0%,#E2BC6B 52%,#B98C3C 100%); color:#231602;}\n#na53-guest .na53-guest-x{border:1px solid rgba(232,198,117,.34); background:rgba(255,255,255,.04); color:#F4DFA6;}\n@media (prefers-reduced-motion:reduce){ #na53-guest .na53-guest-box{animation:none;} }\n\n/* ---- ④ 1위 전용 황금 종이꽃가루(콘페티) ---- */\n#na51-fx .na51-cf{position:fixed; top:-20px; display:block; border-radius:1px; opacity:0; pointer-events:none; will-change:transform,opacity;\n  box-shadow:0 0 6px rgba(255,226,155,.55);\n  animation:na53_cfFall var(--cfd,2s) cubic-bezier(.3,.08,.62,1) var(--cfdl,0s) both;}\n@keyframes na53_cfFall{\n  0%{opacity:0; transform:translate3d(0,-12px,0) rotate(0deg);}\n  8%{opacity:1;}\n  85%{opacity:1;}\n  100%{opacity:0; transform:translate3d(var(--cfx,0px), 106vh, 0) rotate(var(--cfr,360deg));}\n}\n@media (prefers-reduced-motion:reduce){ #na51-fx .na51-cf{display:none !important; animation:none !important;} }\n\n/* ---- ⑥ PC 왼쪽 사이드바 럭셔리 다크 글래스 아코디언 (≥1024px) ---- */\n@media (min-width:1024px){\n  #aside-nav .main-nav{margin:0 !important; padding:0 !important; border:0 !important; border-radius:0 !important; background:none !important; letter-spacing:-.03em;}\n  #aside-nav .main-nav > li{margin:0 !important; padding:0 !important; border:1px solid rgba(232,198,117,.13) !important; border-radius:10px !important; overflow:hidden;\n    background:linear-gradient(180deg, rgba(255,255,255,.045) 0%, rgba(255,255,255,.012) 100%); transition:border-color .18s ease, box-shadow .18s ease;}\n  #aside-nav .main-nav > li + li{margin-top:6px !important;}\n  #aside-nav .main-nav > li > a{position:relative; display:flex !important; align-items:center; width:100%; box-sizing:border-box; min-height:42px; margin:0 !important; padding:0 12px 0 16px !important;\n    font-size:13.5px !important; font-weight:800 !important; letter-spacing:-.02em; line-height:1; color:#EDE5D2 !important; text-decoration:none !important;\n    transition:transform .18s ease, color .18s ease;}\n  #aside-nav .main-nav > li > a::before{content:'' !important; position:absolute; left:6px; top:50%; width:3px; height:0; margin:0; border-radius:2px;\n    background:linear-gradient(180deg,#FFF3C8 0%,#D9A84E 100%) !important; background-image:linear-gradient(180deg,#FFF3C8 0%,#D9A84E 100%) !important;\n    opacity:0; transform:translateY(-50%); box-shadow:0 0 10px rgba(232,198,117,.8); transition:height .18s ease, opacity .18s ease;}\n  #aside-nav .main-nav > li > a::after{content:'→'; margin-left:auto; padding-left:8px; font-size:12px; font-weight:800; color:#E8C675; opacity:0; transform:translateX(-4px); transition:opacity .18s ease, transform .18s ease;}\n  #aside-nav .main-nav > li > a:hover, #aside-nav .main-nav > li > a:focus-visible{color:#FFF4D2 !important; transform:translateX(4px); outline:none !important;}\n  #aside-nav .main-nav > li > a:hover::after, #aside-nav .main-nav > li > a:focus-visible::after{opacity:1; transform:translateX(0);}\n  #aside-nav .main-nav > li.is-cur{border-color:rgba(232,198,117,.42) !important; box-shadow:0 0 22px -10px rgba(232,198,117,.55), inset 0 1px 0 rgba(255,244,214,.10);}\n  #aside-nav .main-nav > li.is-cur > a{color:#FFF6DC !important;}\n  #aside-nav .main-nav > li.is-cur > a::before{height:18px; opacity:1;}\n  #aside-nav .main-nav > li.is-open > a::after{opacity:.85; transform:rotate(90deg);}\n  #aside-nav .main-nav > li > ul.sub{display:none !important; margin:0 !important; padding:2px 8px 9px 16px !important;}\n  #aside-nav .main-nav > li.is-open > ul.sub{display:flex !important; flex-direction:column; gap:3px;}\n  #aside-nav .main-nav ul.sub > li{margin:0 !important; line-height:1;}\n  #aside-nav .main-nav ul.sub > li + li{margin-top:0 !important;}\n  #aside-nav .main-nav ul.sub > li > a{display:flex; align-items:center; justify-content:space-between; width:100%; box-sizing:border-box; padding:7px 10px !important; border-radius:8px;\n    font-size:12.5px !important; font-weight:600 !important; line-height:1.1; color:rgba(237,229,210,.72) !important; text-decoration:none !important; text-align:left;\n    transition:transform .16s ease, color .16s ease, background .16s ease;}\n  #aside-nav .main-nav ul.sub > li > a:hover, #aside-nav .main-nav ul.sub > li > a:focus-visible{color:#FFE9B0 !important; background:rgba(232,198,117,.10); transform:translateX(4px); outline:none !important;}\n  #aside-nav .main-nav ul.sub > li > a.active, #aside-nav .main-nav ul.sub > li > a.on{padding:7px 10px !important; border-radius:8px !important; font-weight:800 !important;\n    color:#231602 !important; line-height:1.1 !important; text-align:left !important; background:linear-gradient(180deg,#F7E3A8 0%,#D9A84E 100%) !important;}\n\n  #aside-nav .etc-nav{margin:14px 0 0 !important; padding:12px 0 0 !important; border-top:1px solid rgba(232,198,117,.30) !important;}\n  #aside-nav .etc-nav li{display:block; width:100%; margin:0 !important; padding:0 !important; border:0 !important; border-radius:0 !important; background:none !important;}\n  #aside-nav .etc-nav li + li{margin-top:2px !important;}\n  #aside-nav .etc-nav li > a{display:flex; align-items:center; width:100%; box-sizing:border-box; padding:8px 8px 8px 10px !important; border-radius:8px; font-size:12.5px !important; font-weight:600 !important;\n    line-height:1.1; color:#D8CFB8 !important; text-decoration:none !important; transition:transform .16s ease, color .16s ease, background .16s ease;}\n  #aside-nav .etc-nav li > a::after{content:'→'; margin-left:auto; font-size:11px; font-weight:800; color:#E8C675; opacity:0; transform:translateX(-4px); transition:opacity .16s ease, transform .16s ease;}\n  #aside-nav .etc-nav li > a:hover, #aside-nav .etc-nav li > a:focus-visible{color:#FFE9B0 !important; background:rgba(232,198,117,.08); transform:translateX(4px); outline:none !important;}\n  #aside-nav .etc-nav li > a:hover::after, #aside-nav .etc-nav li > a:focus-visible::after{opacity:1; transform:translateX(0);}\n  #aside-nav .etc-nav li.na52-sideshare{margin:0 0 2px !important;}\n  #aside-nav .na52-sideshare .na50-shbtn{display:flex !important; width:100% !important; height:36px !important; padding:0 10px !important; border-radius:8px !important; justify-content:flex-start !important; gap:6px !important;\n    border:0 !important; background:none !important; box-shadow:none !important; color:#E8C675 !important; font-size:12.5px !important; font-weight:800 !important; transition:transform .16s ease, color .16s ease, background .16s ease;}\n  #aside-nav .na52-sideshare .na50-shbtn:hover, #aside-nav .na52-sideshare .na50-shbtn[aria-expanded=\"true\"]{color:#FFE9B0 !important; background:rgba(232,198,117,.08) !important; transform:translateX(4px);}\n  #aside-nav .na52-sideshare .na50-shic{font-size:13px !important;}\n  #aside-nav #awards-search{margin:12px 0 0 !important; padding:0 !important; text-align:left !important;}\n  #aside-nav #awards-search .award-search-form{padding:0 8px !important; background:rgba(255,255,255,.03) !important; border:1px solid rgba(232,198,117,.16) !important; border-radius:10px !important;}\n  #aside-nav #awards-search .award-search-form input#search{width:calc(100% - 30px) !important; padding:9px 6px !important; font-size:12.5px !important; color:#EDE5D2 !important; background:transparent !important; box-shadow:none !important;}\n  #aside-nav #awards-search .award-search-form input#search::placeholder{color:rgba(237,229,210,.45) !important;}\n  #aside-nav #awards-search .award-search-form button[onclick]{width:30px !important; height:36px !important; font-size:16px !important; color:#E8C675 !important;}\n  #aside-nav #login{margin:10px 0 0 !important; padding:0 !important; border:0 !important; border-radius:0 !important; background:none !important;}\n  #aside-nav #login a{display:flex !important; align-items:center; justify-content:center; width:100%; box-sizing:border-box; height:36px; border-radius:10px; border:1px solid rgba(232,198,117,.30) !important; background:rgba(232,198,117,.06) !important; color:#F7E3A8 !important; font-size:12.5px !important; font-weight:800 !important; text-decoration:none !important;}\n  #aside-nav #login a:hover{color:#FFF4D2 !important; background:rgba(232,198,117,.14) !important;}\n}\n\n/* ---- ⑧ footer Unite the World 다크 골드 배지 ---- */\nbody.na53-on #awards-footer .footer-logo > img{display:none !important;}\nbody.na53-on #awards-footer .footer-info .footer-logo{flex:0 0 150px !important;}\n#na53-flogo{display:inline-flex; flex-direction:column; align-items:center; gap:1px; padding:2px 0; text-align:center; line-height:1;}\n#na53-flogo .na53-fl-tr{display:block; width:auto; height:86px; margin:0 auto 5px; filter:drop-shadow(0 10px 16px rgba(0,0,0,.65));}\n#na53-flogo .na53-fl-a{display:block; font-family:'Noto Serif KR', Georgia, serif; font-style:italic; font-weight:800; font-size:16px; letter-spacing:.01em; white-space:nowrap;\n  background:linear-gradient(180deg,#FFF4CE 0%,#E8C675 52%,#B98C3C 100%); -webkit-background-clip:text; background-clip:text; color:transparent;}\n#na53-flogo .na53-fl-b{display:block; margin-top:3px; font-family:'Noto Sans KR', Arial, sans-serif; font-weight:900; font-size:16px; letter-spacing:.02em; white-space:nowrap;\n  background:linear-gradient(180deg,#FFF4CE 0%,#E8C675 52%,#B98C3C 100%); -webkit-background-clip:text; background-clip:text; color:transparent;}\n@media (max-width:640px){\n  #na53-flogo .na53-fl-tr{height:104px;}\n  #na53-flogo .na53-fl-a{font-size:19px;}\n  #na53-flogo .na53-fl-b{font-size:19px;}\n}\n\n/* ---- ⑨ 실시간 팬레터 미니 유리 알림 ---- */\n#na53-note{position:fixed; left:18px; bottom:18px; z-index:9991; width:260px; max-width:calc(100vw - 24px); box-sizing:border-box; padding:10px 30px 10px 13px; border-radius:14px;\n  border:1px solid rgba(232,198,117,.5);\n  background:radial-gradient(120% 120% at 0% 0%, rgba(232,198,117,.16) 0%, rgba(232,198,117,0) 60%), linear-gradient(180deg,#181b25 0%,#080a0f 100%);\n  box-shadow:0 22px 44px -20px rgba(0,0,0,.98), 0 0 26px -12px rgba(232,198,117,.55), inset 0 1px 0 rgba(246,229,183,.16);\n  font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif; letter-spacing:-.02em; color:#F7EBD2; text-align:left; cursor:pointer;\n  opacity:0; transform:translateY(10px); transition:opacity .3s ease, transform .3s ease; pointer-events:none;}\n#na53-note.is-show{opacity:1; transform:none; pointer-events:auto;}\n#na53-note .na53-note-t{display:block; font-size:11px; font-weight:800; color:#E8C675; letter-spacing:.01em;}\n#na53-note .na53-note-m{display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; margin-top:3px; font-size:12px; font-weight:700; line-height:1.35; color:#FFF1D2; word-break:keep-all;}\n#na53-note .na53-note-n{display:block; margin-top:3px; font-size:10.5px; font-weight:600; color:rgba(244,241,234,.5); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;}\n#na53-note .na53-note-x{position:absolute; right:5px; top:5px; width:22px; height:22px; margin:0; padding:0; border-radius:50%; border:1px solid rgba(232,198,117,.3); background:rgba(255,255,255,.04); color:#F4DFA6; font-size:10px; line-height:1; cursor:pointer;}\n@media (prefers-reduced-motion:reduce){ #na53-note{transition:none;} }\n\n/* ---- ⑩ 토스트 큐 보조 ---- */\n#na50-toast.is-2l{border-radius:16px; padding:11px 16px 10px;}\n#na50-toast .na53-tsub{display:block; margin-top:3px; font-size:11.5px; font-weight:700; color:rgba(247,227,168,.85); letter-spacing:-.01em;}\n#na50-toast.is-tap{pointer-events:auto; cursor:pointer;}\n\n/* ===== v5.3.1 (2026-12-25) 중복 부문명 삭제 · 39개 한국어 이름 복원 ===== */\n/* 부제가 비면(중복 부문명 삭제 후) 자리도 깔끔히 비움 */\n#p5-root .p5-en:empty{display:none;}\n#p5-root .p5-cnm i:empty{display:none;}\n/* 긴 한국어 공식 제목(열녀박씨 계약결혼뎐·이상한 변호사 우영우 등)이 시상대에서 자연스럽게 2줄로 앉도록 */\n#p5-root .p5-name{overflow-wrap:anywhere; max-width:100%; text-wrap:balance;}\n/* 리스트 카드 제목 — 한국어 이름이 길어도 말줄임으로 잘리지 않게 */\n#p5-root .p5-cnm b{min-width:0;}\n\n/* ===== v5.3.1 — 24K 골드 문 열림/플래시 제거 → 0.17s 은은한 opacity 페이드 등장 ===== */\n@keyframes na531_fadein{from{opacity:0}to{opacity:1}}\nhtml.na531-in #na-v4tv-wrap,\nhtml.na531-in #na51-total,\nhtml.na531-in #p5-root,\nhtml.na531-in #na-bot-v1{animation:na531_fadein .17s ease-out both;}\n@media (prefers-reduced-motion:reduce){\n  html.na531-in #na-v4tv-wrap, html.na531-in #na51-total, html.na531-in #p5-root, html.na531-in #na-bot-v1{animation:none !important;}\n}\n\n/* ===== v5.3.1 — PC 왼쪽 사이드바 10개 부문 헤더 샴페인 골드 강조 (기본 전체 펼침은 sideAccV531) ===== */\n@media (min-width:1024px){\n  #aside-nav .main-nav > li > a{color:#E2BE6E !important;}\n  #aside-nav .main-nav > li.is-cur > a{color:#F4D48C !important;}\n  #aside-nav .main-nav > li > a:hover, #aside-nav .main-nav > li > a:focus-visible{color:#FFE9B0 !important;}\n  #aside-nav .main-nav > li.is-cur{border-color:rgba(232,198,117,.52) !important;}\n}\n\n/* ===== v5.3.1 — TV 영상 재생 중(.is-playing) iframe을 '오늘의 경제' 바(.econ) 위로 올림 → 자막·유튜브 컨트롤 가림 0px ===== */\n#na-v4tv-v1.is-playing .nframe{height:calc(100% - var(--tkh)) !important; bottom:var(--tkh) !important;}\n";
  var HC='highrp'+'m';
  var H="<div id=\"na-v4tv-v1\" role=\"region\" aria-label=\"네티즌 어워즈 × CBC TV — 오늘의 경제 1줄 롤링\">\n<div class=\"haloB\" aria-hidden=\"true\"></div>\n<div class=\"panelB\">\n<div class=\"screen\">\n<img class=\"screen-img is-on\" data-ch=\"0\" src=\"https://cbcnews-widget.github.io/na-widget/thumb_v4_ch1.jpg?v=43\" width=\"1280\" height=\"720\" alt=\"지금은? 변우석 1위 | 12/23 단박에 베스트 13 몰아보기 — 단박 CBC\" loading=\"eager\" decoding=\"async\">\n<img class=\"screen-img\" data-ch=\"1\" src=\"https://cbcnews-widget.github.io/na-widget/thumb_v4_ch2.jpg?v=46\" width=\"1280\" height=\"720\" alt=\"별밤 속으로 · 음악다방 — 비 오는 카페 피아노 — 단박 CBC\" loading=\"lazy\" decoding=\"async\">\n<img class=\"screen-img\" data-ch=\"2\" src=\"https://cbcnews-widget.github.io/na-widget/thumb_v4_ch3.jpg?v=47\" width=\"1280\" height=\"720\" alt=\"작은 아씨들 겨울밤 낭독 35분 — 난롯가에서 듣는 크리스마스 이야기 | 별밤 책방 4호 · DJ 정윤슬 — 단박 CBC\" loading=\"lazy\" decoding=\"async\">\n<span class=\"glass\" aria-hidden=\"true\"></span>\n<span class=\"glass-sweep\" aria-hidden=\"true\"></span>\n<span class=\"chan-flash\" aria-hidden=\"true\"></span>\n<a class=\"hit\" href=\"https://www.youtube.com/watch?v=JE3YEFVou5w&amp;utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_video&amp;utm_content=ch1\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"2|video|ch1_video\" data-url=\"https://www.youtube.com/watch?v=JE3YEFVou5w\" aria-label=\"지금은? 변우석 1위 | 12/23 단박에 베스트 13 몰아보기 — TV 화면에서 바로 재생\"></a>\n<div class=\"screen-foot\">\n<span class=\"play\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" focusable=\"false\"><path d=\"M8 5.4v13.2L19 12z\"/></svg></span>\n</div>\n<div class=\"econ\" aria-label=\"오늘의 경제 — 1줄 롤링 속보\">\n<span class=\"econ-label\"><i class=\"econ-glint\" aria-hidden=\"true\"></i>오늘의 경제</span>\n<div class=\"econ-stage\">\n<a class=\"econ-item\" href=\"https://www.cbci.co.kr/news/articleView.html?idxno=636889&amp;utm_source=cbci_survey&amp;utm_medium=transfer&amp;utm_campaign=__HC__&amp;utm_content=pos1\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"1|article|pos1\" data-url=\"https://www.cbci.co.kr/news/articleView.html?idxno=636889\"><span class=\"econ-cat\">환급금</span><span class=\"econ-txt\">건강보험 환급금 0원, 병원비 500만원 써도 못 받는 이유는?…2026년 본인부담상한액</span><span class=\"econ-sheen\" aria-hidden=\"true\"></span></a>\n<a class=\"econ-item\" href=\"https://www.cbci.co.kr/news/articleView.html?idxno=638451&amp;utm_source=cbci_survey&amp;utm_medium=transfer&amp;utm_campaign=__HC__&amp;utm_content=pos2\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"1|article|pos2\" data-url=\"https://www.cbci.co.kr/news/articleView.html?idxno=638451\"><span class=\"econ-cat\">지원금</span><span class=\"econ-txt\">정부, 내년 서민금융 31조 투입…&#x27;민생지킴크레딧&#x27; 신설·햇살론 이자 절반 환급</span><span class=\"econ-sheen\" aria-hidden=\"true\"></span></a>\n<a class=\"econ-item\" href=\"https://www.cbci.co.kr/news/articleView.html?idxno=638203&amp;utm_source=cbci_survey&amp;utm_medium=transfer&amp;utm_campaign=__HC__&amp;utm_content=pos3\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"1|article|pos3\" data-url=\"https://www.cbci.co.kr/news/articleView.html?idxno=638203\"><span class=\"econ-cat\">복지</span><span class=\"econ-txt\">2027년 근로장려금 달력…지급 예정 주시,5월엔 정기</span><span class=\"econ-sheen\" aria-hidden=\"true\"></span></a>\n</div>\n<span class=\"econ-dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n<span class=\"econ-go\" aria-hidden=\"true\">›</span>\n</div>\n<div class=\"osd\">\n<div class=\"osd-brand\" aria-hidden=\"true\">\n<span class=\"onair-dot\"></span><span class=\"onair-txt\">ON AIR</span><span class=\"osd-sep\"></span><span class=\"osd-name\"><span class=\"osd-full\">네티즌 어워즈 × CBC TV</span><span class=\"osd-short\">CBC TV</span></span>\n</div>\n<button type=\"button\" class=\"pclose\" aria-label=\"재생 닫기\" title=\"닫기\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button>\n<nav class=\"chbar\" aria-label=\"CBC TV 채널 전환\">\n<button type=\"button\" class=\"ch-chip is-on\" data-ch=\"0\" data-track=\"2|ch|ch1\" data-url=\"https://www.youtube.com/watch?v=JE3YEFVou5w\" title=\"CH1 단박 CBC · 베스트13\" aria-label=\"CH1 단박 CBC — 지금은? 변우석 1위 | 12/23 단박에 베스트 13 몰아보기\" aria-pressed=\"true\"><i class=\"ch-dot\" style=\"--ac:#8F7BF2\" aria-hidden=\"true\"></i><b class=\"ch-num\">CH1</b><span class=\"ch-name\"><span class=\"ch-long\">베스트13</span><span class=\"ch-short\">베스트</span></span></button>\n<button type=\"button\" class=\"ch-chip\" data-ch=\"1\" data-track=\"2|ch|ch2\" data-url=\"https://www.youtube.com/watch?v=jfwqIWDnj4I\" title=\"CH2 단박 CBC · 별밤 속으로 · 음악다방 — 비 오는 카페 피아노\" aria-label=\"CH2 단박 CBC — 별밤 속으로 · 음악다방 — 비 오는 카페 피아노\" aria-pressed=\"false\"><i class=\"ch-dot\" style=\"--ac:#E8B34B\" aria-hidden=\"true\"></i><b class=\"ch-num\">CH2</b><span class=\"ch-name\"><span class=\"ch-long\">음악다방</span><span class=\"ch-short\">음악</span></span></button>\n<button type=\"button\" class=\"ch-chip\" data-ch=\"2\" data-track=\"2|ch|ch3\" data-url=\"https://www.youtube.com/watch?v=fW1IsAyUQCo\" title=\"CH3 단박 CBC · 별밤 책방 — 작은 아씨들 겨울밤\" aria-label=\"CH3 단박 CBC — 작은 아씨들 겨울밤 낭독 35분 — 난롯가에서 듣는 크리스마스 이야기 | 별밤 책방 4호 · DJ 정윤슬\" aria-pressed=\"false\"><i class=\"ch-dot\" style=\"--ac:#5CC8FF\" aria-hidden=\"true\"></i><b class=\"ch-num\">CH3</b><span class=\"ch-name\"><span class=\"ch-long\">별밤책방</span><span class=\"ch-short\">책방</span></span></button>\n</nav>\n</div>\n</div>\n</div>\n<div class=\"chinB\">\n<span class=\"chin-side\" aria-hidden=\"true\"></span>\n<div class=\"chin-mid\"><span class=\"pwr-led\" aria-hidden=\"true\"></span><img class=\"chin-mark\" src=\"data:image/png;base64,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\" alt=\"\" aria-hidden=\"true\" width=\"68\" height=\"72\"><span class=\"chin-brand\">CBC OFFICIAL</span></div>\n<nav class=\"sns\" aria-label=\"CBC뉴스 5대 SNS 바로가기\">\n<a class=\"sbtn\" href=\"https://x.com/CBCNEWS0000?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_x\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_x\" data-url=\"https://x.com/CBCNEWS0000\" title=\"X · @CBCNEWS0000\" aria-label=\"CBC뉴스 X @CBCNEWS0000 — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.threads.com/@cbcnews_netizenawards?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_threads\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_threads\" data-url=\"https://www.threads.com/@cbcnews_netizenawards\" title=\"Threads · @cbcnews_netizenawards\" aria-label=\"CBC뉴스 Threads @cbcnews_netizenawards — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.facebook.com/cbcnewsnetizenawards/?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_facebook\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_facebook\" data-url=\"https://www.facebook.com/cbcnewsnetizenawards/\" title=\"Facebook · CBC뉴스\" aria-label=\"CBC뉴스 Facebook CBC뉴스 — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.instagram.com/cbcnews_netizenawards/?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_instagram\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_instagram\" data-url=\"https://www.instagram.com/cbcnews_netizenawards/\" title=\"Instagram · @cbcnews_netizenawards\" aria-label=\"CBC뉴스 Instagram @cbcnews_netizenawards — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.tiktok.com/@cbcnews_official?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_tiktok\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_tiktok\" data-url=\"https://www.tiktok.com/@cbcnews_official\" title=\"TikTok · @cbcnews_official\" aria-label=\"CBC뉴스 TikTok @cbcnews_official — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg></span></a>\n</nav>\n</div>\n</div>";
  var DATA=[{"id": "JE3YEFVou5w", "href": "https://www.youtube.com/watch?v=JE3YEFVou5w&utm_source=cbci_survey&utm_medium=widget_v4_rolling_b&utm_campaign=tv_video&utm_content=ch1", "title": "지금은? 변우석 1위 | 12/23 단박에 베스트 13 몰아보기", "meta": "<b>단박 CBC</b> · 9:19", "aria": "지금은? 변우석 1위 | 12/23 단박에 베스트 13 몰아보기 — TV 화면에서 바로 재생", "track": "2|video|ch1_video"}, {"id": "jfwqIWDnj4I", "href": "https://www.youtube.com/watch?v=jfwqIWDnj4I&utm_source=cbci_survey&utm_medium=widget_v4_rolling_b&utm_campaign=tv_video&utm_content=ch2", "title": "별밤 속으로 · 음악다방 — 비 오는 카페 피아노", "meta": "<b>단박 CBC</b> · 55:54", "aria": "별밤 속으로 · 음악다방 — 비 오는 카페 피아노 — TV 화면에서 바로 재생", "track": "2|video|ch2_video"}, {"id": "fW1IsAyUQCo", "href": "https://www.youtube.com/watch?v=fW1IsAyUQCo&utm_source=cbci_survey&utm_medium=widget_v4_rolling_b&utm_campaign=tv_video&utm_content=ch3", "title": "작은 아씨들 겨울밤 낭독 35분 — 난롯가에서 듣는 크리스마스 이야기 | 별밤 책방 4호 · DJ 정윤슬", "meta": "<b>단박 CBC</b> · 34:35", "aria": "작은 아씨들 겨울밤 낭독 35분 — 난롯가에서 듣는 크리스마스 이야기 | 별밤 책방 4호 · DJ 정윤슬 — TV 화면에서 바로 재생", "track": "2|video|ch3_video"}];
  var LOGO_H="<div class=\"nab nab--H\" data-skin=\"gold\" role=\"img\" aria-label=\"Unite the World NETIZEN AWARDS\"><span class=\"nab-edge\"></span><div class=\"nab-hwrap\"><div class=\"nab-trophy\"><img class=\"nab-trophy-img\" src=\"https://cbcnews-widget.github.io/na-widget/official_trophy_v4.png?v=53\" alt=\"\" loading=\"eager\" decoding=\"async\"><span class=\"nab-sheen\"><i></i></span><span class=\"nab-spark s1\"></span><span class=\"nab-spark s2\"></span><span class=\"nab-spark s3\"></span></div><div class=\"nab-copy\"><div class=\"nab-hrow\"><span class=\"nab-eyebrow\">Unite the World</span><span class=\"nab-hrule\"></span></div><div class=\"nab-title\">Netizen Awards</div></div></div><span class=\"nab-base\"></span></div>";
  var ROTATE_MS=7500;
  var root=null, wrap=null;

  function bindClicks(el){
    try{
      if(!el||el.getAttribute('data-na4-bind')==='1'){return;}
      el.setAttribute('data-na4-bind','1');
      el.addEventListener('click',function(ev){try{
        var t=ev.target;
        while(t&&t!==el&&!(t.getAttribute&&t.getAttribute('data-track'))){t=t.parentNode;}
        if(!t||t===el||!t.getAttribute){return;}
        var tr=t.getAttribute('data-track')||'';
        var p=tr.split('|');
        var href=t.getAttribute('href')||t.getAttribute('data-url')||'';
        if(typeof window.gtag==='function'){
          window.gtag('event','na_widget_click',{tier:p[0]||'',target:p[1]||'',label:p[2]||'',link_url:href});
        }
      }catch(e2){}},false);
    }catch(e){}
  }

  function setup(el){
    try{
      var imgs=el.querySelectorAll('.screen-img');
      var chips=el.querySelectorAll('.ch-chip');
      var hit=el.querySelector('.hit');
      var titleEl=el.querySelector('.screen-title');
      var metaEl=el.querySelector('.screen-meta');
      var screenEl=el.querySelector('.screen');
      var pclose=el.querySelector('.pclose');
      var cur=0, timer=null, stopped=false, flashT=null;
      var iframe=null, playing=false;

      function stopAuto(){
        stopped=true;
        if(timer){clearInterval(timer);timer=null;}
      }
      function embedSrc(d){
        return 'https://www.youtube.com/embed/'+d.id+'?autoplay=1&rel=0&modestbranding=1&playsinline=1';
      }
      function playVideo(i){
        try{
          var idx=(i==null?cur:i);
          idx=((idx%DATA.length)+DATA.length)%DATA.length;
          stopAuto();
          if(idx!==cur){apply(idx,false);}
          var d=DATA[idx];
          if(!screenEl||!d){return;}
          if(!iframe){
            iframe=document.createElement('iframe');
            iframe.className='nframe';
            iframe.setAttribute('frameborder','0');
            iframe.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
            iframe.setAttribute('allowfullscreen','');
            iframe.setAttribute('title',d.title);
            screenEl.insertBefore(iframe,screenEl.firstChild);
          }
          iframe.setAttribute('title',d.title+' — CBC TV');
          iframe.setAttribute('src',embedSrc(d));
          playing=true;
          el.classList.add('is-playing');
        }catch(e0){}
      }
      function closePlayer(){
        try{
          playing=false;
          el.classList.remove('is-playing');
          if(iframe&&iframe.parentNode){iframe.parentNode.removeChild(iframe);}
          iframe=null;
          apply(cur,false);
        }catch(e0){}
      }
      function apply(i,withFlash){
        try{
          if(i==null||i===cur){i=cur;}
          cur=(i+DATA.length)%DATA.length;
          var d=DATA[cur];
          for(var k=0;k<imgs.length;k++){ if(k===cur){imgs[k].classList.add('is-on');}else{imgs[k].classList.remove('is-on');} }
          for(var j=0;j<chips.length;j++){
            var on=(j===cur);
            if(on){chips[j].classList.add('is-on');}else{chips[j].classList.remove('is-on');}
            chips[j].setAttribute('aria-pressed',on?'true':'false');
          }
          if(hit){hit.setAttribute('href',d.href);hit.setAttribute('data-url',d.href);hit.setAttribute('data-track',d.track);hit.setAttribute('aria-label',d.aria);}
          if(titleEl){titleEl.textContent=d.title;}
          if(metaEl){metaEl.innerHTML=d.meta;}
          if(withFlash){
            el.classList.add('is-switching');
            if(flashT){clearTimeout(flashT);}
            flashT=setTimeout(function(){try{el.classList.remove('is-switching');}catch(e){}},330);
          }
        }catch(e1){}
      }
      function startAuto(){
        try{
          if(stopped){return;}
          if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches){return;}
          if(timer){clearInterval(timer);}
          timer=setInterval(function(){try{apply(cur+1,true);}catch(e){}},ROTATE_MS);
        }catch(e){}
      }
      for(var c=0;c<chips.length;c++){
        (function(btn){
          btn.addEventListener('click',function(ev){try{ev.preventDefault();}catch(e){}
            stopAuto();
            var n=parseInt(btn.getAttribute('data-ch'),10)||0;
            apply(n,true);
            if(playing){playVideo(n);}
          },false);
        })(chips[c]);
      }
      if(hit){
        hit.addEventListener('click',function(ev){try{ev.preventDefault();}catch(e){}
          playVideo(cur);
        },false);
      }
      if(pclose){
        pclose.addEventListener('click',function(ev){try{ev.preventDefault();ev.stopPropagation();}catch(e){}
          closePlayer();
        },false);
      }
      el.addEventListener('mouseenter',stopAuto,false);
      el.addEventListener('touchstart',stopAuto,{passive:true});
      el.addEventListener('focusin',stopAuto,false);
      el.addEventListener('click',stopAuto,false);
      apply(0,false);
      startAuto();

      /* 오늘의 경제 1줄 롤링 — 터치 시 정지, 3.5초 뒤 재개 (마우스 호버는 CSS :hover) */
      var bar=el.querySelector('.econ');
      if(bar){
        var t=null;
        function hold(on){try{bar.classList.toggle('is-hold',on);}catch(e){}}
        bar.addEventListener('touchstart',function(){try{clearTimeout(t);hold(true);}catch(e){}},{passive:true});
        bar.addEventListener('touchend',function(){try{clearTimeout(t);t=setTimeout(function(){hold(false);},3500);}catch(e){}},{passive:true});
        bar.addEventListener('touchcancel',function(){try{hold(false);}catch(e){}},{passive:true});
        bar.addEventListener('focusin',function(){try{hold(true);}catch(e){}});
        bar.addEventListener('focusout',function(){try{hold(false);}catch(e){}});
      }
    }catch(e){}
  }

  function place(w){
    try{
      /* 1순위 — 본문 컬럼(.flex-cell.body) 최상단 (헤더 바로 아래) */
      var body=document.querySelector('.flex-cell.body');
      if(body){
        var first=null;
        for(var i=0;i<body.children.length;i++){
          var ch=body.children[i];
          if(ch.tagName!=='STYLE'&&ch.tagName!=='SCRIPT'&&ch.tagName!=='LINK'){first=ch;break;}
        }
        if(first&&first.parentNode===body){body.insertBefore(w,first);return 'body-top';}
        body.insertBefore(w,body.firstChild);return 'body-top';
      }
      var ac=document.getElementById('article-control');
      if(ac&&ac.parentNode){ac.parentNode.insertBefore(w,ac);return 'pre-control';}
      var ct=document.getElementById('awards-container');
      if(ct&&ct.parentNode){ct.parentNode.insertBefore(w,ct);return 'pre-awards';}
      var cs=document.currentScript;
      if(cs&&cs.parentNode&&cs.insertAdjacentElement){cs.insertAdjacentElement('afterend',w);return 'script-next';}
      var ft=document.getElementById('awards-footer');
      if(ft&&ft.parentNode){ft.parentNode.insertBefore(w,ft);return 'pre-footer';}
      if(document.body){document.body.appendChild(w);return 'body-end';}
    }catch(e){}
    return '';
  }

  function put(){
    try{
      if(root){return;}
      if(document.getElementById('na-v4tv-v1')){return;}
      wrap=document.createElement('div');
      wrap.id='na-v4tv-wrap';
      wrap.innerHTML='<style id="na-v4tv-css">'+CSS+'</style>'+H.replace(/__HC__/g,HC);
      var mode=place(wrap);
      if(!mode){return;}
      root=document.getElementById('na-v4tv-v1');
      if(!root){return;}
      bindClicks(root);
      setup(root);
    }catch(e){}
  }
  /* ===== v4.5.2 (2026-12-25) : 3줄 교차 통합 나스닥 보드 · 월 선택 탭 아래(1등 후보 바로 위) · 속도 190~250s (PC 29px/s·모바일 24px/s) — 상단 전광판(공연·생일 / 어워즈·초박빙·알짜) + 하단 Re 댓글·응원글 실제 링크 파싱(38앵커 → 고유 응원글) ===== */
  function buildNq(){
    try{
      var art=document.querySelector('#survey-board:not(.comment)');
      if(!art||art.getAttribute('data-na-nq')==='1'){return;}
      var boxes=art.querySelectorAll('.scoreboard');
      if(!boxes.length){return;}
      var EMO=/[\uD83C-\uD83E][\uDC00-\uDFFF]|[\u2600-\u27BF]|\uFE0F|\u200D/g;
      function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
      function cls(t){
        if(t.indexOf('🎂')>=0||/님\s*생일|\[\s*\d{1,2}\s*\/\s*\d{1,2}\s*생일/.test(t)){return ['birth','생일','a1'];}
        if(t.indexOf('초박빙')>=0){return ['close','초박빙','a2'];}
        if(t.indexOf('💰')>=0||t.indexOf('알짜')>=0){return ['deal','알짜','a2'];}
        if(t.indexOf('🎤')>=0||/콘서트|공연|응원/.test(t)){return ['show','공연','a1'];}
        if(t.indexOf('🏆')>=0||/어워즈|결선/.test(t)){return ['award','어워즈','a2'];}
        return ['news','화제','a2'];
      }
      function grab(scope){
        var as=scope.querySelectorAll('a'), list=[], i;
        for(i=0;i<as.length;i++){
          var a=as[i], href=a.getAttribute('href')||'';
          if(!href||href.charAt(0)==='#'){continue;}
          var raw=(a.textContent||'').replace(/\s+/g,' ').trim();
          if(!raw){continue;}
          list.push({href:href,tgt:a.getAttribute('target')||'',raw:raw});
        }
        return list;
      }
      /* ---- 1·2줄: 상단 전광판의 실제 링크 30개를 그대로 읽어 2버킷(공연·생일 / 어워즈·초박빙·알짜)으로 분류 ---- */
      var b1=[], b2=[], r, i;
      for(r=0;r<boxes.length&&r<2;r++){
        var jms=boxes[r].querySelectorAll('.js-marquee');
        var list=grab(jms.length?jms[0]:boxes[r]);
        for(i=0;i<list.length;i++){
          var it=list[i], c=cls(it.raw);
          it.key=c[0]; it.lab=c[1];
          if(c[2]==='a1'){b1.push(it);}else{b2.push(it);}
        }
      }
      if(!b1.length&&!b2.length){return;}
      /* ---- 3줄: 하단 Re 댓글/응원글 전광판(#awards-container>.survey-board>#survey-board.comment)의 실제 앵커 38개 파싱 ---- */
      var reArt=document.querySelector('#awards-container>.survey-board>#survey-board.comment');
      var reWrap=document.querySelector('#awards-container>.survey-board');
      var cheer=[], seen={};
      if(reArt){
        var cas=reArt.querySelectorAll('a');
        for(i=0;i<cas.length;i++){
          var ca=cas[i], chref=ca.getAttribute('href')||'';
          if(!chref||chref.charAt(0)==='#'){continue;}
          var craw=(ca.textContent||'').replace(/\s+/g,' ').trim();
          if(!craw){continue;}
          var ck=chref+'|'+craw;
          if(seen[ck]){continue;}
          seen[ck]=1;
          NA53_CHR.tot++;
          if(na53Bad(craw)){ NA53_CHR.blk++; }else{ cheer.push({href:chref,tgt:ca.getAttribute('target')||'',raw:craw}); }
        }
      }
      function chip(it){
        var raw=it.raw,key=it.key,lab=it.lab;
        var t=raw.replace(EMO,' ').replace(/\s+/g,' ').trim();
        var date='',m;
        m=t.match(/^\[\s*(\d{1,2})\s*\/\s*(\d{1,2})[^\]]*\]\s*/);
        if(m){
          date=(m[1].length<2?'0'+m[1]:m[1])+'.'+(m[2].length<2?'0'+m[2]:m[2]);
          t=t.slice(m[0].length);
        }
        if(key==='close'){t=t.replace(/^\[\s*초박빙[^\]]*\]\s*/,'');}
        if(key==='deal'){
          var dm=t.match(/^알짜기사\s*([①-⑳])?\s*/);
          if(dm){t=(dm[1]?dm[1]+' ':'')+t.slice(dm[0].length);}
          else{var dm2=t.match(/^알짜\s*/);if(dm2){t=t.slice(dm2[0].length);}}
        }
        t=t.replace(/\s+/g,' ').trim();
        if(!t){t=raw.replace(EMO,' ').replace(/\s+/g,' ').trim();}
        var html=esc(t).replace(/(\d[\d,]*(?:\.\d+)?(?:\s?(?:%|위|표|차|만|억|조|년|월|일|회|명|개|편|점|초|분))?)/g,'<span class="na-nq-num">$1</span>');
        var tgt=it.tgt?' target="'+esc(it.tgt)+'"':'';
        var rel=it.tgt==='_blank'?' rel="noopener noreferrer"':'';
        return '<a class="na-nq-chip nq-'+key+'" href="'+esc(it.href)+'"'+tgt+rel+'>'
          +'<span class="na-nq-badge">'+lab+'</span>'
          +(date?'<span class="na-nq-date">'+date+'</span>':'')
          +'<span class="na-nq-txt">'+html+'</span>'
          +'<span class="na-nq-go" aria-hidden="true">›</span></a>';
      }
      function cheerChip(it){
        var t=it.raw.replace(EMO,' ').replace(/\s+/g,' ').trim();
        if(!t){t=it.raw;}
        var tgt=it.tgt?' target="'+esc(it.tgt)+'"':'';
        var rel=it.tgt==='_blank'?' rel="noopener noreferrer"':'';
        return '<a class="na-nq-chip nq-cheer" href="'+esc(it.href)+'"'+tgt+rel+'>'
          +'<span class="na-nq-badge">응원</span>'
          +'<span class="na-nq-txt">'+esc(t)+'</span>'
          +'<span class="na-nq-go" aria-hidden="true">›</span></a>';
      }
      function rowHtml(items,rev,html){
        var g='';
        for(var k=0;k<items.length;k++){g+=html(items[k]);}
        return '<div class="na-nq-row'+(rev?' na-nq-rev':'')+'"><div class="na-nq-track"><div class="na-nq-group">'+g+'</div><div class="na-nq-group" aria-hidden="true">'+g+'</div></div></div>';
      }
      var rowsHtml='';
      if(b1.length){rowsHtml+=rowHtml(b1,false,chip);}
      if(b2.length){rowsHtml+=rowHtml(b2,true,chip);}
      var cheerOk=cheer.length>=1;
      try{ window.__na53Filter=window.__na53Filter||{}; window.__na53Filter.row3={total:NA53_CHR.tot, blocked:NA53_CHR.blk, kept:cheer.length}; }catch(eF53){}
      if(cheerOk){rowsHtml+=rowHtml(cheer,false,cheerChip);}
      if(!rowsHtml){return;}
      art.innerHTML='<div class="na-nq" role="region" aria-label="네티즌 어워즈 3줄 교차 통합 나스닥 보드"><div class="na-nq-side" aria-hidden="true"><i class="na-nq-dot"></i><span class="na-nq-live">LIVE</span></div><div class="na-nq-rows">'+rowsHtml+'</div></div>';
      art.setAttribute('data-na-nq','1');
      if(cheerOk&&reWrap){
        try{reWrap.classList.add('na-re-hidden');reWrap.setAttribute('data-na-re-hidden','1');}catch(e){}
      }
      /* ---- v4.5.2 (2026-12-25, ❤️BOSS 확정): 3줄 보드를 월 선택 탭 바로 아래(= 1등 후보 바로 위)로 이동 ---- */
      try{
        var rankEl=document.getElementById('rank-list');
        var wrapEl=art.parentElement;
        if(rankEl&&wrapEl&&rankEl.parentElement&&rankEl.parentElement.id==='month-select'){
          rankEl.parentElement.insertBefore(wrapEl,rankEl);
          wrapEl.setAttribute('data-na-moved','1');
          art.setAttribute('data-na-moved','1');
        }
      }catch(e){}
      var rows=art.querySelectorAll('.na-nq-row');
      function tune(){
        try{
          var narrow=window.matchMedia?window.matchMedia('(max-width:640px)').matches:false;
          var speed=narrow?36:40;
          for(var k=0;k<rows.length;k++){
            var gEl=rows[k].querySelector('.na-nq-group');
            var tr=rows[k].querySelector('.na-nq-track');
            if(!gEl||!tr){continue;}
            var w=gEl.getBoundingClientRect().width;
            if(w>0){
              var d=Math.max(90,Math.min(250,w/speed));
              tr.style.animationDuration=d.toFixed(1)+'s';
            }
          }
        }catch(e){}
      }
      tune();
      setTimeout(tune,900);
      setTimeout(tune,2600);
      if(window.addEventListener){window.addEventListener('load',tune);}
      for(var q=0;q<rows.length;q++){
        (function(row){
          var chips=row.querySelectorAll('.na-nq-chip');
          var tm=null;
          function hold(c){
            try{row.classList.add('is-hold');}catch(e){}
            if(c){for(var z=0;z<chips.length;z++){if(chips[z]!==c){chips[z].classList.remove('is-touch');}}try{c.classList.add('is-touch');}catch(e){}}
          }
          function release(){
            try{row.classList.remove('is-hold');for(var z=0;z<chips.length;z++){chips[z].classList.remove('is-touch');}}catch(e){}
          }
          for(var ci=0;ci<chips.length;ci++){
            (function(ch){
              ch.addEventListener('touchstart',function(){try{if(tm){clearTimeout(tm);tm=null;}hold(ch);}catch(e){}},{passive:true});
              ch.addEventListener('touchend',function(){try{if(tm){clearTimeout(tm);}tm=setTimeout(release,1500);}catch(e){}},{passive:true});
              ch.addEventListener('pointerup',function(){try{if(tm){clearTimeout(tm);}tm=setTimeout(release,1500);}catch(e){}},{passive:true});
              ch.addEventListener('pointercancel',function(){try{release();}catch(e){}},{passive:true});
              ch.addEventListener('touchcancel',function(){try{release();}catch(e){}},{passive:true});
            })(chips[ci]);
          }
        })(rows[q]);
      }
    }catch(e){}
  }


  /* ===== v4.7 (2026-12-25) : 상단 가로 2열 24K 샴페인 골드 정면 로고 배너 =====
   * #nav-header h1.user-logo > a 안에 .nab--H 배너를 얹습니다.
   * 옛 먼지/곡선 날개(a::before/::after)와 옛 <img>는 CSS 로만 숨기고 DOM 은 그대로 보존(무손실). */
  function logoV47(){
    try{
      var a=document.querySelector('#nav-header h1.user-logo > a');
      if(!a){return;}
      if(a.querySelector('.nab--H')){return;}
      var box=document.createElement('div');
      box.innerHTML=LOGO_H;
      if(box.firstChild){a.insertBefore(box.firstChild,a.firstChild);}
      a.setAttribute('aria-label','Unite the World NETIZEN AWARDS');
      a.setAttribute('data-na-logo','v47');
    }catch(e){}
  }

  /* ===== v4.8 (2026-12-25) : 4번 하단 올인원 + 다크 골드 5알약 바 =====
   * 시안 work/survey-transfer/_bottom_v4_1225/ (na_bot_build.js) 그대로 이식.
   * - #na-bot-v1 통합 탭 박스 [많이 본 뉴스 | 팬레터 | 생일·스케줄] — 실데이터 파싱
   * - 생일·스케줄 4장 카드 페이징 (PC 4×1 / 모바일 2×2 · 오늘(KST) 이후 D-day순)
   * - .awards-content2 연두색 12박스 → #na-pillbar-v1 다크 골드 5알약 (가수·연기·대스타·스포츠·셀럽)
   * - 옛 하단 4섹션·부문 select 2개는 CSS(body.na-bot-on) 숨김 — DOM 무손실 보존.
   * - 광고 슬롯 · 투표 폼 · 설문 폼 무변경. 독립 try/catch. */
  function botV48(){
    try{
      if(document.getElementById('na-bot-v1')){return;}
      var anchor0=document.getElementById('awards-news_watched');
      if(!anchor0||!anchor0.parentNode){return;}

      /* 오늘 = KST 날짜 (시안 TODAY_UTC 2026-12-25 고정값을 실시간으로) */
      var nowK=new Date(Date.now()+9*3600000);
      var TY=nowK.getUTCFullYear();
      var TODAY_UTC=Date.UTC(TY,nowK.getUTCMonth(),nowK.getUTCDate());

      var $=function(s,r){return (r||document).querySelector(s);};
      var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));};
      var clean=function(s){return (s||'').replace(/\s+/g,' ').trim();};
      var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c];});};
      var pad2=function(n){return (n<10?'0':'')+n;};

      /* ---------------- 1. 실데이터 추출 ---------------- */
      var news=$$('#awards-news_watched #panel2 .item a').map(function(a,i){
        var noEl=a.querySelector('.number');
        var tEl=a.querySelector('.auto-titles');
        return {href:a.getAttribute('href')||'#',no:clean(noEl?noEl.textContent:(i+1)),t:clean(tEl?tEl.textContent:'')};
      }).filter(function(x){return x.t;});

      var fanSeen={};var fans=[];
      $$('#awards-reply .reply-list .list-item a').forEach(function(a){
        var sec=clean((a.querySelector('.sec')||{}).textContent);
        var t=clean((a.querySelector('.title')||{}).innerText);
        if(!t){return;}
        var key=sec+'|'+t;
        if(fanSeen[key]){return;}fanSeen[key]=1;
        var nm=a.querySelector('.byline .name');
        var name=nm?clean(nm.childNodes[0]?nm.childNodes[0].textContent:nm.textContent):'';
        var hot=!!(nm&&nm.querySelector('.label'));
        var date=clean((a.querySelector('.byline .date')||{}).textContent);
        var dm=date.match(/^\d{4}-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})/);
        var dshort=dm?(dm[1]+'.'+dm[2]+' '+dm[3]+':'+dm[4]):date;
        fans.push({href:a.getAttribute('href')||'#',sec:sec,t:t,name:name,hot:hot,date:dshort});
      });
      var fanCount=clean(($('#awards-reply .reply-title .count')||{}).textContent)||'';
      try{ window.__na52Fans=fans; }catch(e91){}

      var days=$$('#awards-day .day-list a.item').map(function(a){
        var t=clean((a.querySelector('strong')||{}).textContent);
        var m=t.match(/\[(\d{2})\/(\d{2})(\s*생일)?\]\s*(.+?)\s*♥\s*(.+)$/);
        if(!m){return null;}
        var mm=+m[1],dd=+m[2];
        var kind=m[3]?'birth':'show';
        var dday=Math.round((Date.UTC(TY,mm-1,dd)-TODAY_UTC)/86400000);
        if(dday<0){ /* 지난 날짜는 다음 해 같은 날이 180일 안일 때만(연말→연초 생일·공연) */
          var ny=Math.round((Date.UTC(TY+1,mm-1,dd)-TODAY_UTC)/86400000);
          if(ny<=180){dday=ny;}
        }
        var name=m[4].trim(),sub='',cta=m[5].trim();
        if(kind==='show'){var p=name.split(/\s*·\s*/);if(p.length>1){name=p.shift();sub=p.join(' · ');}}
        return {href:a.getAttribute('href')||'#',kind:kind,dday:dday,mm:mm,dd:dd,name:name,sub:sub,cta:cta,date:pad2(mm)+'.'+pad2(dd)};
      }).filter(function(x){return x&&x.dday>=0;});
      days.sort(function(a,b){if(a.dday!==b.dday){return a.dday-b.dday;}if(a.kind!==b.kind){return a.kind==='birth'?-1:1;}return 0;});

      /* ---------------- 2. 통합 탭 박스 #na-bot-v1 ---------------- */
      var newsRows=news.map(function(n){
        return '<li><a href="'+esc(n.href)+'" target="_top"><span class="nb-no">'+esc(n.no)+'</span><span class="nb-t">'+esc(n.t)+'</span><span class="nb-go">›</span></a></li>';
      }).join('');

      var fanCards=fans.slice(0,6).map(function(f){
        return '<a class="nb-fan" href="'+esc(f.href)+'" target="_top">'+
          '<span class="nb-fan-top"><span class="nb-chip">'+esc(f.sec||'팬레터')+'</span>'+(f.hot?'<span class="nb-hot">HOT</span>':'')+'</span>'+
          '<span class="nb-fan-t">'+esc(f.t)+'</span>'+
          '<span class="nb-fan-m"><b>'+esc(f.name)+'</b><i>·</i><span>'+esc(f.date)+'</span></span></a>';
      }).join('');

      var box=document.createElement('section');
      box.id='na-bot-v1';
      box.setAttribute('aria-label','네티즌 어워즈 하단 통합');
      box.innerHTML=
        '<header class="nb-head">'+
          '<div class="nb-id"><span class="nb-mark"></span><b>NETIZEN AWARDS</b><span>어워즈 한눈에</span></div>'+
          '<nav class="nb-tabs" role="tablist">'+
            '<button type="button" class="nb-tab is-on" role="tab" aria-selected="true" data-pane="news">많이 본 뉴스<em>'+news.length+'</em></button>'+
            '<button type="button" class="nb-tab" role="tab" aria-selected="false" data-pane="fan">팬레터<em>'+esc(fanCount)+'</em></button>'+
            '<button type="button" class="nb-tab" role="tab" aria-selected="false" data-pane="day">생일·스케줄<em>'+days.length+'</em></button>'+
          '</nav>'+
        '</header>'+
        '<div class="nb-pane is-on" data-pane="news" role="tabpanel">'+
          '<ol class="nb-news">'+newsRows+'</ol>'+
        '</div>'+
        '<div class="nb-pane" data-pane="fan" role="tabpanel">'+
          '<div class="nb-phead">'+
            '<div class="nb-ptitle">팬레터 <b>'+esc(fanCount)+'</b> <small>팬들의 한마디</small></div>'+
            '<div class="nb-acts"><a class="nb-btn" href="/bbs/writeForm.html?mode=input&amp;table=bbs_12" target="_top">팬레터 쓰기</a>'+
            '<a class="nb-link" href="/bbs/list.html?table=bbs_12" target="_top">전체 보기 ›</a></div>'+
          '</div>'+
          '<div class="nb-fans">'+fanCards+'</div>'+
        '</div>'+
        '<div class="nb-pane" data-pane="day" role="tabpanel">'+
          '<div class="nb-phead">'+
            '<div class="nb-ptitle">스타의 생일 · 스케줄 <small>오늘부터</small></div>'+
            '<div class="nb-pager">'+
              '<button type="button" class="nb-pg" data-act="prev" aria-label="이전 4장">‹</button>'+
              '<span class="nb-pgno"><b>1</b> / 1</span>'+
              '<button type="button" class="nb-pg" data-act="next" aria-label="다음 4장">›</button>'+
            '</div>'+
          '</div>'+
          '<div class="nb-days"></div>'+
          '<div class="nb-dots"></div>'+
        '</div>';

      anchor0.parentNode.insertBefore(box,anchor0);
      if(document.body){document.body.classList.add('na-bot-on');}

      /* ---- day pane : 4장 페이징 ---- */
      var PER=4,dayPage=0;
      var dayPages=Math.max(1,Math.ceil(days.length/PER));
      function ddLabel(n){return n===0?'D-DAY':'D-'+n;}
      function renderDay(){
        var slice=days.slice(dayPage*PER,dayPage*PER+PER);
        var grid=box.querySelector('.nb-days');
        var dots=box.querySelector('.nb-dots');
        grid.innerHTML=slice.map(function(d){
          return '<a class="nb-day k-'+d.kind+'" href="'+esc(d.href)+'" target="_blank">'+
            '<span class="nb-day-top"><span class="nb-day-kind">'+(d.kind==='birth'?'생일':'공연')+'</span><span class="nb-day-dd">'+ddLabel(d.dday)+'</span></span>'+
            '<span class="nb-day-name">'+esc(d.name)+'</span>'+
            (d.sub?'<span class="nb-day-sub">'+esc(d.sub)+'</span>':'')+
            '<span class="nb-day-date">'+esc(d.date)+'</span>'+
            '<span class="nb-day-cta"><span>'+esc(d.cta)+'</span><i>›</i></span></a>';
        }).join('');
        var dn=box.querySelector('.nb-pgno');if(dn){dn.innerHTML='<b>'+(dayPage+1)+'</b> / '+dayPages;}
        var bp=box.querySelector('.nb-pg[data-act="prev"]');var bn=box.querySelector('.nb-pg[data-act="next"]');
        if(bp){bp.disabled=dayPage<=0;}if(bn){bn.disabled=dayPage>=dayPages-1;}
        dots.innerHTML=days.length?Array.apply(null,{length:dayPages}).map(function(_,i){return '<button type="button" class="nb-dot'+(i===dayPage?' is-on':'')+'" data-i="'+i+'" aria-label="'+(i+1)+'페이지"></button>';}).join(''):'';
      }
      renderDay();
      box.addEventListener('click',function(e){
        var t=e.target.closest?e.target.closest('.nb-pg, .nb-dot'):null;
        if(!t){return;}
        if(t.classList.contains('nb-dot')){dayPage=+t.getAttribute('data-i');}
        else if(t.getAttribute('data-act')==='prev'&&dayPage>0){dayPage--;}
        else if(t.getAttribute('data-act')==='next'&&dayPage<dayPages-1){dayPage++;}
        renderDay();
      });

      /* ---- tabs ---- */
      $$('.nb-tab',box).forEach(function(btn){
        btn.addEventListener('click',function(){
          var k=btn.getAttribute('data-pane');
          $$('.nb-tab',box).forEach(function(b){var on=b===btn;b.classList.toggle('is-on',on);b.setAttribute('aria-selected',on?'true':'false');});
          $$('.nb-pane',box).forEach(function(p){p.classList.toggle('is-on',p.getAttribute('data-pane')===k);});
        });
      });

      /* ---------------- 3. 옛 하단 부문 select 2개 숨김 (CSS body.na-bot-on [data-na-hide]) ---------------- */
      var rep=document.getElementById('awards-reply');
      if(rep){
        [rep.previousElementSibling,rep.nextElementSibling].forEach(function(el){
          if(el&&el.classList&&el.classList.contains('awards-btn-content')){el.setAttribute('data-na-hide','1');}
        });
      }

      /* ---------------- 4. 연두색 12개 박스 → 5개 알약 바 ---------------- */
      var GROUPS=[
        {k:'가수',subs:[['SV221','네오스타상'],['SV24','남자가수상'],['SV25','여자가수상'],['SV222','음반대상'],['SV29','최고그룹상']]},
        {k:'연기',subs:[['SV27','남자연기상'],['SV28','여자연기상'],['SV216','영화대상'],['SV215','드라마대상'],['SV244','명작대상']]},
        {k:'대스타',subs:[['SV210','대스타상'],['SV226','대배우상']]},
        {k:'스포츠',subs:[['SV218','스포츠대상'],['SV245','프로야구상']]},
        {k:'셀럽',subs:[['SV223','교양대상'],['SV224','방송대상'],['SV225','셀럽대상']]}
      ];
      var bar=document.createElement('nav');
      bar.id='na-pillbar-v1';
      bar.setAttribute('aria-label','투표 부문별 바로가기');
      bar.innerHTML=GROUPS.map(function(g){
        return '<div class="nb-pw" data-g="'+g.k+'">'+
          '<button type="button" class="nb-pill" aria-expanded="false" aria-haspopup="menu">'+g.k+'<i class="nb-caret"></i></button>'+
          '<div class="nb-drop" role="menu">'+
            '<div class="nb-drop-h"><b>'+g.k+'부문</b><em>'+g.subs.length+'개 부문</em></div>'+
            '<div class="nb-drop-grid">'+g.subs.map(function(s){
              return '<a role="menuitem" href="/survey/index.html?sc_category='+s[0]+'&amp;sc_ym=202612">'+s[1]+'<i>›</i></a>';
            }).join('')+'</div>'+
            '<div class="nb-drop-f"><a href="/survey/index.html?sc_ym=202612">부문 전체 보기</a><a href="/bbs/list.html?table=bbs_11">공지 · 게시판</a></div>'+
          '</div></div>';
      }).join('');

      var c2=document.querySelector('.awards-content2');
      if(c2){
        c2.classList.add('na-pillhost');
        c2.style.setProperty('border','0','important');
        c2.style.setProperty('border-radius','0','important');
        c2.style.setProperty('padding','0','important');
        c2.style.setProperty('margin','14px 0 0','important');
        c2.style.setProperty('text-align','center','important');
        c2.style.setProperty('background','none','important');
        c2.innerHTML='';
        c2.appendChild(bar);
      }

      function closePills(){
        $$('#na-pillbar-v1 .nb-pw').forEach(function(w){
          w.classList.remove('is-open');
          var b=w.querySelector('.nb-pill');if(b){b.setAttribute('aria-expanded','false');}
          var d=w.querySelector('.nb-drop');if(d){d.style.marginLeft='0px';}
        });
      }
      $$('#na-pillbar-v1 .nb-pw').forEach(function(w){
        var btn=w.querySelector('.nb-pill');
        btn.addEventListener('click',function(e){
          e.stopPropagation();
          var wasOpen=w.classList.contains('is-open');
          closePills();
          if(!wasOpen){
            w.classList.add('is-open');btn.setAttribute('aria-expanded','true');
            var d=w.querySelector('.nb-drop');
            var r=d.getBoundingClientRect();
            var dx=0;
            if(r.left<8){dx=8-r.left;}else if(r.right>window.innerWidth-8){dx=window.innerWidth-8-r.right;}
            if(dx){d.style.marginLeft=dx+'px';}
          }
        });
      });
      document.addEventListener('click',function(e){if(!(e.target.closest&&e.target.closest('#na-pillbar-v1 .nb-pw'))){closePills();}});
      document.addEventListener('keydown',function(e){if(e.key==='Escape'){closePills();}});

      try{box.__naBotData={news:news.length,fans:fans.length,fanCount:fanCount,days:days.length,dayPages:dayPages};}catch(e9){}
    }catch(e){}
  }

  /* ===== v4.9 (2026-12-25) ③ LIVE 카운트다운 디지털 세그먼트 계기판 =====
   * 원본 #countdownArea · .group.vote-count strong 를 매초 실시간 파싱(원본 카운터는 CSS 로만 숨김 · 1px 무침범).
   * 4칸 [일][시][분][초] + 24K 골드 총 투표수 + ● 집계 중. 24시간 미만 → is-urgent 은은한 붉은 골드 펄스. 독립 try/catch. */
  function cdV49(){
    try{
      if(document.getElementById('na-v49-cd')){return;}
      var info=document.querySelector('#month-select .awards-info')||document.querySelector('.awards-info');
      if(!info){return;}
      var ctr=info.querySelector('.info-item.counter');
      if(!ctr){return;}
      var srcCd=document.getElementById('countdownArea');
      var vc=ctr.querySelector('.group.vote-count .count strong')||ctr.querySelector('.group.vote-count strong');
      if(!srcCd||!vc){return;}
      var el=document.createElement('div');
      el.id='na-v49-cd'; el.className='na49-cd'; el.setAttribute('role','timer');
      el.innerHTML='<div class="na49-cd-l"><span class="na49-lab"><i></i>남은시간</span><div class="na49-segs">'
        +'<div class="na49-seg"><b class="na49-num" data-k="d">--</b><em class="na49-unit">일</em></div><i class="na49-col">:</i>'
        +'<div class="na49-seg"><b class="na49-num" data-k="h">--</b><em class="na49-unit">시</em></div><i class="na49-col">:</i>'
        +'<div class="na49-seg"><b class="na49-num" data-k="m">--</b><em class="na49-unit">분</em></div><i class="na49-col">:</i>'
        +'<div class="na49-seg"><b class="na49-num" data-k="s">--</b><em class="na49-unit">초</em></div>'
        +'</div></div>'
        +'<div class="na49-cd-r"><span class="na49-vlab"><i class="na49-vdot"></i>집계 중</span><span class="na49-vrow"><b class="na49-vnum"></b><em class="na49-vunit">표</em></span></div>';
      info.insertBefore(el,ctr);
      ctr.setAttribute('data-na49-src','1');
      document.body.classList.add('na49-on');
      var kd=el.querySelector('.na49-num[data-k="d"]'),kh=el.querySelector('.na49-num[data-k="h"]'),km=el.querySelector('.na49-num[data-k="m"]'),ks=el.querySelector('.na49-num[data-k="s"]');
      var kv=el.querySelector('.na49-vnum');
      function p2(n){return (n<10?'0':'')+n;}
      var last='',lastV='';
      function tick(){
        try{
          var t=(srcCd.textContent||'');
          var m=t.match(/(\d+)\s*일\s*(\d+)\s*시\s*(\d+)\s*분\s*(\d+)\s*초/);
          if(m){
            var d=+m[1],h=+m[2],mi=+m[3],s=+m[4];
            var key=d+'|'+h+'|'+mi+'|'+s;
            if(key!==last){
              last=key;
              kd.textContent=p2(d); kh.textContent=p2(h); km.textContent=p2(mi); ks.textContent=p2(s);
              el.classList.toggle('is-urgent', d===0);
              el.setAttribute('aria-label','남은시간 '+d+'일 '+h+'시 '+mi+'분 '+s+'초');
            }
          }
          var vt=(vc.textContent||'').replace(/\s+/g,' ').trim();
          if(vt&&vt!==lastV){lastV=vt; kv.textContent=vt;}
        }catch(e1){}
      }
      tick();
      setInterval(tick,1000);
    }catch(e){}
  }

  /* ===== v4.9 (2026-12-25) ⑤ 5번 유성 빛 링 1·2·3등 시상대 + 4~10위 팬심 표차 칩 + 11위 더보기 =====
   * 시안 _podium_v5_1225 · _podium_v5_gap_1225 그대로 이식 — 라이브 DOM 실시간 파싱(순위·득표·참여·%·링크·data-answer).
   * 원본 후보 .list-item · aw_item · mobile-m-buttn 은 display:none (DOM 무손실) · 광고 list-item 은 그대로(무침범).
   * 투표 버튼(.p5-cta/.p5-vote)은 원본 .vote-btn[data-answer] 클릭을 그대로 전달(사이트 투표 로직 1px 무침범). */
  function podV49(){
    try{
      if(document.getElementById('p5-root')){return;}
      var rl=document.querySelector('#rank-list');
      if(!rl){return;}
      var kids=[].slice.call(rl.children);
      var candEls=[],ki;
      for(ki=0;ki<kids.length;ki++){
        var ke=kids[ki];
        if(ke.classList&&ke.classList.contains('list-item')&&ke.querySelector('.num')&&ke.querySelector('.title strong')){candEls.push(ke);}
      }
      if(candEls.length<4){return;}
      function E(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
      function fmt(n){return Number(n||0).toLocaleString('en-US');}
      function num(s){return parseInt(String(s==null?'':s).replace(/[^0-9]/g,''),10)||0;}
      var data=[],i;
      for(i=0;i<candEls.length;i++){
        var el=candEls[i];
        var numEl=el.querySelector('.num'), nmEl=el.querySelector('.title strong'), enEl=el.querySelector('.en-title'), img=el.querySelector('.frame img');
        var cntEls=el.querySelectorAll('.counter .vote-count .count'), cnt=[],c;
        for(c=0;c<cntEls.length;c++){cnt.push((cntEls[c].textContent||'').replace(/\s+/g,' ').trim());}
        var vote=num(cnt[0]), join=num(cnt[1]);
        var pct=parseFloat(String(cnt[2]||'0').replace(/[^0-9.]/g,''))||0;
        var links={};
        var as=el.querySelectorAll('a'), ai;
        for(ai=0;ai<as.length;ai++){
          var a=as[ai], t=(a.textContent||'').replace(/\s+/g,' ').trim(), h=a.getAttribute('href');
          if(!h){continue;}
          if(t.indexOf('[기사]')>=0){links.article=h;}
          else if(t.indexOf('[공연방]')>=0){links.stage=h;}
          else if(t.indexOf('[생일방]')>=0||t.indexOf('[응원방]')>=0){links.bday=h;}
          else if(t.indexOf('팬레터')>=0){links.letter=h;}
        }
        var vb=el.querySelector('.vote-btn, .vote-btn_ok, button[data-answer]');
        var barEl=el.querySelector('.graph .bar'), bar=pct;
        if(barEl){var bm=(barEl.getAttribute('style')||'').match(/[\d.]+/); if(bm){bar=parseFloat(bm[0]);}}
        data.push({n:parseInt((numEl.textContent||'').trim(),10)||0,name:nmEl?nmEl.textContent.trim():'',en:enEl?enEl.textContent.trim():'',img:img?(img.getAttribute('src')||''):'',vote:vote,join:join,pct:pct,bar:bar,links:links,ans:vb?vb.getAttribute('data-answer'):null});
      }
      try{ data=na531FixNames(data); }catch(e531){}
      data=data.filter(function(d){return d.n>0&&d.name;}).sort(function(a,b){return a.n-b.n;});
      if(data.length<4){return;}
      var byN={};
      for(i=0;i<data.length;i++){byN[data[i].n]=data[i];}
      var letterGeneric='https://www.cbci.co.kr/bbs/list.html?table=bbs_12&sc_category=9';
      for(i=0;i<data.length;i++){if(data[i].links.letter){letterGeneric=data[i].links.letter;break;}}
      var CHIPS=[['article','기사'],['stage','공연방'],['bday','생일방'],['letter','팬레터']];
      function chipHTML(d){
        var o='',ci;
        for(ci=0;ci<CHIPS.length;ci++){
          var k=CHIPS[ci][0], label=CHIPS[ci][1];
          var h=d.links[k]||(k==='letter'?letterGeneric:null);
          o+= h ? '<a class="p5-chip p5-c-'+k+'" href="'+E(h)+'" target="_blank" rel="noopener">'+label+'</a>'
                : '<span class="p5-chip p5-c-'+k+' p5-off">'+label+'</span>';
        }
        return o;
      }
      var g12=Math.max(0,data[0].vote-data[1].vote), g23=Math.max(0,data[1].vote-data[2].vote);
      var hot23=g23>=0&&g23<=Math.max(60,Math.round(data[1].vote*0.02));
      var hot12=g12>=0&&g12<=Math.max(60,Math.round(data[0].vote*0.02));
      function podHTML(d,cls,gapHTML){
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
          +'<div class="p5-chips">'+chipHTML(d)+'</div>'
          +'<button type="button" class="p5-cta" data-answer="'+E(d.ans||'')+'"><b>투표하기</b><em>VOTE</em></button>'
          +'</article>';
      }
      var gap1='<div class="p5-gap'+(hot12?' p5-hot':'')+'">1·2위 <b>'+fmt(g12)+'표</b> 차'+(hot12?'<em class="p5-hot-tag">초박빙</em>':'')+'</div>';
      var gap2='<div class="p5-gap'+(hot23?' p5-hot':'')+'">2·3위 <b>'+fmt(g23)+'표</b> 차'+(hot23?'<em class="p5-hot-tag">초박빙</em>':'')+'</div>';
      var gap3=(typeof g23==='number'&&g23>=0)?('<div class="p5-gap'+(hot23?' p5-hot':'')+'">'+(g23===0?'<span>2위와 동률!</span><b>1표만 더!</b>':'<span>↑ 2위 역전까지</span><b>'+fmt(g23)+'표!</b>')+'</div>'):'';
      function gapChip(d){
        var prev=byN[d.n-1];
        if(!prev||d.n<=1){return '';}
        var gap=prev.vote-d.vote; if(gap<0){gap=0;}
        var hot=gap<=50;
        var txt = gap<=0 ? ('🔥 '+prev.n+'위와 동률! 1표만 더!')
                : (hot ? ('🔥 '+prev.n+'위 코앞! '+fmt(gap)+'표만 더!')
                       : ('↑ '+prev.n+'위 역전까지 '+fmt(gap)+'표!'));
        return '<span class="p5-rchip'+(hot?' p5-hot':'')+'">'+txt+'</span>';
      }
      function cardHTML(d){
        return '<article class="p5-card" data-rank="'+d.n+'" data-answer="'+E(d.ans||'')+'">'
          +'<div class="p5-ctop"><span class="p5-crk">'+d.n+'</span>'
          +'<span class="p5-cph"><img src="'+E(d.img)+'" alt="'+E(d.name)+'" loading="eager"></span>'
          +'<span class="p5-cnm"><b>'+E(d.name)+'</b><i>'+E(d.en)+'</i><i class="p5-cjoin">참여 '+fmt(d.join)+'</i></span>'
          +'<span class="p5-cpct">'+d.pct+'%</span></div>'
          +'<div class="p5-cmid"><span class="p5-cv"><i>♥</i><b>'+fmt(d.vote)+'</b><em>표</em></span><span class="p5-cpct2">'+d.pct+'%</span>'
          +gapChip(d)
          +'<span class="p5-cj">참여 '+fmt(d.join)+'</span></div>'
          +'<div class="p5-cbar"><i style="width:'+Math.max(d.bar,2)+'%"></i></div>'
          +'<div class="p5-crow"><span class="p5-cchips">'+chipHTML(d)+'</span>'
          +'<button type="button" class="p5-vote" data-answer="'+E(d.ans||'')+'">투표</button></div>'
          +'</article>';
      }
      var atEl=document.querySelector('#awards-container .awards-title');
      var titleTxt=atEl?(atEl.textContent||'').replace(/\s+/g,' ').trim():'';
      var mm=titleTxt.match(/(\d{2}\.\d{2})/);
      var month=mm?mm[1]:'';
      var awardName=titleTxt.replace(/^.*?\d{2}\.\d{2}\s*/,'').replace(/\s*진행중\s*/g,' ').trim()||'가수부문 네오스타상';
      var top3=data.slice(0,3), rest=data.slice(3);
      var main7=[],more=[];
      for(i=0;i<rest.length;i++){ if(rest[i].n<=10){main7.push(rest[i]);}else{more.push(rest[i]);} }
      var moreCount=more.length, lastN=data[data.length-1].n;
      var h='';
      h+='<section class="p5-stage" id="p5-stage">';
      h+='<div class="p5-head"><span class="p5-kicker"><i></i>LIVE PODIUM</span><span class="p5-ht">'+E(month)+' <b>'+E(awardName)+'</b> · TOP 3</span><span class="p5-hr">실시간 득표 기준 · 60초 갱신</span></div>';
      h+='<div class="p5-podium">'+podHTML(top3[1],'p5-p2',gap2)+podHTML(top3[0],'p5-p1',gap1)+podHTML(top3[2],'p5-p3',gap3)+'</div>';
      h+='</section>';
      h+='<section class="p5-cardssec" id="p5-cardssec">';
      h+='<div class="p5-subhead"><span class="p5-subk">4위 ~ 10위</span><span class="p5-subt">후보 카드</span><span class="p5-subr">기사 · 공연방 · 생일방 · 팬레터</span></div>';
      h+='<div class="p5-grid p5-gmain" id="p5-grid-main">'+main7.map(cardHTML).join('')+'</div>';
      if(moreCount>0){
        h+='<div class="p5-grid p5-gmore" id="p5-grid-more" hidden>'+more.map(cardHTML).join('')+'</div>';
        h+='<button type="button" class="p5-more" id="p5-more" aria-expanded="false" data-count="'+moreCount+'"><span class="p5-mt">11위 ~ 전체 후보 더보기</span><span class="p5-mn">11–'+lastN+'위 · '+moreCount+'명</span><span class="p5-mchev">▼</span></button>';
      }
      h+='</section>';
      var root=document.createElement('div');
      root.id='p5-root';
      root.innerHTML=h;
      for(i=0;i<kids.length;i++){
        var k2=kids[i];
        var isCand=candEls.indexOf(k2)>=0;
        var isOldBtn=k2.classList&&(k2.classList.contains('awards-btn-content')||k2.classList.contains('mobile-m-buttn'));
        if(isCand||isOldBtn){k2.setAttribute('data-p5-off','1'); k2.style.setProperty('display','none','important');}
      }
      rl.insertBefore(root,rl.firstChild);
      try{
        var p2el=root.querySelector('.p5-p2'), p3el=root.querySelector('.p5-p3');
        if(p2el&&p3el){var h23=Math.max(p2el.offsetHeight,p3el.offsetHeight); p2el.style.minHeight=h23+'px'; p3el.style.minHeight=h23+'px';}
      }catch(e2){}
      var moreBtn=root.querySelector('#p5-more'), moreGrid=root.querySelector('#p5-grid-more'), subk=root.querySelector('.p5-subk');
      if(moreBtn&&moreGrid){
        moreBtn.addEventListener('click',function(){
          try{
            var closed=moreGrid.hasAttribute('hidden');
            if(closed){
              moreGrid.removeAttribute('hidden');
              moreBtn.classList.add('is-open'); moreBtn.setAttribute('aria-expanded','true');
              moreBtn.querySelector('.p5-mt').textContent='11위 ~ 전체 후보 접기';
              moreBtn.querySelector('.p5-mchev').textContent='▲';
              if(subk){subk.textContent='4위 ~ '+lastN+'위';}
            }else{
              moreGrid.setAttribute('hidden','');
              moreBtn.classList.remove('is-open'); moreBtn.setAttribute('aria-expanded','false');
              moreBtn.querySelector('.p5-mt').textContent='11위 ~ 전체 후보 더보기';
              moreBtn.querySelector('.p5-mchev').textContent='▼';
              if(subk){subk.textContent='4위 ~ 10위';}
            }
          }catch(e3){}
        });
      }
      root.addEventListener('click',function(ev){
        try{
          var t=ev.target;
          while(t&&t!==root&&!(t.classList&&(t.classList.contains('p5-cta')||t.classList.contains('p5-vote')))){t=t.parentNode;}
          if(!t||t===root||!t.getAttribute){return;}
          var ans=t.getAttribute('data-answer')||'';
          if(!ans){return;}
          var hit=null;
          var vbs=rl.querySelectorAll('.list-item .vote-btn, .list-item .vote-btn_ok, .list-item button[data-answer]');
          for(var k=0;k<vbs.length;k++){
            if(vbs[k].getAttribute('data-answer')===ans){hit=vbs[k];break;}
          }
          if(t.classList&&t.classList.contains('is-voted')){
            if(hit&&!hit.disabled){hit.click();}
            return;
          }
          try{fxV50(t);}catch(e5){}
          try{fxV51(t);}catch(e5b){}
          if(hit){setTimeout(function(){try{if(!hit.disabled){hit.click();}}catch(e6){}},140);}
          var polls=[200,500,1000,2000,4000];
          for(var pi=0;pi<polls.length;pi++){setTimeout(function(){try{syncVotedV50();}catch(e7){}},polls[pi]);}
        }catch(e4){}
      },false);
      root.setAttribute('data-na49-pod','1');
      root.__na49Pod={total:data.length, top3:top3.map(function(d){return [d.n,d.name,d.vote];}), g12:g12, g23:g23, hot12:hot12, hot23:hot23, main7:main7.length, more:moreCount, month:month, awardName:awardName};
    }catch(e){}
  }

  /* ===== v5.0 (2026-12-25) ⑤ 11~20위 더보기 접기 버튼 제거 — 4~20위 전원 처음부터 펼침 (1열 와이드) ===== */
  function expandAllV50(){
    try{
      var p5=document.getElementById('p5-root');
      if(!p5){return;}
      var more=p5.querySelector('#p5-more');
      if(more&&more.parentNode){more.parentNode.removeChild(more);}
      var gm=p5.querySelector('#p5-grid-more');
      if(gm){gm.removeAttribute('hidden');}
      var cards=p5.querySelectorAll('#p5-grid-more .p5-card');
      var sk=p5.querySelector('.p5-subk');
      if(sk){
        var lastN=cards.length?cards[cards.length-1].getAttribute('data-rank'):null;
        sk.textContent=lastN?('4위 ~ '+lastN+'위'):'4위 ~ 10위';
      }
    }catch(e){}
  }

  /* ===== v5.0 (2026-12-25) ① 다크 골드 '↗ 공유' 접힘 알약 + 5색 팝오버 =====
   * 원본 .info-item.sns-share 의 5개 버튼(facebook·twitter·kakao·band·line)을 노드 그대로 이동 →
   * 사이트의 #awards-container 위임 클릭(data-sharesns·data-title·data-desc·data-url·data-image) 100% 보존.
   * 다크 글래스 팝오버로 접어 두고, 버튼 재클릭 · 바깥 클릭 · Esc 로 닫힘. 독립 try/catch. */
  function shareV50(){
    try{
      if(document.getElementById('na50-share')){return;}
      var box=document.querySelector('#awards-container .awards-info .info-item.sns-share')||document.querySelector('.info-item.sns-share');
      if(!box){return;}
      var kids=[].slice.call(box.children),btns=[],i;
      for(i=0;i<kids.length;i++){ if(kids[i].classList&&kids[i].classList.contains('sns-btns')){btns.push(kids[i]);} }
      if(!btns.length){return;}
      var LAB={facebook:'페이스북',twitter:'X',kakao:'카카오톡',band:'네이버밴드',line:'LINE'};
      var wrap=document.createElement('div'); wrap.id='na50-share'; wrap.className='na50-sh';
      var btn=document.createElement('button'); btn.type='button'; btn.className='na50-shbtn';
      btn.setAttribute('aria-expanded','false'); btn.setAttribute('aria-controls','na50-shpop'); btn.setAttribute('aria-haspopup','true');
      btn.innerHTML='<i class="na50-shic" aria-hidden="true">↗</i><span>공유하기</span><i class="na50-shchev" aria-hidden="true">▾</i>';
      var pop=document.createElement('div'); pop.id='na50-shpop'; pop.className='na50-shpop';
      for(i=0;i<btns.length;i++){
        var b=btns[i],k=b.getAttribute('data-sharesns')||'';
        b.classList.remove('has-tip');
        var tt=['data-tooltip','data-yeti-box','data-resize','data-toggle','aria-describedby'];
        for(var q=0;q<tt.length;q++){
          var v=b.getAttribute(tt[q]);
          if(v!==null&&(tt[q]!=='data-toggle'||String(v).indexOf('tooltip')>=0)){b.removeAttribute(tt[q]);}
        }
        b.setAttribute('title',LAB[k]||'공유');
        b.setAttribute('aria-label',(LAB[k]||'공유')+'로 공유하기');
        pop.appendChild(b);
      }
      wrap.appendChild(btn); wrap.appendChild(pop); box.appendChild(wrap);
      try{document.body.classList.add('na50-on');}catch(e1){}
      function setOpen(o){
        try{ if(o){wrap.classList.add('is-open');}else{wrap.classList.remove('is-open');} btn.setAttribute('aria-expanded',o?'true':'false'); }catch(e2){}
      }
      btn.addEventListener('click',function(ev){
        try{ if(ev){ev.preventDefault();ev.stopPropagation();} setOpen(!wrap.classList.contains('is-open')); }catch(e3){}
      },false);
      pop.addEventListener('click',function(ev){
        try{
          var t=ev.target;
          while(t&&t!==pop&&!(t.classList&&t.classList.contains('sns-btns'))){t=t.parentNode;}
          if(t&&t!==pop){setTimeout(function(){setOpen(false);},80);}
        }catch(e4){}
      },false);
      document.addEventListener('click',function(ev){
        try{
          if(!wrap.classList.contains('is-open')){return;}
          var t=ev.target;
          if(t===wrap||(wrap.contains&&wrap.contains(t))){return;}
          setOpen(false);
        }catch(e5){}
      },true);
      document.addEventListener('keydown',function(ev){
        try{ if(ev&&(ev.key==='Escape'||ev.keyCode===27)){setOpen(false);} }catch(e6){}
      },false);
    }catch(e){}
  }

  /* ===== v5.0 (2026-12-25) ② 투표 클릭 황금 축포 + 안드로이드 미세 진동 + 맞춤 응원 토스트 =====
   * 0KB 순수 CSS/JS(#na50-fx 파티클 18개 · #na50-toast) · prefers-reduced-motion 존중 · 1초 뒤 자동 DOM 제거.
   * 원본 .vote-btn 클릭 위임은 podV49 핸들러가 140ms 뒤 그대로 호출(막지 않음 · alert/로그인 이동 무변경). */
  function bangV50(x,y){
    try{
      if(!isFinite(x)||!isFinite(y)){return;}
      var reduce=false;
      try{ reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e0){}
      var host=document.getElementById('na50-fx');
      if(!host){host=document.createElement('div'); host.id='na50-fx'; host.setAttribute('aria-hidden','true'); document.body.appendChild(host);}
      while(host.firstChild){host.removeChild(host.firstChild);}
      if(reduce){return;}
      var cols=['#F7E3A8','#E8C675','#FFF7E0','#FFB8CC','#FFD98A','#FFFFFF'];
      var frag=document.createDocumentFragment(),i;
      var fl=document.createElement('i'); fl.className='na50-flash'; fl.style.left=x.toFixed(1)+'px'; fl.style.top=y.toFixed(1)+'px'; frag.appendChild(fl);
      for(i=0;i<18;i++){
        var p=document.createElement('i'); p.className='na50-p'+(i%3===0?' na50-pb':'');
        var ang=(-165+Math.random()*150)*Math.PI/180;
        var dist=44+Math.random()*64;
        var sz=4+Math.random()*4.5;
        p.style.left=x.toFixed(1)+'px'; p.style.top=y.toFixed(1)+'px';
        p.style.background=cols[i%cols.length];
        p.style.width=sz.toFixed(1)+'px'; p.style.height=(i%3===0?sz*0.62:sz).toFixed(1)+'px';
        p.style.setProperty('--tx',(Math.cos(ang)*dist).toFixed(1)+'px');
        p.style.setProperty('--ty',(Math.sin(ang)*dist).toFixed(1)+'px');
        p.style.setProperty('--rot',(Math.random()*520-260).toFixed(0)+'deg');
        p.style.animationDuration=(0.66+Math.random()*0.2).toFixed(2)+'s';
        p.style.animationDelay=(Math.random()*0.04).toFixed(2)+'s';
        frag.appendChild(p);
      }
      host.appendChild(frag);
      setTimeout(function(){ try{ while(host.firstChild){host.removeChild(host.firstChild);} }catch(e1){} },1050);
    }catch(e){}
  }
  /* ===== v5.0 (2026-12-25) ④ 투표 완료 실시간 동기화 — 원본 .vote-btn_ok / 투표완료 / disabled → 커스텀 ✓ 투표 완료 · VOTED =====
   * 원본 survey.js vote(): 성공 시 $_this.removeClass('vote-btn').addClass('vote-btn_ok') + '투표완료 VOTED' html + disabled.
   * MutationObserver(#rank-list) + 클릭 후 폴링(200·500·1000·2000·4000ms) + 1.5s 경량 안전 동기화. 독립 try/catch. */
  function isVotedEl(vb){
    try{
      if(!vb){return false;}
      var cl=(typeof vb.className==='string')?vb.className:'';
      if(/(^|\s)(vote-btn_ok|voted|vote-ok|vote_ok|done|complete|completed)(\s|$)/i.test(cl)){return true;}
      var t=String(vb.textContent||'');
      if(/투표\s*완료|VOTED|\bDONE\b/i.test(t)){return true;}
      if(vb.getAttribute&&vb.getAttribute('aria-disabled')==='true'){return true;}
      if(vb.disabled===true||(vb.getAttribute&&vb.getAttribute('disabled')!==null)){
        if(!/(^|\s)vote-btn(\s|$)/.test(cl)){return true;}
      }
      var par=vb.parentNode,hop=0;
      while(par&&hop<4){
        var pc=(typeof par.className==='string')?par.className:'';
        if(/(^|\s)(voted|vote-ok|vote_ok|done|complete|completed)(\s|$)/i.test(pc)){return true;}
        par=par.parentNode; hop++;
      }
    }catch(e){}
    return false;
  }
  function initVotedV50(){
    try{
      var rl=document.getElementById('rank-list');
      if(!rl){return;}
      syncVotedV50();
      if(window.__na50VotedWatch){return;}
      window.__na50VotedWatch=1;
      var tmr=null;
      function ping(){try{syncVotedV50();}catch(e){ } }
      try{
        if(window.MutationObserver){
          var mo=new MutationObserver(function(){ if(tmr){clearTimeout(tmr);} tmr=setTimeout(ping,60); });
          mo.observe(rl,{attributes:true,characterData:true,childList:true,subtree:true});
          window.__na50VotedMO=mo;
        }
      }catch(e1){}
      setInterval(ping,1500);
    }catch(e){}
  }
  function fxV50(btn){
    try{
      var root=document.getElementById('p5-root');
      if(!root||!btn||!btn.getAttribute){return;}
      var el=btn,guard=0;
      while(el&&el!==root&&!(el.getAttribute&&el.getAttribute('data-rank'))&&guard<12){el=el.parentNode;guard++;}
      if(!el||el===root||!el.getAttribute){return;}
      var rank=parseInt(el.getAttribute('data-rank'),10)||0;
      function num(s){return parseInt(String(s==null?'':s).replace(/[^0-9]/g,''),10)||0;}
      function fmt(n){return Number(n||0).toLocaleString('en-US');}
      var nmEl=el.querySelector('.p5-name')||el.querySelector('.p5-cnm b');
      var vEl=el.querySelector('.p5-vnum')||el.querySelector('.p5-cv b');
      var name=nmEl?String(nmEl.textContent||'').replace(/\s+/g,' ').trim():'';
      var vote=vEl?num(vEl.textContent):0;
      var prevRank=rank>1?rank-1:0,gap=-1;
      if(prevRank>0){
        var pel=root.querySelector('[data-rank="'+prevRank+'"]');
        if(pel){
          var pv=pel.querySelector('.p5-vnum')||pel.querySelector('.p5-cv b');
          if(pv){gap=num(pv.textContent)-vote; if(gap<0){gap=0;}}
        }
      }
      var guest=false;
      try{
        if(document.querySelector('#login a[href*="login.html"]')){guest=true;}
        if(!guest){
          var sc=document.querySelectorAll('script');
          for(var si=0;si<sc.length;si++){ if((sc[si].textContent||'').indexOf('로그인후 투표')>=0){guest=true;break;} }
        }
      }catch(e1){}
      var msg;
      if(guest){ msg='🔑 로그인 후 '+(name?name+'님께 ':'')+'투표해 보세요!'; }
      else if(rank===1){ msg='✨ '+name+'님께 소중한 한 표! 1위 수성 가자! · 4시간 뒤 또 만나요!'; }
      else if(rank>1&&gap===0){ msg='🔥 '+name+'님 '+prevRank+'위와 동률! 지금 한 표로 역전! · 4시간 뒤 또 만나요!'; }
      else if(rank<=3||gap<=50){ msg='🔥 '+name+'님 역전까지 딱 '+fmt(gap)+'표! 지금이 골든타임! · 4시간 뒤 또 만나요!'; }
      else { msg='💛 '+name+'님 응원합니다! '+prevRank+'위 추격 시작! · 4시간 뒤 또 만나요!'; }
      try{ if(navigator.vibrate){navigator.vibrate([18,30,28]);} }catch(e2){}
      try{
        var rc=btn.getBoundingClientRect();
        bangV50(rc.left+rc.width/2,rc.top+rc.height/2);
      }catch(e3){}
      toastV50(msg);
    }catch(e){}
  }

  /* ===== v5.1 (2026-12-25) ① 손그림 통짜 나스닥 전광판 — 계기판(#na-v49-cd) + 3줄 보드(.survey-board)를 단 하나의 다크 골드 프레임(#na51-total)으로 합체 =====
   * 좌측 세로 LIVE 바(2.5초 블루 펄스) · 우측 헤더(남은시간 4칸 + 총 투표수 + 집계 중 + ↗ 공유 알약) · 얇은 가로 구분선 · 3줄 교차 보드.
   * 노드 이동만 수행(원본 투표 폼·DB·광고 무침범) · 독립 try/catch · 멱등 가드. */
  function plateV51(){
    try{
      if(document.getElementById('na51-total')){return;}
      var cd=document.getElementById('na-v49-cd');
      if(!cd){return;}
      var sh=document.getElementById('na50-share');
      var sbw=document.querySelector('#month-select > .survey-board');
      if(!sbw){return;}
      var infoEl=cd.parentElement||null;
      var shBox=(sh&&sh.parentElement)?sh.parentElement:null;
      var frame=document.createElement('div');
      frame.id='na51-total'; frame.className='na51';
      frame.setAttribute('role','region');
      frame.setAttribute('aria-label','네티즌 어워즈 LIVE 전광판');
      frame.innerHTML='<div class="na51-live" aria-hidden="true"><i class="na51-dot"></i><span class="na51-live-t">LIVE</span></div>'
        +'<div class="na51-body"><div class="na51-head"></div><div class="na51-hr" aria-hidden="true"></div><div class="na51-board"></div></div>';
      var head=frame.querySelector('.na51-head'), boardBox=frame.querySelector('.na51-board');
      sbw.parentNode.insertBefore(frame,sbw);
      boardBox.appendChild(sbw);
      head.appendChild(cd);
      if(sh){frame.appendChild(sh);}
      try{document.body.classList.add('na51-on');}catch(e4){}
      try{ if(shBox&&shBox.classList&&shBox.classList.contains('sns-share')){shBox.setAttribute('data-na51-gone','1');} }catch(e1){}
      try{
        if(infoEl&&infoEl!==frame&&!infoEl.contains(frame)){
          var ks=infoEl.children,i,k,vis=false;
          for(i=0;i<ks.length;i++){
            k=ks[i];
            var cs=null;
            try{cs=window.getComputedStyle(k);}catch(e2){}
            if(!cs||cs.display==='none'||cs.visibility==='hidden'){continue;}
            if((k.textContent||'').trim()){vis=true;break;}
            if(k.querySelector&&k.querySelector('img,iframe,ins,svg,button,a,input')){vis=true;break;}
          }
          if(!vis){infoEl.setAttribute('data-na51-gone','1');}
        }
      }catch(e3){}
      frame.setAttribute('data-na51','1');
    }catch(e){}
  }

  /* ===== v5.1 (2026-12-25) ③ 골드벨 + 황금 하트 + 별풍선 축하 (0KB 순수 CSS/JS + 인라인 SVG) =====
   * - 투표 클릭 순간 및 '✓ 투표 완료' 전환 순간에 발동(fxV50 위에 얹는 별도 레이어 #na51-fx · z 9997 · pointer-events:none).
   * - 1위 → 골드 별 + 황금 하트 폭죽 / 50표 이하 초박빙 → 불꽃 하트 + 별풍선 연사 / 일반 → 핑크·골드 하트 둥실둥실.
   * - 자동 DOM 제거 · prefers-reduced-motion 생략 · alert/폼 무충돌. */
  function fxV51(btn){
    try{
      var root=document.getElementById('p5-root');
      if(!root||!btn||!btn.getAttribute){return;}
      var el=btn,guard=0;
      while(el&&el!==root&&!(el.getAttribute&&el.getAttribute('data-rank'))&&guard<12){el=el.parentNode;guard++;}
      if(!el||el===root||!el.getAttribute){return;}
      var reduce=false;
      try{reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);}catch(e0){}
      if(reduce){return;}
      function num(s){return parseInt(String(s==null?'':s).replace(/[^0-9]/g,''),10)||0;}
      var rank=parseInt(el.getAttribute('data-rank'),10)||0;
      var vEl=el.querySelector('.p5-vnum')||el.querySelector('.p5-cv b');
      var vote=vEl?num(vEl.textContent):0;
      var prevRank=rank>1?rank-1:0,gap=-1;
      if(prevRank>0){
        var pel=root.querySelector('[data-rank="'+prevRank+'"]');
        if(pel){
          var pv=pel.querySelector('.p5-vnum')||pel.querySelector('.p5-cv b');
          if(pv){gap=num(pv.textContent)-vote; if(gap<0){gap=0;}}
        }
      }
      var tier=(rank===1)?'first':((gap>=0&&gap<=50)?'hot':'normal');
      var rc=btn.getBoundingClientRect();
      var x=rc.left+rc.width/2, y=rc.top+Math.min(rc.height/2,30);
      var host=document.getElementById('na51-fx');
      if(!host){host=document.createElement('div'); host.id='na51-fx'; host.setAttribute('aria-hidden','true'); document.body.appendChild(host);}
      if(host.__t51){clearTimeout(host.__t51); host.__t51=null;}
      while(host.firstChild){host.removeChild(host.firstChild);}
      var frag=document.createDocumentFragment(),i;
      /* ---- 하트·별 조각 ---- */
      var bits=[];
      if(tier==='first'){
        for(i=0;i<9;i++){bits.push('na51-h-gold');}
        for(i=0;i<3;i++){bits.push('na51-h-pink');}
        for(i=0;i<3;i++){bits.push('na51-h-gold na51-st');}
      }else if(tier==='hot'){
        for(i=0;i<6;i++){bits.push('na51-h-flame');}
        for(i=0;i<6;i++){bits.push('na51-h-pink');}
        bits.push('na51-h-flame'); bits.push('na51-h-gold');
      }else{
        for(i=0;i<8;i++){bits.push('na51-h-pink');}
        for(i=0;i<6;i++){bits.push('na51-h-gold');}
      }
      for(i=0;i<bits.length;i++){
        var h=document.createElement('i');
        h.className='na51-h '+bits[i];
        var hx=x+(Math.random()*2-1)*24, hy=y+(Math.random()*2-1)*10;
        var hdx=(Math.random()*2-1)*120, hdy=-(90+Math.random()*170);
        var hsz=14+Math.round(Math.random()*10);
        h.style.left=hx.toFixed(1)+'px'; h.style.top=hy.toFixed(1)+'px';
        h.style.setProperty('--dx',hdx.toFixed(1)+'px');
        h.style.setProperty('--dy',hdy.toFixed(1)+'px');
        h.style.setProperty('--rot',(Math.random()*80-40).toFixed(0)+'deg');
        h.style.setProperty('--sz',hsz+'px');
        h.style.setProperty('--dur',(1.45+Math.random()*0.7).toFixed(2)+'s');
        h.style.setProperty('--dly',(Math.random()*0.16).toFixed(2)+'s');
        frag.appendChild(h);
      }
      /* ---- 별풍선 (빛나는 원형 풍선 + 별·하트 + 끈) ---- */
      var BAL=[];
      if(tier==='first'){BAL=['s','s','s'];}
      else if(tier==='hot'){BAL=['s','s','h','s','h'];}
      else{BAL=['s','h'];}
      for(i=0;i<BAL.length;i++){
        var b=document.createElement('span');
        b.className='na51-bal '+(BAL[i]==='h'?'na51-bal-heart':'na51-bal-star');
        var bx=x+(Math.random()*2-1)*34;
        b.style.left=bx.toFixed(1)+'px'; b.style.top=(y-6).toFixed(1)+'px';
        b.style.setProperty('--dx',((Math.random()*2-1)*60).toFixed(1)+'px');
        b.style.setProperty('--dy',(-(200+Math.random()*180)).toFixed(0)+'px');
        b.style.setProperty('--bs',(24+Math.round(Math.random()*9))+'px');
        b.style.setProperty('--dur',(2.05+Math.random()*0.85).toFixed(2)+'s');
        b.style.setProperty('--dly',(0.04+Math.random()*0.26).toFixed(2)+'s');
        b.innerHTML='<span class="na51-bal-b"><b>'+(BAL[i]==='h'?'♥':'★')+'</b></span><em class="na51-bal-s"></em>';
        frag.appendChild(b);
      }
      /* ---- 골드벨 (24K 인라인 SVG) ---- */
      var bell=document.createElement('span'); bell.className='na51-bell';
      bell.style.left=x.toFixed(1)+'px'; bell.style.top=(y-8).toFixed(1)+'px';
      bell.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><defs><linearGradient id="na51bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF9E0"/><stop offset=".34" stop-color="#F5DC96"/><stop offset=".62" stop-color="#C9963F"/><stop offset=".86" stop-color="#F7E2A8"/><stop offset="1" stop-color="#B8862F"/></linearGradient></defs><path d="M32 5.6c-1.9 0-3.4 1.5-3.4 3.4v1.7C21.3 12.6 16.5 19 16.5 26.6v10.2c0 2.4-1.1 4.4-2.9 6-.8.7-.3 2 .8 2h35.2c1.1 0 1.6-1.3.8-2-1.8-1.6-2.9-3.6-2.9-6V26.6c0-7.6-4.8-14-12.1-15.9v-1.7c0-1.9-1.5-3.4-3.4-3.4z" fill="url(#na51bg)" stroke="#7E5A1C" stroke-width="1.2"/><path d="M26.2 50.4c.6 3.7 3 6.2 5.8 6.2s5.2-2.5 5.8-6.2z" fill="#E8C675" stroke="#7E5A1C" stroke-width="1.2"/><ellipse cx="25.4" cy="23" rx="2.8" ry="6.4" transform="rotate(16 25.4 23)" fill="#fff" opacity=".55"/></svg>';
      frag.appendChild(bell);
      if(tier==='first'){ try{ na53Confetti(frag); }catch(e53c){} }
      host.appendChild(frag);
      host.__t51=setTimeout(function(){try{while(host.firstChild){host.removeChild(host.firstChild);}}catch(e9){}},3600);
    }catch(e){}
  }

  /* ===== v5.2 (2026-12-25) ② 왼쪽 사이드바 입주 청소 — 핫딜 · N - Tube 숨김 + ↗ 공유하기 자리 =====
   * DOM 무손실: 해당 li 에 data-na52-gone 만 붙여 display:none (원본 노드 유지).
   * 사이드바 .etc-nav 의 '공지사항' 바로 위에 #na52-sideshare 자리를 만들고 shareMoveV52() 가 #na50-share 를 옮겨 담는다. */
  function sideV52(){
    try{
      document.body.classList.add('na52-on');
      var navs=document.querySelectorAll('.etc-nav'), i, j, removed=0;
      for(i=0;i<navs.length;i++){
        var lis=[].slice.call(navs[i].children);
        for(j=0;j<lis.length;j++){
          var li=lis[j];
          if(!li||li.tagName!=='LI'){continue;}
          var a=li.querySelector('a');
          if(!a){continue;}
          var t=String(a.textContent||'').replace(/\s+/g,' ').trim();
          var h=String(a.getAttribute('href')||'');
          if(t==='핫딜'||h.indexOf('bbs_16')>=0||/^N\s*[-–]\s*Tube$/i.test(t)||h.indexOf('awards-tv_container')>=0){
            li.setAttribute('data-na52-gone','1');
            if(li.parentNode){li.parentNode.removeChild(li); removed++;}
          }
        }
      }
      var extra=document.querySelectorAll('a[href*="bbs_16"], [class*="hotdeal"], [id*="hotdeal"], [class*="hot-deal"]');
      for(i=0;i<extra.length;i++){
        var el=extra[i];
        try{
          el.setAttribute('data-na52-hotgone','1');
          if(el.parentNode){el.parentNode.removeChild(el); removed++;}
        }catch(e1){}
      }
      try{document.documentElement.setAttribute('data-na52-removed', String(removed));}catch(e0){}
      var aside=document.querySelector('#aside-nav .etc-nav');
      if(aside&&!document.getElementById('na52-sideshare')){
        var first=null, ch=aside.children, k;
        for(k=0;k<ch.length;k++){
          if(ch[k].getAttribute&&ch[k].getAttribute('data-na52-gone')==='1'){continue;}
          var tx=String(ch[k].textContent||'').replace(/\s+/g,' ').trim();
          if(tx.indexOf('공지사항')>=0){first=ch[k];break;}
        }
        var sli=document.createElement('li');
        sli.id='na52-sideshare'; sli.className='na52-sideshare';
        if(first){aside.insertBefore(sli,first);}
        else{aside.insertBefore(sli,aside.firstChild);}
      }
    }catch(e){}
  }

  /* ===== v5.2 ③ 하단 구식 5알약 바(가수·연기·대스타·스포츠·셀럽) 제거 — 깔끔하게 비운다 ===== */
  function pillKillV52(){
    try{
      var pb=document.getElementById('na-pillbar-v1');
      if(pb&&pb.parentNode){pb.parentNode.removeChild(pb);}
      var host=document.querySelector('.awards-content2.na-pillhost');
      if(host){host.setAttribute('data-na52-gone','1');}
    }catch(e){}
  }

  /* ===== v5.2 ④ 손그림 풀와이드 나스닥 전광판 =====
   * v5.1 프레임(#na51-total)에서 좌측 세로 LIVE 칸 · 세로 구분선 · 가로 구분선을 없애고
   * 헤더 한 줄(좌측 ● LIVE · 우측 남은시간 4칸 + · + ● 집계 중 + 투표수) + 아랫줄 3줄 교차 보드 가로 100% 풀와이드로 재배치.
   * 행 구분선 0개(na-nq-row border-top 제거) · mask-image none 유지 · 트랙 속도 보존. 노드 이동만 수행. */
  function plateV52(){
    try{
      var fr=document.getElementById('na51-total'); if(!fr){return;}
      fr.classList.add('na52-frame');
      var head=fr.querySelector('.na51-head'), live=fr.querySelector('.na51-live'), hr=fr.querySelector('.na51-hr');
      if(live&&head&&live.parentElement!==head){head.insertBefore(live,head.firstChild);}
      if(hr&&hr.parentNode){hr.parentNode.removeChild(hr);}
      /* ↗ 공유 알약(#na50-share)은 shareMoveV52() 가 사이드바 li 또는 시트 머리로 옮겨 담는다(removeChild 금지 — 문서에서 떨어지면 재부착 불가). */
      var body=fr.querySelector('.na51-body');
      if(body){body.classList.add('na52-body');}
    }catch(e){}
  }

  /* ===== v5.2 ① ↗ 공유하기 — PC 는 왼쪽 사이드바(공지사항 바로 위), 모바일은 🧭 부문 이동 시트 안 =====
   * #na50-share(기존 팝오버·5색 SNS 노드 그대로)를 뷰포트에 맞춰 옮겨 담는다. 클릭 위임 100% 보존. */
  function shareMoveV52(){
    try{
      var sh=document.getElementById('na50-share'); if(!sh){return;}
      var sp=sh.querySelector('.na50-shbtn span'); if(sp){sp.textContent='공유하기';}
      function dest(){
        var pc=true;
        try{pc=!(window.matchMedia&&window.matchMedia('(max-width:1023px)').matches);}catch(e0){}
        if(pc){return document.getElementById('na52-sideshare')||document.getElementById('na52-sheet-share');}
        return document.getElementById('na52-sheet-share')||document.getElementById('na52-sideshare');
      }
      function place(){
        try{
          var d=dest();
          if(d&&sh.parentElement!==d){d.appendChild(sh);}
          if(sh.classList.contains('is-open')){
            sh.classList.remove('is-open');
            var b=sh.querySelector('.na50-shbtn'); if(b){b.setAttribute('aria-expanded','false');}
          }
        }catch(e1){}
      }
      place();
      /* 사이트 공유 위임 핸들러는 #awards-container 안 .sns-btns 만 받는다(jQuery .on('click','.sns-btns')).
       * 사이드바·시트로 옮긴 뒤에는 위임이 안 닿으므로 같은 전역 함수(shareOtherSNS · sendKakaoTalk · shareBand)로 동일 작동하게 연결. */
      try{
        var pop=sh.querySelector('.na50-shpop');
        if(pop&&!pop.__na52h){
          pop.__na52h=1;
          pop.addEventListener('click', function(ev){
            try{
              var t=ev.target;
              while(t&&t!==pop&&!(t.classList&&t.classList.contains('sns-btns'))){t=t.parentNode;}
              if(!t||t===pop){return;}
              var ac=document.getElementById('awards-container');
              if(ac&&ac.contains(pop)){return;}
              var jq=window.jQuery||window.$;
              function d(k){var v=null; try{if(jq){v=jq(t).data(k);}}catch(e1){} if(v==null){v=t.getAttribute('data-'+k);} return v;}
              var sns=d('sharesns'), title=d('title')||document.title, url=d('url')||location.href, desc=d('desc')||'', img=d('image')||'';
              if(sns==='kakao'&&window.sendKakaoTalk){window.sendKakaoTalk(url, title, desc, img);}
              else if(sns==='band'&&window.shareBand){window.shareBand(url, title);}
              else if(window.shareOtherSNS){window.shareOtherSNS(sns, title, url, img);}
            }catch(e2){}
          }, false);
        }
      }catch(e3){}
      try{
        var mq=window.matchMedia('(max-width:1023px)');
        if(mq.addEventListener){mq.addEventListener('change',place);}
        else if(mq.addListener){mq.addListener(place);}
      }catch(e2){}
    }catch(e){}
  }

  /* ===== v5.2 ⑤ 게임형 4대 요소 (localStorage · 0원 · 서버 부하 0 · KST 날짜) =====
   * ① 오늘의 투표 도장판 — 날짜별(KST) 완료 부문 코드 · 연속 출석일 · '오늘 N/전체 부문 완료 · 연속 N일 출석 중'
   * ② 초박빙 버저비터 — 바로 앞 순위와 50표 이하(동률 포함) 후보 카드 테두리 황금빛 심장박동(na52_beat)
   * ③ 내 팬 등급 자동 승급 — 루키 팬(1+) → 실버 서포터(5+) → 골드 에이스(15+) → 전설의 서포터(30+) · 승급 순간 짧은 안내
   * ④ 황금 투표 인증서 1초 복사 — '🏆 [네티즌 어워즈] 나는 오늘 {후보명}에게 투표했어요! · {팬등급} · {현재URL}' + '복사 완료!'
   * + 모바일 🧭 부문 이동 FAB · 다크 글래스 바텀 시트(사이드바 전체 부문 자동 파싱 · 완료 부문 ✓)
   * + 투표 완료 '펑!' 다음 부문 플로팅 바(✨ 다음 부문도 투표하러 가기 → · ✕ · 인증서 복사 · 도장판 · 팬 등급). */
  var NA52_LS='na52_game_v1';
  function na52Esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function na52Code(h){try{var m=String(h||'').match(/[?&]sc_category=(SV\d+)/); return m?m[1]:'';}catch(e){return '';}}
  function na52KST(off){
    try{
      var t=new Date(Date.now()+9*3600*1000+(off||0)*1000);
      return t.getUTCFullYear()+'-'+('0'+(t.getUTCMonth()+1)).slice(-2)+'-'+('0'+t.getUTCDate()).slice(-2);
    }catch(e){return '';}
  }
  function na52Load(){
    var st=null;
    try{st=JSON.parse(localStorage.getItem(NA52_LS)||'null');}catch(e){}
    if(!st||typeof st!=='object'){st={};}
    return {d:(typeof st.d==='string'?st.d:''), c:(st.c&&st.c.length?st.c:[]), s:(parseInt(st.s,10)||0), t:(parseInt(st.t,10)||0)};
  }
  function na52Save(st){try{localStorage.setItem(NA52_LS, JSON.stringify(st));}catch(e){}}
  function na52Grade(n){
    n=n||0;
    if(n>=30){return {k:'legend', ic:'👑', nm:'전설의 서포터', next:0};}
    if(n>=15){return {k:'gold', ic:'🏆', nm:'골드 에이스', next:30};}
    if(n>=5){return {k:'silver', ic:'🥈', nm:'실버 서포터', next:15};}
    if(n>=1){return {k:'rookie', ic:'🌱', nm:'루키 팬', next:5};}
    return {k:'none', ic:'✨', nm:'첫 투표하면 루키 팬!', next:1};
  }
  function na52Cats(){
    var out=[];
    try{
      var nav=document.querySelector('#aside-nav .main-nav')||document.querySelector('.main-nav');
      if(!nav){return out;}
      var lis=nav.children, i, j, k;
      for(i=0;i<lis.length;i++){
        var li=lis[i];
        if(!li||li.tagName!=='LI'){continue;}
        var a=li.querySelector('a');
        if(!a){continue;}
        var t=String(a.textContent||'').replace(/\s+/g,' ').trim();
        if(!t){continue;}
        var h=String(a.getAttribute('href')||'');
        var subs=[], as=li.querySelectorAll('.sub a');
        for(j=0;j<as.length;j++){
          var st=String(as[j].textContent||'').replace(/\s+/g,' ').trim();
          var sh=String(as[j].getAttribute('href')||'');
          if(!st){continue;}
          var dup=false;
          for(k=0;k<subs.length;k++){if(subs[k].t===st&&subs[k].h===sh){dup=true;break;}}
          if(!dup){subs.push({t:st, h:sh, code:na52Code(sh)});}
        }
        out.push({t:t, h:h, code:na52Code(h), subs:subs});
      }
    }catch(e){}
    return out;
  }
  function na52CatOf(code){
    try{
      var cats=na52Cats();
      for(var i=0;i<cats.length;i++){
        var c=cats[i];
        if(c.code===code){return c.code;}
        for(var j=0;j<c.subs.length;j++){if(c.subs[j].code===code){return c.code;}}
      }
    }catch(e){}
    return code||'';
  }
  function na52CurCode(){
    try{
      var sels=document.querySelectorAll('select.awards-btn-title2, select.awards-btn-title');
      for(var i=0;i<sels.length;i++){var v=sels[i].value; if(v&&/^SV\d+/.test(v)){return v;}}
    }catch(e){}
    try{var m=String(location.search||'').match(/[?&]sc_category=(SV\d+)/); if(m){return m[1];}}catch(e2){}
    try{
      var act=document.querySelector('#aside-nav .main-nav a.active');
      if(act){var mm=String(act.getAttribute('href')||'').match(/sc_category=(SV\d+)/); if(mm){return mm[1];}}
    }catch(e3){}
    return '';
  }
  function na52DoneCats(codes){
    var cats=na52Cats(), done=[], i, j, c, hit, sc=codes||[];
    for(i=0;i<cats.length;i++){
      c=cats[i]; hit=false;
      if(sc.indexOf(c.code)>=0){hit=true;}
      else{for(j=0;j<c.subs.length;j++){if(sc.indexOf(c.subs[j].code)>=0){hit=true;break;}}}
      if(hit){done.push(c.code);}
    }
    return done;
  }
  function na52Streak(st){
    var today=na52KST(), yest=na52KST(-86400);
    if(st.d===today||st.d===yest){return st.s||0;}
    return 0;
  }
  function na52BadgeHTML(g){return '<i aria-hidden="true">'+g.ic+'</i>'+na52Esc(g.nm);}

  function na52RenderSheet(){
    try{
      var wrap=document.getElementById('na52-cats'); if(!wrap){return;}
      var cats=na52Cats(), st=na52Load(), today=na52KST();
      var sc=(st.d===today?st.c:[]);
      var done=na52DoneCats(sc);
      var total=cats.length||10;
      var streak=na52Streak(st);
      var g=na52Grade(st.t);
      var sv=document.getElementById('na52-stamp-v');
      if(sv){sv.innerHTML='오늘 <b>'+done.length+'</b>/'+total+' 부문 완료 · 연속 <b>'+streak+'</b>일 출석 중';}
      var gb=document.getElementById('na52-grade-badge'), gn=document.getElementById('na52-grade-next');
      if(gb){gb.setAttribute('data-g',g.k); gb.innerHTML=na52BadgeHTML(g);}
      if(gn){gn.textContent=(st.t>0)?('누적 '+st.t+'표'+(g.next?(' · 다음 등급까지 '+(g.next-st.t)+'표'):' · 최고 등급!')):'아직 0표 · 첫 투표로 시작!';}
      var cur=na52CurCode(), curCat=na52CatOf(cur);
      var html='', i, j;
      for(i=0;i<cats.length;i++){
        var c=cats[i];
        var cDone=done.indexOf(c.code)>=0;
        var cCur=!!(curCat&&curCat===c.code);
        html+='<section class="na52-cat'+(cCur?' is-cur is-open':'')+(cDone?' is-done':'')+'" data-cat="'+na52Esc(c.code)+'">'
          +'<button type="button" class="na52-cat-h" aria-expanded="'+(cCur?'true':'false')+'">'
          +'<span class="na52-cat-n">'+na52Esc(c.t)+(cDone?' <i class="na52-chk" aria-label="완료">✓</i>':'')+'</span>'
          +'<span class="na52-cat-c">'+c.subs.length+'개 부문</span><i class="na52-cat-chev" aria-hidden="true">›</i></button>'
          +'<div class="na52-cat-s"'+(cCur?'':' hidden')+'>';
        html+='<a class="na52-sub na52-sub-all" href="'+na52Esc(c.h)+'" target="_top"><span>'+na52Esc(c.t)+' 전체 보기</span><i aria-hidden="true">›</i></a>';
        for(j=0;j<c.subs.length;j++){
          var s=c.subs[j];
          var sDone=sc.indexOf(s.code)>=0;
          var sCur=!!(cur&&s.code===cur);
          html+='<a class="na52-sub'+(sDone?' is-done':'')+(sCur?' is-cur':'')+'" href="'+na52Esc(s.h)+'" target="_top" data-code="'+na52Esc(s.code)+'"><span>'+na52Esc(s.t)+'</span>'+(sDone?'<i class="na52-schk" aria-label="완료">✓</i>':'<i aria-hidden="true">›</i>')+'</a>';
        }
        html+='</div></section>';
      }
      wrap.innerHTML=html;
    }catch(e){}
  }
  function na52AdInsets(){
    var t=0, b=0;
    try{
      var ins=document.querySelectorAll('ins.adsbygoogle'), i;
      for(i=0;i<ins.length;i++){
        var el=ins[i], cs=getComputedStyle(el);
        if(cs.position!=='fixed'||cs.display==='none'||cs.visibility==='hidden'){continue;}
        var r=el.getBoundingClientRect();
        if(r.width<10||r.height<10){continue;}
        if(r.top<innerHeight/2){t=Math.max(t, Math.ceil(r.bottom));}
        else{b=Math.max(b, Math.ceil(innerHeight-r.top));}
      }
    }catch(e){}
    return {t:t, b:b};
  }
  function na52SheetFit(){
    try{
      var sh=document.getElementById('na52-sheet'); if(!sh||!sh.classList.contains('is-open')){return;}
      var ad=na52AdInsets();
      sh.style.top=ad.t+'px'; sh.style.bottom=ad.b+'px';
      var pnl=sh.querySelector('.na52-panel');
      if(pnl){pnl.style.maxHeight=Math.max(240, Math.min(window.innerHeight*0.84, window.innerHeight-ad.t-ad.b))+'px';}
    }catch(e){}
  }
  function na52SheetOpen(){
    try{
      na52RenderSheet();
      var sh=document.getElementById('na52-sheet'); if(!sh){return;}
      sh.classList.add('is-open'); sh.setAttribute('aria-hidden','false');
      document.body.classList.add('na52-sheeton');
      na52SheetFit();
      if(sh.__fitT){clearInterval(sh.__fitT);}
      sh.__fitT=setInterval(na52SheetFit, 600);
      try{var x=sh.querySelector('.na52-sh-x'); if(x){x.focus({preventScroll:true});}}catch(e1){}
    }catch(e){}
  }
  function na52SheetClose(){
    try{
      var sh=document.getElementById('na52-sheet'); if(!sh){return;}
      sh.classList.remove('is-open'); sh.setAttribute('aria-hidden','true');
      if(sh.__fitT){clearInterval(sh.__fitT); sh.__fitT=null;}
      sh.style.top=''; sh.style.bottom='';
      var pnl=sh.querySelector('.na52-panel'); if(pnl){pnl.style.maxHeight='';}
      document.body.classList.remove('na52-sheeton');
      var so=document.getElementById('na50-share');
      if(so&&so.classList.contains('is-open')){
        so.classList.remove('is-open');
        var b=so.querySelector('.na50-shbtn'); if(b){b.setAttribute('aria-expanded','false');}
      }
    }catch(e){}
  }
  function na52BarHide(){
    try{
      var bar=document.getElementById('na52-bar'); if(!bar){return;}
      if(bar.__showT){clearTimeout(bar.__showT); bar.__showT=null;}
      if(bar.__t){clearTimeout(bar.__t); bar.__t=null;}
      bar.classList.remove('is-show');
      document.body.classList.remove('na52-baron');
    }catch(e){}
  }
  function na52BarShow(st, nm, g){
    try{
      var bar=document.getElementById('na52-bar'); if(!bar){return;}
      var done=na52DoneCats(st.c), total=na52Cats().length||10, streak=na52Streak(st);
      var stEl=bar.querySelector('.na52-bar-stamp');
      if(stEl){stEl.innerHTML='오늘 <b>'+done.length+'</b>/'+total+' 부문 완료 · 연속 <b>'+streak+'</b>일 출석 중';}
      var bd=bar.querySelector('#na52-bar-badge');
      if(bd){bd.setAttribute('data-g',g.k); bd.innerHTML=na52BadgeHTML(g);}
      bar.__cert={name:nm||'', grade:g.nm};
      if(bar.__showT){clearTimeout(bar.__showT);}
      if(bar.__t){clearTimeout(bar.__t);}
      bar.__showT=setTimeout(function(){
        try{bar.classList.add('is-show'); document.body.classList.add('na52-baron');}catch(e1){}
        try{bar.__t=setTimeout(na52BarHide, 16000);}catch(e2){}
      }, 1100);
    }catch(e){}
  }
  function na52CopyFB(txt){
    var ok=false;
    try{
      var ta=document.createElement('textarea'); ta.value=txt; ta.setAttribute('readonly','');
      ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
      ok=document.execCommand('copy');
      document.body.removeChild(ta);
    }catch(e){}
    try{toastV50(ok?'복사 완료!':'복사에 실패했어요');}catch(e2){}
  }
  function na52CopyText(txt){
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){try{toastV50('복사 완료!');}catch(e0){}}, function(){na52CopyFB(txt);});
        return;
      }
    }catch(e){}
    na52CopyFB(txt);
  }
  function na52Cert(){
    try{
      var bar=document.getElementById('na52-bar');
      var d=(bar&&bar.__cert)?bar.__cert:{};
      var g=d.grade||na52Grade(na52Load().t).nm;
      var url=String(location.href||'').split('#')[0];
      var txt='🏆 [네티즌 어워즈] 나는 오늘 '+(d.name||'후보')+'에게 투표했어요! · '+g+' · '+url;
      na52CopyText(txt);
    }catch(e){}
  }
  function hotV52(){
    try{
      var p5=document.getElementById('p5-root'); if(!p5){return;}
      var els=[].slice.call(p5.querySelectorAll('[data-rank]')), map={}, i;
      function num(s){return parseInt(String(s==null?'':s).replace(/[^0-9]/g,''),10)||0;}
      for(i=0;i<els.length;i++){
        var el=els[i], n=parseInt(el.getAttribute('data-rank'),10)||0;
        var vEl=el.querySelector('.p5-vnum')||el.querySelector('.p5-cv b');
        map[n]={el:el, v:vEl?num(vEl.textContent):0};
      }
      for(var k in map){
        if(!Object.prototype.hasOwnProperty.call(map,k)){continue;}
        var n2=parseInt(k,10), cur=map[k], prev=map[n2-1], on=false;
        if(prev){var gap=prev.v-cur.v; on=(gap>=0&&gap<=50);}
        if(on){cur.el.classList.add('p5-beat');}
        else{cur.el.classList.remove('p5-beat');}
      }
    }catch(e){}
  }
  function gameVoteV52(btn){
    try{
      var st=na52Load();
      var before=na52Grade(st.t);
      var today=na52KST(), yest=na52KST(-86400);
      if(st.d!==today){
        if(st.d===yest){st.s=(st.s||0)+1;}
        else{st.s=1;}
        st.c=[]; st.d=today;
      }
      var code=na52CurCode();
      if(code&&st.c.indexOf(code)<0){st.c.push(code);}
      st.t=(st.t||0)+1;
      na52Save(st);
      var after=na52Grade(st.t);
      var card=btn&&btn.closest?btn.closest('[data-rank]'):null;
      var nmEl=card?card.querySelector('.p5-name, .p5-cnm b'):null;
      var nm=nmEl?String(nmEl.textContent||'').replace(/\s+/g,' ').trim():'';
      na52BarShow(st, nm, after);
      try{ na53PickSave(btn, nm); }catch(e53s){}
      if(after.k!==before.k&&after.k!=='none'&&before.k!=='none'){
        setTimeout(function(){try{toastV50('🎉 팬 등급 승급! '+after.ic+' '+after.nm);}catch(e2){}}, 2700);
      }
      na52RenderSheet();
      try{hotV52();}catch(e3){}
    }catch(e){}
  }
  function gameV52(){
    try{
      document.body.classList.add('na52-on');
      if(document.getElementById('na52-fab')){return;}
      var fab=document.createElement('button');
      fab.id='na52-fab'; fab.type='button'; fab.setAttribute('aria-label','부문 이동');
      fab.innerHTML='<span aria-hidden="true">🧭</span> 부문 이동';
      document.body.appendChild(fab);

      var sheet=document.createElement('div');
      sheet.id='na52-sheet'; sheet.setAttribute('aria-hidden','true');
      sheet.innerHTML='<div class="na52-dim"></div><div class="na52-panel" role="dialog" aria-modal="true" aria-label="부문 이동">'
        +'<i class="na52-grab" aria-hidden="true"></i>'
        +'<div class="na52-sh-head"><span class="na52-sh-title"><span aria-hidden="true">🧭</span> 부문 이동</span><span class="na52-share-slot" id="na52-sheet-share"></span><button type="button" class="na52-sh-x" aria-label="닫기">✕</button></div>'
        +'<div class="na52-stamp"><div class="na52-stamp-top"><span class="na52-stamp-t">🎟 오늘의 투표 도장판</span><span class="na52-stamp-v" id="na52-stamp-v"></span></div>'
        +'<div class="na52-stamp-b"><span class="na52-badge" id="na52-grade-badge"></span><span class="na52-stamp-n" id="na52-grade-next"></span></div></div>'
        +'<div class="na52-cats" id="na52-cats"></div>'
        +'<div class="na52-sheet-foot">부문을 누르면 상세 부문이 펼쳐집니다.</div></div>';
      document.body.appendChild(sheet);

      var bar=document.createElement('div');
      bar.id='na52-bar'; bar.setAttribute('role','region'); bar.setAttribute('aria-label','다음 부문 투표');
      bar.innerHTML='<div class="na52-bar-top"><span class="na52-bar-stamp"></span><button type="button" class="na52-bar-x" aria-label="닫기">✕</button></div>'
        +'<button type="button" class="na52-bar-next"><span aria-hidden="true">✨</span> 다음 부문도 투표하러 가기 <i aria-hidden="true">→</i></button>'
        +'<div class="na52-bar-foot"><span class="na52-badge" id="na52-bar-badge"></span><button type="button" class="na52-bar-cert">🏆 인증서 복사</button></div>';
      document.body.appendChild(bar);

      fab.addEventListener('click',function(ev){try{ev.preventDefault(); na52SheetOpen();}catch(e){}},false);
      sheet.addEventListener('click',function(ev){
        try{
          var t=ev.target;
          if(t===sheet||(t.classList&&t.classList.contains('na52-dim'))||(t.closest&&t.closest('.na52-sh-x'))){na52SheetClose(); return;}
          var hd=t.closest?t.closest('.na52-cat-h'):null;
          if(hd){
            var cat=hd.parentNode, sub=cat?cat.querySelector('.na52-cat-s'):null;
            if(sub){
              var isOpen=cat.classList.contains('is-open');
              if(isOpen){cat.classList.remove('is-open'); sub.setAttribute('hidden',''); hd.setAttribute('aria-expanded','false');}
              else{cat.classList.add('is-open'); sub.removeAttribute('hidden'); hd.setAttribute('aria-expanded','true');}
            }
          }
        }catch(e){}
      },false);
      document.addEventListener('keydown',function(ev){try{if(ev&&(ev.key==='Escape'||ev.keyCode===27)){na52SheetClose();}}catch(e){}},false);
      bar.addEventListener('click',function(ev){
        try{
          var t=ev.target;
          if(t.closest&&t.closest('.na52-bar-x')){na52BarHide(); return;}
          if(t.closest&&t.closest('.na52-bar-cert')){na52Cert(); return;}
          if(t.closest&&t.closest('.na52-bar-next')){na52BarHide(); na52SheetOpen(); return;}
        }catch(e){}
      },false);

      na52RenderSheet();
      try{hotV52();}catch(e4){}
    }catch(e){}
  }

  /* ===== v5.3 (2026-12-25) 그랜드 파이널 10종 =====
   * ① 24시간 24부문 정각 자동 순환 시계(상단 인라인 · 무쿼리 메인에만 · sessionStorage 루프 가드)
   * ② 전체 잠금 & 내 픽 강조 — localStorage 'na53_pick_v1' {부문코드:{n,ans,name,t}} + 서버 vote-btn_ok 조합 · 4시간 쿨타임
   *    내 픽 → 골드 '✓ 내 픽 완료' / 나머지 19명 → 다크 그레이 '참여 완료' / 잠금 버튼 클릭 → 골드벨·하트·별풍선 + 토스트
   * ③ 게스트 흰 alert → 다크 골드 유리 팝업(게스트 판별 시에만 · 로그인 투표 AJAX 절대 무개입 · 전역 alert 덮어쓰기 0)
   * ④ 1위 전용 황금 종이꽃가루 24~32조각(fxV51 tier first · 3.6s 자동 청소)
   * ⑤ 전광판 정밀 배치(CSS 전용 — 윗줄 우측 남은시간↔집계 중 40/20px · 아랫줄 왼쪽 ● LIVE · 구분선 0 · 양끝 22px 페더)
   * ⑥ PC(≥1024) 왼쪽 사이드바 다크 글래스 아코디언(활성만 골드 막대+발광 펼침 · 클릭/키보드 토글)
   * ⑦ 24K 황금 스포트라이트 문 열림 0.33s(pointer-events none · 즉시 DOM 제거 · reduced-motion 생략)
   * ⑧ Unite the World (LOGO_H·aria·주석 치환은 빌더) + footer 다크 골드 HTML 배지
   * ⑨ 실시간 팬레터 미니 유리 알림(35초마다 5초 · PC 좌하단 / 모바일 안전 슬롯 · 욕설·비속어 100% 필터)
   * ⑩ 토스트 큐 — '복사 완료!' 최우선 2.5초 보호 + 0→1 루키 승급 토스트 오발 제거
   * + 전광판 3행 응원 티커(buildNq)도 같은 욕설·비속어 필터(na53Bad) 통과분만 노출. */

  /* ---- ① 24시간 24부문 코드표 (00~23 정각 · v53_clock.js 인라인 CODES 와 동일 · 빌더가 일치 검증) ---- */
  var NA53_CODES=['SV244','SV223','SV238','SV247','SV248','SV230','SV231','SV224','SV245','SV218','SV228','SV225','SV216','SV215','SV226','SV210','SV29','SV222','SV24','SV25','SV221','SV27','SV28','SV243'];

  /* ---- ⑨ 욕설·비속어·혐오·초성 욕 강력 필터 (공백·특수문자·숫자·이모지 우회 정규화 후 검사) ---- */
  var NA53_BAD=['시발','씨발','씨팔','씨봘','시팔','씨발련','ㅅㅂ','ㅆㅂ','ㅅㅂㄹ','ㅆㅂㄹ','ㅅㅃ','ㅆㅃ','ㅅ발','ㅆ발','병신','ㅂㅅ','병ㅅ','뼝신','지랄','ㅈㄹ','개새','개색','개쉐','개자식','개놈','개년','개같','개소리','개빡','미친','미췬','ㅁㅊ','존나','ㅈㄴ','ㅈ나','꺼져','ㄲㅈ','닥쳐','죽어','뒤져','디져','쓰레기','찌질','썅','호로','니미','느금','좆','보지','자지','섹스','창녀','걸레','야동','새끼','씹','염병','좃','등신',
    'sibal','ssibal','shibal','jonna','jotna','gaesaekki','byeongsin','fuck','fuk','fck','fucker','motherfucker','shit','bullshit','bitch','asshole','bastard','idiot','whore','slut','dick','pussy','cunt','stfu','dumbass','nigger','faggot'];
  var NA53_SAFE=['보지못','보지않','보지말','보지도','자지러','개새우'];
  function na53Bad(raw){
    try{
      var t=String(raw==null?'':raw).toLowerCase();
      t=t.replace(/[\uff01-\uff5e]/g, function(ch){ return String.fromCharCode(ch.charCodeAt(0)-0xfee0); });
      var c=t.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-z0-9]/g,'');
      if(!c){return false;}
      var c1=c.replace(/[0-9]/g,'');
      var c2=c.replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t');
      var i, arr=[c1,c2];
      for(var v=0;v<arr.length;v++){
        var x=arr[v];
        for(i=0;i<NA53_SAFE.length;i++){ if(x.indexOf(NA53_SAFE[i])>=0){ x=x.split(NA53_SAFE[i]).join('□'); } }
        for(i=0;i<NA53_BAD.length;i++){ if(x.indexOf(NA53_BAD[i])>=0){ return true; } }
      }
      return false;
    }catch(e){return false;}
  }
  var NA53_SPAM=['대출','카지노','토토','먹튀','텔레그램','telegram','홍보','광고','구인','알바','부업','수익','무료','클릭','링크','선착순','최저가','할인코드','쿠폰','주식','비트코인','코인','도박','배팅','슬롯','성인','오피','조건만남','출장','안마','소액결제','현금화','대포'];
  var NA53_GOOD=['응원','화이팅','파이팅','사랑','최고','멋져','멋있','축하','감사','고마','1위','일위','건강','영원','빛나','대박','행복','기대','소중','자랑','짱','추천','좋아'];
  function na53CleanOK(txt){
    try{
      var t=String(txt==null?'':txt).replace(/\s+/g,' ').trim();
      if(t.length<4){return false;}
      if(/https?:\/\/|www\.|\.(com|net|org|kr|io|me|ly|xyz|top|cc|gl)\b/i.test(t)){return false;}
      if(/(\d[\s\-\.]?){7,}/.test(t)){return false;}
      if(/01[016789][\s\-\.]?\d{3,4}[\s\-\.]?\d{4}/.test(t)){return false;}
      var lower=t.toLowerCase();
      for(var i=0;i<NA53_SPAM.length;i++){ if(lower.indexOf(NA53_SPAM[i])>=0){return false;} }
      if(na53Bad(t)){return false;}
      return true;
    }catch(e){return false;}
  }
  function na53Warm(txt){
    var t=String(txt||'');
    for(var i=0;i<NA53_GOOD.length;i++){ if(t.indexOf(NA53_GOOD[i])>=0){return true;} }
    return false;
  }
  var NA53_CHR={tot:0,blk:0};

  /* ---- ② 내 픽 저장소 (localStorage 전용 · 0원 · 서버 0) ---- */
  var NA53_PICK_LS='na53_pick_v1';
  var NA53_COOL=4*3600*1000;
  function na53Store(){
    var o={};
    try{ var raw=localStorage.getItem(NA53_PICK_LS); if(raw){ var p=JSON.parse(raw); if(p&&typeof p==='object'){o=p;} } }catch(e){}
    return o;
  }
  function na53PickSave(btn, nm){
    try{
      var code=na52CurCode(); if(!code){return;}
      var card=btn&&btn.closest?btn.closest('[data-rank]'):null;
      var ans=(btn&&btn.getAttribute)?(btn.getAttribute('data-answer')||''):'';
      var n=card?(parseInt(card.getAttribute('data-rank'),10)||0):0;
      var all=na53Store();
      all[code]={n:n, ans:ans, name:nm||'', t:Date.now()};
      try{ localStorage.setItem(NA53_PICK_LS, JSON.stringify(all)); }catch(e1){}
    }catch(e){}
  }
  function na53LockOf(map){
    try{
      var srv='', k;
      for(k in map){ if(Object.prototype.hasOwnProperty.call(map,k)&&map[k]&&map[k].voted){ srv=k; break; } }
      var rec=null;
      try{
        var code=na52CurCode();
        if(code){
          var r=na53Store()[code];
          if(r&&r.ans){ var t=parseInt(r.t,10)||0; if(Date.now()-t<=NA53_COOL){ rec=r; } }
        }
      }catch(e1){}
      var hasBtn=function(ans){
        try{ var bs=document.querySelectorAll('#p5-root button[data-answer]'); for(var i=0;i<bs.length;i++){ if(bs[i].getAttribute('data-answer')===String(ans)){return true;} } }catch(e2){}
        return false;
      };
      if(srv){ if(rec&&hasBtn(rec.ans)){ return {on:true, ans:String(rec.ans)}; } return {on:true, ans:String(srv)}; }
      if(rec&&hasBtn(rec.ans)){ return {on:true, ans:String(rec.ans)}; }
      return {on:false, ans:''};
    }catch(e){ return {on:false, ans:''}; }
  }

  /* ---- ② syncVotedV50 재정의(빌더가 원본 함수 대체) — 전체 잠금·내 픽 골드·참여 완료 그레이 ---- */
  function syncVotedV50(){
    try{
      var rl=document.getElementById('rank-list'),p5=document.getElementById('p5-root');
      if(!rl||!p5){return;}
      var map={},nodes=rl.querySelectorAll('.list-item [data-answer]'),i;
      for(i=0;i<nodes.length;i++){
        var b=nodes[i],a=b.getAttribute&&b.getAttribute('data-answer');
        if(!a){continue;}
        var v=isVotedEl(b);
        var dis=(b.disabled===true)||!!(b.getAttribute&&b.getAttribute('disabled')!==null);
        if(!map[a]){map[a]={voted:v,disabled:dis};}
        else{ if(v){map[a].voted=true;} if(dis){map[a].disabled=true;} }
      }
      var btns=p5.querySelectorAll('button[data-answer]');
      var prev=window.__na50VotedState||{init:false,ans:{}};
      var nextAns={};
      var lk=na53LockOf(map);
      try{ if(lk&&lk.on){ na531PickEnsure(lk.ans); } }catch(e531p){}
      for(i=0;i<btns.length;i++){
        var c=btns[i],an=c.getAttribute('data-answer'),m=map[an]||{voted:false,disabled:false};
        nextAns[an]=m.voted;
        var isCta=c.classList.contains('p5-cta');
        if(lk.on){
          if(an===lk.ans){
            if(!c.classList.contains('is-mypick')||c.getAttribute('data-na53-lock')!=='mypick'){
              c.classList.remove('is-voted','is-done'); c.classList.add('is-mypick');
              c.setAttribute('aria-pressed','true'); c.setAttribute('data-na53-lock','mypick');
              c.innerHTML='<b>✓ 내 픽 완료</b>';
            }
            if(c.disabled){c.disabled=false;}
            c.setAttribute('aria-disabled','false');
          }else{
            if(!c.classList.contains('is-done')||c.getAttribute('data-na53-lock')!=='done'){
              c.classList.remove('is-voted','is-mypick'); c.classList.add('is-done');
              c.setAttribute('aria-pressed','true'); c.setAttribute('data-na53-lock','done');
              c.innerHTML='<b>참여 완료</b>';
            }
            if(c.disabled){c.disabled=false;}
            c.setAttribute('aria-disabled','false');
          }
        }else{
          if(c.classList.contains('is-mypick')||c.classList.contains('is-done')||c.classList.contains('is-voted')){
            c.classList.remove('is-mypick','is-done','is-voted'); c.removeAttribute('aria-pressed'); c.removeAttribute('data-na53-lock');
            c.innerHTML=isCta?'<b>투표하기</b><em>VOTE</em>':'투표';
          }
          if(m.voted){
            if(!c.classList.contains('is-voted')){ c.classList.add('is-voted'); c.setAttribute('aria-pressed','true'); c.innerHTML='<b>✓ 투표 완료</b><em>VOTED</em>'; }
            if(m.disabled){ if(!c.disabled){c.disabled=true;} c.setAttribute('aria-disabled','true'); }
          }else{
            if(c.disabled){c.disabled=false; c.removeAttribute('aria-disabled');}
          }
        }
      }
      if(prev.init){
        for(i=0;i<btns.length;i++){
          var cb=btns[i],ab=cb.getAttribute('data-answer');
          if(nextAns[ab]&&!prev.ans[ab]){
            try{
              var card=cb.closest?cb.closest('[data-rank]'):null;
              var nmEl=card?card.querySelector('.p5-name, .p5-cnm b'):null;
              var nm=nmEl?String(nmEl.textContent||'').replace(/\s+/g,' ').trim():'';
              toastV50('✅ '+(nm?nm+'님 ':'')+'투표 완료! 한 표가 순위를 바꿉니다 · 4시간 뒤 또 만나요!');
              try{fxV51(cb);}catch(e8){}
              try{gameVoteV52(cb);}catch(e8b){}
            }catch(e2){}
            break;
          }
        }
      }
      window.__na50VotedState={init:true,ans:nextAns};
    }catch(e){}
  }

  /* ---- ⑩ 토스트 큐 — 복사 완료! 최우선 2.5초 보호 · 일반 토스트는 큐 대기(빌더가 원본 toastV50 대체) ---- */
  function toastV50(msg, opt){
    try{
      if(!msg){return;}
      opt=opt||{};
      var pri=(opt.pri!=null)?opt.pri:(msg==='복사 완료!'?1:0);
      var item={m:String(msg), sub:opt.sub||'', pri:pri, tap:!!opt.tap};
      var el=document.getElementById('na50-toast');
      if(!el){el=document.createElement('div'); el.id='na50-toast'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite'); document.body.appendChild(el);}
      if(!el.__q){el.__q=[];}
      if(el.classList.contains('is-show')&&el.__cur&&el.__cur.pri>pri){
        el.__q.push(item);
        return;
      }
      if(pri>=1&&el.__q.length){ el.__q=el.__q.filter(function(q){return q.pri>=1;}); }
      na53ToastShow(el, item);
    }catch(e){}
  }
  function na53ToastShow(el, item){
    try{
      if(el.__t50){clearTimeout(el.__t50); el.__t50=null;}
      el.innerHTML='';
      el.appendChild(document.createTextNode(item.m));
      if(item.sub){var s=document.createElement('span'); s.className='na53-tsub'; s.textContent=item.sub; el.appendChild(s);}
      el.classList.toggle('is-2l', !!item.sub);
      el.classList.toggle('is-tap', !!item.tap);
      el.__cur=item;
      el.classList.remove('is-show');
      void el.offsetWidth;
      el.classList.add('is-show');
      var dur=(item.pri>=1)?2500:2400;
      el.__t50=setTimeout(function(){
        try{
          el.classList.remove('is-show'); el.__cur=null;
          var q=el.__q||[];
          if(q.length){ var nx=q.shift(); setTimeout(function(){ na53ToastShow(el, nx); }, 150); }
        }catch(e1){}
      }, dur);
    }catch(e){}
  }
  function lockedTap53(btn){
    try{
      try{fxV51(btn);}catch(e1){}
      try{ if(navigator.vibrate){navigator.vibrate([10,22,16]);} }catch(e2){}
      try{ toastV50('🎈 팡팡! 이미 참여 완료 · 4시간 뒤 또 만나요!', {pri:0, sub:'✨ 다른 부문도 응원하기 →', tap:true}); }catch(e3){}
    }catch(e){}
  }

  /* ---- ③ 게스트 다크 골드 유리 팝업 ---- */
  function na53GuestOpen(){
    try{
      if(document.getElementById('na53-guest')){return;}
      var box=document.createElement('div'); box.id='na53-guest'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','로그인 안내');
      box.innerHTML='<div class="na53-guest-dim"></div><div class="na53-guest-box"><div class="na53-guest-ic" aria-hidden="true">🔑</div><div class="na53-guest-t">로그인 후 응원할 수 있어요!</div><div class="na53-guest-s">네티즌 어워즈 투표는 로그인 후 참여할 수 있어요.</div><div class="na53-guest-b"><button type="button" class="na53-guest-ok">확인</button><button type="button" class="na53-guest-x">닫기</button></div></div>';
      document.body.appendChild(box);
      function close(){ try{ document.removeEventListener('keydown', esc); }catch(e0){} try{ if(box.parentNode){box.parentNode.removeChild(box);} }catch(e1){} }
      function esc(ev){ try{ if(ev&&(ev.key==='Escape'||ev.keyCode===27)){ close(); } }catch(e2){} }
      document.addEventListener('keydown', esc, false);
      box.addEventListener('click', function(ev){
        try{
          var t=ev.target;
          if(t===box||(t.classList&&t.classList.contains('na53-guest-dim'))||(t.closest&&t.closest('.na53-guest-x'))){ close(); return; }
          if(t.closest&&t.closest('.na53-guest-ok')){
            var a=document.querySelector('#login a[href*="login.html"]');
            var href=a?(a.getAttribute('href')||''):'';
            close();
            if(href){ try{ location.href=href; }catch(e1){} }
            return;
          }
        }catch(e){}
      }, false);
      try{ var ok=box.querySelector('.na53-guest-ok'); if(ok){ok.focus({preventScroll:true});} }catch(e3){}
    }catch(e){}
  }

  /* ---- ③④ 클릭 가로채기(캡처) — 게스트/잠금 버튼만 · 로그인 투표 흐름은 1px도 안 건드림 ---- */
  function hookV53(){
    try{
      var p5=document.getElementById('p5-root'); if(!p5||p5.__na53hook){return;}
      p5.__na53hook=1;
      p5.addEventListener('click', function(ev){
        try{
          var t=ev.target;
          while(t&&t!==p5&&!(t.classList&&(t.classList.contains('p5-cta')||t.classList.contains('p5-vote')))){t=t.parentNode;}
          if(!t||t===p5||!t.classList){return;}
          var guest=!!document.querySelector('#login a[href*="login.html"]') && !document.querySelector('#login.quitSite');
          if(guest){
            ev.preventDefault(); ev.stopPropagation(); if(ev.stopImmediatePropagation){ev.stopImmediatePropagation();}
            na53GuestOpen(); return;
          }
          if(t.classList.contains('is-mypick')||t.classList.contains('is-done')||t.classList.contains('is-voted')||t.getAttribute('data-na53-lock')){
            ev.preventDefault(); ev.stopPropagation(); if(ev.stopImmediatePropagation){ev.stopImmediatePropagation();}
            lockedTap53(t); return;
          }
        }catch(e){}
      }, true);
      document.addEventListener('click', function(ev){
        try{
          var t=ev.target;
          if(t&&t.closest&&t.closest('#na50-toast.is-tap')){ ev.preventDefault(); try{na52SheetOpen();}catch(e1){} }
        }catch(e){}
      }, false);
    }catch(e){}
  }

  /* ---- ④ 1위 전용 황금 종이꽃가루 24~32조각 ---- */
  function na53Confetti(frag){
    try{
      var reduce=false;
      try{ reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e0){}
      if(reduce){return;}
      var n=24+Math.floor(Math.random()*9);
      var cols=['#FFF3C4','#F7E3A8','#E8C675','#D9A84E','#FFE9A8','#C9963F'];
      for(var i=0;i<n;i++){
        var c=document.createElement('i'); c.className='na51-cf';
        c.style.left=(Math.random()*100).toFixed(2)+'%';
        c.style.background=cols[i%cols.length];
        c.style.width=(5+Math.random()*5).toFixed(1)+'px';
        c.style.height=(8+Math.random()*7).toFixed(1)+'px';
        c.style.setProperty('--cfx',(Math.random()*120-60).toFixed(0)+'px');
        c.style.setProperty('--cfr',(Math.random()*720-360).toFixed(0)+'deg');
        c.style.setProperty('--cfd',(1.5+Math.random()*1.1).toFixed(2)+'s');
        c.style.setProperty('--cfdl',(Math.random()*0.45).toFixed(2)+'s');
        frag.appendChild(c);
      }
    }catch(e){}
  }

  /* ---- ⑤ 전광판 v5.3 (배치는 CSS · 여기선 표식) ---- */
  function plateV53(){
    try{
      var fr=document.getElementById('na51-total'); if(!fr){return;}
      fr.classList.add('na53');
      document.body.classList.add('na53-on');
    }catch(e){}
  }

  /* ---- ⑥ PC 왼쪽 사이드바 다크 글래스 아코디언 ---- */
  function sideAccV53(){
    try{
      var nav=document.querySelector('#aside-nav .main-nav'); if(!nav||nav.__na53acc){return;}
      var lis=[].slice.call(nav.children).filter(function(li){return li&&li.tagName==='LI';});
      if(!lis.length){return;}
      var mq=window.matchMedia?window.matchMedia('(min-width:1024px)'):null;
      function isPC(){ return !mq||mq.matches; }
      var i, cur=-1;
      for(i=0;i<lis.length;i++){
        if(lis[i].querySelector('ul.sub a.active, ul.sub a.on')){cur=i;break;}
      }
      if(cur<0){
        var code=na52CurCode();
        if(code){ for(i=0;i<lis.length;i++){ if(lis[i].querySelector('ul.sub a[href*="sc_category='+code+'"]')){cur=i;break;} } }
      }
      if(cur<0){cur=0;}
      nav.__na53acc=1;
      var heads=[];
      for(i=0;i<lis.length;i++){
        var li=lis[i], a=null, ch=li.children, k;
        for(k=0;k<ch.length;k++){ if(ch[k].tagName==='A'){a=ch[k];break;} }
        lis[i].classList.toggle('is-cur', i===cur);
        lis[i].classList.toggle('is-open', i===cur);
        if(a){ a.setAttribute('data-na53-head','1'); a.setAttribute('aria-expanded', i===cur?'true':'false'); }
        heads.push(a);
      }
      nav.addEventListener('click', function(ev){
        try{
          var t=ev.target;
          while(t&&t!==nav&&!(t.getAttribute&&t.getAttribute('data-na53-head')==='1')){t=t.parentNode;}
          if(!t||t===nav){return;}
          if(!isPC()){return;}
          ev.preventDefault(); ev.stopPropagation(); if(ev.stopImmediatePropagation){ev.stopImmediatePropagation();}
          var pl=t.parentNode, was=pl.classList.contains('is-open'), j;
          for(j=0;j<lis.length;j++){
            lis[j].classList.remove('is-open');
            if(heads[j]){heads[j].setAttribute('aria-expanded','false');}
          }
          if(!was){ pl.classList.add('is-open'); t.setAttribute('aria-expanded','true'); }
        }catch(e){}
      }, false);
      nav.addEventListener('keydown', function(ev){
        try{
          if(ev.key===' '||ev.key==='Spacebar'||ev.keyCode===32){
            var t=ev.target;
            if(t&&t.getAttribute&&t.getAttribute('data-na53-head')==='1'){ ev.preventDefault(); t.click(); }
          }
        }catch(e){}
      }, false);
      try{
        if(mq&&mq.addEventListener){
          mq.addEventListener('change', function(){
            try{
              if(!mq.matches){return;}
              for(var j=0;j<lis.length;j++){ lis[j].classList.toggle('is-open', j===cur); if(heads[j]){heads[j].setAttribute('aria-expanded', j===cur?'true':'false');} }
            }catch(e0){}
          });
        }
      }catch(e2){}
    }catch(e){}
  }

  /* ---- ⑦ 24K 황금 스포트라이트 문 열림 (0.33s) ---- */
  function doorV53(){
    /* v5.3.1 — 24K 골드 문 열림/플래시 제거 → 0.17s 은은한 opacity 페이드 등장(html.na531-in) */
    try{
      var h=document.documentElement; if(!h||h.classList.contains('na531-in')){return;}
      var reduce=false;
      try{ reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e0){}
      if(reduce){return;}
      h.classList.add('na531-in');
      setTimeout(function(){ try{ h.classList.remove('na531-in'); }catch(e1){} }, 760);
    }catch(e){}
  }

  /* ---- ⑧ footer Unite the World 다크 골드 배지 ---- */
  function footerV53(){
    try{
      document.body.classList.add('na53-on');
      if(document.getElementById('na53-flogo')){return;}
      var box=document.querySelector('#awards-footer .footer-logo')||document.querySelector('.footer-logo');
      if(!box){return;}
      var d=document.createElement('div'); d.id='na53-flogo'; d.setAttribute('role','img'); d.setAttribute('aria-label','Unite the World NETIZEN AWARDS');
      d.innerHTML='<img class="na53-fl-tr" src="https://cbcnews-widget.github.io/na-widget/official_trophy_v4.png?v=53" alt="" loading="lazy" decoding="async"><span class="na53-fl-a">Unite the World</span><span class="na53-fl-b">NETIZEN AWARDS</span>';
      box.appendChild(d);
    }catch(e){}
  }

  /* ---- ⑨ 실시간 팬레터 미니 유리 알림 (35초마다 5초 · 욕설 100% 필터 · 클린 키워드 우선) ---- */
  var NA53_NOTE={pool:[],idx:0,shown:0,stat:{total:0,blocked:0,kept:0,cleanKeyword:0}};
  function na53NotePool(){
    try{
      var all=(window.__na52Fans||[]);
      var kept=[],pref=[],i;
      var st={total:all.length,blocked:0,kept:0,cleanKeyword:0};
      for(i=0;i<all.length;i++){
        var f=all[i], t=String(f&&f.t||'').replace(/\s+/g,' ').trim();
        if(!t||!na53CleanOK(t)){ st.blocked++; continue; }
        st.kept++;
        if(na53Warm(t)){ pref.push(f); } else { kept.push(f); }
      }
      st.cleanKeyword=pref.length;
      NA53_NOTE.pool=pref.concat(kept);
      NA53_NOTE.stat=st;
      try{ window.__na53Filter=window.__na53Filter||{}; window.__na53Filter.note=st; }catch(e1){}
    }catch(e){}
  }
  function na53NoteRect(a,b){ return !(a.right<=b.left+0.5||a.left>=b.right-0.5||a.bottom<=b.top+0.5||a.top>=b.bottom-0.5); }
  function na53NotePlace(el){
    try{
      var isM=false; try{ isM=!!(window.matchMedia&&window.matchMedia('(max-width:1023px)').matches); }catch(e0){}
      el.style.top='auto'; el.style.bottom='auto'; el.style.left='auto'; el.style.right='auto';
      if(!isM){ el.style.left='18px'; el.style.bottom='18px'; return; }
      var ad=na52AdInsets();
      var cands=[{top:ad.t+8,left:12},{top:ad.t+8,right:12},{bottom:ad.b+74+14,left:12},{bottom:ad.b+74+14,right:12}];
      var col=[],i;
      var fab=document.getElementById('na52-fab');
      if(fab){ var fr=fab.getBoundingClientRect(); if(fr.width>0){col.push(fr);} }
      var ins=document.querySelectorAll('ins.adsbygoogle');
      for(i=0;i<ins.length;i++){ try{ var cs=getComputedStyle(ins[i]); if(cs.position==='fixed'){ var r0=ins[i].getBoundingClientRect(); if(r0.width>20&&r0.height>20){col.push(r0);} } }catch(eI){} }
      var vb=document.querySelectorAll('#p5-root .p5-cta, #p5-root .p5-vote');
      for(i=0;i<vb.length;i++){ var r1=vb[i].getBoundingClientRect(); if(r1.width>0&&r1.bottom>0&&r1.top<window.innerHeight){col.push(r1);} }
      var k;
      for(k=0;k<cands.length;k++){
        var c=cands[k];
        el.style.top=(c.top!=null)?c.top+'px':'auto';
        el.style.bottom=(c.bottom!=null)?c.bottom+'px':'auto';
        el.style.left=(c.left!=null)?c.left+'px':'auto';
        el.style.right=(c.right!=null)?c.right+'px':'auto';
        var r=el.getBoundingClientRect(), hit=false;
        for(i=0;i<col.length;i++){ if(na53NoteRect(r,col[i])){ hit=true; break; } }
        if(!hit){ return; }
      }
      el.style.top=(ad.t+8)+'px'; el.style.bottom='auto'; el.style.left='12px'; el.style.right='auto';
    }catch(e){}
  }
  function na53NoteShow(){
    try{
      var el=document.getElementById('na53-note'); if(!el){return false;}
      if(!NA53_NOTE.pool.length){ na53NotePool(); }
      var pool=NA53_NOTE.pool;
      if(!pool.length){ return false; }
      var f=pool[NA53_NOTE.idx%pool.length]; NA53_NOTE.idx++;
      var t=String(f.t||'').replace(/\s+/g,' ').trim();
      var short=(t.length>20)?(t.slice(0,20)+'…'):t;
      el.querySelector('.na53-note-m').textContent='"'+short+'"';
      el.querySelector('.na53-note-n').textContent=(f.name||'')+(f.date?(' · '+f.date):'');
      el.__href=f.href||'';
      na53NotePlace(el);
      el.classList.add('is-show');
      NA53_NOTE.shown++;
      if(el.__ht){clearTimeout(el.__ht);}
      el.__ht=setTimeout(function(){ try{el.classList.remove('is-show');}catch(e){} }, 5000);
      return true;
    }catch(e){return false;}
  }
  function noteV53(){
    try{
      document.body.classList.add('na53-on');
      if(document.getElementById('na53-note')){return;}
      var el=document.createElement('div'); el.id='na53-note'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite');
      el.innerHTML='<button type="button" class="na53-note-x" aria-label="닫기">✕</button><span class="na53-note-t">💌 방금 응원 도착!</span><span class="na53-note-m"></span><span class="na53-note-n"></span>';
      document.body.appendChild(el);
      el.addEventListener('click', function(ev){
        try{
          if(ev.target&&ev.target.closest&&ev.target.closest('.na53-note-x')){ el.classList.remove('is-show'); return; }
          var href=el.__href;
          if(href&&href!=='#'){ try{ location.href=href; }catch(e1){} }
        }catch(e){}
      }, false);
      na53NotePool();
      window.__na53NoteShow=na53NoteShow;
      if(window.__na53NoteTimer){clearInterval(window.__na53NoteTimer);}
      window.__na53NoteTimer=setInterval(function(){ try{ na53NoteShow(); }catch(e2){} }, 35000);
    }catch(e){}
  }
  try{
    window.__na53Bad=na53Bad; window.__na53CleanOK=na53CleanOK; window.__na53Warm=na53Warm;
    window.__na53ClockCodes=NA53_CODES; window.__na53NotePool=na53NotePool;
  }catch(eX){}

  /* ---- [steer 12-25] 🧭 부문 이동 FAB — LIVE PODIUM(1위 카드 포함)·맨 위로 버튼·고정 광고와 겹치는 순간만 숨김 ---- */
  function na53RectHit(a,b){ return !(a.right<=b.left+0.5||a.left>=b.right-0.5||a.bottom<=b.top+0.5||a.top>=b.bottom-0.5); }
  function fabV53(){
    try{
      var fab=document.getElementById('na52-fab'); if(!fab||fab.__na53){return;}
      fab.__na53=1;
      var raf=null;
      function upd(){
        try{
          var fr=fab.getBoundingClientRect();
          if(fr.width<=0){ document.body.classList.remove('na53-fabhide'); return; }
          var hit=false, i, j;
          var sels=['#p5-root .p5-stage','#p5-root .p5-cardssec','#back-to-top'];
          for(i=0;i<sels.length&&!hit;i++){
            var els=document.querySelectorAll(sels[i]);
            for(j=0;j<els.length;j++){
              var e=els[j], cs=getComputedStyle(e);
              if(cs.display==='none'||cs.visibility==='hidden'){continue;}
              var r=e.getBoundingClientRect();
              if(r.width<1||r.height<1){continue;}
              if(na53RectHit(fr,r)){hit=true;break;}
            }
          }
          if(!hit){
            var ins=document.querySelectorAll('ins.adsbygoogle');
            for(i=0;i<ins.length;i++){
              try{ var ac=getComputedStyle(ins[i]); if(ac.position!=='fixed'||ac.display==='none'){continue;} var ar=ins[i].getBoundingClientRect(); if(ar.width>20&&ar.height>20&&na53RectHit(fr,ar)){hit=true;break;} }catch(eA){}
            }
          }
          document.body.classList.toggle('na53-fabhide', hit);
        }catch(e1){}
      }
      function onScroll(){ if(raf){return;} raf=setTimeout(function(){ raf=null; upd(); }, 80); }
      window.addEventListener('scroll', onScroll, {passive:true});
      window.addEventListener('resize', onScroll);
      setInterval(upd, 900);
      upd();
      window.__na53FabUpd=upd;
    }catch(e){}
  }

  /* ===== v5.3.1 (2026-12-25) 초깔끔 패치 — 중복 부문명 삭제 + 39개 한국어 이름 복원 =====
   * ① 후보 <strong> 이 현재 부문명(드라마대상·영화대상·명작대상·셀럽대상·음반대상·교양대상)과
   *    같으면 부문명 단어를 완전히 숨기고, en-title(곡명·프로그램명)을 메인 주인공 제목으로 승격.
   * ② 드라마(SV215 9)·영화(SV216 10)·명작(SV244 10)·셀럽(SV225 10) = 39개:
   *    실제 한국어 공식 이름을 메인으로, 영문 원제(셀럽은 YOUTUBE)는 작은 부제로 배치.
   * ③ 음반(SV222)·교양(SV223): 곡명·프로그램명이 주인공, 부제는 비움.
   * ④ 시상대 1~3위(podHTML) + 4~20위 리스트 카드(cardHTML) 양쪽 모두 d.name/d.en 을 함께 쓰므로 동일 적용.
   * ⑤ 원본 영문 오타(NO OTEHR CHOICE)는 'NO OTHER CHOICE' 로 교정, 한자 표기 제목은 '공 : [공]' 으로 정리. */
  var NA531_MAP={
    'SV215':{'19023':'21세기 대군부인','19022':'굿파트너2','19021':'재혼 황후','19020':'오싹한 연애','19019':'탁류','19017':'태풍상사','19016':'우주메리미','19014':'문무','19015':'옆자리, 프란체스카'},
    'SV216':{'19012':'20세기 소녀','19013':'살목지','19011':'어쩔수가없다','19010':'암살자들','19009':'귀공자','19008':'30일','19007':'좀비딸','19006':'전지적 독자 시점','19005':'슬픈열대','19004':'세계의 주인'},
    'SV244':{'19033':'선재 업고 튀어','19030':'열녀박씨 계약결혼뎐','19032':'이상한 변호사 우영우','19031':'연인','19029':'킹더랜드','19028':'사랑의 불시착','19027':'마이 데몬','19026':'옷소매 붉은 끝동','19025':'갯마을 차차차','19024':'사랑 후에 오는 것들'},
    'SV225':{'19093':'정서주','19092':'장한별','19091':'정동원','19090':'펭수','19089':'이찬원','19088':'덱스','19086':'아이키','19087':'추성훈','19085':'김국진','19084':'쯔양'}
  };
  var NA531_EFIX={'SV216':{'19011':'NO OTHER CHOICE'}};
  var NA531_CAT={'SV215':'드라마대상','SV216':'영화대상','SV244':'명작대상','SV225':'셀럽대상','SV222':'음반대상','SV223':'교양대상'};
  function na531FixNames(data){
    try{
      var q=(location.search||'').match(/[?&]sc_category=(SV\d+)/i);
      var code=q?q[1].toUpperCase():'';
      var catName=NA531_CAT[code]||'';
      if(!catName){
        var ts=document.querySelector('#awards-container .awards-title .title strong');
        catName=ts?String(ts.textContent||'').replace(/\s+/g,' ').trim():'';
        for(var k in NA531_CAT){ if(NA531_CAT[k]===catName){code=k;break;} }
      }
      var map=NA531_MAP[code]||null, efix=NA531_EFIX[code]||null, n=0;
      for(var i=0;i<data.length;i++){
        var d=data[i], nm=String(d.name||'').replace(/\s+/g,' ').trim(), en=String(d.en||'').replace(/\s+/g,' ').trim();
        if(!nm||nm!==catName){ continue; }
        var kr=map&&map[String(d.ans)]?map[String(d.ans)]:null;
        if(kr){
          d.name=kr;
          d.en=(efix&&efix[String(d.ans)])?efix[String(d.ans)]:en;
          n++; continue;
        }
        if(en && en.toUpperCase()!=='YOUTUBE'){
          var clean=en.replace(/\u7a7a/g,'공');
          var mm=clean.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
          if(mm && mm[1].trim() && !/[\uac00-\ud7a3]/.test(mm[2])){
            d.name=mm[1].trim(); d.en=mm[2].trim();
          }else{
            d.name=clean; d.en='';
          }
          n++;
        }
      }
      try{ window.__na531={code:code,catName:catName,mapped:(map?n:0),mapSize:(map?Object.keys(map).length:0)}; }catch(e1){}
      return data;
    }catch(e){return data;}
  }

  /* ===== v5.3.1 (2026-12-25) PC 왼쪽 사이드바 10개 부문 아코디언 — 기본 전체 펼침 + 개별 토글 ===== */
  function sideAccV531(){
    try{
      var nav=document.querySelector('#aside-nav .main-nav'); if(!nav||nav.__na531acc){return;}
      var lis=[].slice.call(nav.children).filter(function(li){return li&&li.tagName==='LI';});
      if(!lis.length){return;}
      var mq=window.matchMedia?window.matchMedia('(min-width:1024px)'):null;
      function isPC(){ return !mq||mq.matches; }
      var i, cur=-1;
      for(i=0;i<lis.length;i++){
        if(lis[i].querySelector('ul.sub a.active, ul.sub a.on')){cur=i;break;}
      }
      if(cur<0){
        var code=na52CurCode();
        if(code){ for(i=0;i<lis.length;i++){ if(lis[i].querySelector('ul.sub a[href*="sc_category='+code+'"]')){cur=i;break;} } }
      }
      if(cur<0){cur=0;}
      nav.__na531acc=1;
      var heads=[];
      for(i=0;i<lis.length;i++){
        var li=lis[i], a=null, ch=li.children, k;
        for(k=0;k<ch.length;k++){ if(ch[k].tagName==='A'){a=ch[k];break;} }
        lis[i].classList.toggle('is-cur', i===cur);
        lis[i].classList.add('is-open'); /* v5.3.1 — 초기 로드 시 10개 부문 전체 펼침 */
        if(a){ a.setAttribute('data-na53-head','1'); a.setAttribute('aria-expanded','true'); }
        heads.push(a);
      }
      nav.addEventListener('click', function(ev){
        try{
          var t=ev.target;
          while(t&&t!==nav&&!(t.getAttribute&&t.getAttribute('data-na53-head')==='1')){t=t.parentNode;}
          if(!t||t===nav){return;}
          if(!isPC()){return;}
          ev.preventDefault(); ev.stopPropagation(); if(ev.stopImmediatePropagation){ev.stopImmediatePropagation();}
          var pl=t.parentNode, was=pl.classList.contains('is-open');
          if(was){ pl.classList.remove('is-open'); t.setAttribute('aria-expanded','false'); }
          else{ pl.classList.add('is-open'); t.setAttribute('aria-expanded','true'); }
        }catch(e){}
      }, false);
      nav.addEventListener('keydown', function(ev){
        try{
          if(ev.key===' '||ev.key==='Spacebar'||ev.keyCode===32){
            var t=ev.target;
            if(t&&t.getAttribute&&t.getAttribute('data-na53-head')==='1'){ ev.preventDefault(); t.click(); }
          }
        }catch(e){}
      }, false);
      try{
        if(mq&&mq.addEventListener){
          mq.addEventListener('change', function(){
            try{
              if(!mq.matches){return;}
              for(var j=0;j<lis.length;j++){ lis[j].classList.add('is-open'); if(heads[j]){heads[j].setAttribute('aria-expanded','true');} }
            }catch(e0){}
          });
        }
      }catch(e2){}
    }catch(e){}
  }

  /* ===== v5.3.1 (2026-12-25) [초긴급] 투표 완료 즉시 잠금 — AJAX 응답 스니핑 + na53_pick_v1 즉시 저장 =====
   * - 원본 survey.js 의 success 비교는 `data['result']==true` 엄격 비교. 실서버가 다른 형태(문자열 등)를 돌려주거나
   *   원본 버튼이 vote-btn_ok 로 안 바뀌면 잠금(내 픽/참여 완료)이 영영 걸리지 않던 문제를 못 박고 보강.
   * - jQuery.ajax(surveyVoteAjax.php) 응답을 스니핑해 성공(또는 '이미 투표' 안내)이면 원본 버튼을 즉시 vote-btn_ok 로
   *   전환하고 syncVotedV50() 을 그 자리에서 동기 호출 → 0.05초 내 na53_pick_v1 저장 + 20명 전체 전환.
   * - syncVotedV50 이 서버 vote-btn_ok 만 보고 잠금을 걸 때도 na53_pick_v1 에 없는 기록은 즉시 보충 저장(새로고침 4시간 유지). */
  function na531PickEnsure(ans){
    try{
      var code=na52CurCode(); if(!code||!ans){return false;}
      var st=na53Store(), r=st[code];
      if(r && String(r.ans)===String(ans)){ var t=parseInt(r.t,10)||0; if(Date.now()-t<=NA53_COOL){ return true; } }
      var cb=null, bs=document.querySelectorAll('#p5-root button[data-answer]'), i;
      for(i=0;i<bs.length;i++){ if(String(bs[i].getAttribute('data-answer'))===String(ans)){ cb=bs[i]; break; } }
      if(!cb){ return false; }
      var card=cb.closest?cb.closest('[data-rank]'):null;
      var nmEl=card?card.querySelector('.p5-name, .p5-cnm b'):null;
      var nm=nmEl?String(nmEl.textContent||'').replace(/\s+/g,' ').trim():'';
      var n=card?(parseInt(card.getAttribute('data-rank'),10)||0):0;
      st[code]={n:n, ans:String(ans), name:nm, t:Date.now()};
      try{ localStorage.setItem(NA53_PICK_LS, JSON.stringify(st)); }catch(e1){}
      return true;
    }catch(e){ return false; }
  }
  function na531AfterVoteAjax(kind, data, opts){
    try{
      var ans='';
      try{
        var d=opts&&opts.data;
        if(d&&typeof d==='object'){ ans=String(d.answer||''); }
        else if(typeof d==='string'){ var mm=d.match(/(?:^|&)answer=([^&]+)/); if(mm){ ans=decodeURIComponent(mm[1]); } }
      }catch(e0){}
      if(!ans){ return; }
      var btn=null, bs=document.querySelectorAll('#rank-list .list-item button[data-answer]'), i;
      for(i=0;i<bs.length;i++){ if(String(bs[i].getAttribute('data-answer'))===ans){ btn=bs[i]; break; } }
      if(!btn){ return; }
      var ok=false, already=false;
      if(kind==='error'){ ok=true; }
      else{
        try{
          var r=(data&&data.result!==undefined)?data.result:(data&&data['result']);
          ok=(r===true||r===1||String(r).toLowerCase()==='true'||String(r)==='1');
          var msg=String((data&&(data.msg||data['message']))||'');
          if(!ok && /이미|중복|4\s*시간/.test(msg)){ already=true; }
        }catch(e1){}
      }
      if(!ok&&!already){ return; }
      if(!/(^|\s)vote-btn_ok(\s|$)/.test(String(btn.className||''))){
        try{
          btn.classList.remove('vote-btn');
          btn.classList.add('vote-btn_ok');
          btn.disabled=true;
          if(!/투표\s*완료|VOTED/.test(String(btn.textContent||''))){
            btn.innerHTML='<strong><img src="/survey/image/vote-btn_ok.png" border="0"><span>투표완료</span><em>VOTED</em></strong>';
          }
        }catch(e2){}
      }
      na531PickEnsure(ans);
      try{ syncVotedV50(); }catch(e3){}
    }catch(e){}
  }
  function na531AjaxHook(){
    try{
      var jq=window.jQuery||window.$;
      if(!jq||!jq.ajax||jq.ajax.__na531){return;}
      var _ajax=jq.ajax;
      jq.ajax=function(a,b){
        try{
          var u=(typeof a==='string')?a:((a&&a.url)||'');
          var o=(typeof a==='string')?b:a;
          if(o&&typeof o==='object'&&/surveyVoteAjax\.php/i.test(String(u))&&!o.__na531w){
            o.__na531w=1;
            var os=o.success, oe=o.error;
            o.success=function(data){
              try{ if(typeof os==='function'){ os.apply(this, arguments); } }catch(e1){}
              try{ na531AfterVoteAjax('success', data, o); }catch(e2){}
            };
            o.error=function(){
              try{ if(typeof oe==='function'){ oe.apply(this, arguments); } }catch(e1){}
              try{ na531AfterVoteAjax('error', null, o); }catch(e2){}
            };
          }
        }catch(e0){}
        return _ajax.apply(this, arguments);
      };
      jq.ajax.__na531=1;
    }catch(e){}
  }

  function boot(){try{put();}catch(e){} try{buildNq();}catch(e){} try{logoV47();}catch(e){} try{botV48();}catch(e){} try{cdV49();}catch(e){} try{podV49();}catch(e){} try{expandAllV50();}catch(e){} try{shareV50();}catch(e){} try{initVotedV50();}catch(e){} try{plateV51();}catch(e){} try{sideV52();}catch(e){} try{pillKillV52();}catch(e){} try{plateV52();}catch(e){} try{gameV52();}catch(e){} try{shareMoveV52();}catch(e){} try{hotV52();}catch(e){} try{plateV53();}catch(e){} try{sideAccV531();}catch(e){} try{hookV53();}catch(e){} try{na531AjaxHook();}catch(e){} try{footerV53();}catch(e){} try{noteV53();}catch(e){} try{fabV53();}catch(e){}}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',boot);}
  else{boot();}
}catch(err){}})();
