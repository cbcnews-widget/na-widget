/* CBC뉴스 · 네티즌 어워즈 위젯 (정적 스크립트 · <script src="https://cbcnews-widget.github.io/na-widget/widget.js"></script> 한 줄)
 * /survey/ 상단 TV + 전광판 + 시상대 + 하단 통합 + 모바일 🧭 시트 — 전체 try/catch 샌드박스 · 개인정보 수집 0 · 외부 서버 전송 0.
 * v5.8.15 (2027-01-02) 어워즈 한눈에 페이징 + 4~20위 등수 여백 ① 팬레터 탭 기본 6장(PC 2열×3행·모바일 1열) × 5페이지 = 30건 · ‹ 1/5 › + 하단 점 · 끝↔처음 순환(화면 최신 5건 + 2027-01-02 공개 팬레터 스냅샷 25건) ② 생일·스케줄 탭 기본 8장(PC 4열×2행·모바일 2열×4행) × 3페이지 · ‹ 1/3 › 순환 + [전체 보기 ›](bbs_11) ③ 4~20위 등수 숫자 "20" 이 원형 사진 테두리에 닿던 겹침 수리 — 등수 열 26→42px(태블릿 38px)·모바일 34px ④ 투표·후보·득표수 로직 무변경.
 * v5.8.14 (2027-01-02) ON AIR TV 겹침 오류 수리 ① CH1 정적 표지(1월 스타 매거진) 가운데 가짜 ▶ 재생 단추 숨김 + 골드 안내 칩("1월 실시간 투표 →") · 클릭 시 새 탭 안 열고(중복 인트로 0) 1월 투표 화면이면 아래 투표 영역으로 부드럽게 스크롤 + 안내 토스트 ② CH2 재생 중 상단 컨트롤 바(ON AIR·CH1/CH2·✕)를 영상 위 전용 헤더 줄로 분리 — 유튜브 제목·✕ 겹침 0 · 투표·후보·득표수 로직 무변경 · diag ver v5.8.14.
 * v5.8.13 (2027-01-02) 12월 잔재 제거 · 2027.01 NEW ① 상단 ON AIR TV CH1 포스터·문구 1월 NEW 교체(thumb_v4_ch1_202701.jpg · 1월 실시간 1위 9인 + 초박빙 타일 · 자사 후보 사진) · CH1 클릭 = 1월 투표 페이지 새 창(EP.01 영상 T4Wq-xSvbvg 무접촉·삭제 안 함) ② 오늘의 경제 티커 3건 → 2027-01-02 최신 경제 기사(금시세 640706 · 증시 640692 · 금값 전망 640600) ③ 하단 3채널 화보 내장 스냅샷 NA58_YT → 2027-01-02 풀(12월 영상 0) · diag ver v5.8.13.
 * v5.8.12 (2027-01-02) 폭죽 직후 '지금 1표' 연결 — 투표 완료 팝업(폭죽 직후)에 초박빙 접전 바로가기 1줄 추가 · 남자연기상 박보검·이준기·로몬 1표 차(SV27), SV27에서는 다음 초박빙 네오스타상 김중연·진욱(SV221) · 목록·투표·집계 무변경.
 * v5.8.11 (2027-01-01) ① 상단 ON AIR TV CH3 별밤책방 완전 삭제 — CH1·CH2 2채널 순환 ② CH1 스타 매거진 문구 최신화(영상 ID T4Wq-xSvbvg 유지) — 2026.12 결산 · STAR MAGAZINE — 2027년 1월 투표 진행중 ③ 부문 퀵메뉴(pillbar) 링크 sc_ym 구월 하드코딩 2곳 → 동적 월(주소 sc_ym → 현재 KST 월 → 202701) · na563YM()·na58YM() fallback 구월값 → 202701 · diag ver v5.8.11.
 * v5.8.10 (2026-12-27) ① PC 균형 레이아웃 — 넓은 화면(≥1700px)에서 메인 덩어리 max-width 1140→최대 1360 중앙 정렬 + 우측 60 대칭 여백 + 내부 6블록 확장 ② PC 중앙 정렬 가드 na510Fit — 부모 여백·광고 영향으로 좌우 어긋나면 보이는 중심을 뷰포트 정중앙으로 보정(정상이면 0px · 무동작) ③ 하단 푸터 안전 여백 #awards-footer padding-bottom(PC 120 · 모바일 170+safe) — 하단 앵커 광고가 푸터를 가리지 않게 ④ 완료 월(마감) 라벨 — 호스트 .state 가 완료이거나 sc_ym 이 현재 월보다 이전이면 ① 26.08 ◆ ● LIVE→● 마감 ② ● LIVE→● 마감 · 남은시간→투표 마감/최종 확정 결과 · 집계 중→최종 집계 ③ LIVE PODIUM→FINAL PODIUM · 실시간 득표 기준→최종 확정 득표 기준(진행 월 26.12 는 100% 그대로) · diag ver v5.8.10.
 * v5.8.9 (2026-12-26) ① 어워즈 한눈에 2탭 — 많이 본 뉴스 제거 · 팬레터 기본 1차 · 생일·스케줄 2번째 ② 모바일 다음 부문 투표하러 가기 50px 슬림 1줄 도킹 바 상시 고정(16초 자동 숨김 폐지 · ✕ 닫기 전까지 · ↑ 버튼과 겹침 0) ③ CBC 3채널 화보 최신작 자동 갱신 — EP.01 1번 칸 고정 해제 · 채널별 최신 3편 매시 로테이션 · GitHub Actions yt_pool.json fetch(실패 시 내장 스냅샷 폴백) ④ 24시간 24부문 정각 시계 — 같은 시각 재진입 가드(prev===stamp) 버그 수정(그동안 호스트 기본 네오스타상으로 떨어짐) · diag ver v5.8.9.
 * v5.8.8 (2026-12-26) 무음 맥시멈 축하 효과: 전 순위(1~20등+) 100% 동일 5종 풀세트 — ① 2단 황금 폭죽 + 샴페인 컨페티(중앙 1차 → 0.25s 뒤 좌우 골드 샤워 · 초경량 Canvas) ② 카드 골드 파동 링 2겹 ③ +1 황금 숫자 ④ 모바일 2단 햅틱 vibrate([30,40,60]) ⑤ 황금 응원 스탬프(★ '오늘 n번째 응원' · localStorage 일일 카운터) · 공용 window.naCelebrateFX(targetEl, opts) 1줄 호출(투표 완료·생일 축하·공연 응원·게시판 댓글 응원하기) · 완전 무음 · 기존 1·2·3등 tier 차별화 제거 · bbs_11 목록 날짜 칸 1줄 고정 · diag ver v5.8.8.
 * v5.8.7 (2026-12-26) 투표 결과 팝업 통일 + 한 클릭 중복 POST 차단: ① 성공·already 구분 없이 긍정 팝업 하나 — 제목 '투표가 완료되었습니다!' / '{후보명}님께 마음이 전달되었어요' / 골드 강조 '다음 투표는 {HH시 MM분} 이후' ('이미 투표하셨습니다!' 완전 제거 · 서버 when 의 HH시 MM분 그대로) ② CSS587 팝업 2·3줄 타이포 ③ na531AjaxHook 같은 answer POST 진행 중(12s)이면 두 번째 발사 폐기(dup-drop · 한 클릭 안 호스트 vote() 2회 호출까지 차단) ④ diag ver v5.8.7.
 * v5.8.6 (2026-12-26) 종합 정리 패치: ① 전 부문 모든 후보 2줄 칼각 — CSS586: 1줄 득표수+% / 2줄 역전 배지 (p5-cmid flex line-break ::before order2 flex-basis 100% height 0 · rchip order3 margin-top 3px · PC·모바일 공통 · 3%/2%/0% 도 무조건 2줄) ② CBC 3채널 화보 아래 빈 가로 구분선 2줄 제거(na586DivClean — #na58-yt 뒤 빈 div border-top/padding-top 만 숨김 · AdSense 무접촉) ③ 상단 v4 TV CH1·DATA[0] → T4Wq-xSvbvg(12월의 베스트 스타 TOP 10 · 새 썸네일 i.ytimg maxresdefault ?v=586) · 하단 화보 1번 새 썸네일 캐시버스터 ④ 투표 연타 중복 POST 잠금(응답 대기 15s · data-na586-busy · 버튼·후보 잠금) · syncVotedV50→na561ForcePick({sync:true}) t 재무장 차단 · already 거절 시 클릭 후보 ✓ 내 픽 완료 굳힘 차단.
 * v5.8.5 (2026-12-26) 역전 배지(p5-rchip) 알약 테두리 돌출 제거: CSS585 — 배지 flex:0 0 auto(안 줄어듦) · PC(≥769px) .p5-cmid flex-wrap:wrap row-gap 5px(자리 없으면 투표수 아래 둘째 줄) · ≤768px .p5-cj(참여 N) ellipsis 양보. 잠금 상태(✓ 내 픽 완료·참여 완료)에서도 돌출 0px · 칩 겹침 0px · overflowX 0.
 * v5.8.4 (2026-12-25) 모바일 3칸 카운터 잘림 제거: ≤640px 전용 CSS584 — 3등분 그리드(repeat(3,minmax(0,1fr))) · width:100% · max-width:100% · padding:0 8px · overflow:hidden · 숫자 clamp(10.5px,3.4vw,16px) tabular-nums nowrap · 라벨 clamp(10px,3vw,12.5px) · 아이콘 clamp(12.5px,3.6vw,15px) · ≤340px 초소형 화면 한 단 더 컴팩트. PC(≥641px) 무접촉.
 * v5.8.3 (2026-12-25) 하단 CBC 3채널 화보 1번 칸(단박 CBC) 스타 매거진 EP.01 우선 고정: 로테이션 없이 항상 1번 칸 · T4Wq-xSvbvg (https://youtu.be/T4Wq-xSvbvg · maxresdefault → hqdefault) · 2번(월드 CBC)·3번(CGN)만 매 시 정각 로테이션 유지 · target="_blank" rel="noopener" · 재생 버튼 0 화보 스타일 유지 (NA58_YT_PIN).
 * v5.8.2 (2026-12-25) 모바일 맨 위 🧭 부문 이동 FAB 숨김: ≤640px 전용 · scrollY < 260 이면 #na52-fab(도킹 알약 .na56-docked 제외) opacity 0 · visibility hidden · pointer-events none · translateY 12px (전환 0.2s ease) · 260 이상 내려가면 즉시 표시 · 안내문(.notice)과 실제로 겹치는 구간도 함께 숨김 · PC(≥641px)·태블릿·다른 기능 100% 무변경 (CSS582 + na582).
 * v5.8.1 (2026-12-25) 모바일 위계 확대 · 안내문 2줄 · 토스트 하단 이동: ① 안내문 2줄 정리('실시간 진행은 앱에서 바로 확인할 수 있습니다.' 삭제 · 1줄 매월 1일~말일 · 2줄 투표는 60초 이내 집계 반영 · PC 14.5px/모바일 15px) ② 모바일(≤640) 타이틀 [진행중] 부문명 +38~40% (26.12 ◆ ● LIVE 줄 유지) ③ 모바일(≤640) 3칸 카운터 +20% · 칸 사이 간격 확대 (390/360/320 줄바꿈·잘림 0) ④ 모바일(≤640) '방금 응원 도착!' 미니 알림 → 화면 하단 슬림 카드 (상단 26.12 가림 0px · 부문이동 FAB·#back-to-top 안 겹침) (CSS581 + na581 · PC 100% 유지).
 * v5.8 (2026-12-25) 마무리 5종: ① 헤더 오픈형(v5.6.3 판때기 바깥 금선 border·라운드·그림자 제거) ② 12월 투표 = 24개 활성 부문 당월 후보 득표 합산(5분 localStorage 캐시 · v5.6.3 부문별누적 합산 오류 수리) ③ 공지사항(bbs_11) 알약 정렬(PC 1줄 · 모바일 4×3 그리드) ④ 생일방·공연방 VIP 배너 오른쪽(날짜 엠블럼 · D-XX/TODAY!/진행중 · 투표하러 가기 → · 후보 외 스타 정품 원형 엠블럼) ⑤ 하단 유튜브 3채널 화보 3장(단박 CBC·월드 CBC·CGN · 재생 버튼 0 · 1시간 정각 로테이션 · API 0 · CSS58 + na58).
 * v5.6.3 (2026-12-25) 원판 리모델링: 헤더 판때기(딥 블랙 #050506 + 골드 1px 테두리) · 골드 26.12 ◆ ● LIVE(연두 원 제거) · [진행중] 가수부문 네오스타상 원판 그대로 · 3칸 카운터(총투표수 | 12월 투표(24부문 합산·5분 캐시) | 부문별누적) · 안내문 PC 1줄 · 다크 골드 Google Play/App Store 알약 · 트로피 0 (CSS563 + na563Head) · ver v5.6.3.
 * v5.6.2 (2026-12-25) 전광판 상단 3열 칼수평: ● LIVE | 남은시간 +20% | 집계 중 37,112 표 — PC 3열 그리드(1fr auto 1fr), 모바일 2단(정중앙 남은시간 → 좌 LIVE ↔ 우 집계 중) · CSS562 분리 주입(원본 CSS 무손상) · ver v5.6.2.
 * v5.6.1 (2026-12-25) 초특급 핫픽스: ① 하얀 네이티브 alert() 원천 차단 — '다음 투표는 … 이후에 가능 / 4시간마다 / 24시간 기준' 문구는 컨텍스트와 무관하게 다크 골드 유리 팝업(실제 날짜·시간 추출) ② already 응답·alert 가로채기 순간 레드 ✓ 내 픽 완료 즉시 잠금 + localStorage 강제 저장 + syncVotedV50() ③ F5 새로고침 후 localStorage 1순위 복원(ans → rank → name 폴백 · 버튼 data-answer 소실 대비) · window.__na561Diag().
 * v5.6 (2026-12-25): ① ● LIVE 전광판 3행·팬레터 미니 유리 알림 반복 도배 자동 차단(정규화 동일/유사 텍스트 · 동일 작성자 · 짧은 동일 스타명 반복) ② 어르신 친화 쉬운 문구 — 팬 등급 → 응원 N단계/최고의 팬!, 자랑 복사 버튼 → 카톡·팬카페 자랑 ③ bbs_11·bbs_12 다크 골드 VIP 통일 개편(알약 탭·다크 글래스 목록·🧭 도킹·공식 사진 자동 매칭 VIP 배너·무음 1회성 황금 축포·원탭 축하/기대 버튼).
 * v5.5 (2026-12-25): ① 팬레터 전송 성공 순간 골드벨·황금 하트·별풍선·컨페티 + 내 응원글 미니 유리 알림(욕설 120% 필터 통과 · 1회성) ② 투표 완료 감동 문구 '여러분의 마음이 [스타]님께 바로 전달됐습니다! 다음 투표는 HH시 MM분입니다.' ③ 모바일 네이티브 select 가수부문 순서 고정(선택값 보존) ④ [007] 토큰 만료 → '로그인이 풀렸습니다' 다크 골드 유리 팝업(투표 완료 오인·잠금 금지) ⑤ 모바일 #back-to-top(^) 투표 버튼 가림 시 자동 숨김 ⑥ na531FixNames 한국어 복원 호이스팅·코드판별 보강.
 * v5.3.2 (2026-12-25): 가수부문 순서 · 모바일 로고 확대 · 0.001초 다크 커튼 · 경량화 · 새로고침 잠금 복원 · 다크 골드 유리 투표 팝업.
 * v5.3.1 (2026-12-25) 초깔끔 패치: 중복 부문명 삭제 · 39개 한국어 이름 복원 · 문 페이드 0.17s · PC 사이드바 10부문 기본 펼침 · 투표 완료 즉시 잠금 · TV 재생 중 자막 겹침 0px.
 * 이전 버전(v4.3~v5.3) 상세 내역은 백업 widget.js.bak-1225-v531 헤더 참고.
 */
(function(){try{
  /* v5.3.2 ③ 0.001초 다크 커튼 — 위젯이 켜지는 순간 옛 화면 위에 다크 배경부터 덮는다(최소 CSS 즉시 주입 · 부트 끝에 해제) */
  try{
    if(!document.getElementById('na-v4tv-v1')&&!document.getElementById('na532-boot')){
      var __b0=(window.performance&&performance.now)?performance.now():0;
      var __cs=document.createElement('style'); __cs.id='na532-boot';
      __cs.textContent='html.na532-boot{background:#07090d !important}html.na532-boot body{background:#07090d !important}html.na532-boot body::before{content:"";position:fixed;inset:0;z-index:2147483000;background:#07090d;pointer-events:none}html.na532-boot #award-wrap{visibility:hidden !important}';
      (document.head||document.documentElement).appendChild(__cs);
      document.documentElement.classList.add('na532-boot');
      try{ window.__na532={enter:Math.round(__b0), styleAt:Math.round((window.performance&&performance.now)?performance.now():0)}; }catch(__e0){}
      setTimeout(function(){ try{ document.documentElement.classList.remove('na532-boot'); }catch(__e1){} }, 4000);
    }
  }catch(__eB){}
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
        /* v5.8.9 (2026-12-26) 가드 수정 — 같은 시각(stamp)에 다시 들어와도 현재 시각 부문으로 보낸다.
           기존: prev===stamp 면 return → sc_category 없는 /survey/ 그대로 → 호스트 기본 '가수부문 네오스타상' 고정으로 보임.
           이제: 5초 안에 같은 stamp 로 또 오면(리다이렉트 루프)만 멈추고, 그 외에는 매번 현재 시각 부문으로 보낸다. */
        var pv=prev?String(prev).split('|'):[];
        var prevStamp=pv[0]||'', prevAt=parseInt(pv[1],10)||0;
        var tnow=Date.now();
        if(prevStamp===stamp && (tnow-prevAt)<5000){ return; }
        try{ sessionStorage.setItem(KEY, stamp+'|'+tnow); }catch(e2){}
        location.replace('/survey/index.html?sc_ym='+ym+'&sc_category='+code);
      }catch(e){}
    })();
  }catch(eC){}
  try{ doorV53(); }catch(eD){}
  var CSS="#na-v4tv-v1,#na-v4tv-v1 *,#na-v4tv-v1 *::before,#na-v4tv-v1 *::after{box-sizing:border-box}#na-v4tv-v1{display:block;width:100%;max-width:860px;margin:14px auto 0;padding:0;position:relative;z-index:1;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;color:#fff;text-align:left;-webkit-text-size-adjust:100%;font-size:14px;line-height:1.4;font-weight:400}#na-v4tv-v1 button{-webkit-appearance:none;appearance:none;margin:0;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;letter-spacing:inherit;text-transform:none;box-shadow:none;min-width:0}#na-v4tv-v1 img{max-width:none}#na-v4tv-v1{--lime:#94FC13;position:relative;z-index:1;margin:0 auto;letter-spacing:-.02em;color:#fff;text-align:left}#na-v4tv-v1 a{color:inherit;text-decoration:none}#na-v4tv-v1 a::before,#na-v4tv-v1 a::after{content:none !important;display:none !important}#na-v4tv-v1 a:focus-visible{outline:2px solid #94FC13;outline-offset:2px}#na-v4tv-v1 svg{display:block}#na-v4tv-v1 .screen{position:relative;display:block;width:100%;aspect-ratio:16/9;overflow:hidden;background:#000;isolation:isolate;color:#fff}#na-v4tv-v1 .screen-img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;object-position:50% 50%;transition:filter .22s ease,transform .28s ease;will-change:filter}#na-v4tv-v1 .glass{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(114deg,rgba(255,255,255,.115) 0%,rgba(255,255,255,.035) 8%,rgba(255,255,255,0) 19%,rgba(255,255,255,0) 74%,rgba(255,255,255,.028) 89%,rgba(255,255,255,.08) 100%),radial-gradient(130% 80% at 50% -10%,rgba(255,255,255,.085) 0%,rgba(255,255,255,0) 34%),linear-gradient(180deg,rgba(0,0,0,.30) 0%,rgba(0,0,0,0) 17%,rgba(0,0,0,0) 60%,rgba(0,0,0,.52) 100%);box-shadow:inset 0 0 100px rgba(0,0,0,.42),inset 0 0 0 1px rgba(255,255,255,.05),inset 0 2px 12px rgba(0,0,0,.65)}#na-v4tv-v1 .glass-sweep{position:absolute;top:-14%;bottom:-14%;left:-44%;width:30%;z-index:2;pointer-events:none;background:linear-gradient(100deg,rgba(255,255,255,0) 0%,rgba(255,255,255,.05) 32%,rgba(255,255,255,.13) 50%,rgba(255,255,255,.05) 68%,rgba(255,255,255,0) 100%);transform:translateX(0) skewX(-14deg);opacity:0;animation:na4_glassSweep 9.5s linear infinite;will-change:transform,opacity}@keyframes na4_glassSweep{0%{transform:translateX(0) skewX(-14deg);opacity:0}3%{opacity:.9}14%{opacity:.7}22%{transform:translateX(450%) skewX(-14deg);opacity:0}100%{transform:translateX(450%) skewX(-14deg);opacity:0}}#na-v4tv-v1 .chan-flash{position:absolute;inset:0;z-index:2;pointer-events:none;opacity:0;transition:opacity .2s ease;background:radial-gradient(90% 90% at 50% 50%,rgba(255,255,255,.5),rgba(255,255,255,.16))}#na-v4tv-v1:has(.ch-chip:hover) .chan-flash,#na-v4tv-v1:has(.ch-chip:focus-visible) .chan-flash{opacity:.085}#na-v4tv-v1:has(.ch-chip:hover) .screen-img,#na-v4tv-v1:has(.ch-chip:focus-visible) .screen-img{filter:brightness(1.16) saturate(1.08) contrast(1.02);transform:scale(1.006)}#na-v4tv-v1 .hit{position:absolute;inset:0;z-index:3;display:block;border-radius:inherit;cursor:pointer}#na-v4tv-v1 .foot-shade{position:absolute;left:0;right:0;bottom:0;height:38%;z-index:3;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 0%,rgba(0,0,0,.42) 55%,rgba(0,0,0,.84) 100%)}#na-v4tv-v1 .osd{position:absolute;left:16px;right:16px;top:13px;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:10px;pointer-events:none}#na-v4tv-v1 .osd-brand{pointer-events:none;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 13px 0 11px;border-radius:999px;background:rgba(5,7,9,.52);border:1px solid rgba(255,255,255,.13);-webkit-backdrop-filter:blur(10px) saturate(1.15);backdrop-filter:blur(10px) saturate(1.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 6px 18px rgba(0,0,0,.35);white-space:nowrap;min-width:0}#na-v4tv-v1 .onair-dot{flex:0 0 auto;width:6px;height:6px;border-radius:50%;background:#ff453a;box-shadow:0 0 9px rgba(255,69,58,.95),0 0 0 3px rgba(255,69,58,.15);animation:na4_onAirPulse 2.6s ease-in-out infinite}@keyframes na4_onAirPulse{0%,100%{opacity:1}50%{opacity:.38}}#na-v4tv-v1 .onair-txt{font-size:10px;font-weight:800;letter-spacing:.1em;line-height:1;color:#fff;white-space:nowrap}#na-v4tv-v1 .osd-sep{flex:0 0 auto;width:3px;height:3px;border-radius:50%;background:rgba(255,255,255,.36)}#na-v4tv-v1 .osd-name{font-size:12px;font-weight:700;line-height:1;letter-spacing:-.01em;color:rgba(255,255,255,.9);white-space:nowrap}#na-v4tv-v1 .chbar{pointer-events:auto;display:inline-flex;align-items:center;height:30px;border-radius:999px;background:rgba(5,7,9,.52);border:1px solid rgba(255,255,255,.13);-webkit-backdrop-filter:blur(10px) saturate(1.15);backdrop-filter:blur(10px) saturate(1.15);box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 6px 18px rgba(0,0,0,.35);overflow:hidden;flex:0 0 auto}#na-v4tv-v1 .ch-chip{position:relative;display:inline-flex;align-items:center;gap:5px;height:100%;padding:0 11px;font-size:10.5px;font-weight:700;line-height:1;letter-spacing:-.01em;color:rgba(255,255,255,.86);white-space:nowrap;transition:transform .2s ease,background .2s ease,color .2s ease,box-shadow .2s ease,text-shadow .2s ease}#na-v4tv-v1 .ch-chip + .ch-chip{border-left:1px solid rgba(255,255,255,.10)}#na-v4tv-v1 .ch-dot{flex:0 0 auto;width:5px;height:5px;border-radius:50%;background:var(--ac,#94FC13);box-shadow:0 0 6px var(--ac,#94FC13)}#na-v4tv-v1 .ch-num{font-size:8.5px;font-weight:800;letter-spacing:.05em;color:#94FC13}#na-v4tv-v1 .ch-name{font-weight:700}#na-v4tv-v1 .ch-chip:hover,#na-v4tv-v1 .ch-chip:focus-visible{background:linear-gradient(180deg,rgba(148,252,19,.26) 0%,rgba(148,252,19,.07) 100%);color:#fff;transform:scale(1.07);box-shadow:inset 0 0 14px rgba(148,252,19,.20),0 0 14px rgba(148,252,19,.25);text-shadow:0 0 10px rgba(148,252,19,.6)}#na-v4tv-v1 .screen-tag{position:absolute;left:16px;top:56px;z-index:4;display:inline-flex;align-items:center;gap:6px;padding:4px 10px 5px 8px;border-radius:999px;background:rgba(6,8,10,.55);border:1px solid rgba(148,252,19,.46);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font-size:11px;font-weight:800;line-height:1.2;letter-spacing:-.01em;color:#94FC13;white-space:nowrap;pointer-events:none}#na-v4tv-v1 .screen-tag i{width:5px;height:5px;border-radius:50%;background:#94FC13;box-shadow:0 0 6px rgba(148,252,19,.9)}#na-v4tv-v1 .screen-foot{position:absolute;left:18px;right:18px;bottom:16px;z-index:4;display:flex;align-items:flex-end;gap:14px;pointer-events:none}#na-v4tv-v1 .screen-txt{flex:1 1 auto;min-width:0;display:block}#na-v4tv-v1 .screen-title{display:block;font-size:21px;font-weight:800;line-height:1.3;letter-spacing:-.035em;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 2px 14px rgba(0,0,0,.85)}#na-v4tv-v1 .screen-title .t-short{display:none}#na-v4tv-v1 .screen-meta{display:block;margin-top:5px;font-size:12.5px;font-weight:500;line-height:1.4;letter-spacing:-.01em;color:rgba(255,255,255,.82);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#na-v4tv-v1 .screen-meta b{font-weight:800;color:#94FC13}#na-v4tv-v1 .play{flex:0 0 auto;width:50px;height:50px;border-radius:50%;background:radial-gradient(120% 120% at 32% 24%,#c8ff7a 0%,#94FC13 45%,#6fd308 100%);display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(0,0,0,.55),0 0 0 5px rgba(148,252,19,.15),0 0 26px rgba(148,252,19,.28),inset 0 1px 0 rgba(255,255,255,.55);transition:transform .18s ease,box-shadow .18s ease}#na-v4tv-v1 .play svg{display:block;width:20px;height:20px;margin-left:3px;fill:#04120a}#na-v4tv-v1 .screen:hover .play{transform:scale(1.07);box-shadow:0 10px 24px rgba(0,0,0,.55),0 0 0 6px rgba(148,252,19,.2),0 0 30px rgba(148,252,19,.45),inset 0 1px 0 rgba(255,255,255,.55)}#na-v4tv-v1 .screen:hover .screen-title{text-decoration:underline;text-decoration-color:rgba(148,252,19,.8);text-underline-offset:4px;text-decoration-thickness:2px}#na-v4tv-v1 .sns{display:flex;align-items:center;gap:7px}#na-v4tv-v1 .sbtn{position:relative;flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.74);transition:color .18s ease,border-color .18s ease,box-shadow .18s ease,transform .1s ease}#na-v4tv-v1 .sbtn-ico{display:flex;align-items:center;justify-content:center;width:100%;height:100%}#na-v4tv-v1 .sbtn-ico svg{display:block;width:13px;height:13px}#na-v4tv-v1 .sbtn:active{transform:translateY(1px)}@keyframes na4_pwrBreath{0%,100%{opacity:.34;box-shadow:0 0 3px rgba(56,189,248,.5),0 0 8px rgba(14,165,233,.2)}50%{opacity:1;box-shadow:0 0 5px rgba(56,189,248,.95),0 0 16px rgba(14,165,233,.65)}}@media (prefers-reduced-motion:reduce){#na-v4tv-v1 .glass-sweep,#na-v4tv-v1 .onair-dot,#na-v4tv-v1 .halo,#na-v4tv-v1 .haloB,#na-v4tv-v1 .led::after,#na-v4tv-v1 .pwr,#na-v4tv-v1 .pwr-led{animation:none !important}#na-v4tv-v1 .glass-sweep{opacity:0}#na-v4tv-v1 .screen-img,#na-v4tv-v1 .ch-chip,#na-v4tv-v1 .chan-flash,#na-v4tv-v1 .sbtn,#na-v4tv-v1 .play{transition:none}}@media (max-width:640px){.stage{padding:14px 0 0}.mk-bar{padding:0 14px;margin-bottom:12px;gap:8px}.mk-var{height:24px;font-size:10.5px;padding:0 9px}.mk-ctx{font-size:10.5px;gap:5px}.mk-foot{padding:20px 12px 30px}#na-v4tv-v1 .osd{left:7px;right:7px;top:7px;gap:5px}#na-v4tv-v1 .osd-brand{height:22px;padding:0 8px 0 7px;gap:4px}#na-v4tv-v1 .onair-dot{width:5px;height:5px;box-shadow:0 0 7px rgba(255,69,58,.95),0 0 0 2px rgba(255,69,58,.15)}#na-v4tv-v1 .onair-txt{font-size:8px;letter-spacing:.06em}#na-v4tv-v1 .osd-sep{width:2px;height:2px}#na-v4tv-v1 .osd-name{font-size:9.5px;letter-spacing:-.02em}#na-v4tv-v1 .chbar{height:22px}#na-v4tv-v1 .ch-chip{padding:0 6px;gap:3px;font-size:8.8px}#na-v4tv-v1 .ch-dot{width:4px;height:4px}#na-v4tv-v1 .ch-num{font-size:7px;letter-spacing:.02em}#na-v4tv-v1 .screen-tag{left:7px;top:34px;padding:2px 7px 3px 6px;font-size:9px;gap:4px}#na-v4tv-v1 .screen-tag i{width:4px;height:4px}#na-v4tv-v1 .screen-foot{left:10px;right:10px;bottom:9px;gap:8px}#na-v4tv-v1 .screen-title{font-size:13px;letter-spacing:-.04em}#na-v4tv-v1 .screen-title .t-full{display:none}#na-v4tv-v1 .screen-title .t-short{display:inline}#na-v4tv-v1 .screen-meta{margin-top:2px;font-size:10px}#na-v4tv-v1 .play{width:38px;height:38px;box-shadow:0 6px 14px rgba(0,0,0,.55),0 0 0 4px rgba(148,252,19,.15),0 0 16px rgba(148,252,19,.22),inset 0 1px 0 rgba(255,255,255,.5)}#na-v4tv-v1 .play svg{width:15px;height:15px;margin-left:2px}#na-v4tv-v1 .sns{gap:6px}#na-v4tv-v1 .sbtn{width:28px;height:28px}#na-v4tv-v1 .sbtn-ico svg{width:12px;height:12px}}#na-v4tv-v1{max-width:100%;padding-top:0}#na-v4tv-v1 .haloB{position:absolute;z-index:0;left:-6%;right:-6%;top:-9%;height:66%;pointer-events:none;filter:blur(32px);background:radial-gradient(46% 52% at 50% 46%,rgba(255,205,135,.24) 0%,rgba(255,196,120,.115) 34%,rgba(0,0,0,0) 72%),radial-gradient(72% 64% at 50% 50%,rgba(148,252,19,.11) 0%,rgba(56,189,248,.08) 42%,rgba(0,0,0,0) 72%);animation:na4_ambBreathB 7.6s ease-in-out infinite;will-change:opacity,transform}@keyframes na4_ambBreathB{0%,100%{opacity:.6;transform:scale(.99)}50%{opacity:1;transform:scale(1.018)}}#na-v4tv-v1 .panelB{position:relative;z-index:1;padding:3px;border:1px solid transparent;border-radius:9px 9px 2px 2px;background:linear-gradient(180deg,#1e2125 0%,#0a0b0d 22%,#040506 60%,#060708 100%) padding-box,linear-gradient(100deg,rgba(255,255,255,.58) 0%,rgba(255,255,255,.10) 7%,rgba(255,255,255,.02) 18%,rgba(255,255,255,.02) 60%,rgba(255,255,255,.10) 88%,rgba(255,255,255,.52) 100%) border-box;box-shadow:0 46px 84px -30px rgba(0,0,0,.95),0 16px 36px -14px rgba(0,0,0,.75),0 0 0 1px rgba(0,0,0,.9),0 0 70px rgba(255,210,150,.06)}#na-v4tv-v1 .panelB::before{content:\"\";position:absolute;left:6%;right:6%;top:0;height:1px;z-index:3;pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.72) 30%,rgba(255,255,255,.72) 70%,rgba(255,255,255,0))}#na-v4tv-v1 .screen{--tkh:54px;border-radius:6px 6px 0 0}#na-v4tv-v1 .econ{position:absolute;left:0;right:0;bottom:0;z-index:4;height:var(--tkh);display:flex;align-items:center;padding:0 16px 0 20px;background:linear-gradient(180deg,rgba(255,255,255,.05) 0%,rgba(255,255,255,0) 36%),linear-gradient(180deg,rgba(8,10,12,.30) 0%,rgba(5,7,9,.58) 46%,rgba(3,5,7,.80) 100%);-webkit-backdrop-filter:blur(22px) saturate(1.28);backdrop-filter:blur(22px) saturate(1.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.05),inset 0 -1px 0 rgba(0,0,0,.55),0 -20px 36px rgba(0,0,0,.28)}#na-v4tv-v1 .econ::before{content:\"\";position:absolute;left:0;right:0;top:0;height:1px;pointer-events:none;background:linear-gradient(90deg,rgba(233,214,171,0) 0%,rgba(233,214,171,.16) 5%,rgba(246,235,212,.56) 26%,rgba(233,214,171,.22) 58%,rgba(233,214,171,.08) 86%,rgba(233,214,171,0) 100%)}#na-v4tv-v1 .econ::after{content:\"\";position:absolute;left:0;top:0;height:1px;width:20%;pointer-events:none;background:linear-gradient(90deg,rgba(255,246,228,0) 0%,rgba(255,246,228,.88) 50%,rgba(255,246,228,0) 100%);transform:translateX(-30%);opacity:0;animation:na4_econEdge 14.1s linear infinite;will-change:transform,opacity}@keyframes na4_econEdge{0%{transform:translateX(-30%);opacity:0}1.5%{opacity:.9}12%{opacity:.65}21%{transform:translateX(520%);opacity:0}100%{transform:translateX(520%);opacity:0}}#na-v4tv-v1 .econ-label{position:relative;flex:0 0 auto;display:inline-flex;align-items:center;gap:7px;margin-right:16px;padding-right:16px;font-size:12.5px;font-weight:800;letter-spacing:.02em;line-height:1;color:#EAD7AC;white-space:nowrap;text-shadow:0 1px 12px rgba(0,0,0,.65)}#na-v4tv-v1 .econ-label::before{content:\"\";flex:0 0 auto;width:4px;height:4px;border-radius:50%;background:#EAD7AC;box-shadow:0 0 9px rgba(234,215,172,.9),0 0 0 2.5px rgba(234,215,172,.13)}#na-v4tv-v1 .econ-label::after{content:\"\";position:absolute;right:0;top:50%;width:1px;height:16px;margin-top:-8px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.34) 50%,rgba(255,255,255,0))}#na-v4tv-v1 .econ-glint{position:absolute;inset:0;overflow:hidden;pointer-events:none}#na-v4tv-v1 .econ-glint::after{content:\"\";position:absolute;top:0;bottom:0;left:0;width:60%;background:linear-gradient(100deg,rgba(255,247,230,0) 0%,rgba(255,247,230,.16) 30%,rgba(255,250,240,.62) 50%,rgba(255,247,230,.16) 70%,rgba(255,247,230,0) 100%);transform:translateX(-150%);opacity:0;animation:na4_econLabelGlint 14.1s linear infinite;will-change:transform,opacity}@keyframes na4_econLabelGlint{0%{transform:translateX(-150%);opacity:0}1.5%{opacity:0}3.5%{opacity:.95}8.5%{transform:translateX(240%);opacity:0}100%{transform:translateX(240%);opacity:0}}#na-v4tv-v1 .econ-stage{position:relative;flex:1 1 auto;min-width:0;height:100%;overflow:hidden}#na-v4tv-v1 .econ-item{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;gap:9px;width:100%;overflow:hidden;color:#fff;text-decoration:none;white-space:nowrap;opacity:0;transform:translate3d(0,58%,0);animation:na4_econRoll 14.1s linear infinite both;will-change:transform,opacity}#na-v4tv-v1 .econ-item:nth-of-type(1){animation-delay:0s}#na-v4tv-v1 .econ-item:nth-of-type(2){animation-delay:-9.4s}#na-v4tv-v1 .econ-item:nth-of-type(3){animation-delay:-4.7s}@keyframes na4_econRoll{0%{opacity:0;transform:translate3d(0,58%,0)}2.48%{opacity:1;transform:translate3d(0,0,0)}30.85%{opacity:1;transform:translate3d(0,0,0)}33.33%{opacity:0;transform:translate3d(0,-58%,0)}100%{opacity:0;transform:translate3d(0,-58%,0)}}#na-v4tv-v1 .econ-cat{flex:0 0 auto;font-size:12px;font-weight:800;line-height:1;letter-spacing:.01em;color:#EAD7AC}#na-v4tv-v1 .econ-cat::after{content:\"\";display:inline-block;width:1px;height:11px;margin:0 0 -2px 9px;background:linear-gradient(180deg,rgba(234,215,172,.05),rgba(234,215,172,.5),rgba(234,215,172,.05))}#na-v4tv-v1 .econ-txt{flex:1 1 auto;min-width:0;font-size:15.5px;font-weight:700;line-height:1.25;letter-spacing:-.03em;color:#F8F6F0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 14px rgba(0,0,0,.72)}#na-v4tv-v1 .econ-item:hover .econ-txt,#na-v4tv-v1 .econ-item:focus-visible .econ-txt{color:#FFF9EA}#na-v4tv-v1 .econ-item:focus-visible{outline:none}#na-v4tv-v1 .econ-item:focus-visible .econ-txt{text-decoration:underline;text-decoration-color:rgba(234,215,172,.65);text-underline-offset:4px;text-decoration-thickness:1px}#na-v4tv-v1 .econ-sheen{position:absolute;left:-6%;top:0;bottom:0;width:34%;pointer-events:none;background:linear-gradient(100deg,rgba(255,241,216,0) 0%,rgba(255,241,216,.11) 34%,rgba(255,247,232,.34) 50%,rgba(255,241,216,.11) 66%,rgba(255,241,216,0) 100%);transform:translateX(-170%) skewX(-14deg);opacity:0;animation:na4_econSheen 14.1s linear infinite both;will-change:transform,opacity}#na-v4tv-v1 .econ-item:nth-of-type(1) .econ-sheen{animation-delay:0s}#na-v4tv-v1 .econ-item:nth-of-type(2) .econ-sheen{animation-delay:-9.4s}#na-v4tv-v1 .econ-item:nth-of-type(3) .econ-sheen{animation-delay:-4.7s}@keyframes na4_econSheen{0%{transform:translateX(-170%) skewX(-14deg);opacity:0}3.2%{opacity:0}4.8%{opacity:1}15%{opacity:0;transform:translateX(340%) skewX(-14deg)}100%{opacity:0;transform:translateX(340%) skewX(-14deg)}}#na-v4tv-v1 .econ-dots{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;margin-left:14px}#na-v4tv-v1 .econ-dots i{display:block;width:5px;height:5px;border-radius:50%;border:1px solid rgba(255,255,255,.30);background:transparent;animation:na4_econDot 14.1s linear infinite both}#na-v4tv-v1 .econ-dots i:nth-child(1){animation-delay:0s}#na-v4tv-v1 .econ-dots i:nth-child(2){animation-delay:-9.4s}#na-v4tv-v1 .econ-dots i:nth-child(3){animation-delay:-4.7s}@keyframes na4_econDot{0%{background:#EAD7AC;border-color:#EAD7AC;box-shadow:0 0 8px rgba(234,215,172,.9),0 0 0 2.5px rgba(234,215,172,.13)}31%{background:#EAD7AC;border-color:#EAD7AC;box-shadow:0 0 8px rgba(234,215,172,.9),0 0 0 2.5px rgba(234,215,172,.13)}33.33%{background:rgba(234,215,172,0);border-color:rgba(255,255,255,.30);box-shadow:0 0 0 2.5px rgba(234,215,172,0)}100%{background:rgba(234,215,172,0);border-color:rgba(255,255,255,.30);box-shadow:0 0 0 2.5px rgba(234,215,172,0)}}#na-v4tv-v1 .econ-go{flex:0 0 auto;margin-left:8px;font-size:17px;line-height:1;font-weight:600;color:rgba(255,255,255,.46)}#na-v4tv-v1 .econ:hover,#na-v4tv-v1 .econ:hover *,#na-v4tv-v1 .econ:hover *::before,#na-v4tv-v1 .econ:hover *::after,#na-v4tv-v1 .econ.is-hold,#na-v4tv-v1 .econ.is-hold *,#na-v4tv-v1 .econ.is-hold *::before,#na-v4tv-v1 .econ.is-hold *::after{animation-play-state:paused !important}#na-v4tv-v1 .screen-foot{left:18px;right:18px;bottom:calc(var(--tkh) + 8px);align-items:center;gap:12px}#na-v4tv-v1 .screen-txt{display:flex;align-items:center;gap:10px}#na-v4tv-v1 .foot-tag{flex:0 0 auto;display:inline-flex;align-items:center;gap:5px;padding:4px 9px 5px 8px;border-radius:999px;background:rgba(6,8,10,.66);border:1px solid rgba(148,252,19,.5);font-size:11px;font-weight:800;line-height:1.2;color:#94FC13;white-space:nowrap;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}#na-v4tv-v1 .foot-tag i{width:5px;height:5px;border-radius:50%;background:#94FC13;box-shadow:0 0 6px rgba(148,252,19,.9)}#na-v4tv-v1 .screen-title{flex:0 1 auto;font-size:18px;line-height:1.3}#na-v4tv-v1 .screen-meta{flex:0 0 auto;margin-top:0;font-size:12px;line-height:1.3}#na-v4tv-v1 .chinB{position:relative;z-index:2;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:46px;padding:0 16px;border-radius:0 0 11px 11px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.045) 0 1px,rgba(0,0,0,.05) 1px 2px,rgba(0,0,0,0) 2px 5px),linear-gradient(180deg,#4d5359 0%,#2c3035 20%,#1a1d20 58%,#0d0f11 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.34),inset 0 -1px 0 rgba(255,255,255,.05),0 12px 22px -8px rgba(0,0,0,.75)}#na-v4tv-v1 .chin-mid{display:flex;align-items:center;gap:6px;justify-self:center;white-space:nowrap}#na-v4tv-v1 .pwr-led{flex:0 0 auto;width:4px;height:4px;border-radius:50%;background:#38BDF8;animation:na4_pwrBreath 3.4s ease-in-out infinite;will-change:opacity}#na-v4tv-v1 .chin-brand{font-size:9.5px;font-weight:700;letter-spacing:.24em;color:rgba(255,255,255,.58);line-height:1;white-space:nowrap;text-shadow:0 1px 0 rgba(0,0,0,.7)}#na-v4tv-v1 .chin-mark{flex:0 0 auto;display:block;width:auto;height:13px;opacity:.97;filter:drop-shadow(0 1px 1.5px rgba(0,0,0,.6))}#na-v4tv-v1 .chinB .sns{justify-self:end}#na-v4tv-v1 .sbtn{width:32px;height:32px;border:1px solid rgba(255,255,255,.18);background:radial-gradient(130% 130% at 30% 20%,#474d54 0%,#23272c 48%,#101215 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -1px 1px rgba(0,0,0,.7),0 2px 4px rgba(0,0,0,.8),0 0 0 1px rgba(0,0,0,.5)}#na-v4tv-v1 .sbtn:hover{color:#94FC13;border-color:rgba(148,252,19,.62);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),inset 0 -1px 1px rgba(0,0,0,.5),0 0 0 3px rgba(148,252,19,.1),0 0 14px rgba(148,252,19,.4)}@media (max-width:640px){#na-v4tv-v1{max-width:100%;padding-top:0}#na-v4tv-v1 .panelB{padding:2px;border-radius:7px 7px 1px 1px}#na-v4tv-v1 .screen{--tkh:34px;border-radius:4px 4px 0 0}#na-v4tv-v1 .econ{padding:0 9px 0 10px}#na-v4tv-v1 .econ-label{font-size:9px;gap:4px;margin-right:8px;padding-right:8px}#na-v4tv-v1 .econ-label::before{width:3px;height:3px;box-shadow:0 0 6px rgba(234,215,172,.85),0 0 0 1.5px rgba(234,215,172,.12)}#na-v4tv-v1 .econ-label::after{height:10px;margin-top:-5px}#na-v4tv-v1 .econ-item{gap:5px}#na-v4tv-v1 .econ-cat{font-size:8.5px}#na-v4tv-v1 .econ-cat::after{height:8px;margin:0 0 -1px 5px}#na-v4tv-v1 .econ-txt{font-size:10.5px;letter-spacing:-.04em}#na-v4tv-v1 .econ-dots{gap:3.5px;margin-left:6px}#na-v4tv-v1 .econ-dots i{width:3.5px;height:3.5px}#na-v4tv-v1 .econ-go{margin-left:4px;font-size:11px}#na-v4tv-v1 .screen-foot{left:8px;right:8px;bottom:calc(var(--tkh) + 5px);gap:6px;align-items:flex-end;justify-content:space-between}#na-v4tv-v1 .screen-txt{display:block;flex:0 1 auto;max-width:37%;min-width:0}#na-v4tv-v1 .foot-tag{display:none}#na-v4tv-v1 .screen-title{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;white-space:normal;overflow:hidden;font-size:10.5px;line-height:1.32;letter-spacing:-.04em}#na-v4tv-v1 .screen-meta{display:none}#na-v4tv-v1 .screen-foot .play{width:34px;height:34px;box-shadow:0 5px 12px rgba(0,0,0,.55),0 0 0 3px rgba(148,252,19,.15),0 0 14px rgba(148,252,19,.22),inset 0 1px 0 rgba(255,255,255,.5)}#na-v4tv-v1 .screen-foot .play svg{width:13px;height:13px;margin-left:2px}#na-v4tv-v1 .chinB{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 10px;border-radius:0 0 8px 8px}#na-v4tv-v1 .chin-side{display:none}#na-v4tv-v1 .chin-mid{gap:4px}#na-v4tv-v1 .pwr-led{width:3.5px;height:3.5px}#na-v4tv-v1 .chin-brand{font-size:8px;letter-spacing:.18em}#na-v4tv-v1 .chin-mark{height:9px}#na-v4tv-v1 .chinB .sns{gap:5px}#na-v4tv-v1 .sbtn{width:28px;height:28px}#na-v4tv-v1 .sbtn-ico svg{width:12px;height:12px}}@media (prefers-reduced-motion:reduce){#na-v4tv-v1 .econ::after,#na-v4tv-v1 .econ-item,#na-v4tv-v1 .econ-sheen,#na-v4tv-v1 .econ-dots i,#na-v4tv-v1 .econ-glint::after{animation:none !important}#na-v4tv-v1 .econ-item:first-of-type{opacity:1;transform:none}#na-v4tv-v1 .econ-sheen{display:none}#na-v4tv-v1 .econ-dots i:first-of-type{background:#EAD7AC;border-color:#EAD7AC;box-shadow:0 0 8px rgba(234,215,172,.9)}}#na-v4tv-v1 .screen-img{opacity:0;z-index:0;transition:opacity .3s ease,filter .22s ease,transform .28s ease}#na-v4tv-v1 .screen-img.is-on{opacity:1}#na-v4tv-v1.is-switching .chan-flash{opacity:.085}#na-v4tv-v1.is-switching .screen-title,#na-v4tv-v1.is-switching .screen-meta{opacity:.55}#na-v4tv-v1 .screen-title,#na-v4tv-v1 .screen-meta{transition:opacity .3s ease}#na-v4tv-v1 .ch-chip.is-on{background:linear-gradient(180deg,rgba(148,252,19,.24) 0%,rgba(148,252,19,.06) 100%);color:#fff;box-shadow:inset 0 0 14px rgba(148,252,19,.20),0 0 12px rgba(148,252,19,.20);text-shadow:0 0 10px rgba(148,252,19,.6)}#na-v4tv-v1 .ch-chip.is-on .ch-num{color:#fff}#na-v4tv-v1 .ch-chip .ch-short{display:none}#na-v4tv-v1 .econ-item{color:#F8F6F0}@media (max-width:640px){#na-v4tv-v1{max-width:100%;margin:0 auto 0}#na-v4tv-v1 .haloB{left:0;right:0}#na-v4tv-v1 .osd-brand{overflow:hidden}#na-v4tv-v1 .ch-chip{padding:0 4px;gap:2px}#na-v4tv-v1 .ch-chip .ch-long{display:none}#na-v4tv-v1 .ch-chip .ch-short{display:inline}}@media (prefers-reduced-motion:reduce){#na-v4tv-v1 .screen-img{transition:none}#na-v4tv-v1 .screen-title,#na-v4tv-v1 .screen-meta{transition:none}}#na-v4tv-wrap{position:relative;z-index:5;overflow:hidden}body:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:18px !important;margin-bottom:0 !important}#na-v4tv-v1{margin-top:0}#na-v4tv-wrap + div:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}#na-v4tv-v1 .screen-txt,#na-v4tv-v1 .foot-shade{display:none !important}#na-v4tv-v1 .screen-foot{left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:0;z-index:4;pointer-events:none}#na-v4tv-v1 .screen-foot .play{width:68px;height:68px;pointer-events:none;background:radial-gradient(120% 120% at 32% 22%,rgba(46,50,56,.46) 0%,rgba(12,14,18,.58) 55%,rgba(4,5,8,.70) 100%);border:1.5px solid rgba(234,215,172,.66);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2);box-shadow:0 18px 44px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.24),0 0 36px rgba(234,215,172,.14);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}#na-v4tv-v1 .screen-foot .play svg{width:26px;height:26px;margin-left:4px;fill:#F7F0DE;filter:drop-shadow(0 1px 4px rgba(0,0,0,.55))}#na-v4tv-v1 .screen:hover .screen-foot .play{transform:scale(1.08);border-color:rgba(246,238,220,.9);box-shadow:0 20px 48px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.3),0 0 44px rgba(234,215,172,.3)}#na-v4tv-v1 .nframe{position:absolute;left:0;top:0;width:100%;height:100%;z-index:3;border:0;background:#000}#na-v4tv-v1.is-playing .hit,#na-v4tv-v1.is-playing .screen-foot{display:none}#na-v4tv-v1.is-playing .screen-img{opacity:0}#na-v4tv-v1 .pclose{display:none;pointer-events:auto;flex:0 0 auto;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;background:rgba(5,7,9,.72);border:1px solid rgba(234,215,172,.55);color:#F4E7C6;box-shadow:0 6px 16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);transition:transform .18s ease,background .18s ease,color .18s ease,border-color .18s ease}#na-v4tv-v1 .pclose svg{display:block;width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}#na-v4tv-v1 .pclose:hover,#na-v4tv-v1 .pclose:focus-visible{background:rgba(148,252,19,.2);color:#fff;border-color:rgba(148,252,19,.72);transform:scale(1.08)}#na-v4tv-v1.is-playing .pclose{display:inline-flex}@media (max-width:640px){body:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:14px !important;margin-bottom:0 !important}#na-v4tv-v1.is-playing .osd-name{display:none}#na-v4tv-v1 .screen-foot .play{width:50px;height:50px}#na-v4tv-v1 .screen-foot .play svg{width:19px;height:19px;margin-left:3px}#na-v4tv-v1 .pclose{width:24px;height:24px}#na-v4tv-v1 .pclose svg{width:10px;height:10px}}#na-v4tv-v1{margin-bottom:10px}#na-v4tv-v1 .panelB{box-shadow:0 46px 84px -30px rgba(0,0,0,.95),0 16px 36px -14px rgba(0,0,0,.75),0 16px 26px -12px rgba(0,0,0,.86),0 6px 12px -6px rgba(0,0,0,.66),0 0 0 1px rgba(0,0,0,.9),0 0 70px rgba(255,210,150,.06)}#na-v4tv-v1.is-playing .osd{justify-content:flex-start}#na-v4tv-v1.is-playing .pclose{margin-left:auto;width:26px;height:26px;box-shadow:0 4px 12px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12)}#na-v4tv-v1.is-playing .pclose svg{width:11px;height:11px}@media (max-width:640px){#na-v4tv-v1{margin-bottom:8px}#na-v4tv-v1.is-playing .pclose{width:22px;height:22px}#na-v4tv-v1.is-playing .pclose svg{width:9px;height:9px}}#awards-container .awards-info .dn-btn a.navercafe{display:none !important}#awards-container .awards-info .dn-btn a.naverblog{display:none !important}#awards-container>.survey-board.na-re-hidden{display:none !important}#month-select>.survey-board,.flex-cell.body>.survey-board{position:relative;z-index:1;width:100%;max-width:860px;margin:0 auto;padding:0}#month-select>.survey-board>#survey-board,.flex-cell.body>.survey-board>#survey-board{position:relative;display:block;padding:0 !important;margin:0 !important;border:0 !important;border-top:1px solid rgba(232,198,117,.58) !important;border-bottom:1px solid rgba(232,198,117,.58) !important;border-radius:12px !important;background:linear-gradient(180deg,#0b0d12 0%,#11151e 100%) !important;box-shadow:0 18px 34px -24px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.10),inset 0 -1px 0 rgba(0,0,0,.6) !important;overflow:hidden}#survey-board .na-nq{display:flex;align-items:stretch;width:100%;min-width:0;position:relative;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;-webkit-text-size-adjust:100%}#survey-board .na-nq-side{flex:0 0 auto;display:flex;align-items:center;gap:6px;padding:0 12px 0 14px;border-right:1px solid rgba(232,198,117,.16);background:linear-gradient(90deg,rgba(232,198,117,.09) 0%,rgba(232,198,117,.02) 70%,rgba(232,198,117,0) 100%);white-space:nowrap}#survey-board .na-nq-dot{display:block;width:5px;height:5px;border-radius:50%;background:#4da6ff;box-shadow:0 0 8px rgba(77,166,255,.85),0 0 0 2px rgba(77,166,255,.16);animation:na45_livePulse 2.5s ease-in-out infinite;will-change:opacity,box-shadow}@keyframes na45_livePulse{0%,100%{background:#4da6ff;opacity:.62;box-shadow:0 0 4px rgba(77,166,255,.55),0 0 0 1px rgba(77,166,255,.10)}50%{background:#1e6bff;opacity:1;box-shadow:0 0 10px rgba(77,166,255,.95),0 0 0 3px rgba(30,107,255,.20)}}#survey-board .na-nq-live{font-size:9.5px;font-weight:800;letter-spacing:.16em;line-height:1;color:#CFE0FF;text-shadow:0 0 10px rgba(77,166,255,.55)}#survey-board .na-nq-rows{flex:1 1 auto;min-width:0;display:flex;flex-direction:column}#survey-board .na-nq-row{position:relative;display:flex;align-items:center;height:34px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0,#000 22px,#000 calc(100% - 40px),rgba(0,0,0,0) 100%);mask-image:linear-gradient(90deg,rgba(0,0,0,0) 0,#000 22px,#000 calc(100% - 40px),rgba(0,0,0,0) 100%)}#survey-board .na-nq-row + .na-nq-row{border-top:1px solid rgba(232,198,117,.12)}#survey-board .na-nq-track{display:flex;align-items:center;flex:0 0 auto;width:max-content;will-change:transform;animation:na45_scroll 190s linear infinite}#survey-board .na-nq-row.na-nq-rev .na-nq-track{animation-name:na45_scrollR}#survey-board .na-nq-group{display:flex;align-items:center;flex:0 0 auto}@keyframes na45_scroll{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-50%,0,0)}}@keyframes na45_scrollR{0%{transform:translate3d(-50%,0,0)}100%{transform:translate3d(0,0,0)}}#survey-board .na-nq-row:hover .na-nq-track,#survey-board .na-nq-row:focus-within .na-nq-track,#survey-board .na-nq-row.is-hold .na-nq-track{animation-play-state:paused}#survey-board .na-nq-chip{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;height:26px;margin:0 7px 0 0;padding:0 8px 0 5px;border-radius:999px;border:1px solid rgba(232,198,117,.16);background:linear-gradient(180deg,rgba(255,255,255,.045) 0%,rgba(255,255,255,.015) 100%);color:#E9E4D6;text-decoration:none !important;white-space:nowrap;cursor:pointer;line-height:1;transition:border-color .16s ease,background .16s ease,box-shadow .16s ease,color .16s ease}#survey-board .na-nq-chip:before,#survey-board .na-nq-chip:after{content:none !important;display:none !important}#survey-board .na-nq-chip:hover,#survey-board .na-nq-chip:focus-visible,#survey-board .na-nq-chip.is-touch{border-color:rgba(232,198,117,.85);background:linear-gradient(180deg,rgba(232,198,117,.18) 0%,rgba(232,198,117,.05) 100%);box-shadow:0 0 0 1px rgba(232,198,117,.22),0 0 18px rgba(232,198,117,.20);color:#FFF7E2;outline:none}#survey-board .na-nq-badge{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;height:17px;padding:0 7px;border-radius:999px;font-size:10px;font-weight:800;line-height:1;letter-spacing:.01em;border:1px solid transparent}#survey-board .na-nq-chip.nq-birth .na-nq-badge{color:#F9CDD9;background:rgba(244,180,196,.14);border-color:rgba(244,180,196,.46)}#survey-board .na-nq-chip.nq-show .na-nq-badge{color:#C2D4FF;background:rgba(165,196,255,.14);border-color:rgba(165,196,255,.44)}#survey-board .na-nq-chip.nq-award .na-nq-badge,#survey-board .na-nq-chip.nq-news .na-nq-badge{color:#F2D58A;background:rgba(232,198,117,.13);border-color:rgba(232,198,117,.46)}#survey-board .na-nq-chip.nq-close .na-nq-badge,#survey-board .na-nq-chip.nq-deal .na-nq-badge{color:#8AF5CC;background:rgba(94,234,181,.13);border-color:rgba(94,234,181,.46)}#survey-board .na-nq-chip.nq-cheer{border-color:rgba(196,181,253,.20);background:linear-gradient(180deg,rgba(196,181,253,.07) 0%,rgba(196,181,253,.02) 100%)}#survey-board .na-nq-chip.nq-cheer .na-nq-badge{color:#D9D0FF;background:rgba(196,181,253,.14);border-color:rgba(196,181,253,.46)}#survey-board .na-nq-chip.nq-cheer .na-nq-txt{color:#DFDBF2;max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:middle}#survey-board .na-nq-chip.nq-cheer .na-nq-go{color:rgba(196,181,253,.60)}#survey-board .na-nq-num{font-variant-numeric:tabular-nums;font-feature-settings:'tnum';font-weight:800;letter-spacing:.01em;color:#F7E3A8}#survey-board .na-nq-date{flex:0 0 auto;font-variant-numeric:tabular-nums;font-feature-settings:'tnum';font-size:12.5px;font-weight:800;letter-spacing:.01em;color:#F7E3A8}#survey-board .na-nq-chip.nq-close .na-nq-num,#survey-board .na-nq-chip.nq-deal .na-nq-num{color:#8AF5CC}#survey-board .na-nq-txt{font-size:13px;font-weight:600;line-height:1;letter-spacing:-.02em;color:#EAE5D8}#survey-board .na-nq-chip:hover .na-nq-txt,#survey-board .na-nq-chip.is-touch .na-nq-txt,#survey-board .na-nq-chip.nq-cheer:hover .na-nq-txt,#survey-board .na-nq-chip.nq-cheer.is-touch .na-nq-txt{color:#FFF7E2}#survey-board .na-nq-go{flex:0 0 auto;margin-left:1px;font-size:13px;line-height:1;font-weight:700;color:rgba(232,198,117,.55);transition:transform .16s ease,color .16s ease}#survey-board .na-nq-chip:hover .na-nq-go,#survey-board .na-nq-chip.is-touch .na-nq-go,#survey-board .na-nq-chip.nq-cheer:hover .na-nq-go,#survey-board .na-nq-chip.nq-cheer.is-touch .na-nq-go{color:#F7E3A8;transform:translateX(2px)}@media (max-width:640px){#month-select>.survey-board,.flex-cell.body>.survey-board{width:100% !important;max-width:100% !important;min-width:0 !important;margin-left:0 !important;margin-right:0 !important;margin-inline:auto !important;box-sizing:border-box !important;overflow:visible !important}#month-select>.survey-board>#survey-board,.flex-cell.body>.survey-board>#survey-board{width:100% !important;max-width:100% !important;box-sizing:border-box !important;border-left:1px solid rgba(232,198,117,.58) !important;border-right:1px solid rgba(232,198,117,.58) !important;border-radius:10px !important;box-shadow:0 16px 30px -22px rgba(0,0,0,.95) !important}#survey-board .na-nq-side{gap:4px;padding:0 8px 0 9px}#survey-board .na-nq-dot{width:4.5px;height:4.5px}#survey-board .na-nq-live{font-size:8px;letter-spacing:.12em}#survey-board .na-nq-row{height:32px}#survey-board .na-nq-chip{gap:4px;height:25px;margin-right:5px;padding:0 7px 0 4px}#survey-board .na-nq-badge{height:16px;padding:0 5.5px;font-size:8.5px}#survey-board .na-nq-date{font-size:11.5px}#survey-board .na-nq-txt{font-size:11.5px}#survey-board .na-nq-num{font-size:11.5px}#survey-board .na-nq-go{font-size:12px}#survey-board .na-nq-chip.nq-cheer .na-nq-txt{max-width:190px}}@media (prefers-reduced-motion:reduce){#survey-board .na-nq-track{animation:none !important}#survey-board .na-nq-row{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;-webkit-mask-image:none;mask-image:none}#survey-board .na-nq-row::-webkit-scrollbar{display:none}#survey-board .na-nq-group[aria-hidden=\"true\"]{display:none}#survey-board .na-nq-dot{animation:none}}@font-face{font-family:'NAB Playfair';font-style:normal;font-weight:400 900;font-display:block;src:url(data:font/woff2;base64,d09GMgABAAAAABUMABMAAAAAJawAABSjAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGhwbIBwqP0hWQVJ2BmA/U1RBVIEOAIE0L2ARCAqgeJl0MJVaATYCJAOBAAtCAAQgBYlGByAMBxuaICMDtYO0sqP4ywLeEJ96DlasJATW1obd9cX+02EVp/p9we3uijB1hHUYTTwi+uptN2DQeCJ9IsQKn6qhaEgljpBk1n/6Tftz78wAMSI1S7fiaddVWHF9X/apohUFMjxu698wihPQDRzVG2xEhKAIPSwUrD7t+1Fd3r8qHtpv+BTpPwlWQfgGQzIYBLso2PKFaKoLaXAhrfUN2ZUziWf+vfcwq4D1S10A3be3B/phLdqk6KAyJi6X6/iHVD/ajunBmJ5NPGpOobCKwznyHpgczAMK91K2I5STQGpqDvEBqIBJkwJd2/z3B5j/pc7+35miEmbqkgf/vQtrPY/CeFyFyv1kX+d1ZnXu6VBtHTu9Mi4dcGXMrXA4kAi3hkMIx1axraSYbUyh6OtkWdPErkUnYoQYUhpG1/eGBAiAH0KSwSAkxiQjGwTQe5FpyNpvQCIP6iFhFsTjUICWFqIYPL7mZbOX50AbVAkfG0gEMMYi8IOckwk1vaw3iNpvQo/R3VjMq+RS8XhycoukkH9oVKHA+Xw5erD/oAKQ+LlS+e5SvsWU77PjAJL70vlQAB/mSQAYejUemgGY2kFvTTipAXcMgOcQxZbOGa8A5AG0ANVM+iVgC0UMwQDHx6QDyAdvXDixPJX99+aioS0gmMhGKTqgj6ReVQCYiE4C/BRuBDHVGpYInlRZApcoERVoYi9m0ZnJjAEyEJ5IBOArgcTNmHxEIWU71z4i4hJS8op6DRk1aca8ZWu2ZS5pFL2FxbQLkrLiihETC+fIyPNPY1u0YM6MaZPGjQoK8PHycHGwBWisXEK1ZzgHlRCI8Zks0lgQQEZH0hGItZCBKMun0YMkp5C8yFioUPKhwaDJPwuJi9FaR2EvUC6hjgHRnq3O/xKYAmJ+IVzCldzgElCVEHs8KwIqrM7lpoY31kdJM85k6KoiIiqTrlbkJxY2hCa1Esk5jfHxjREhFd7kuKS0kAfduykOcK4jo7Lghq+iI7ZNb/aMZXec4ygBXQulvSTZjpCMQQeNncVOAy5F3RSavjQgYzxYnpgwwUjjeA3m+UHYZXCcYIJkkLIfFj8weD9wt2bW12cpoYOunWDjh2sCJVbmmTdbCnANHGRltlFBj+p902MY8qqtRQ0qnbzOIONRVBVa0BhNk7rgNnIh+Zscmi2gWtKR1jqP4DMmU2LokjxgygWjI+irgTOeuvXBttuJUFl3VZs1GLcq5iPvLLCZM9Ug8AZMqpPCD63OnPScqk6C+2rWbvsZsKabiL0nztO3AjYeeCISM5As22wJd8DdUMqoShueqQ93eyvsvUHmj+Aqt6+tjWXTR+nNhkCuy5fIcc8i289oMQ7PI12SW9kKBXZdIlbrKYCuMz7SAe4SXb8VzhTbOU5k6jiks7GwnBa8nZXQZaZhOlBlavkMs19tCkSdQ9Eu1aSqYDIpYwmVVlk/iH02qYvHQ6vghdEb8wBwaoA9TXI70TlileRQE49htxvi2/M6411spodsvJG7mRCOMzy0o6t4gHibs1QaqWW22baHIVcO2J0ZCAbHB7Y8hwdUN7IgpC/XxVZsW/keGpzapcHuio23T26rp6sjfakU8qAUqic3NwdBnSv4WKYiO0A/EVfhGBnVNGDZliR3u4kclQ5mBhFu2Dc+JO4clnveVRZik9PphHE/kmqu9FHbiW3tEo5JkoWkb7Exy771nVyffRxpRGm2/hBq/BDYoKHFcwo/cIZVApI+GGmdXqQGYJcHy+albETO8HLpHabsrhQDLkbZ5fp7MJ5dHDYXsGw5g1vegCudVMGbCqj9JYMX0herRLa76NNlj0mxajLdykGvb3GmMrG6UME+mCXM7dVPHS3BxWTjOUpnjHImU2CPNzPAdnz7t78MucL2CobyuSTYVzKzzfVU0zneYRgVBY+JXvCKTx/TmV1pgROjE7VgLDn7ROyTSW0dOVqdxGOi0/SsSo1UwTzxYF4hd9hMzKXjx3kzVt1BvE0qDfUzCWORSucXYQ7UWWTzkAuXX/u1/EvbnzCIk3OvgEtE+nzF1HcMrPyjGIKvxNBiQnzaN0LuzRfT/yxV12+/HcYvAlj6Q5BEV4BaJieLERk/GLQu0JIN3VZZHHPYqWlDJ7tI88p8fjdYmofkm4oHtcy95APmTdlDB0RD3b35rmxucBywUOtBToemw98BnPnQPQ/eNpu/8YaeJQbLz/bxo4H9IRoQP5CEfMC80/wCObuW1F02u2C+cD0G+GmkBVgtzEZOLxJOWHJS/EHFpvwhXBr3+SX8RG2AgxOttKhFchww9pEUyPD7f1szICXSk8vgmAvAHgPsoz32JhTl2Tm+u6NaWILv65eAtwdOVo5AUlUI8sNMLd1La1hwIARUYwQ8ToGPCqlkYajcO7ASBrLzuwJWHvgsGKjTXkMARQWW3dnu1N2Es9pDHNI0VTrDa85F8piiUNuk3TnIlL9ersCs87moGIJZ4sflvzpcBSAZ2Fs3y6K7Fa9VyjDzBpQrAYu/wXMLyeuXFtK3nVcqGY7uhsWFzG3nlrpZgcEe8zUTU86rR/KeZvRrx6edVw3nq+IMMlOEOWkQckJ3jSqTZZhq79ByO8hUB9X3F5Tqjp/Ga5OZj4dbgo13ft02elU0DYa/fyafxxRHfYcMnzl3knoGHNk3Wj2P/lrXuK+AA0iJjaOTFcM2uyXsMxNfJ/Rv+dJestPqd+QGMafls/4SHX7b4XrQd3Bc8vGE1y+5s1eHzUTMf/2dcemTdpc5UZCDVFpo0dY2lMGpjXDSD/msDvVvz1wAX5AC2JIEW/3Ez/ymdli9LylIlV7U0Cb8HM8fgkYwbHgYAvbPy7Ds42+eLtGqeZXzw+VX97xPMDNogdyC97HAoxe//dVJ17K1l58PP/8Al8u6C8DvPO3ay5+fftazv92MuL7u2iasv4EvOQEoEj738pfznDlQBMXJdSI44QLvy1+yK8L5//mLULfccSIAXg179jeF9rTtUfbOs2K9+FnXctFzamTPoehBVHAzh3udZz7GJrELJZcxwno2+guzyfHl9am8WJBTCu/u0NwmOWX05fs/pZq3V/V9IFKy06ee0eteH3W5jf32cedpcaUqFFw/LoNO53Eyma1PPdOYL5e6D321feslX9V6tIwxYr8W+V8oiALhzryJaNQgP4oEkeJN+5/MU3u0CezFN764Re1KboBjT+HUy1o81F4beaauM52JePtd+rW+Pu/6mAswQt1DU1srNFqoNXuDlIz21Q7LhK0tYU0lalQKs19V264XdCqNsbGAdTnRbTt2NAya7gRX0VC/yaSUQbIDpiacwBAQaSWSHzcR+Te4RHSRTo79I8tYvsO/kSObPzYFIjSAzATuDN7wYuAB17BwK5P2sXcM2/Qi86GZvau1M2V0J+H/SbOmb+0cWip482bAKv5Rm3utXHavBn5+31gCrqrXuPZPjtjKqafGlh1w+b24AnKFd8oQG/2Fi+xHWztem2wWmR2tfv7HhuMNSDlH00mDNL+eY+4+8zLwXki98WbjHIcHJQKcPD9yNCH7VSl0XowUP+jEyEMJEckeY1/cddllm3aOCOpLcMbR3LFG+IQnZNo9zdZ/JjHi9BAXPPPQbRfDF5+kQ4TC+/eZr3CmPNL7GRTDkirD5SuO/wR8wQhKPfDnOFa+8BLbo1XVhrrzxJ7/MGK8ERWFq4IQLKG/ev492St98yJ7sbZJu3J1ZUh7Q1RqgJnnH8/gBMCjunjvnPo+WdTB8UNF3gMDkM44Ttteb669TxiNcwIQlQ4M/bkF7sm5PtQAFCKnHLCGJAAwgCyAguwAAaCVYALxAmDS41mIsbZ6yJf4vySVBlMvXUnflEZ4Ah/Lb5ex6CLmiSvFbfGk+LDcI8vlLHmTfLVCqGJVqXr3Asc3MNAXQNnQeCzo8+kaarWVOcM6OyvrDTLOSsqWzEs4JP2oqK7sWHvM0MPiFpBH1RtHF+R0PqTigeyWOL6FCCqT5EYBk7Cqlma6TVDMSkh2pUS0ukNOJqcKRh7PRE3xXPtIrRz5n2rkakviYGUodnDmFNUYZFmpsKg+fIwP2gajMtblEuknCVzRue/njYehGXeDhGmSDrlSQyk+UWenqK3CpHgMAQz3qyiHOE8SzbxQhUdLXsSw0KTRgbWAy2MW1LX/4dUcReWC3IPlBfFggiT3BXuteW1sMBVvJ9qEqNwWi2M1/28s/NwLRMGJf+Wi8uR3M6npR0nJ3eykKDAB+bxWuQLFDJiWklDGwCCIjMdIJFSuHfMIy3NiaWqgTKVJUfW4k4/ro4k8lYjq5fLYDaggYgwFabCrxHIJ9lU6enrPcwD9TKiaoNfPRuzMA9iKkw4EORzGa2wS9FhNSaC09vFffn7NSKz0u902o4ZxFQswKTHaFypxUi9CFYP+yKxZnsctw+YeYCQ9LCcObA8/Ul5Xo06pVBN6QgXSLUtvoVs/K3Rd9YqXY7p1a81BocLF7rPkqkffsdO7NCAQ7POyKBpyPR2zd9LCw/RsulS7r586EwY20OgZbiIVQYZKU8ZxpOgn+dxq27E/mKR0hXTigxRTLc/BeAsskyeO3ra6vDQ3zhzophJ6DaMByzRfcr4cDI4DyvCiKUxeBQlx0pmhR8JMWmMQiBAWucV+ntqdLIbEPBlKEwrJWKJQJlDURKWHclIE4zY1cn7gaAKdcHVFw6EsB4ODhDiYZLvS1tYhTcmxLpIuRRu8Po+h6HCKCucZjWp2I6bTGlTNsCzqem4CYg8bONO77TglCvOaS2awlEcmJgbtYsZ/imIQB2jCZ2pqviwQzlUR3iRIxi7jz5/v557/+XMvFIWDmAuI70bcEm4iMhONhv3tFN8+Tb9k3iODO84kceX89HhldaYQ96oEIjmuUtlKS0e1gzMdtwuOOc5ld12bHxjsK5XGRmfH54vF8szC2Qc3kk71ZZykjM7/kCCKqmM94nkwGZav6WC2QtN1XVNheVh3ECrspy9YdyLi3IGq7Jtv9DHCvic+HMBQ7vMtff/jrj8g0pTw/EDs6pb0SUlnkvG/rS5U3Z79tRlDwNpryGCrNkZCLaUfNZrJycnh7taBV2/gTCL0/N80KcWWrpwerUWSoMiQGCxCAbOmdoK43JecLLSHvE5wMGrUMj6PeyS1JelU9yfZ/x5LJFfbvdY4OblArmWVK53hYJoidh0Ky0H0pJhx296T1EOs8vmlZEOMUSlrHCw4Ypgct0AtbvgbwU2VxqQUdYbh3MCq/h6LmDWSGle5lI8Ja/7fxRxO01Z5e7p/ohCPW5r+tqhD4RCWcUntAgotJWUojdYkFrz7Zvkog6iUvS45bE98xlMdf+MUSyEEId7ICeFCTZvag5AITf+TCmOfQXnhn+aOpKilmSUd8bhbWF1/sDn7haGet6eAKkGmVeSWaDuXWC7T2puR/aK8zK5M3u+epbcn4lmn0DQpSeEQDkUhZkuL0/H9oZ43RPu3x+KdZAvqFUit5jN0afMkYuCU1cMRWErjYEiXUEmZXDKEae2YVC6g71bVfmNyqHoPkOEchm79wkGrIxDyu3PGqFcqZW0tDY2eZxy1YgIp7cNmXHo9IeW3Vrl5nqQDz820WUAryxtvjVSDTywJx438dNp/q9V3n36uEVcQQj0lIhYKrH1GkOofNPkLIxSC6WjMHu1wPnIoIpIURQ2VBacrqZ2BA1J8zIAbJafTB/p0IsUoZHMNscWEn6YeaWWIMUlbl8dpNRtGXCwWtNBFNSHSTiPWkla9N6sFx1V89hYnepuk2gpwANLNcbn1INPS4svQ2GvGuX6pfdokywm7RWaZmSVaEjB+M2ockQtmyRAh1lyz4uz6NKPr7KDotbPSUC0FMH+3YCUWnBnZNmaz6ijk0eu0dZyYkJKctl4egQ8rk3IOs2Xxe8wg30qWsoWSnVkeeeuQFJrtO2WFQ7sBdDQgG1PnDvyKgtuz9EzhKdW4Rk1JDaEz24Op4K52v5EsG9LkMtc2jXcoKWtZpufKxyu/Rcs7RwZlTRuQZmVI6TMTpRROAh4WczcSE5mNhu7xm0F9t2b4TA81+TfCQuGA8b/3948Vk4e+j1xgj0TZPbx0fw+aw/kNLZGrHajaIbRSEUiX5FACW9jlx/D7vSLdMOye+7V7DREIHaYfjh3p4AoO7Uemcv0DubCz3tO16LDph77wa9qNBNKrJeLr+TuOSj1Zg/rdNppfd0vZbZFL+CqQabWVUmqpbUy8I/ilrSRVsHBdrWPCrwsnL8zS84//Xio63CrIYa+sucbg39Ww1mdwYo1cDLx3gUStmnmYU4h5iQZbgNit2MzOZmj7zTvGojpZ9rIyPKhCd/nFEgdEYgydiI/m9fQKgvvr6qpSFfb/cfzBGvVhEABq23jmma9GBhnuumohfgMAn2SlEgAAX/eyNu0XQfmkPABAAwMACPhJR/2GhpfPdAOCthTlNujGG+L7SlcC5w87OBvU8WisAw+DL0T9DO35YJA1Ez15OQTi0CkwxiJVQxG3heT+0FMzxBADUwGy2shsJPN4IXA+Kunp9xQ9i040B9WCAfoKCtEEAJAHAhDFFToO0FhS0jhbMpkQIOkBKB8wIEKU8hHDpH5IoE+TRRJVdBYppNNLyzTE6JtVCPCzvxKheRBv2qYigRDnIwmD2yGFCHdDGrw8AunoxJOQgQ58EnnQhV9BXrQRQD50E22QH+1EtDkUAF3cvjImGsXDCJm3YMOiSeMmLBMz0jOwEcun4WhU2oyKVjem0mgWRRMOjEsWrBhGbunmTZ2hhpF0ASuBbsK8aJYaSk2gW7aQ0jnprGHcJGziFUNIw+bN0gUYN3LFklEhG2oUpXodjy0RaTFaYmvIOrGsYCTBolXNSCGOmjenE0uSmo2ubtJF36RIIJVlTK2YYhYZkDKKTVyi3ca45sXNqyFwyih5cU4ulFTUZJyVxDzKkzygaLQWqC7pNJMK3axcAs7qgub1biNXuoh1dl5UsWO8vgybpqeyOe+2Yo5JOTkX4VlO22IjKif38nZTiVT+lEo5+XHLZApOqmAGVdDb+q8HLPkkHTnl0epzAAAA) format('woff2')}#nav-header .nab{--nab-t:var(--nab-trophy,url(\"https://cbcnews-widget.github.io/na-widget/official_trophy_v4.png?v=53\"));position:relative;display:block;width:100%;height:152px;box-sizing:border-box;border-radius:14px;overflow:hidden;isolation:isolate;text-align:left;text-decoration:none;color:#f0d48f;background:radial-gradient(58% 150% at 60% 50%,rgba(255,214,140,.055) 0%,rgba(0,0,0,0) 72%),linear-gradient(180deg,#18150f 0%,#0d0c0a 46%,#070706 100%);box-shadow:0 20px 44px rgba(0,0,0,.62),inset 0 1px 0 rgba(255,242,206,.15),inset 0 -1px 0 rgba(0,0,0,.78);-webkit-tap-highlight-color:transparent;font-family:'NAB Playfair',Georgia,serif;}#nav-header .nab,#nav-header .nab *{box-sizing:border-box;}#nav-header .nab-base{position:absolute;left:22px;right:22px;bottom:0;height:1px;z-index:3;pointer-events:none;background:linear-gradient(90deg,rgba(226,190,116,0) 0%,rgba(226,190,116,.40) 14%,rgba(255,246,220,.95) 50%,rgba(226,190,116,.40) 86%,rgba(226,190,116,0) 100%);box-shadow:0 0 10px rgba(240,206,130,.30);}#nav-header .nab-edge{position:absolute;left:0;right:0;top:0;height:1px;z-index:2;pointer-events:none;background:linear-gradient(90deg,rgba(255,240,206,0) 0%,rgba(255,240,206,.20) 30%,rgba(255,246,220,.34) 50%,rgba(255,240,206,.20) 70%,rgba(255,240,206,0) 100%);}#nav-header .nab--H .nab-hwrap{position:absolute;inset:0;z-index:1;display:flex;align-items:center;justify-content:center;gap:32px;padding:0 30px;}#nav-header .nab-trophy{position:relative;flex:0 0 auto;aspect-ratio:609/1140;height:118px;}#nav-header .nab-trophy::before{content:\"\";position:absolute;left:50%;top:50%;width:300px;height:300px;transform:translate(-50%,-50%);z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(255,214,140,.19) 0%,rgba(255,200,112,.07) 40%,rgba(0,0,0,0) 72%);}#nav-header .nab-trophy::after{content:\"\";position:absolute;left:50%;bottom:-6px;width:230%;height:14px;transform:translateX(-50%);pointer-events:none;background:radial-gradient(50% 50% at 50% 50%,rgba(255,220,160,.36) 0%,rgba(255,200,120,0) 72%);filter:blur(1px);z-index:-1;}#nav-header .nab-trophy-img{display:block;width:100%;height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none;filter:drop-shadow(0 9px 12px rgba(0,0,0,.62)) drop-shadow(0 0 16px rgba(255,196,110,.12));}#nav-header .nab-sheen{position:absolute;inset:0;pointer-events:none;overflow:hidden;-webkit-mask:var(--nab-t) center/100% 100% no-repeat;mask:var(--nab-t) center/100% 100% no-repeat;}#nav-header .nab-sheen i{position:absolute;top:-12%;bottom:-12%;left:0;width:46%;background:linear-gradient(90deg,rgba(255,255,255,0) 0%,rgba(255,250,236,.10) 28%,rgba(255,252,240,.58) 50%,rgba(255,250,236,.10) 72%,rgba(255,255,255,0) 100%);transform:translateX(-160%) skewX(-18deg);mix-blend-mode:screen;animation:nab-sheen 6.2s cubic-bezier(.45,.05,.25,1) infinite;}@keyframes nab-sheen{0%{transform:translateX(-160%) skewX(-18deg);}17%{transform:translateX(330%) skewX(-18deg);}100%{transform:translateX(330%) skewX(-18deg);}}#nav-header .nab-spark{position:absolute;left:58.6%;top:18.0%;width:34px;height:34px;margin:-17px 0 0 -17px;pointer-events:none;mix-blend-mode:screen;animation:nab-spark 3.8s ease-in-out infinite;transform-origin:50% 50%;}#nav-header .nab-spark::before{content:\"\";position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(255,253,244,.98) 0%,rgba(255,244,214,.72) 9%,rgba(255,226,166,.28) 24%,rgba(255,214,150,0) 56%);clip-path:polygon(50% 0%,54% 42%,100% 50%,54% 58%,50% 100%,46% 58%,0% 50%,46% 42%);}#nav-header .nab-spark::after{content:\"\";position:absolute;left:50%;top:50%;width:150%;height:150%;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(255,246,222,.55) 0%,rgba(255,226,166,.28) 32%,rgba(255,220,160,0) 68%);}#nav-header .nab-spark.s2{left:66.5%;top:22.5%;width:14px;height:14px;margin:-7px 0 0 -7px;animation-delay:-1.35s;}#nav-header .nab-spark.s3{left:52.5%;top:15.2%;width:10px;height:10px;margin:-5px 0 0 -5px;animation-delay:-2.5s;}@keyframes nab-spark{0%,100%{opacity:.22;transform:scale(.66) rotate(0deg);}10%{opacity:1;transform:scale(1.12) rotate(10deg);}22%{opacity:.55;transform:scale(.86) rotate(16deg);}36%{opacity:.92;transform:scale(1.0) rotate(22deg);}52%{opacity:.3;transform:scale(.72) rotate(28deg);}}#nav-header .nab--H .nab-copy{display:flex;flex-direction:column;align-items:flex-start;text-align:left;min-width:0;}#nav-header .nab--H .nab-hrow{display:flex;align-items:center;gap:14px;width:100%;}#nav-header .nab--H .nab-eyebrow{flex:0 0 auto;font-family:'NAB Cormorant',Georgia,serif;font-weight:600;font-size:20px;line-height:1;letter-spacing:.52em;margin-right:-.52em;text-transform:uppercase;white-space:nowrap;color:#ecd2a0;text-shadow:0 1px 0 rgba(0,0,0,.55),0 0 14px rgba(255,214,140,.12);}#nav-header .nab--H .nab-hrule{position:relative;flex:1 1 auto;min-width:24px;height:1px;background:linear-gradient(90deg,rgba(226,190,116,.62) 0%,rgba(226,190,116,.24) 55%,rgba(226,190,116,0) 100%);}#nav-header .nab--H .nab-hrule::after{content:\"\";position:absolute;left:-2px;top:50%;width:5px;height:5px;margin-top:-2.5px;transform:rotate(45deg);background:#f0d48f;box-shadow:0 0 8px rgba(255,226,160,.6);}#nav-header .nab--H .nab-title{font-family:'NAB Playfair',Georgia,serif;font-weight:700;font-size:64px;line-height:1;letter-spacing:.055em;text-transform:uppercase;white-space:nowrap;margin-top:11px;background:linear-gradient(180deg,#fffdf6 0%,#fcefcf 15%,#f2d794 33%,#c99a4f 50%,#e8c680 61%,#fff6d8 82%,#fffdf2 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 1px rgba(0,0,0,.62)) drop-shadow(0 0 22px rgba(255,208,132,.15));}@media screen and (max-width:63.9375em){#nav-header .nab{height:84px;border-radius:10px;}#nav-header .nab-base{left:14px;right:14px;}#nav-header .nab--H .nab-hwrap{gap:11px;padding:0 12px;}#nav-header .nab--H .nab-trophy{height:56px;}#nav-header .nab-trophy::before{width:170px;height:170px;}#nav-header .nab-trophy::after{height:8px;bottom:-3px;}#nav-header .nab--H .nab-hrow{gap:7px;}#nav-header .nab--H .nab-eyebrow{font-size:8.6px;letter-spacing:.42em;margin-right:-.42em;}#nav-header .nab--H .nab-hrule{min-width:10px;}#nav-header .nab--H .nab-hrule::after{width:4px;height:4px;margin-top:-2px;left:-1.5px;}#nav-header .nab--H .nab-title{font-size:22px;letter-spacing:.045em;margin-top:6px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.62)) drop-shadow(0 0 10px rgba(255,208,132,.15));}#nav-header .nab-spark{width:20px;height:20px;margin:-10px 0 0 -10px;}#nav-header .nab-spark.s2{width:9px;height:9px;margin:-4.5px 0 0 -4.5px;}#nav-header .nab-spark.s3{width:6px;height:6px;margin:-3px 0 0 -3px;}}@media (prefers-reduced-motion:reduce){#nav-header .nab-sheen i,#nav-header .nab-spark{animation:none !important;}#nav-header .nab-spark{opacity:.85;}}#nav-header .user-logo a{display:block !important;width:100% !important;max-width:100% !important;height:auto !important;min-height:0 !important;padding:0 !important;margin:0 !important;line-height:0 !important;text-align:left !important;background:none !important;overflow:visible !important;text-decoration:none !important}#nav-header .user-logo a::before,#nav-header .user-logo a::after{display:none !important;content:none !important}#nav-header .user-logo a >:not(.nab){display:none !important}#nav-header .user-logo .nab img.nab-trophy-img{width:100% !important;height:100% !important;max-width:100% !important;max-height:100% !important;min-width:0 !important;display:block !important;margin:0 !important;padding:0 !important;border:0 !important;border-radius:0 !important;background:none !important;object-fit:contain !important;box-shadow:none !important;opacity:1 !important;position:static !important;transform:none !important}#na-v4tv-v1 .osd-short{display:none}@media (max-width:640px){#na-v4tv-v1 .osd-full{display:none}#na-v4tv-v1 .osd-short{display:inline}}@media (max-width:340px){#na-v4tv-v1 .osd-brand{padding:0 6px 0 5px;gap:3px}#na-v4tv-v1 .onair-txt{letter-spacing:.02em}}@media screen and (max-width:379px){#nav-header .nab--H .nab-hwrap{gap:8px;padding:0 9px}#nav-header .nab--H .nab-trophy{height:48px}#nav-header .nab--H .nab-title{font-size:19px}#nav-header .nab--H .nab-eyebrow{font-size:7.6px;letter-spacing:.36em;margin-right:-.36em}#nav-header .nab--H .nab-hrow{gap:6px}}body.na-bot-on #awards-news_watched,body.na-bot-on #awards-tv_container,body.na-bot-on #awards-reply,body.na-bot-on #awards-day{display:none !important;}body.na-bot-on [data-na-hide=\"1\"]{display:none !important;}#na-bot-v1{--nb-gold:#E8C675;--nb-gold-hi:#F7E3A8;--nb-gold-0:#FFF7E2;--nb-line:rgba(232,198,117,.30);--nb-line-s:rgba(232,198,117,.15);--nb-tx:#E9E4D6;--nb-tx-dim:rgba(233,228,214,.52);position:relative;box-sizing:border-box;width:100%;max-width:860px;margin:0 auto;color:var(--nb-tx);font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;-webkit-text-size-adjust:100%;text-align:left;border-radius:18px;border:1px solid var(--nb-line);background:radial-gradient(120% 90% at 50% -10%,rgba(232,198,117,.10) 0%,rgba(232,198,117,0) 46%),linear-gradient(180deg,#0c0e13 0%,#090b10 100%);box-shadow:0 30px 60px -36px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.10);overflow:hidden;}#na-bot-v1 *,#na-pillbar-v1 *{box-sizing:border-box;}#na-bot-v1 a,#na-pillbar-v1 a{text-decoration:none !important;color:inherit;}#na-bot-v1 a::before,#na-bot-v1 a::after,#na-pillbar-v1 a::before,#na-pillbar-v1 a::after{content:none !important;display:none !important;}#na-bot-v1::before{content:\"\";position:absolute;left:12%;right:12%;top:0;height:1px;pointer-events:none;background:linear-gradient(90deg,rgba(232,198,117,0) 0%,rgba(247,227,168,.85) 50%,rgba(232,198,117,0) 100%);}#na-bot-v1 .nb-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 22px;border-bottom:1px solid var(--nb-line-s);}#na-bot-v1 .nb-id{display:flex;align-items:center;gap:9px;white-space:nowrap;}#na-bot-v1 .nb-mark{width:6px;height:6px;border-radius:50%;background:var(--nb-gold);box-shadow:0 0 10px rgba(232,198,117,.9),0 0 0 3px rgba(232,198,117,.12);}#na-bot-v1 .nb-id b{font-size:10.5px;font-weight:800;letter-spacing:.30em;color:var(--nb-gold);}#na-bot-v1 .nb-id span{font-size:11.5px;font-weight:500;color:rgba(233,228,214,.42);letter-spacing:.01em;}#na-bot-v1 .nb-tabs{display:flex;align-items:center;gap:26px;}#na-bot-v1 .nb-tab{appearance:none;-webkit-appearance:none;background:none;border:0;margin:0;padding:17px 2px 15px;position:relative;cursor:pointer;white-space:nowrap;font-family:inherit;font-size:15px;font-weight:700;letter-spacing:-.01em;color:var(--nb-tx-dim);transition:color .18s ease;}#na-bot-v1 .nb-tab em{font-style:normal;font-size:11px;font-weight:700;margin-left:6px;color:rgba(232,198,117,.55);font-variant-numeric:tabular-nums;letter-spacing:.01em;}#na-bot-v1 .nb-tab:hover{color:#FFF7E2;}#na-bot-v1 .nb-tab.is-on{color:var(--nb-gold-hi);text-shadow:0 0 16px rgba(232,198,117,.35);}#na-bot-v1 .nb-tab.is-on em{color:var(--nb-gold);}#na-bot-v1 .nb-tab.is-on::after{content:\"\";position:absolute;left:0;right:0;bottom:-1px;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(232,198,117,0),#F7E3A8 22%,#E8C675 78%,rgba(232,198,117,0));box-shadow:0 0 12px rgba(232,198,117,.65);}#na-bot-v1 .nb-pane{display:none;padding:4px 22px 20px;}#na-bot-v1 .nb-pane.is-on{display:block;}#na-bot-v1 .nb-phead{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 2px 12px;}#na-bot-v1 .nb-ptitle{display:flex;align-items:baseline;gap:8px;font-size:15px;font-weight:800;color:#F4EFE2;letter-spacing:-.02em;}#na-bot-v1 .nb-ptitle b{font-size:20px;font-weight:800;color:var(--nb-gold-hi);font-variant-numeric:tabular-nums;font-feature-settings:'tnum';text-shadow:0 0 14px rgba(232,198,117,.30);letter-spacing:0;}#na-bot-v1 .nb-ptitle small{font-size:12px;font-weight:500;color:var(--nb-tx-dim);letter-spacing:0;}#na-bot-v1 .nb-news{list-style:none;margin:0;padding:0;}#na-bot-v1 .nb-news li + li{border-top:1px solid rgba(255,255,255,.055);}#na-bot-v1 .nb-news a{display:flex;align-items:center;gap:14px;padding:10px 4px;border-radius:8px;transition:background .14s ease;}#na-bot-v1 .nb-news a:hover{background:rgba(232,198,117,.055);}#na-bot-v1 .nb-no{flex:0 0 26px;font-size:13px;font-weight:800;letter-spacing:.02em;font-variant-numeric:tabular-nums;font-feature-settings:'tnum';color:rgba(255,255,255,.27);text-align:center;}#na-bot-v1 .nb-news li:nth-child(-n+3) .nb-no{color:var(--nb-gold-hi);text-shadow:0 0 12px rgba(232,198,117,.35);}#na-bot-v1 .nb-news .nb-t{flex:1 1 auto;min-width:0;font-size:14.5px;font-weight:600;line-height:1.45;color:var(--nb-tx);letter-spacing:-.02em;}#na-bot-v1 .nb-news a:hover .nb-t{color:#FFF7E2;}#na-bot-v1 .nb-go{flex:0 0 auto;font-size:15px;font-weight:700;line-height:1;color:rgba(232,198,117,.42);transition:transform .16s ease,color .16s ease;}#na-bot-v1 .nb-news a:hover .nb-go{color:var(--nb-gold-hi);transform:translateX(2px);}#na-bot-v1 .nb-acts{display:flex;align-items:center;gap:10px;}#na-bot-v1 .nb-btn{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 13px;border-radius:999px;border:1px solid rgba(232,198,117,.42);background:linear-gradient(180deg,rgba(232,198,117,.16),rgba(232,198,117,.04));color:var(--nb-gold-hi);font-size:12px;font-weight:700;letter-spacing:-.01em;transition:border-color .16s,background .16s,color .16s;}#na-bot-v1 .nb-btn:hover{border-color:rgba(247,227,168,.9);background:linear-gradient(180deg,rgba(232,198,117,.28),rgba(232,198,117,.08));color:#FFF7E2;}#na-bot-v1 .nb-link{font-size:12px;font-weight:600;color:rgba(233,228,214,.6);}#na-bot-v1 .nb-link:hover{color:var(--nb-gold-hi);}#na-bot-v1 .nb-fans{display:grid;grid-template-columns:1fr 1fr;gap:10px;}#na-bot-v1 .nb-fan{display:flex;flex-direction:column;border:1px solid rgba(232,198,117,.15);border-radius:12px;padding:12px 14px 11px;background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.012));transition:border-color .16s,background .16s;}#na-bot-v1 .nb-fan:hover{border-color:rgba(232,198,117,.55);background:linear-gradient(180deg,rgba(232,198,117,.08),rgba(232,198,117,.02));}#na-bot-v1 .nb-fan-top{display:flex;align-items:center;gap:6px;margin-bottom:8px;}#na-bot-v1 .nb-chip{display:inline-flex;align-items:center;height:19px;padding:0 8px;border-radius:999px;font-size:10.5px;font-weight:800;letter-spacing:.01em;border:1px solid rgba(232,198,117,.40);color:var(--nb-gold-hi);background:rgba(232,198,117,.10);}#na-bot-v1 .nb-hot{display:inline-flex;align-items:center;height:19px;padding:0 7px;border-radius:999px;font-size:10px;font-weight:800;letter-spacing:.04em;color:#FFB7C9;border:1px solid rgba(244,180,196,.48);background:rgba(244,180,196,.12);}#na-bot-v1 .nb-fan-t{font-size:13.5px;font-weight:600;line-height:1.45;color:#EFEADB;letter-spacing:-.02em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}#na-bot-v1 .nb-fan-m{margin-top:9px;display:flex;align-items:center;gap:6px;font-size:11.5px;color:var(--nb-tx-dim);}#na-bot-v1 .nb-fan-m b{color:rgba(233,228,214,.84);font-weight:600;}#na-bot-v1 .nb-fan-m i{font-style:normal;opacity:.42;}#na-bot-v1 .nb-pager{display:flex;align-items:center;gap:6px;}#na-bot-v1 .nb-pg{width:28px;height:28px;padding:0;border-radius:50%;border:1px solid rgba(232,198,117,.34);background:rgba(232,198,117,.06);color:var(--nb-gold-hi);font-size:13px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:border-color .16s,background .16s,opacity .16s;}#na-bot-v1 .nb-pg:hover:not([disabled]){border-color:rgba(247,227,168,.9);background:rgba(232,198,117,.16);}#na-bot-v1 .nb-pg[disabled]{opacity:.25;cursor:default;}#na-bot-v1 .nb-pgno{min-width:38px;text-align:center;font-size:11.5px;font-weight:700;color:rgba(233,228,214,.6);font-variant-numeric:tabular-nums;}#na-bot-v1 .nb-pgno b{color:var(--nb-gold-hi);font-weight:800;}#na-bot-v1 .nb-days{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;}#na-bot-v1 .nb-day{position:relative;display:flex;flex-direction:column;min-height:146px;border-radius:14px;padding:12px 13px 11px;border:1px solid rgba(232,198,117,.16);background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.012));transition:border-color .16s,transform .16s,box-shadow .16s;}#na-bot-v1 .nb-day.k-birth{border-color:rgba(244,180,196,.32);background:radial-gradient(120% 100% at 100% 0%,rgba(244,180,196,.12),rgba(244,180,196,0) 55%),linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.012));}#na-bot-v1 .nb-day.k-show{border-color:rgba(165,196,255,.24);background:radial-gradient(120% 100% at 100% 0%,rgba(165,196,255,.10),rgba(165,196,255,0) 55%),linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.012));}#na-bot-v1 .nb-day:hover{transform:translateY(-2px);border-color:rgba(232,198,117,.66);box-shadow:0 16px 30px -20px rgba(0,0,0,.9);}#na-bot-v1 .nb-day-top{display:flex;align-items:center;justify-content:space-between;}#na-bot-v1 .nb-day-kind{font-size:10.5px;font-weight:800;letter-spacing:.02em;padding:2px 7px;border-radius:999px;line-height:1.5;}#na-bot-v1 .k-birth .nb-day-kind{color:#F9CDD9;background:rgba(244,180,196,.14);border:1px solid rgba(244,180,196,.46);}#na-bot-v1 .k-show .nb-day-kind{color:#C2D4FF;background:rgba(165,196,255,.14);border:1px solid rgba(165,196,255,.44);}#na-bot-v1 .nb-day-dd{font-size:11px;font-weight:800;letter-spacing:.06em;color:var(--nb-gold-hi);font-variant-numeric:tabular-nums;}#na-bot-v1 .nb-day-name{margin-top:11px;font-size:15.5px;font-weight:800;color:#FFF9EA;letter-spacing:-.02em;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#na-bot-v1 .nb-day-sub{margin-top:3px;font-size:11.5px;color:rgba(233,228,214,.62);line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#na-bot-v1 .nb-day-date{margin-top:6px;font-size:12px;font-weight:800;color:var(--nb-gold-hi);font-variant-numeric:tabular-nums;letter-spacing:.01em;}#na-bot-v1 .nb-day-cta{margin-top:auto;padding-top:8px;display:flex;align-items:center;justify-content:space-between;font-size:11.5px;font-weight:600;color:rgba(233,228,214,.72);border-top:1px solid rgba(232,198,117,.14);}#na-bot-v1 .nb-day-cta i{font-style:normal;font-size:13px;color:rgba(232,198,117,.5);transition:transform .16s,color .16s;}#na-bot-v1 .nb-day:hover .nb-day-cta i{color:var(--nb-gold-hi);transform:translateX(2px);}#na-bot-v1 .nb-dots{display:flex;justify-content:center;align-items:center;gap:6px;padding-top:13px;}#na-bot-v1 .nb-dot{width:5px;height:5px;border-radius:50%;border:0;padding:0;cursor:pointer;background:rgba(232,198,117,.24);transition:all .16s ease;}#na-bot-v1 .nb-dot.is-on{width:16px;border-radius:3px;background:linear-gradient(90deg,#F7E3A8,#E8C675);box-shadow:0 0 8px rgba(232,198,117,.55);}#na-pillbar-v1{--pb-gold:#E8C675;--pb-gold-hi:#F7E3A8;position:relative;width:100%;margin:0 auto;padding:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:10px;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;-webkit-text-size-adjust:100%;text-align:center;}#na-pillbar-v1 .nb-pw{position:relative;display:inline-block;}#na-pillbar-v1 .nb-pill{appearance:none;-webkit-appearance:none;margin:0;cursor:pointer;display:inline-flex;align-items:center;gap:9px;height:42px;padding:0 18px 0 22px;border-radius:999px;border:1px solid rgba(232,198,117,.42);background:linear-gradient(180deg,rgba(232,198,117,.16) 0%,rgba(232,198,117,.04) 100%),linear-gradient(180deg,#101219 0%,#0b0d12 100%);color:var(--pb-gold-hi);font-family:inherit;font-size:14.5px;font-weight:700;letter-spacing:-.01em;line-height:1;box-shadow:inset 0 1px 0 rgba(246,229,183,.12),0 10px 22px -14px rgba(0,0,0,.9);transition:border-color .16s ease,box-shadow .16s ease,color .16s ease,background .16s ease;}#na-pillbar-v1 .nb-pill:hover,#na-pillbar-v1 .nb-pill[aria-expanded=\"true\"]{border-color:rgba(247,227,168,.92);color:#FFF7E2;background:linear-gradient(180deg,rgba(232,198,117,.30) 0%,rgba(232,198,117,.08) 100%),linear-gradient(180deg,#12151d 0%,#0b0d12 100%);box-shadow:inset 0 1px 0 rgba(246,229,183,.22),0 0 0 1px rgba(232,198,117,.20),0 0 22px rgba(232,198,117,.24);}#na-pillbar-v1 .nb-caret{display:inline-block;width:6px;height:6px;margin-top:-3px;border-right:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:rotate(45deg);opacity:.78;transition:transform .16s ease,margin-top .16s ease;}#na-pillbar-v1 .nb-pill[aria-expanded=\"true\"] .nb-caret{transform:rotate(-135deg);margin-top:3px;}#na-pillbar-v1 .nb-drop{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(5px);min-width:264px;padding:11px 11px 9px;border-radius:14px;z-index:30;text-align:left;border:1px solid rgba(232,198,117,.42);background:linear-gradient(180deg,#12151d 0%,#0a0c11 100%);box-shadow:0 26px 60px -20px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.10);opacity:0;visibility:hidden;transition:opacity .14s ease,transform .14s ease,visibility .14s ease;}#na-pillbar-v1 .nb-pw.is-open .nb-drop{opacity:1;visibility:visible;transform:translateX(-50%) translateY(0);}#na-pillbar-v1 .nb-drop-h{display:flex;align-items:baseline;justify-content:space-between;padding:2px 6px 8px;border-bottom:1px solid rgba(232,198,117,.15);}#na-pillbar-v1 .nb-drop-h b{font-size:11px;font-weight:800;letter-spacing:.16em;color:var(--pb-gold);}#na-pillbar-v1 .nb-drop-h em{font-style:normal;font-size:10.5px;color:rgba(233,228,214,.45);}#na-pillbar-v1 .nb-drop-grid{display:flex;flex-direction:column;padding:5px 0 2px;}#na-pillbar-v1 .nb-drop-grid a{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 7px;border-radius:8px;font-size:13px;font-weight:600;color:var(--nb-tx,#E9E4D6);white-space:nowrap;transition:background .14s ease,color .14s ease;}#na-pillbar-v1 .nb-drop-grid a:hover{background:rgba(232,198,117,.10);color:#FFF7E2;}#na-pillbar-v1 .nb-drop-grid a i{font-style:normal;font-size:12px;color:rgba(232,198,117,.5);}#na-pillbar-v1 .nb-drop-f{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 6px 1px;border-top:1px solid rgba(232,198,117,.15);}#na-pillbar-v1 .nb-drop-f a{font-size:11px;font-weight:600;color:rgba(233,228,214,.55);}#na-pillbar-v1 .nb-drop-f a:hover{color:var(--pb-gold-hi);}@media (max-width:640px){#na-bot-v1{border-radius:14px;}#na-bot-v1 .nb-head{padding:0 6px;gap:0;}#na-bot-v1 .nb-id{display:none;}#na-bot-v1 .nb-tabs{width:100%;gap:0;justify-content:space-between;}#na-bot-v1 .nb-tab{flex:1 1 0;padding:13px 0 12px;font-size:13px;text-align:center;}#na-bot-v1 .nb-tab em{display:none;}#na-bot-v1 .nb-pane{padding:2px 12px 14px;}#na-bot-v1 .nb-phead{padding:10px 1px 9px;}#na-bot-v1 .nb-ptitle{font-size:13px;gap:6px;}#na-bot-v1 .nb-ptitle b{font-size:17px;}#na-bot-v1 .nb-ptitle small{font-size:11px;}#na-bot-v1 .nb-news a{gap:9px;padding:8px 1px;}#na-bot-v1 .nb-no{flex:0 0 20px;font-size:11.5px;}#na-bot-v1 .nb-news .nb-t{font-size:13px;line-height:1.42;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}#na-bot-v1 .nb-go{font-size:13px;}#na-bot-v1 .nb-btn{height:27px;padding:0 10px;font-size:11px;}#na-bot-v1 .nb-link{font-size:11px;}#na-bot-v1 .nb-acts{gap:8px;}#na-bot-v1 .nb-fans{grid-template-columns:1fr;gap:8px;}#na-bot-v1 .nb-fan{padding:10px 12px 10px;}#na-bot-v1 .nb-fan-t{font-size:12.5px;}#na-bot-v1 .nb-days{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}#na-bot-v1 .nb-day{min-height:128px;padding:10px 11px 9px;border-radius:12px;}#na-bot-v1 .nb-day-name{font-size:14px;margin-top:9px;}#na-bot-v1 .nb-day-sub{font-size:10.5px;}#na-bot-v1 .nb-day-date{font-size:11px;}#na-bot-v1 .nb-day-cta{font-size:10.5px;}#na-bot-v1 .nb-pg{width:26px;height:26px;}#na-pillbar-v1{gap:5px;padding:0 2px;}#na-pillbar-v1 .nb-pill{height:36px;padding:0 9px 0 11px;font-size:12.5px;gap:5px;}#na-pillbar-v1 .nb-caret{width:5px;height:5px;margin-top:-2px;border-width:0 1.4px 1.4px 0;}#na-pillbar-v1 .nb-pill[aria-expanded=\"true\"] .nb-caret{margin-top:2px;}#na-pillbar-v1 .nb-drop{min-width:236px;}}#nav-header .nab{background:transparent !important;background-image:none !important;border:none !important;border-radius:0 !important;box-shadow:none !important;overflow:visible !important}#nav-header .nab .nab-base,#nav-header .nab .nab-edge{display:none !important}#nav-header .nab .nab-trophy::after{display:none !important}@media screen and (max-width:63.9375em){#nav-header .nab--H .nab-hwrap{justify-content:flex-start;gap:9px;padding:0 2px}}@media screen and (max-width:379px){#nav-header .nab--H .nab-hwrap{gap:8px;padding:0 2px}}body:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:16px !important}@media (max-width:640px){body:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:12px !important}}body.na-bot-on ins.adsbygoogle[data-ad-status^=\"unfill\"]{display:none !important}body.na-bot-on div.google-auto-placed:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}body.na-bot-on #rank-list > .list-item:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}body.na-bot-on #month-select > center:has(ins.adsbygoogle[data-ad-status^=\"unfill\"]){display:none !important}body.na49-on #month-select .awards-info > .info-item.counter[data-na49-src=\"1\"]{display:none !important}#na-v49-cd{flex:1 1 100%;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;max-width:860px;margin:0 auto;padding:11px 16px 12px;border-radius:16px;background:radial-gradient(120% 150% at 8% -10%,rgba(232,198,117,.13) 0%,rgba(232,198,117,0) 55%),linear-gradient(180deg,#151821 0%,#080a0f 100%);border:1px solid rgba(232,198,117,.34);box-shadow:0 20px 40px -26px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.14),inset 0 -1px 0 rgba(0,0,0,.6);font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;}#na-v49-cd *{box-sizing:border-box}#na-v49-cd .na49-cd-l{display:flex;align-items:center;gap:12px;min-width:0}#na-v49-cd .na49-lab{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:800;letter-spacing:.04em;color:#E8C675;white-space:nowrap}#na-v49-cd .na49-lab i{display:inline-block;width:5px;height:5px;border-radius:50%;background:#F7E3A8;box-shadow:0 0 8px rgba(247,227,168,.9),0 0 0 2.5px rgba(247,227,168,.13)}#na-v49-cd .na49-segs{display:flex;align-items:flex-start;gap:4px}#na-v49-cd .na49-seg{display:flex;flex-direction:column;align-items:center;gap:3px}#na-v49-cd .na49-num{display:flex;align-items:center;justify-content:center;width:46px;height:40px;padding:0 2px 1px;border-radius:9px;background:linear-gradient(180deg,#07090d 0%,#1b2030 48%,#090b10 100%);border:1px solid rgba(232,198,117,.38);box-shadow:inset 0 1px 0 rgba(255,240,200,.16),inset 0 -3px 6px rgba(0,0,0,.72),0 6px 12px -8px rgba(0,0,0,.9);font-family:'NAB Playfair',Georgia,'Noto Sans KR',serif;font-weight:700;font-size:26px;line-height:1;letter-spacing:.01em;color:#FFF1C9;font-variant-numeric:tabular-nums lining-nums;text-shadow:0 0 14px rgba(232,198,117,.45);transition:color .2s ease,border-color .2s ease,text-shadow .2s ease;}#na-v49-cd .na49-unit{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.06em;color:rgba(232,198,117,.72)}#na-v49-cd .na49-col{display:flex;align-items:center;height:40px;font-style:normal;font-size:15px;font-weight:700;color:rgba(232,198,117,.46);margin:0 1px}#na-v49-cd .na49-cd-r{display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex:0 0 auto}#na-v49-cd .na49-vlab{display:inline-flex;align-items:center;gap:5px;font-size:10px;font-weight:800;letter-spacing:.08em;color:#8FB8FF;white-space:nowrap}#na-v49-cd .na49-vdot{display:inline-block;width:6px;height:6px;border-radius:50%;background:#4da6ff;box-shadow:0 0 8px rgba(77,166,255,.9),0 0 0 2.5px rgba(77,166,255,.16);animation:na49_vblink 1.8s ease-in-out infinite}@keyframes na49_vblink{0%,100%{opacity:.55;box-shadow:0 0 4px rgba(77,166,255,.6),0 0 0 1.5px rgba(77,166,255,.1)}50%{opacity:1;box-shadow:0 0 10px rgba(77,166,255,.95),0 0 0 3px rgba(46,107,255,.2)}}#na-v49-cd .na49-vrow{display:inline-flex;align-items:baseline;gap:4px;white-space:nowrap}#na-v49-cd .na49-vnum{font-family:'NAB Playfair',Georgia,'Noto Sans KR',serif;font-weight:700;font-size:30px;line-height:1;letter-spacing:.005em;font-variant-numeric:tabular-nums lining-nums;background:linear-gradient(180deg,#FFFDF6 0%,#FCEFCF 18%,#F2D794 36%,#C99A4F 52%,#E8C680 64%,#FFF6D8 84%,#FFFDF2 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 1px rgba(0,0,0,.62)) drop-shadow(0 0 16px rgba(255,208,132,.2));}#na-v49-cd .na49-vunit{font-style:normal;font-size:12px;font-weight:700;color:rgba(244,241,234,.62)}#na-v49-cd.is-urgent{border-color:rgba(255,142,66,.6);animation:na49_urg 1.7s ease-in-out infinite}#na-v49-cd.is-urgent .na49-num{color:#FFD9B4;border-color:rgba(255,142,66,.62);text-shadow:0 0 14px rgba(255,120,50,.62)}@keyframes na49_urg{0%,100%{box-shadow:0 20px 40px -26px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.14),0 0 0 1px rgba(255,120,50,.12)}50%{box-shadow:0 20px 40px -26px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.14),0 0 0 1px rgba(255,120,50,.55),0 0 26px rgba(255,110,40,.32)}}@media (max-width:640px){#na-v49-cd{padding:9px 11px 10px;gap:8px;border-radius:13px}#na-v49-cd .na49-cd-l{gap:7px}#na-v49-cd .na49-lab{font-size:9px;gap:4px}#na-v49-cd .na49-lab i{width:4px;height:4px}#na-v49-cd .na49-segs{gap:3px}#na-v49-cd .na49-num{width:34px;height:33px;border-radius:7px;font-size:20px}#na-v49-cd .na49-unit{font-size:8.5px}#na-v49-cd .na49-col{height:33px;font-size:12px;margin:0}#na-v49-cd .na49-vlab{font-size:9px}#na-v49-cd .na49-vdot{width:5px;height:5px}#na-v49-cd .na49-vnum{font-size:24px}#na-v49-cd .na49-vunit{font-size:10.5px}}@media (max-width:359px){#na-v49-cd .na49-lab{display:none}#na-v49-cd .na49-num{width:30px;height:30px;font-size:18px}#na-v49-cd .na49-col{height:30px}}@media (prefers-reduced-motion:reduce){#na-v49-cd,#na-v49-cd .na49-vdot{animation:none !important}}@media (hover:none){#survey-board .na-nq-row:not(.is-hold):hover .na-nq-track,#survey-board .na-nq-row:not(.is-hold):focus-within .na-nq-track{animation-play-state:running !important}}#p5-root{--p5-acc:#E8C675;--p5-acc-hi:#FFF4D2;--p5-acc-lo:#B08A43;--p5-rgb:232,198,117;--p5-ink:#F4F1EA;--p5-dim:rgba(244,241,234,.55);--p5-line:rgba(232,198,117,.22);display:block;width:100%;max-width:100%;margin:0;padding:0;font-family:\"Apple SD Gothic Neo\",\"Noto Sans KR\",\"Malgun Gothic\",sans-serif;font-size:16px;line-height:1.4;font-weight:400;color:var(--p5-ink);letter-spacing:-.02em;text-align:left;-webkit-text-size-adjust:100%;}#p5-root *,#p5-root *::before,#p5-root *::after{box-sizing:border-box;}#p5-root a,#p5-root a:link,#p5-root a:visited{color:inherit;text-decoration:none;}#p5-root button{font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;margin:0;}#p5-root h3,#p5-root p{margin:0;padding:0;}#p5-root img{max-width:none;border:0;display:block;}#p5-root .p5-grid[hidden]{display:none !important;}#p5-root .p5-p1{--p5-acc:#E8C675;--p5-acc-hi:#FFF4D2;--p5-acc-lo:#B08A43;--p5-rgb:232,198,117;}#p5-root .p5-p2{--p5-acc:#D3DCEB;--p5-acc-hi:#FFFFFF;--p5-acc-lo:#8E9BAE;--p5-rgb:210,222,238;}#p5-root .p5-p3{--p5-acc:#E3A281;--p5-acc-hi:#FFE1CE;--p5-acc-lo:#9A6048;--p5-rgb:222,160,127;}@keyframes p5spin{to{transform:rotate(360deg);}}@keyframes p5sheen{0%,56%{left:-72%;opacity:0;}64%{opacity:1;}86%,100%{left:132%;opacity:0;}}@keyframes p5pulse{0%,100%{opacity:.45;}50%{opacity:1;}}@keyframes p5bob{0%,100%{transform:translateY(0);}50%{transform:translateY(3px);}}@keyframes p5sweep{0%,52%{left:-42%;}100%{left:122%;}}@keyframes p5hot{0%,100%{box-shadow:0 0 12px rgba(255,120,40,.16);}50%{box-shadow:0 0 24px rgba(255,120,40,.46);}}@keyframes p5halo{0%,100%{opacity:.78;}50%{opacity:1;}}@keyframes p5barsheen{0%{background-position:190% 0;}55%,100%{background-position:-90% 0;}}#p5-root .p5-stage{position:relative;padding:0 0 2px;}#p5-root .p5-head{display:flex;align-items:center;gap:10px;padding:0 2px 13px;}#p5-root .p5-kicker{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;border:1px solid rgba(232,198,117,.42);background:rgba(232,198,117,.08);font-size:10px;font-weight:800;letter-spacing:.2em;color:#F5DFA8;white-space:nowrap;}#p5-root .p5-kicker i{width:6px;height:6px;border-radius:50%;background:#F7E3A8;box-shadow:0 0 0 3px rgba(247,227,168,.18),0 0 10px rgba(247,227,168,.9);animation:p5pulse 2s ease-in-out infinite;}#p5-root .p5-ht{font-size:15px;font-weight:700;color:#EDE7DA;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#p5-root .p5-ht b{font-weight:800;color:#F4DFA6;}#p5-root .p5-hr{margin-left:auto;font-size:11.5px;color:var(--p5-dim);white-space:nowrap;}#p5-root .p5-podium{display:flex;align-items:flex-end;gap:14px;}#p5-root .p5-pod{position:relative;flex:1 1 0;min-width:0;text-align:center;border-radius:22px;padding:36px 15px 16px;background:radial-gradient(120% 62% at 50% -12%,rgba(var(--p5-rgb),.22),rgba(var(--p5-rgb),0) 64%),linear-gradient(180deg,rgba(22,25,33,.94) 0%,rgba(8,10,14,.97) 100%);border:1px solid rgba(var(--p5-rgb),.40);box-shadow:0 34px 60px -32px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07),inset 0 0 44px -26px rgba(var(--p5-rgb),.40);}#p5-root .p5-pod.p5-p1{flex:1.30 1 0;padding:42px 20px 20px;border-color:rgba(232,198,117,.62);background:radial-gradient(120% 62% at 50% -12%,rgba(232,198,117,.30),rgba(232,198,117,0) 64%),linear-gradient(180deg,rgba(24,27,35,.96) 0%,rgba(8,10,14,.98) 100%);box-shadow:0 44px 74px -30px rgba(0,0,0,.95),0 0 70px -30px rgba(232,198,117,.5),inset 0 1px 0 rgba(255,255,255,.1),inset 0 0 60px -30px rgba(232,198,117,.5);}#p5-root .p5-plaque{position:absolute;top:-15px;left:50%;transform:translateX(-50%);display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 16px;border-radius:999px;white-space:nowrap;font-size:12.5px;font-weight:800;letter-spacing:.1em;color:#F8E7BC;background:linear-gradient(180deg,#232733,#090b10);border:1px solid rgba(var(--p5-rgb),.75);box-shadow:0 10px 22px -10px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.1),0 0 18px -6px rgba(var(--p5-rgb),.7);text-shadow:0 0 14px rgba(var(--p5-rgb),.6);color:var(--p5-acc-hi);}#p5-root .p5-plaque i{font-style:normal;font-size:8px;opacity:.75;transform:translateY(-1px);}#p5-root .p5-photo{position:relative;width:204px;height:204px;margin:16px auto 13px;}#p5-root .p5-p2 .p5-photo,#p5-root .p5-p3 .p5-photo{width:146px;height:146px;margin:12px auto 11px;}#p5-root .p5-halo{position:absolute;inset:-44px;border-radius:50%;pointer-events:none;background:radial-gradient(closest-side,rgba(var(--p5-rgb),.26),rgba(var(--p5-rgb),.09) 50%,rgba(var(--p5-rgb),0) 74%);animation:p5halo 4.6s ease-in-out infinite;}#p5-root .p5-face{position:absolute;inset:13px;border-radius:50%;overflow:hidden;background:#0b0d12;box-shadow:0 0 0 1.5px rgba(var(--p5-rgb),.92),0 0 0 6px rgba(var(--p5-rgb),.10),0 22px 40px -16px rgba(0,0,0,.95),0 0 36px -8px rgba(var(--p5-rgb),.55);}#p5-root .p5-p2 .p5-face,#p5-root .p5-p3 .p5-face{inset:11px;}#p5-root .p5-face img{width:100%;height:100%;object-fit:cover;object-position:50% 16%;filter:saturate(1.05) contrast(1.03);}#p5-root .p5-face::after{content:\"\";position:absolute;top:-30%;bottom:-30%;left:-72%;width:44%;pointer-events:none;background:linear-gradient(100deg,rgba(255,255,255,0),rgba(255,255,255,.36) 50%,rgba(255,255,255,0));transform:skewX(-18deg);animation:p5sheen 5.8s ease-in-out infinite;}#p5-root .p5-orb{position:absolute;border-radius:50%;pointer-events:none;}#p5-root .p5-o1{inset:-1px;-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3.6px),#000 calc(100% - 3.1px));mask:radial-gradient(farthest-side,transparent calc(100% - 3.6px),#000 calc(100% - 3.1px));}#p5-root .p5-p1 .p5-o1{background:conic-gradient(from 0deg,rgba(232,198,117,0) 0deg,rgba(232,198,117,0) 186deg,rgba(232,198,117,.30) 244deg,rgba(232,198,117,.82) 302deg,#FFF9E8 331deg,rgba(232,198,117,0) 339deg,rgba(232,198,117,0) 360deg);animation:p5spin 7s linear infinite;filter:drop-shadow(0 0 5px rgba(232,198,117,.85));}#p5-root .p5-p2 .p5-o1{background:conic-gradient(from 210deg,#8C99AC 0deg,#F8FBFF 42deg,#B5C1D2 84deg,#EDF2F9 140deg,#8C99AC 190deg,#DCE5F0 252deg,#99A7BA 310deg,#8C99AC 360deg);}#p5-root .p5-p3 .p5-o1{background:conic-gradient(from 210deg,#9A6048 0deg,#FFD9C4 42deg,#C48668 84deg,#F7CDB8 140deg,#9A6048 190deg,#E9AF93 252deg,#A96B51 310deg,#9A6048 360deg);}#p5-root .p5-o2{inset:-13px;opacity:.7;background:repeating-conic-gradient(rgba(var(--p5-rgb),.6) 0deg 1.3deg,rgba(var(--p5-rgb),0) 1.3deg 7.5deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2.2px),#000 calc(100% - 1.7px));mask:radial-gradient(farthest-side,transparent calc(100% - 2.2px),#000 calc(100% - 1.7px));}#p5-root .p5-p1 .p5-o2{animation:p5spin 60s linear infinite;}#p5-root .p5-o3{inset:-13px;}#p5-root .p5-p1 .p5-o3{animation:p5spin 11s linear infinite reverse;}#p5-root .p5-o3 i{position:absolute;border-radius:50%;background:#FFF9E8;box-shadow:0 0 8px 2px rgba(var(--p5-rgb),.95),0 0 20px 6px rgba(var(--p5-rgb),.35);}#p5-root .p5-o3 i:nth-child(1){top:-3px;left:50%;width:6px;height:6px;margin-left:-3px;}#p5-root .p5-o3 i:nth-child(2){right:8%;bottom:15%;width:4px;height:4px;}#p5-root .p5-o3 i:nth-child(3){left:1%;top:35%;width:3px;height:3px;opacity:.8;}#p5-root .p5-name{margin:12px 0 0;padding:0;font-size:33px;font-weight:900;line-height:1.06;letter-spacing:-.045em;background:linear-gradient(180deg,#FFFFFF 6%,var(--p5-acc-hi) 48%,var(--p5-acc) 88%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:var(--p5-acc-hi);}#p5-root .p5-p2 .p5-name,#p5-root .p5-p3 .p5-name{font-size:23px;margin-top:10px;}#p5-root .p5-en{margin:6px 0 0;font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:rgba(var(--p5-rgb),.62);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#p5-root .p5-votes{display:flex;align-items:baseline;justify-content:center;gap:5px;margin-top:11px;line-height:1;}#p5-root .p5-hrt{font-style:normal;font-size:17px;color:var(--p5-acc);transform:translateY(-3px);filter:drop-shadow(0 0 8px rgba(var(--p5-rgb),.55));}#p5-root .p5-vnum{font-family:\"NAB Playfair\",Georgia,\"Noto Sans KR\",serif;font-weight:700;font-size:44px;letter-spacing:.005em;line-height:1;font-variant-numeric:tabular-nums lining-nums;background:linear-gradient(180deg,#FFFFFF 0%,var(--p5-acc-hi) 44%,var(--p5-acc) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:var(--p5-acc-hi);}#p5-root .p5-p2 .p5-vnum,#p5-root .p5-p3 .p5-vnum{font-size:30px;}#p5-root .p5-p2 .p5-hrt,#p5-root .p5-p3 .p5-hrt{font-size:14px;}#p5-root .p5-vunit{font-size:14px;font-weight:700;color:rgba(244,241,234,.72);margin-left:2px;}#p5-root .p5-p2 .p5-vunit,#p5-root .p5-p3 .p5-vunit{font-size:12px;}#p5-root .p5-sub{display:flex;justify-content:center;align-items:center;gap:6px;margin-top:8px;font-size:12px;color:var(--p5-dim);font-weight:500;white-space:nowrap;}#p5-root .p5-sub b{color:rgba(244,241,234,.84);font-weight:600;}#p5-root .p5-pct{display:inline-block;padding:2px 8px 1px;border-radius:999px;border:1px solid rgba(var(--p5-rgb),.36);color:var(--p5-acc-hi);font-weight:700;font-size:11.5px;font-variant-numeric:tabular-nums;}#p5-root .p5-p2 .p5-sub,#p5-root .p5-p3 .p5-sub{font-size:11px;}#p5-root .p5-gap{display:inline-flex;align-items:center;gap:4px;margin-top:11px;padding:4px 12px 3px;border-radius:999px;font-size:11.5px;font-weight:600;color:rgba(244,241,234,.82);border:1px solid rgba(var(--p5-rgb),.30);background:rgba(var(--p5-rgb),.07);white-space:nowrap;letter-spacing:-.01em;}#p5-root .p5-gap b{color:var(--p5-acc-hi);font-weight:800;font-variant-numeric:tabular-nums;}#p5-root .p5-gap.p5-hot{border-color:rgba(255,148,72,.68);background:rgba(255,120,40,.12);animation:p5hot 1.8s ease-in-out infinite;}#p5-root .p5-gap.p5-hot b{color:#FFD9A8;}#p5-root .p5-hot-tag{font-style:normal;font-weight:800;font-size:10px;letter-spacing:0;padding:2px 6px 1px;border-radius:999px;margin-left:2px;background:linear-gradient(180deg,#FFB25C,#FF7A2F);color:#1b0d02;}#p5-root .p5-bar{height:3px;width:100%;border-radius:2px;margin:13px auto 0;background:rgba(var(--p5-rgb),.14);overflow:hidden;}#p5-root .p5-bar i{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,var(--p5-acc-lo),var(--p5-acc) 55%,var(--p5-acc-hi));box-shadow:0 0 10px rgba(var(--p5-rgb),.6);}#p5-root .p5-p2 .p5-bar,#p5-root .p5-p3 .p5-bar{margin-top:11px;}#p5-root .p5-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-top:12px;}#p5-root .p5-chip{display:inline-flex;align-items:center;gap:4px;padding:4px 8px 3px;border-radius:7px;white-space:nowrap;border:1px solid rgba(232,198,117,.24);background:rgba(255,255,255,.025);font-size:11px;font-weight:600;color:rgba(244,241,234,.86);letter-spacing:-.02em;line-height:1.25;}#p5-root .p5-chip::before{content:\"\";width:5px;height:5px;border-radius:50%;background:currentColor;opacity:.9;flex:0 0 auto;}#p5-root .p5-chip.p5-c-article{color:#EAD9AB;}#p5-root .p5-chip.p5-c-stage{color:#B4C6EE;}#p5-root .p5-chip.p5-c-bday{color:#F0B4C4;}#p5-root .p5-chip.p5-c-letter{color:#A6E3C4;}#p5-root .p5-chip.p5-off{opacity:.35;}#p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{flex-wrap:nowrap;}#p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{font-size:10.5px;padding:4px 6px 3px;}#p5-root .p5-p2 .p5-chip::before,#p5-root .p5-p3 .p5-chip::before{display:none;}#p5-root .p5-chip:hover{border-color:rgba(232,198,117,.6);background:rgba(232,198,117,.08);}#p5-root .p5-cta{margin-top:12px;width:100%;height:46px;border-radius:13px;border:1px solid rgba(255,242,205,.72);background:linear-gradient(180deg,#FBEEC5 0%,#E8C675 42%,#BD9447 100%);color:#1B1305;display:flex;align-items:center;justify-content:center;gap:8px;font-size:15.5px;font-weight:900;letter-spacing:.01em;line-height:1;box-shadow:0 14px 30px -14px rgba(232,198,117,.72),inset 0 1px 0 rgba(255,255,255,.66),inset 0 -2px 0 rgba(0,0,0,.14);}#p5-root .p5-cta b{font-weight:900;}#p5-root .p5-cta em{font-style:normal;font-size:9.5px;letter-spacing:.18em;opacity:.6;font-weight:800;}#p5-root .p5-p2 .p5-cta,#p5-root .p5-p3 .p5-cta{height:40px;font-size:14px;border-radius:11px;margin-top:11px;}#p5-root .p5-cardssec{margin-top:30px;}#p5-root .p5-subhead{display:flex;align-items:center;gap:9px;padding:0 2px 11px;border-bottom:1px solid rgba(232,198,117,.16);margin-bottom:13px;}#p5-root .p5-subk{font-size:10.5px;font-weight:800;letter-spacing:.14em;color:#F0D79B;}#p5-root .p5-subt{font-size:15px;font-weight:800;color:#F1ECE0;}#p5-root .p5-subr{margin-left:auto;font-size:11px;color:rgba(244,241,234,.42);white-space:nowrap;}#p5-root .p5-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;}#p5-root .p5-grid + .p5-grid{margin-top:12px;}#p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1){grid-column:2;}#p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:2;}#p5-root .p5-card{position:relative;border-radius:16px;padding:13px 13px 12px;min-width:0;background:linear-gradient(180deg,rgba(20,23,31,.92),rgba(8,10,14,.96));border:1px solid rgba(232,198,117,.18);box-shadow:0 18px 34px -24px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);}#p5-root .p5-card:hover{border-color:rgba(232,198,117,.42);}#p5-root .p5-ctop{display:flex;align-items:center;gap:9px;min-width:0;}#p5-root .p5-crk{flex:0 0 22px;text-align:center;font-family:\"NAB Playfair\",Georgia,serif;font-weight:700;font-size:23px;line-height:1;background:linear-gradient(180deg,#FFF3D0,#E8C675 60%,#B58E46);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:#E8C675;}#p5-root .p5-cph{flex:0 0 46px;width:46px;height:46px;border-radius:50%;overflow:hidden;background:#0b0d12;box-shadow:0 0 0 1.5px rgba(232,198,117,.52),0 0 16px -4px rgba(232,198,117,.4);}#p5-root .p5-cph img{width:100%;height:100%;object-fit:cover;object-position:50% 16%;}#p5-root .p5-cnm{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;line-height:1.1;}#p5-root .p5-cnm b{font-size:16.5px;font-weight:800;color:#fff;letter-spacing:-.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#p5-root .p5-cnm i{font-style:normal;font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:rgba(244,241,234,.4);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#p5-root .p5-cpct{flex:0 0 auto;font-size:12px;font-weight:700;color:#F2DCA4;font-variant-numeric:tabular-nums;}#p5-root .p5-cmid{display:flex;align-items:baseline;gap:6px;margin-top:9px;}#p5-root .p5-rchip{display:inline-flex;align-items:center;justify-content:center;align-self:center;flex:0 1 auto;min-width:0;max-width:100%;height:21px;padding:0 7px 1px;margin-left:auto;border-radius:999px;border:1px solid rgba(232,198,117,.42);background:linear-gradient(180deg,rgba(232,198,117,.18) 0%,rgba(232,198,117,.05) 100%);color:#F7E4B0;font-size:10px;font-weight:700;letter-spacing:-.02em;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;overflow:visible;box-shadow:0 8px 16px -12px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,244,214,.16);}#p5-root .p5-rchip.p5-hot{color:#FFE6C0;border-color:rgba(255,152,72,.72);background:linear-gradient(180deg,rgba(255,146,62,.30) 0%,rgba(232,198,117,.13) 100%);animation:p5hot 1.9s ease-in-out infinite;}#p5-root .p5-cv{display:inline-flex;align-items:baseline;gap:3px;flex:0 0 auto;}#p5-root .p5-cv i{font-style:normal;font-size:11px;color:#E8C675;}#p5-root .p5-cv b{font-family:\"NAB Playfair\",Georgia,serif;font-weight:700;font-size:21px;line-height:1;color:#FFF3D6;font-variant-numeric:tabular-nums lining-nums;}#p5-root .p5-cv em{font-style:normal;font-size:11px;color:rgba(244,241,234,.55);}#p5-root .p5-cj{margin-left:auto;font-size:11px;color:rgba(244,241,234,.45);font-variant-numeric:tabular-nums;white-space:nowrap;flex:0 0 auto;}#p5-root .p5-cbar{position:relative;height:6px;margin-top:9px;border-radius:999px;overflow:hidden;background:rgba(232,198,117,.09);box-shadow:inset 0 0 0 1px rgba(232,198,117,.13),inset 0 1px 2px rgba(0,0,0,.6);}#p5-root .p5-cbar i{position:relative;display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#8B6B31 0%,#C6A158 32%,#E8C675 64%,#FFF2CE 100%);box-shadow:0 0 10px rgba(232,198,117,.55);}#p5-root .p5-cbar i::after{content:\"\";position:absolute;inset:0;border-radius:999px;pointer-events:none;background:linear-gradient(100deg,rgba(255,255,255,0) 32%,rgba(255,255,255,.5) 50%,rgba(255,255,255,0) 68%);background-size:260% 100%;background-repeat:no-repeat;animation:p5barsheen 5.4s ease-in-out infinite;}#p5-root .p5-cbar.p5-hot i{box-shadow:0 0 12px rgba(255,156,80,.8);}#p5-root .p5-crow{display:flex;align-items:center;gap:6px;margin-top:10px;}#p5-root .p5-cchips{display:flex;gap:4px;flex-wrap:nowrap;min-width:0;}#p5-root .p5-card .p5-chip{padding:4px 6px 3px;font-size:10.5px;}#p5-root .p5-card .p5-chip::before{display:none;}#p5-root .p5-vote{flex:0 0 auto;margin-left:auto;height:28px;padding:0 11px;border-radius:8px;border:1px solid rgba(255,242,205,.7);background:linear-gradient(180deg,#FBEEC5 0%,#E8C675 42%,#BD9447 100%);color:#1B1305;font-size:12px;font-weight:800;letter-spacing:-.01em;line-height:1;box-shadow:0 8px 16px -8px rgba(232,198,117,.65),inset 0 1px 0 rgba(255,255,255,.6);}#p5-root .p5-more{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:9px;width:100%;height:58px;margin-top:14px;border-radius:16px;border:1px solid rgba(232,198,117,.44);color:#F2DCA4;background:linear-gradient(180deg,rgba(26,29,38,.96),rgba(9,11,16,.98));box-shadow:0 22px 42px -26px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.06);font-size:15px;font-weight:700;letter-spacing:-.01em;}#p5-root .p5-more::before{content:\"\";position:absolute;top:0;bottom:0;left:-42%;width:30%;pointer-events:none;background:linear-gradient(100deg,rgba(232,198,117,0),rgba(232,198,117,.16) 50%,rgba(232,198,117,0));transform:skewX(-20deg);animation:p5sweep 4.4s ease-in-out infinite;}#p5-root .p5-more:hover{border-color:rgba(232,198,117,.78);background:linear-gradient(180deg,rgba(34,37,47,.96),rgba(12,14,20,.98));}#p5-root .p5-mt{color:#FFF1C9;font-weight:800;}#p5-root .p5-mn{font-size:11px;font-weight:600;color:rgba(244,241,234,.42);letter-spacing:-.01em;}#p5-root .p5-mchev{display:inline-block;font-size:11px;color:#E8C675;animation:p5bob 1.8s ease-in-out infinite;}@media screen and (max-width:768px){#p5-root .p5-head{gap:7px;padding-bottom:11px;}#p5-root .p5-kicker{height:23px;padding:0 9px;font-size:9px;letter-spacing:.16em;}#p5-root .p5-ht{font-size:12.5px;}#p5-root .p5-hr{display:none;}#p5-root .p5-podium{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-areas:\"one one\" \"two three\";gap:14px 10px;align-items:stretch;}#p5-root .p5-pod{flex:none;padding:32px 12px 14px;border-radius:19px;}#p5-root .p5-p1{grid-area:one;padding:40px 16px 17px;}#p5-root .p5-p2{grid-area:two;}#p5-root .p5-p3{grid-area:three;}#p5-root .p5-photo{width:158px;height:158px;margin:12px auto 10px;}#p5-root .p5-p2 .p5-photo,#p5-root .p5-p3 .p5-photo{width:104px;height:104px;margin:8px auto 8px;}#p5-root .p5-face{inset:11px;}#p5-root .p5-p2 .p5-face,#p5-root .p5-p3 .p5-face{inset:9px;}#p5-root .p5-halo{inset:-30px;}#p5-root .p5-name{font-size:25px;margin-top:9px;}#p5-root .p5-p2 .p5-name,#p5-root .p5-p3 .p5-name{font-size:17px;margin-top:8px;}#p5-root .p5-en{font-size:8.5px;letter-spacing:.16em;margin-top:4px;}#p5-root .p5-votes{margin-top:8px;}#p5-root .p5-vnum{font-size:32px;}#p5-root .p5-p2 .p5-vnum,#p5-root .p5-p3 .p5-vnum{font-size:21px;}#p5-root .p5-vunit{font-size:12px;}#p5-root .p5-p2 .p5-vunit,#p5-root .p5-p3 .p5-vunit{font-size:10.5px;}#p5-root .p5-sub{margin-top:6px;font-size:11px;gap:5px;}#p5-root .p5-p2 .p5-sub,#p5-root .p5-p3 .p5-sub{font-size:10px;gap:4px;}#p5-root .p5-pct{font-size:10.5px;padding:2px 6px 1px;}#p5-root .p5-gap{margin-top:8px;font-size:10.5px;padding:4px 10px 3px;}#p5-root .p5-p2 .p5-gap,#p5-root .p5-p3 .p5-gap{font-size:9.5px;padding:3px 8px 2px;white-space:normal;line-height:1.3;}#p5-root .p5-hot-tag{font-size:9px;padding:2px 5px 1px;}#p5-root .p5-bar{margin-top:10px;}#p5-root .p5-chips{gap:4px;margin-top:10px;}#p5-root .p5-chip{font-size:10px;padding:3px 6px 2px;gap:3px;}#p5-root .p5-chip::before{width:4px;height:4px;}#p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{gap:4px;}#p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{font-size:9.5px;padding:3px 5px 2px;}#p5-root .p5-p2 .p5-chip::before,#p5-root .p5-p3 .p5-chip::before{display:none;}#p5-root .p5-cta{height:42px;font-size:14px;margin-top:10px;}#p5-root .p5-p2 .p5-cta,#p5-root .p5-p3 .p5-cta{height:36px;font-size:12.5px;margin-top:9px;border-radius:10px;}#p5-root .p5-p2 .p5-cta em,#p5-root .p5-p3 .p5-cta em{display:none;}#p5-root .p5-plaque{height:26px;font-size:11px;padding:0 13px;top:-13px;}#p5-root .p5-cardssec{margin-top:24px;}#p5-root .p5-subhead{padding-bottom:9px;margin-bottom:10px;gap:7px;}#p5-root .p5-subk{font-size:9.5px;}#p5-root .p5-subt{font-size:13.5px;}#p5-root .p5-subr{display:none;}#p5-root .p5-grid{grid-template-columns:minmax(0,1fr);gap:9px;}#p5-root .p5-grid + .p5-grid{margin-top:9px;}#p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1){grid-column:auto;}#p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:auto;}#p5-root .p5-card{padding:11px 11px 10px;}#p5-root .p5-ctop{gap:8px;}#p5-root .p5-crk{flex-basis:19px;font-size:20px;}#p5-root .p5-cph{flex-basis:42px;width:42px;height:42px;}#p5-root .p5-cnm b{font-size:15.5px;}#p5-root .p5-cnm i{font-size:8.5px;}#p5-root .p5-cmid{margin-top:8px;}#p5-root .p5-rchip{height:23px;padding:0 10px 1px;font-size:11.5px;letter-spacing:-.03em;}#p5-root .p5-cbar{height:7px;margin-top:9px;}#p5-root .p5-cv b{font-size:20px;}#p5-root .p5-card .p5-chip{font-size:10.5px;padding:5px 7px 4px;}#p5-root .p5-card .p5-chip::before{display:inline-block;width:4px;height:4px;}#p5-root .p5-vote{height:30px;padding:0 13px;font-size:12.5px;}#p5-root .p5-more{height:52px;font-size:14px;margin-top:11px;border-radius:14px;}#p5-root .p5-mn{font-size:10px;}}body.na50-on #awards-container .awards-info .info-item.sns-share{height:auto !important;min-height:0 !important;padding:0 !important;margin:0 !important;align-items:center;justify-content:flex-end !important;flex:1 1 100% !important;line-height:1;}@media (max-width:768px){body.na50-on #awards-container .awards-info .info-item.sns-share{justify-content:center !important;margin-top:12px !important;}}#na50-share{position:relative;display:inline-flex;align-items:center;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;}#na50-share .na50-shbtn{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 13px 0 11px;border-radius:999px;border:1px solid rgba(212,175,55,.45) !important;background:rgba(10,12,17,.72);color:#F4DFA6;font-family:inherit;font-size:12px;font-weight:800;letter-spacing:-.01em;line-height:1;cursor:pointer;margin:0;box-shadow:0 10px 20px -14px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,244,214,.08);transition:border-color .18s ease,background-color .18s ease,color .18s ease,box-shadow .18s ease;}#na50-share .na50-shbtn:hover,#na50-share.is-open .na50-shbtn{border-color:rgba(232,198,117,.82) !important;color:#FFF1C9;background:rgba(22,25,33,.92);box-shadow:0 10px 22px -12px rgba(0,0,0,.95),0 0 18px -8px rgba(232,198,117,.7),inset 0 1px 0 rgba(255,244,214,.14);}#na50-share .na50-shic{font-style:normal;font-size:13px;line-height:1;color:#E8C675;}#na50-share .na50-shchev{font-style:normal;display:inline-block;font-size:9px;line-height:1;color:#E8C675;transition:transform .2s ease;}#na50-share.is-open .na50-shchev{transform:rotate(180deg);}#na50-share .na50-shpop{position:absolute;top:calc(100% + 9px);right:0;z-index:70;display:none;align-items:center;gap:8px;padding:9px 11px;border-radius:16px;width:max-content;max-width:calc(100vw - 16px);}#na50-share .na50-shpop::before{content:\"\";position:absolute;top:-6px;right:22px;width:10px;height:10px;transform:rotate(45deg);background:#181b23;border-left:1px solid rgba(212,175,55,.45);border-top:1px solid rgba(212,175,55,.45);}#na50-share .na50-shpop{border:1px solid rgba(212,175,55,.45);background:linear-gradient(180deg,rgba(24,27,35,.98) 0%,rgba(8,10,14,.99) 100%);box-shadow:0 26px 46px -20px rgba(0,0,0,.98),0 0 22px -12px rgba(232,198,117,.5),inset 0 1px 0 rgba(246,229,183,.12);}#na50-share.is-open .na50-shpop{display:flex;animation:na50_pop .18s ease-out both;}@keyframes na50_pop{0%{opacity:0;transform:translateY(-5px) scale(.96);}100%{opacity:1;transform:none;}}@media (max-width:768px){#na50-share .na50-shpop{left:50%;right:auto;transform:translateX(-50%);}#na50-share.is-open .na50-shpop{animation:na50_popm .18s ease-out both;}#na50-share .na50-shpop::before{right:auto;left:50%;margin-left:-5px;}}@keyframes na50_popm{0%{opacity:0;transform:translate(-50%,-5px) scale(.96);}100%{opacity:1;transform:translate(-50%,0) scale(1);}}#na50-share .na50-shpop .sns.sns-btns{display:inline-flex !important;align-items:center !important;justify-content:center !important;flex:0 0 38px !important;width:38px !important;height:38px !important;margin:0 !important;padding:0 !important;border:0 !important;border-radius:50% !important;font-size:19px !important;line-height:1;color:#fff;cursor:pointer;box-shadow:0 6px 14px -8px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.22);}#na50-share .na50-shpop .sns.sns-btns i{display:block;line-height:1;}#na50-share .na50-shpop .sns.sns-btns.facebook{background:linear-gradient(180deg,#4A6CB5,#3B5998) !important;}#na50-share .na50-shpop .sns.sns-btns.twitter{background:linear-gradient(180deg,#57b8e4,#4AA8D8) !important;color:#fff !important;}#na50-share .na50-shpop .sns.sns-btns.kakao{background:linear-gradient(180deg,#FFE822,#F7E600) !important;color:#1A1400 !important;}#na50-share .na50-shpop .sns.sns-btns.band{background:linear-gradient(180deg,#28d881,#19CE60) !important;}#na50-share .na50-shpop .sns.sns-btns.line{background:linear-gradient(180deg,#08d75f,#06C755) !important;}#na50-share .na50-shpop .sns.sns-btns:hover{filter:brightness(1.12);}body.na50-on .tooltip{display:none !important;}#na50-fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998;overflow:hidden;}#na50-fx .na50-p{position:fixed;display:block;border-radius:50%;opacity:0;pointer-events:none;box-shadow:0 0 6px rgba(255,224,150,.55);animation-name:na50_burst;animation-timing-function:cubic-bezier(.17,.67,.36,1);animation-fill-mode:forwards;}#na50-fx .na50-pb{border-radius:1.5px;}@keyframes na50_burst{0%{opacity:0;transform:translate(-50%,-50%) translate(0,0) scale(.4) rotate(0deg);}14%{opacity:1;}55%{opacity:1;transform:translate(-50%,-50%) translate(calc(var(--tx)*.8),calc(var(--ty)*.8)) scale(1.05) rotate(calc(var(--rot)*.55));}100%{opacity:0;transform:translate(-50%,-50%) translate(var(--tx),calc(var(--ty) + 30px)) scale(.25) rotate(var(--rot));}}#na50-fx .na50-flash{position:fixed;display:block;width:18px;height:18px;margin:-9px 0 0 -9px;border-radius:50%;pointer-events:none;border:2px solid rgba(247,227,168,.85);box-shadow:0 0 18px rgba(232,198,117,.85),inset 0 0 12px rgba(255,220,140,.5);animation:na50_flash .5s ease-out forwards;}@keyframes na50_flash{0%{opacity:.95;transform:scale(.35);}100%{opacity:0;transform:scale(4.2);}}#na50-toast{position:fixed;left:50%;bottom:calc(22px + env(safe-area-inset-bottom,0px));transform:translate(-50%,16px);z-index:9999;max-width:min(92vw,560px);padding:11px 18px 10px;border-radius:999px;background:linear-gradient(180deg,rgba(24,27,35,.97) 0%,rgba(8,10,14,.98) 100%);border:1px solid rgba(212,175,55,.58);color:#FFF1C9;text-align:center;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:13.5px;font-weight:800;letter-spacing:-.02em;line-height:1.35;box-shadow:0 24px 40px -18px rgba(0,0,0,.98),0 0 28px -10px rgba(232,198,117,.55),inset 0 1px 0 rgba(255,244,214,.12);opacity:0;pointer-events:none;transition:opacity .22s ease,transform .22s ease;white-space:normal;word-break:keep-all;}#na50-toast.is-show{opacity:1;transform:translate(-50%,0);}@media (max-width:480px){#na50-toast{bottom:calc(16px + env(safe-area-inset-bottom,0px));font-size:12.5px;padding:10px 14px 9px;}}@media (prefers-reduced-motion:reduce){#na50-toast{transition:none;}#na50-share.is-open .na50-shpop{animation:none;}#na50-fx .na50-flash{animation:none;opacity:0;}}#p5-root .p5-cpct2,#p5-root .p5-cjoin{display:none;}@media (min-width:769px){#p5-root .p5-grid{grid-template-columns:minmax(0,1fr) !important;gap:10px !important;}#p5-root .p5-grid + .p5-grid{margin-top:10px !important;}#p5-root .p5-gmain .p5-card:last-child:nth-child(3n+1),#p5-root .p5-gmore .p5-card:last-child:nth-child(3n+1){grid-column:auto !important;}#p5-root .p5-card{display:grid;grid-template-columns:26px 54px minmax(min-content,.6fr) minmax(0,1.6fr) auto;grid-template-areas:\"rk ph nm mid row\" \"rk ph nm bar row\";align-items:center;column-gap:13px;row-gap:0;padding:13px 16px 12px;border-radius:18px;}#p5-root .p5-ctop{display:contents;}#p5-root .p5-crk{grid-area:rk;align-self:center;flex:none;font-size:26px;text-align:center;}#p5-root .p5-cph{grid-area:ph;align-self:center;flex:none;width:54px;height:54px;box-shadow:0 0 0 1.5px rgba(232,198,117,.52),0 0 18px -4px rgba(232,198,117,.42);}#p5-root .p5-cnm{grid-area:nm;align-self:center;flex:none;min-width:0;}#p5-root .p5-cnm b{font-size:18px;}#p5-root .p5-cnm i{font-size:9.5px;letter-spacing:.1em;}#p5-root .p5-cjoin{display:block;font-style:normal;font-size:10px;font-weight:600;letter-spacing:-.01em;text-transform:none;color:rgba(244,241,234,.42);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;}#p5-root .p5-ctop .p5-cpct{display:none !important;}#p5-root .p5-cmid{grid-area:mid;margin-top:0;display:flex;align-items:center;gap:9px;min-width:0;}#p5-root .p5-cpct2{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;height:24px;padding:0 8px;border-radius:999px;border:1px solid rgba(232,198,117,.32);background:rgba(232,198,117,.09);font-size:12px;font-weight:800;letter-spacing:-.01em;color:#F2DCA4;font-variant-numeric:tabular-nums;line-height:1;white-space:nowrap;}#p5-root .p5-cmid .p5-rchip{margin-left:0 !important;flex:0 1 auto;max-width:100%;}#p5-root .p5-cmid .p5-cj{display:none !important;}#p5-root .p5-cbar{grid-area:bar;margin-top:8px !important;align-self:start;}#p5-root .p5-crow{grid-area:row;margin-top:0 !important;gap:8px;}#p5-root .p5-card .p5-chip{font-size:10px;padding:4px 7px 3px;}#p5-root .p5-card .p5-chip::before{display:inline-block;width:4px;height:4px;}#p5-root .p5-cmid .p5-rchip{font-size:11.5px;height:23px;padding:0 9px 1px;}#p5-root .p5-vote{height:34px;padding:0 15px;font-size:13px;border-radius:10px;}}@media (min-width:769px) and (max-width:1099px){#p5-root .p5-card{grid-template-columns:24px 46px minmax(min-content,.55fr) minmax(0,1.6fr) auto;column-gap:10px;padding:11px 12px 10px;}#p5-root .p5-crk{font-size:22px;}#p5-root .p5-cph{width:46px;height:46px;}#p5-root .p5-cnm b{font-size:15px;}#p5-root .p5-cnm i{font-size:8.5px;}#p5-root .p5-cjoin{font-size:9px;margin-top:3px;}#p5-root .p5-cmid{gap:6px;}#p5-root .p5-cv b{font-size:18px;}#p5-root .p5-cpct2{height:21px;padding:0 6px;font-size:10.5px;}#p5-root .p5-rchip{height:20px;padding:0 7px 1px;font-size:9.5px;}#p5-root .p5-card .p5-chip{font-size:9px;padding:3px 5px 2px;gap:2px;}#p5-root .p5-vote{height:30px;padding:0 11px;font-size:12px;}}#p5-root .p5-cta.is-voted,#p5-root .p5-vote.is-voted{opacity:1 !important;cursor:default;}#p5-root .p5-cta.is-voted{border-color:rgba(126,231,180,.85) !important;background:linear-gradient(180deg,#22443c 0%,#12302a 46%,#0a1b17 100%) !important;color:#E8FFF2 !important;box-shadow:0 14px 30px -16px rgba(0,0,0,.95),0 0 26px -10px rgba(90,230,170,.6),inset 0 1px 0 rgba(210,255,235,.22),inset 0 -2px 0 rgba(0,0,0,.35) !important;text-shadow:0 0 12px rgba(120,255,200,.3);}#p5-root .p5-cta.is-voted em{opacity:.78;color:#9FF3CB !important;}#p5-root .p5-vote.is-voted{display:inline-flex !important;align-items:center;justify-content:center;gap:6px;border-color:rgba(126,231,180,.85) !important;background:linear-gradient(180deg,#22443c 0%,#12302a 46%,#0a1b17 100%) !important;color:#E8FFF2 !important;box-shadow:0 8px 16px -10px rgba(0,0,0,.95),0 0 18px -8px rgba(90,230,170,.55),inset 0 1px 0 rgba(210,255,235,.22) !important;}#p5-root .p5-vote.is-voted b{font-weight:800;white-space:nowrap;}#p5-root .p5-vote.is-voted em{font-style:normal;font-size:8.5px;letter-spacing:.12em;font-weight:800;opacity:.72;color:#9FF3CB;}#p5-root .p5-card:has(.p5-vote.is-voted){border-color:rgba(126,231,180,.34);}#p5-root .p5-pod:has(.p5-cta.is-voted){border-color:rgba(126,231,180,.5);}@media (max-width:768px){#p5-root .p5-vote.is-voted em{display:none;}#p5-root .p5-vote.is-voted{padding:0 9px;font-size:11.5px;}}@media (min-width:769px){#p5-root .p5-vote.is-voted{flex-direction:column;gap:0;padding:0 9px;line-height:1.05;}#p5-root .p5-vote.is-voted b{font-size:10.5px;letter-spacing:-.02em;}#p5-root .p5-vote.is-voted em{font-size:7px;letter-spacing:.08em;margin-top:1px;}}body.na51-on [data-na51-gone]{display:none !important;}#na51-total{position:relative;display:flex;align-items:stretch;box-sizing:border-box;width:100%;max-width:860px;margin:34px auto 0;padding:0;border-radius:16px;border:1px solid rgba(232,198,117,.42);background:radial-gradient(120% 170% at 6% -12%,rgba(232,198,117,.13) 0%,rgba(232,198,117,0) 56%),linear-gradient(180deg,#151821 0%,#080a0f 100%);box-shadow:0 22px 44px -26px rgba(0,0,0,.95),inset 0 1px 0 rgba(246,229,183,.14),inset 0 -1px 0 rgba(0,0,0,.6);font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;}#na51-total *{box-sizing:border-box}#na51-total .na51-live{flex:0 0 58px;display:flex;align-items:center;justify-content:center;gap:6px;padding:0 4px;border-right:1px solid rgba(232,198,117,.20);border-radius:15px 0 0 15px;background:linear-gradient(90deg,rgba(232,198,117,.10) 0%,rgba(232,198,117,.025) 68%,rgba(232,198,117,0) 100%);}#na51-total .na51-dot{display:block;flex:0 0 auto;width:5px;height:5px;border-radius:50%;background:#4da6ff;box-shadow:0 0 8px rgba(77,166,255,.85),0 0 0 2px rgba(77,166,255,.16);animation:na45_livePulse 2.5s ease-in-out infinite;will-change:opacity,box-shadow;}#na51-total .na51-live-t{font-size:9.5px;font-weight:800;letter-spacing:.16em;line-height:1;color:#CFE0FF;text-shadow:0 0 10px rgba(77,166,255,.55);}#na51-total .na51-body{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;}#na51-total .na51-head{position:relative;z-index:6;display:flex;align-items:center;gap:12px;min-width:0;padding:11px 16px 10px;}#na51-total #na-v49-cd{flex:1 1 auto;width:auto;max-width:none;min-width:0;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;justify-content:center;gap:56px;}#na51-total #na-v49-cd .na49-cd-l{gap:10px;}#na51-total #na-v49-cd .na49-num{width:44px;height:38px;font-size:24px;}#na51-total #na-v49-cd .na49-col{height:38px;}#na51-total #na-v49-cd .na49-vnum{font-size:28px;}#na51-total #na-v49-cd.is-urgent{animation:none !important;box-shadow:none !important;border-color:transparent !important;}#na51-total:has(#na-v49-cd.is-urgent){border-color:rgba(255,142,66,.55);}#na51-total .na51-hr{height:1px;margin:0 16px;background:linear-gradient(90deg,rgba(232,198,117,.34) 0%,rgba(232,198,117,.20) 55%,rgba(232,198,117,0) 100%);}#na51-total .na51-board{min-width:0;}#na51-total .survey-board{width:100% !important;max-width:none !important;margin:0 !important;padding:0 !important;position:relative;z-index:1;}#na51-total #survey-board{display:block !important;border:0 !important;border-radius:0 0 15px 15px !important;background:transparent !important;box-shadow:none !important;padding:0 !important;margin:0 !important;overflow:hidden !important;}#na51-total #survey-board .na-nq-side{display:none !important;}#na51-total #survey-board .na-nq-rows{width:100%;}#na51-total > #na50-share{position:absolute;z-index:8;top:-31px;right:0;display:inline-flex;align-items:center;}#na51-total #survey-board .na-nq-row{-webkit-mask-image:none !important;mask-image:none !important;}@media (max-width:640px){#na51-total{border-radius:14px;}#na51-total .na51-live{flex:0 0 38px;gap:3px;padding:0 2px;border-radius:13px 0 0 13px;}#na51-total .na51-dot{width:4px;height:4px;}#na51-total .na51-live-t{font-size:7.5px;letter-spacing:.08em;}#na51-total .na51-head{gap:6px;padding:8px 10px 7px;}#na51-total #na-v49-cd{gap:6px;justify-content:space-between;}#na51-total #na-v49-cd .na49-cd-l{gap:6px;}#na51-total #na-v49-cd .na49-num{width:30px;height:30px;font-size:18.5px;}#na51-total #na-v49-cd .na49-col{height:30px;font-size:11px;}#na51-total #na-v49-cd .na49-vnum{font-size:22px;}#na51-total #na-v49-cd .na49-vlab{font-size:8.5px;}#na51-total #na-v49-cd .na49-vunit{font-size:10px;}#na51-total .na51-hr{margin:0 10px;}#na51-total #na50-share .na50-shpop{left:auto;right:0;transform:none;}#na51-total #na50-share .na50-shpop::before{left:auto;right:22px;margin-left:0;}#na51-total #na50-share.is-open .na50-shpop{animation:na51_pop_r .2s ease-out both;}}@keyframes na51_pop_r{0%{opacity:0;transform:translateY(-5px) scale(.96);}100%{opacity:1;transform:none;}}@media (max-width:379px){#na51-total #na-v49-cd .na49-lab{display:none;}#na51-total #na-v49-cd .na49-num{width:28px;height:28px;font-size:17px;}#na51-total #na-v49-cd .na49-col{height:28px;}#na51-total .na51-live{flex:0 0 34px;}#na51-total .na51-live-t{font-size:7px;letter-spacing:.04em;}}#na51-fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9997;overflow:hidden;}#na51-fx *{pointer-events:none;}#na51-fx .na51-bell{position:fixed;display:block;width:68px;height:68px;margin:-34px 0 0 -34px;transform-origin:50% 14%;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5)) drop-shadow(0 0 14px rgba(255,206,120,.55));animation:na51_bell .92s cubic-bezier(.22,.68,.3,1) both;}#na51-fx .na51-bell svg{display:block;width:100%;height:100%;}@keyframes na51_bell{0%{opacity:0;transform:scale(.35) rotate(-16deg);}16%{opacity:1;transform:scale(1.14) rotate(13deg);}32%{transform:scale(1) rotate(-11deg);}48%{transform:rotate(9deg);}64%{transform:rotate(-6deg);}78%{transform:rotate(3deg);opacity:1;}100%{opacity:0;transform:scale(.9) translateY(-12px) rotate(0deg);}}#na51-fx .na51-h{position:fixed;display:block;font-style:normal;line-height:1;opacity:0;will-change:transform,opacity;transform:translate(-50%,-50%);animation:na51_heart var(--dur,1.8s) cubic-bezier(.22,.62,.32,1) var(--dly,0s) forwards;}#na51-fx .na51-h::before{display:block;content:\"♥\";font-size:var(--sz,18px);line-height:1;font-family:\"Apple SD Gothic Neo\",\"Noto Sans KR\",\"Malgun Gothic\",Arial,sans-serif;background:linear-gradient(180deg,#FFF9E0 0%,#F7DE9C 42%,#D9A84E 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 6px rgba(255,214,130,.75));}#na51-fx .na51-st::before{content:\"★\";}#na51-fx .na51-h-pink::before{background:linear-gradient(180deg,#FFF1F5 0%,#FFC1D2 42%,#FF7FA8 100%);filter:drop-shadow(0 0 6px rgba(255,150,190,.72));}#na51-fx .na51-h-flame::before{background:linear-gradient(180deg,#FFF5C8 0%,#FFC062 42%,#FF6A2A 100%);filter:drop-shadow(0 0 8px rgba(255,130,50,.8));}@keyframes na51_heart{0%{opacity:0;transform:translate(-50%,-50%) scale(.3) rotate(0deg);}14%{opacity:1;transform:translate(calc(-50% + var(--dx)*.22),calc(-50% + var(--dy)*.16)) scale(1.1) rotate(calc(var(--rot)*.3));}68%{opacity:1;}100%{opacity:0;transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(.8) rotate(var(--rot));}}#na51-fx .na51-bal{position:fixed;display:block;width:var(--bs,28px);height:var(--bs,28px);margin:calc(var(--bs,28px) / -2) 0 0 calc(var(--bs,28px) / -2);opacity:0;will-change:transform,opacity;animation:na51_balloon var(--dur,2.6s) cubic-bezier(.26,.5,.34,1) var(--dly,0s) forwards;}#na51-fx .na51-bal-b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:50%;background:radial-gradient(circle at 34% 28%,#FFFDF2 0%,#FFE9A8 26%,#F0B84E 62%,#A9711F 100%);box-shadow:0 0 14px 2px rgba(255,206,110,.62),0 4px 10px rgba(0,0,0,.38),inset 0 -3px 6px rgba(120,70,10,.42),inset 0 2px 3px rgba(255,255,255,.72);}#na51-fx .na51-bal-b b{font-size:calc(var(--bs,28px) * .5);line-height:1;color:#FFF8DF;text-shadow:0 1px 2px rgba(118,68,10,.6);font-weight:700;}#na51-fx .na51-bal-heart .na51-bal-b{background:radial-gradient(circle at 34% 28%,#FFF7FA 0%,#FFC8D9 30%,#F27EA6 64%,#9A3E62 100%);box-shadow:0 0 14px 2px rgba(255,150,190,.58),0 4px 10px rgba(0,0,0,.38),inset 0 -3px 6px rgba(120,30,70,.4),inset 0 2px 3px rgba(255,255,255,.72);}#na51-fx .na51-bal-s{position:absolute;left:50%;top:100%;width:1px;height:calc(var(--bs,28px) * .7);transform:translateX(-50%);background:linear-gradient(180deg,rgba(255,238,190,.85),rgba(255,238,190,0));}@keyframes na51_balloon{0%{opacity:0;transform:translate(0,0) scale(.45) rotate(-5deg);}10%{opacity:1;transform:translate(calc(var(--dx)*.12),-12px) scale(1) rotate(4deg);}50%{transform:translate(calc(var(--dx)*.78),calc(var(--dy)*.5)) scale(1.03) rotate(-5deg);}84%{opacity:1;}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.08) rotate(5deg);}}@media (max-width:640px){#na51-fx .na51-bell{width:54px;height:54px;margin:-27px 0 0 -27px;}}@media (prefers-reduced-motion:reduce){#na51-fx .na51-bell,#na51-fx .na51-h,#na51-fx .na51-bal{animation:none !important;opacity:0;}}@media screen and (max-width:1099px){#p5-root .p5-p2 .p5-chips,#p5-root .p5-p3 .p5-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%;}#p5-root .p5-p2 .p5-chip,#p5-root .p5-p3 .p5-chip{justify-content:center;width:100%;}}#p5-root .p5-pod{display:flex;flex-direction:column;}#p5-root .p5-gapslot{display:flex;align-items:center;justify-content:center;box-sizing:border-box;width:100%;height:26px;margin-top:11px;}#p5-root .p5-gapslot .p5-gap{margin-top:0;}#p5-root .p5-pod .p5-chips{margin-bottom:11px;}#p5-root .p5-pod .p5-cta{margin-top:auto;}@media screen and (max-width:768px){#p5-root .p5-gapslot{height:22px;margin-top:8px;}#p5-root .p5-pod .p5-chips{margin-bottom:9px;}#p5-root .p5-pod .p5-cta{margin-top:auto;}#p5-root .p5-p2 .p5-gap,#p5-root .p5-p3 .p5-gap{white-space:nowrap;line-height:1;}#p5-root .p5-p2 .p5-gap .p5-hot-tag{display:none;}}#p5-root .p5-head{margin-bottom:37px;}@media screen and (max-width:768px){#p5-root .p5-head{margin-bottom:31px;}}#nav-header .nab--H .nab-trophy{height:133px;}#nav-header .nab--H .nab-eyebrow{font-family:\"Arial Black\",\"Segoe UI Black\",\"Helvetica Neue\",Helvetica,Arial,\"Noto Sans KR\",sans-serif;font-weight:800;font-size:21px;letter-spacing:.01em;margin-right:0;text-transform:none;color:#F7EBD2;text-shadow:0 1px 0 rgba(0,0,0,.55),0 0 16px rgba(255,214,140,.16);}#nav-header .nab--H .nab-title{font-family:\"Arial Black\",\"Segoe UI Black\",\"Helvetica Neue\",Helvetica,Arial,sans-serif;font-weight:900;font-size:56px;letter-spacing:.005em;margin-top:10px;background-size:100% 210%;background-position:0% 0%;animation:nab_title_sheen 7.5s ease-in-out infinite;}@keyframes nab_title_sheen{0%,100%{background-position:0% 0%;}50%{background-position:0% 100%;}}@media screen and (max-width:63.9375em){#nav-header .nab--H .nab-hwrap{justify-content:center;}#nav-header .nab--H .nab-trophy{height:63px;}#nav-header .nab--H .nab-eyebrow{font-size:10px;letter-spacing:.02em;margin-right:0;}#nav-header .nab--H .nab-title{font-size:21px;letter-spacing:.005em;margin-top:6px;}}@media screen and (max-width:379px){#nav-header .nab--H .nab-trophy{height:54px;}#nav-header .nab--H .nab-title{font-size:19px;}#nav-header .nab--H .nab-eyebrow{font-size:8.6px;}}@media (prefers-reduced-motion:reduce){#nav-header .nab--H .nab-title{animation:none !important;}}body.na52-on .etc-nav li[data-na52-gone]{display:none !important;}body.na52-on [data-na52-hotgone]{display:none !important;}body.na52-on .awards-content2.na-pillhost[data-na52-gone],body.na52-on #na-pillbar-v1{display:none !important;}body.na52-on .awards-content2.na-pillhost[data-na52-gone]{margin:0 !important;padding:0 !important;height:0 !important;min-height:0 !important;border:0 !important;overflow:hidden !important;}#aside-nav .etc-nav li.na52-sideshare{padding:0 !important;border:0 !important;border-radius:0 !important;background:none !important;height:auto !important;min-height:0 !important;margin:0 0 10px !important;}#aside-nav .na52-sideshare #na50-share{display:block !important;width:100%;}#aside-nav .na52-sideshare .na50-shbtn{display:flex !important;width:100% !important;height:60px;padding:0 28px !important;border-radius:18px !important;justify-content:flex-start;gap:8px;border:1px solid rgba(232,198,117,.55) !important;background:linear-gradient(180deg,rgba(232,198,117,.16) 0%,rgba(232,198,117,.04) 100%) !important;color:#F7E3A8 !important;font-size:15px !important;font-weight:800 !important;letter-spacing:-.01em;box-shadow:0 12px 22px -16px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,244,214,.12) !important;}#aside-nav .na52-sideshare .na50-shbtn:hover,#aside-nav .na52-sideshare .na50-shbtn[aria-expanded=\"true\"]{border-color:rgba(255,224,150,.9) !important;color:#FFF4D2 !important;background:linear-gradient(180deg,rgba(232,198,117,.26) 0%,rgba(232,198,117,.08) 100%) !important;box-shadow:0 12px 24px -14px rgba(0,0,0,.95),0 0 20px -8px rgba(232,198,117,.7),inset 0 1px 0 rgba(255,244,214,.18) !important;}#aside-nav .na52-sideshare .na50-shic{font-size:15px;color:#E8C675;}#aside-nav .na52-sideshare .na50-shchev{margin-left:auto;}#aside-nav .na52-sideshare .na50-shpop{left:0;right:auto;top:calc(100% + 8px);}#aside-nav .na52-sideshare .na50-shpop::before{left:24px;right:auto;}body.na52-on #na51-total{display:block !important;margin-top:0 !important;}body.na52-on #na51-total > .na51-body{width:100%;}#na51-total .na51-head{gap:10px;padding:12px 16px 10px;}#na51-total .na51-head .na51-live{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;padding:0;border:0;border-radius:0;background:none;}#na51-total .na51-head .na51-live-t{font-size:9.5px;letter-spacing:.16em;}#na51-total .na51-head .na51-dot{width:5px;height:5px;}#na51-total .na51-head #na-v49-cd{flex:1 1 auto;min-width:0;display:flex;align-items:center;justify-content:flex-end;gap:9px;margin:0;padding:0;border:0;background:none;box-shadow:none;}#na51-total #na-v49-cd .na49-cd-l{gap:9px;flex:0 0 auto;}#na51-total #na-v49-cd .na49-cd-r{flex-direction:row;align-items:baseline;gap:5px;flex:0 0 auto;}#na51-total #na-v49-cd .na49-cd-r::before{content:\"·\";align-self:center;margin-right:3px;font-size:13px;font-weight:700;line-height:1;color:rgba(232,198,117,.55);}#na51-total #na-v49-cd .na49-vrow{gap:3px;}#na51-total #na-v49-cd .na49-vnum{font-size:24px;}#na51-total #na-v49-cd .na49-vlab{font-size:10px;}#na51-total #na-v49-cd .na49-vunit{font-size:11px;}#na51-total #na-v49-cd .na49-num{width:42px;height:36px;font-size:23px;}#na51-total #na-v49-cd .na49-col{height:36px;}#na51-total #na-v49-cd .na49-unit{font-size:9px;}#na51-total #survey-board .na-nq-row + .na-nq-row{border-top:0 !important;}#na51-total #survey-board .na-nq-row{-webkit-mask-image:none !important;mask-image:none !important;}@media (max-width:640px){#na51-total .na51-head{gap:5px;padding:8px 10px 8px;}#na51-total .na51-head .na51-live{gap:3px;}#na51-total .na51-head .na51-live-t{font-size:7.5px;letter-spacing:.06em;}#na51-total .na51-head .na51-dot{width:4px;height:4px;}#na51-total .na51-head #na-v49-cd{gap:4px;}#na51-total #na-v49-cd .na49-cd-l{gap:4px;}#na51-total #na-v49-cd .na49-lab{font-size:8.5px;gap:3px;}#na51-total #na-v49-cd .na49-lab i{width:4px;height:4px;}#na51-total #na-v49-cd .na49-segs{gap:2px;}#na51-total #na-v49-cd .na49-num{width:25px;height:26px;font-size:15.5px;border-radius:6px;}#na51-total #na-v49-cd .na49-col{height:26px;font-size:10px;margin:0;}#na51-total #na-v49-cd .na49-unit{font-size:7.5px;}#na51-total #na-v49-cd .na49-cd-r{gap:4px;}#na51-total #na-v49-cd .na49-cd-r::before{font-size:11px;margin-right:1px;}#na51-total #na-v49-cd .na49-vlab{font-size:8.5px;gap:3px;}#na51-total #na-v49-cd .na49-vdot{width:4px;height:4px;}#na51-total #na-v49-cd .na49-vnum{font-size:18px;}#na51-total #na-v49-cd .na49-vunit{font-size:9px;}}@media (max-width:379px){#na51-total #na-v49-cd .na49-lab{display:none;}#na51-total #na-v49-cd .na49-num{width:23px;height:24px;font-size:14px;}#na51-total #na-v49-cd .na49-col{height:24px;}#na51-total #na-v49-cd .na49-vnum{font-size:16px;}#na51-total .na51-head .na51-live-t{font-size:7px;letter-spacing:.02em;}}body.na52-on .mobile-m-buttn select#mobile_year_month,body.na52-on .mobile-m-buttn select.awards-btn-title2,body.na52-on select.awards-btn-title2{-webkit-appearance:none !important;appearance:none !important;border:1px solid rgba(232,198,117,.52) !important;border-radius:10px !important;background-color:#0e1118 !important;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='32' height='24' viewBox='0 0 32 24'><polygon points='0,0 32,0 16,24' fill='%23E8C675'/></svg>\") !important;background-repeat:no-repeat !important;background-position:right 10px center !important;background-size:10px 8px !important;color:#F7E3A8 !important;font-weight:800 !important;letter-spacing:-.01em;box-shadow:0 10px 20px -16px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,244,214,.10) !important;}body.na52-on .mobile-m-buttn select:focus{outline:none !important;border-color:rgba(255,224,150,.85) !important;}body.na52-on .mobile-m-buttn select option{background:#0e1118;color:#F7E3A8;}@keyframes na52_beat{0%,100%{border-color:rgba(232,198,117,.45);box-shadow:0 0 0 1px rgba(232,198,117,.18),0 0 0 0 rgba(232,198,117,0),0 18px 34px -24px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.05);}50%{border-color:rgba(255,226,155,.95);box-shadow:0 0 0 1px rgba(255,226,155,.72),0 0 22px 2px rgba(232,198,117,.42),0 18px 34px -24px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.08);}}#p5-root .p5-card.p5-beat{border-color:rgba(232,198,117,.6);animation:na52_beat 1.7s ease-in-out infinite;}@keyframes na52_beatPod{0%,100%{border-color:rgba(var(--p5-rgb),.40);box-shadow:0 34px 60px -32px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07),inset 0 0 44px -26px rgba(var(--p5-rgb),.40),0 0 0 0 rgba(232,198,117,0);}50%{border-color:rgba(255,226,155,.9);box-shadow:0 34px 60px -32px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07),inset 0 0 44px -26px rgba(var(--p5-rgb),.40),0 0 0 1px rgba(255,226,155,.78),0 0 28px 2px rgba(232,198,117,.45);}}#p5-root .p5-pod.p5-beat{animation:na52_beatPod 1.7s ease-in-out infinite;}@media (prefers-reduced-motion:reduce){#p5-root .p5-card.p5-beat,#p5-root .p5-pod.p5-beat{animation:none !important;border-color:rgba(255,226,155,.8) !important;}}#na52-fab{position:fixed;right:12px;bottom:calc(74px + env(safe-area-inset-bottom,0px));z-index:9988;display:none;align-items:center;gap:5px;height:34px;padding:0 12px 0 10px;margin:0;border-radius:999px;border:1px solid rgba(212,175,55,.5);background:rgba(10,12,17,.84);color:#F4DFA6;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:12px;font-weight:800;letter-spacing:-.02em;line-height:1;cursor:pointer;box-shadow:0 12px 24px -14px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,244,214,.10);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);}#na52-fab span{font-size:14px;line-height:1;}#na52-fab:active{transform:scale(.97);}@media (max-width:1023px){body.na52-on #na52-fab{display:inline-flex;}}body.na52-sheeton #na52-fab,body.na52-baron #na52-fab{display:none !important;}#na52-sheet{position:fixed;inset:0;z-index:9990;display:none;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;color:#F4EFE2;text-align:left;-webkit-text-size-adjust:100%;}#na52-sheet.is-open{display:block;}#na52-sheet *{box-sizing:border-box;}#na52-sheet .na52-dim{position:absolute;inset:0;background:rgba(0,0,0,.66);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);animation:na52_fade .22s ease both;}@keyframes na52_fade{0%{opacity:0;}100%{opacity:1;}}#na52-sheet .na52-panel{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(100vw,560px);max-height:84vh;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px 14px calc(16px + env(safe-area-inset-bottom,0px));border-radius:22px 22px 0 0;border:1px solid rgba(232,198,117,.45);border-bottom:0;background:radial-gradient(120% 60% at 50% -10%,rgba(232,198,117,.16) 0%,rgba(232,198,117,0) 60%),linear-gradient(180deg,#171a24 0%,#07090d 100%);box-shadow:0 -24px 60px -20px rgba(0,0,0,.98),inset 0 1px 0 rgba(246,229,183,.16);animation:na52_up .28s cubic-bezier(.22,.7,.3,1) both;}@keyframes na52_up{0%{opacity:0;transform:translate(-50%,46px);}100%{opacity:1;transform:translate(-50%,0);}}#na52-sheet .na52-grab{display:block;width:42px;height:4px;margin:4px auto 10px;border-radius:2px;background:rgba(232,198,117,.38);}#na52-sheet .na52-sh-head{display:flex;align-items:center;gap:8px;padding:0 2px 10px;border-bottom:1px solid rgba(232,198,117,.18);}#na52-sheet .na52-sh-title{display:inline-flex;align-items:center;gap:6px;font-size:16px;font-weight:800;color:#FCEEC8;}#na52-sheet .na52-share-slot{margin-left:auto;display:inline-flex;align-items:center;position:relative;}#na52-sheet .na52-sh-x{flex:0 0 32px;width:32px;height:32px;padding:0;border-radius:50%;border:1px solid rgba(232,198,117,.34);background:rgba(255,255,255,.04);color:#F4DFA6;font-size:13px;line-height:1;cursor:pointer;}#na52-sheet .na52-share-slot #na50-share .na50-shpop{left:auto;right:0;top:calc(100% + 8px);transform:none;}#na52-sheet .na52-share-slot #na50-share .na50-shpop::before{left:auto;right:20px;margin-left:0;}#na52-sheet .na52-share-slot #na50-share.is-open .na50-shpop{animation:na52_pop_r .18s ease-out both;}@keyframes na52_pop_r{0%{opacity:0;transform:translateY(-5px) scale(.96);}100%{opacity:1;transform:none;}}#na52-sheet .na52-stamp{margin:12px 0 10px;padding:11px 12px 10px;border-radius:14px;border:1px solid rgba(232,198,117,.28);background:linear-gradient(180deg,rgba(232,198,117,.10) 0%,rgba(232,198,117,.02) 100%);}#na52-sheet .na52-stamp-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;}#na52-sheet .na52-stamp-t{font-size:11px;font-weight:800;color:#E8C675;letter-spacing:.02em;}#na52-sheet .na52-stamp-v{margin-left:auto;font-size:12px;font-weight:700;color:#F7EBD2;white-space:nowrap;}#na52-sheet .na52-stamp-v b{color:#FFF4D2;font-weight:900;font-variant-numeric:tabular-nums;}#na52-sheet .na52-stamp-b{display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap;}#na52-sheet .na52-stamp-n{font-size:11px;font-weight:600;color:rgba(244,241,234,.62);white-space:nowrap;}.na52-badge{display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 9px;border-radius:999px;border:1px solid rgba(232,198,117,.5);background:linear-gradient(180deg,rgba(232,198,117,.22),rgba(232,198,117,.06));color:#FFEFC2;font-size:11px;font-weight:800;letter-spacing:-.01em;line-height:1;white-space:nowrap;}.na52-badge i{font-style:normal;font-size:12px;line-height:1;}.na52-badge[data-g=\"silver\"]{border-color:rgba(214,226,242,.62);background:linear-gradient(180deg,rgba(214,226,242,.24),rgba(214,226,242,.06));color:#F2F6FF;}.na52-badge[data-g=\"gold\"]{border-color:rgba(255,214,120,.78);background:linear-gradient(180deg,rgba(255,214,120,.30),rgba(232,198,117,.10));color:#FFF6DC;}.na52-badge[data-g=\"legend\"]{border-color:rgba(255,196,120,.9);background:linear-gradient(180deg,rgba(255,186,96,.34),rgba(232,198,117,.12));color:#FFF3D8;box-shadow:0 0 16px -6px rgba(255,196,120,.8);}#na52-sheet .na52-cats{display:flex;flex-direction:column;gap:7px;margin-top:4px;}#na52-sheet .na52-cat{border:1px solid rgba(232,198,117,.20);border-radius:14px;background:rgba(255,255,255,.025);overflow:hidden;}#na52-sheet .na52-cat.is-cur{border-color:rgba(232,198,117,.55);background:linear-gradient(180deg,rgba(232,198,117,.10),rgba(232,198,117,.02));}#na52-sheet .na52-cat.is-done{border-color:rgba(232,198,117,.38);}#na52-sheet .na52-cat-h{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;padding:9px 12px;margin:0;border:0;background:none;color:#F7EBD2;font-family:inherit;font-size:14px;font-weight:800;letter-spacing:-.02em;text-align:left;line-height:1.2;cursor:pointer;}#na52-sheet .na52-cat-n{display:inline-flex;align-items:center;gap:6px;}#na52-sheet .na52-chk{display:inline-flex;align-items:center;justify-content:center;width:17px;height:17px;border-radius:50%;background:linear-gradient(180deg,#F7E3A8,#D9A84E);color:#231602;font-size:11px;font-weight:900;font-style:normal;line-height:1;}#na52-sheet .na52-cat-c{margin-left:auto;font-size:10.5px;font-weight:600;color:rgba(244,241,234,.5);white-space:nowrap;}#na52-sheet .na52-cat-chev{font-style:normal;color:#E8C675;font-size:15px;line-height:1;transition:transform .18s ease;}#na52-sheet .na52-cat.is-open .na52-cat-chev{transform:rotate(90deg);}#na52-sheet .na52-cat-s{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;padding:0 10px 10px;}#na52-sheet .na52-cat-s[hidden]{display:none !important;}#na52-sheet .na52-sub{display:flex;align-items:center;justify-content:space-between;gap:4px;min-height:36px;padding:7px 10px;border-radius:10px;border:1px solid rgba(232,198,117,.22);background:rgba(255,255,255,.03);color:#EDE6D6;font-size:12px;font-weight:700;text-decoration:none !important;line-height:1.15;letter-spacing:-.02em;}#na52-sheet .na52-sub.is-done{border-color:rgba(232,198,117,.6);color:#FFF1C9;background:linear-gradient(180deg,rgba(232,198,117,.16),rgba(232,198,117,.04));}#na52-sheet .na52-sub.is-cur{border-color:rgba(255,224,150,.8);}#na52-sheet .na52-sub i{font-style:normal;color:#E8C675;line-height:1;}#na52-sheet .na52-sub .na52-schk{color:#F7E3A8;font-weight:900;}#na52-sheet .na52-sub-all{grid-column:1 / -1;}#na52-sheet .na52-sheet-foot{margin-top:10px;text-align:center;font-size:10.5px;color:rgba(244,241,234,.42);}#na52-bar{position:fixed;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translate(-50%,28px);z-index:9995;display:flex;flex-direction:column;gap:7px;width:min(92vw,460px);box-sizing:border-box;padding:10px 12px 11px;border-radius:18px;border:1px solid rgba(232,198,117,.62);background:radial-gradient(120% 140% at 50% -20%,rgba(232,198,117,.20) 0%,rgba(232,198,117,0) 60%),linear-gradient(180deg,#171a24 0%,#07090d 100%);box-shadow:0 26px 50px -22px rgba(0,0,0,.98),0 0 30px -12px rgba(232,198,117,.6),inset 0 1px 0 rgba(246,229,183,.16);font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;color:#F7EBD2;text-align:left;opacity:0;pointer-events:none;transition:opacity .26s ease,transform .26s cubic-bezier(.22,.7,.3,1);}#na52-bar.is-show{opacity:1;pointer-events:auto;transform:translate(-50%,0);}#na52-bar *{box-sizing:border-box;}#na52-bar .na52-bar-top{display:flex;align-items:center;gap:8px;}#na52-bar .na52-bar-stamp{flex:1 1 auto;min-width:0;font-size:11.5px;font-weight:700;color:#EBD9A8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#na52-bar .na52-bar-stamp b{color:#FFF4D2;font-weight:900;}#na52-bar .na52-bar-x{flex:0 0 24px;width:24px;height:24px;padding:0;border-radius:50%;border:1px solid rgba(232,198,117,.34);background:rgba(255,255,255,.04);color:#F4DFA6;font-size:11px;line-height:1;cursor:pointer;}#na52-bar .na52-bar-next{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;height:42px;margin:0;border:1px solid rgba(255,224,150,.8) !important;border-radius:12px;cursor:pointer;background:linear-gradient(180deg,#F7E3A8 0%,#E2BC6B 52%,#B98C3C 100%) !important;color:#231602 !important;font-family:inherit;font-size:13.5px;font-weight:900;letter-spacing:-.02em;line-height:1;box-shadow:0 12px 24px -14px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.5);}#na52-bar .na52-bar-next i{font-style:normal;font-size:14px;}#na52-bar .na52-bar-foot{display:flex;align-items:center;gap:8px;}#na52-bar .na52-bar-cert{margin-left:auto;display:inline-flex;align-items:center;gap:4px;height:26px;padding:0 10px;margin:0;border-radius:999px;border:1px solid rgba(232,198,117,.45);background:rgba(255,255,255,.04);color:#F4DFA6;font-family:inherit;font-size:11.5px;font-weight:800;letter-spacing:-.01em;line-height:1;cursor:pointer;}#na52-bar .na52-bar-cert:active{transform:scale(.97);}@media (max-width:1023px){#na52-bar{bottom:calc(74px + env(safe-area-inset-bottom,0px));}}body.na52-baron #na50-toast{bottom:calc(16px + 138px + env(safe-area-inset-bottom,0px));}@media (max-width:1023px){body.na52-baron #na50-toast{bottom:calc(74px + 138px + env(safe-area-inset-bottom,0px));}}@media (prefers-reduced-motion:reduce){#na52-bar{transition:none;}#na52-sheet .na52-panel,#na52-sheet .na52-dim{animation:none;}}#na51-total .na51-head{flex-wrap:wrap !important;justify-content:flex-end !important;row-gap:5px;column-gap:10px;padding:12px 16px 8px !important;}#na51-total .na51-head #na-v49-cd{order:1;flex:1 1 100% !important;justify-content:flex-end !important;gap:40px !important;}#na51-total .na51-head .na51-live{order:2;flex:0 0 100% !important;justify-content:flex-start !important;margin-top:1px;}#na51-total .na51-head #na-v49-cd .na49-cd-r::before{content:none !important;display:none !important;}#na51-total #survey-board .na-nq-row{-webkit-mask-image:linear-gradient(to right,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%) !important;mask-image:linear-gradient(to right,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%) !important;}@media (max-width:640px){#na51-total .na51-head{padding:8px 12px 6px !important;row-gap:4px;column-gap:6px;}#na51-total .na51-head #na-v49-cd{gap:20px !important;}}@media (max-width:379px){#na51-total .na51-head #na-v49-cd{gap:14px !important;}}@media (max-width:1023px){body.na52-on #month-select .month-for-mobile{width:132px !important;}body.na52-on #month-select .awards-container2{width:calc(100% - 132px) !important;}body.na52-on .mobile-m-buttn select#mobile_year_month,body.na52-on .mobile-m-buttn select.awards-btn-title2,body.na52-on select.awards-btn-title2{padding:0 30px 0 12px !important;font-size:15px !important;background-position:right 10px center !important;background-size:9px 7px !important;text-overflow:ellipsis !important;}body.na52-on .mobile-m-buttn select option{padding-right:20px;}}#na52-fab{transition:opacity .18s ease;}@media (max-width:1023px){body.na52-on #na52-fab{bottom:calc(86px + env(safe-area-inset-bottom,0px)) !important;}}body.na53-fabhide #na52-fab{opacity:0 !important;visibility:hidden !important;pointer-events:none !important;}#p5-root .p5-cta.is-mypick,#p5-root .p5-vote.is-mypick{cursor:pointer;opacity:1 !important;border:1px solid rgba(255,232,170,.95) !important;color:#2A1B02 !important;background:linear-gradient(100deg,#E3BC6A 0%,#FFF3C4 16%,#D9A84E 34%,#FFF6D8 52%,#E8C675 70%,#FFF3C4 86%,#D9A84E 100%) !important;background-size:220% 100% !important;box-shadow:0 14px 30px -14px rgba(232,198,117,.85),0 0 22px -6px rgba(255,226,155,.8),inset 0 1px 0 rgba(255,255,255,.72) !important;animation:na53_shimmer 2.8s linear infinite;}#p5-root .p5-vote.is-mypick{display:inline-flex !important;align-items:center;justify-content:center;}#p5-root .p5-cta.is-mypick b,#p5-root .p5-vote.is-mypick b{font-weight:900;color:#2A1B02 !important;white-space:nowrap;text-shadow:0 1px 0 rgba(255,247,220,.55);}#p5-root .p5-cta.is-mypick em,#p5-root .p5-vote.is-mypick em{display:none !important;}@keyframes na53_shimmer{0%{background-position:0% 0;}100%{background-position:220% 0;}}#p5-root .p5-cta.is-done,#p5-root .p5-vote.is-done{display:inline-flex !important;align-items:center;justify-content:center;cursor:pointer;opacity:1 !important;border:1px solid rgba(148,155,170,.38) !important;color:#C9CFDC !important;background:linear-gradient(180deg,#2B2F39 0%,#1B1E26 55%,#14161C 100%) !important;box-shadow:0 8px 16px -12px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,255,255,.07) !important;}#p5-root .p5-cta.is-done b,#p5-root .p5-vote.is-done b{font-weight:800;white-space:nowrap;color:#C9CFDC !important;}#p5-root .p5-cta.is-done em,#p5-root .p5-vote.is-done em{display:none !important;}#p5-root .p5-card:has(.p5-vote.is-mypick){border-color:rgba(255,226,155,.55) !important;}#p5-root .p5-pod:has(.p5-cta.is-mypick){border-color:rgba(255,226,155,.66) !important;}#p5-root .p5-card:has(.p5-vote.is-done){border-color:rgba(255,255,255,.10) !important;}@media (prefers-reduced-motion:reduce){#p5-root .p5-cta.is-mypick,#p5-root .p5-vote.is-mypick{animation:none !important;}}#na53-guest{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;text-align:center;}#na53-guest .na53-guest-dim{position:absolute;inset:0;background:rgba(4,6,10,.72);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);}#na53-guest .na53-guest-box{position:relative;width:min(88vw,340px);box-sizing:border-box;padding:26px 22px 18px;border-radius:20px;color:#F7EBD2;border:1px solid rgba(232,198,117,.55);background:radial-gradient(120% 90% at 50% 0%,rgba(232,198,117,.20) 0%,rgba(232,198,117,0) 62%),linear-gradient(180deg,#181b25 0%,#080a0f 100%);box-shadow:0 40px 80px -30px rgba(0,0,0,.98),0 0 40px -14px rgba(232,198,117,.55),inset 0 1px 0 rgba(246,229,183,.18);animation:na53_pop .22s cubic-bezier(.22,.7,.3,1) both;}@keyframes na53_pop{0%{opacity:0;transform:translateY(12px) scale(.96);}100%{opacity:1;transform:none;}}#na53-guest .na53-guest-ic{font-size:34px;line-height:1;text-shadow:0 0 22px rgba(232,198,117,.6);}#na53-guest .na53-guest-t{margin-top:10px;font-size:17px;font-weight:900;color:#FFF3D2;letter-spacing:-.02em;}#na53-guest .na53-guest-s{margin-top:8px;font-size:12px;font-weight:600;color:rgba(244,241,234,.62);line-height:1.45;}#na53-guest .na53-guest-b{display:flex;gap:8px;margin-top:18px;}#na53-guest .na53-guest-b button{flex:1 1 0;height:42px;margin:0;border-radius:12px;font-family:inherit;font-size:13.5px;font-weight:900;letter-spacing:-.02em;line-height:1;cursor:pointer;}#na53-guest .na53-guest-ok{border:1px solid rgba(255,224,150,.8);background:linear-gradient(180deg,#F7E3A8 0%,#E2BC6B 52%,#B98C3C 100%);color:#231602;}#na53-guest .na53-guest-x{border:1px solid rgba(232,198,117,.34);background:rgba(255,255,255,.04);color:#F4DFA6;}@media (prefers-reduced-motion:reduce){#na53-guest .na53-guest-box{animation:none;}}#na51-fx .na51-cf{position:fixed;top:-20px;display:block;border-radius:1px;opacity:0;pointer-events:none;will-change:transform,opacity;box-shadow:0 0 6px rgba(255,226,155,.55);animation:na53_cfFall var(--cfd,2s) cubic-bezier(.3,.08,.62,1) var(--cfdl,0s) both;}@keyframes na53_cfFall{0%{opacity:0;transform:translate3d(0,-12px,0) rotate(0deg);}8%{opacity:1;}85%{opacity:1;}100%{opacity:0;transform:translate3d(var(--cfx,0px),106vh,0) rotate(var(--cfr,360deg));}}@media (prefers-reduced-motion:reduce){#na51-fx .na51-cf{display:none !important;animation:none !important;}}@media (min-width:1024px){#aside-nav .main-nav{margin:0 !important;padding:0 !important;border:0 !important;border-radius:0 !important;background:none !important;letter-spacing:-.03em;}#aside-nav .main-nav > li{margin:0 !important;padding:0 !important;border:1px solid rgba(232,198,117,.13) !important;border-radius:10px !important;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.045) 0%,rgba(255,255,255,.012) 100%);transition:border-color .18s ease,box-shadow .18s ease;}#aside-nav .main-nav > li + li{margin-top:6px !important;}#aside-nav .main-nav > li > a{position:relative;display:flex !important;align-items:center;width:100%;box-sizing:border-box;min-height:42px;margin:0 !important;padding:0 12px 0 16px !important;font-size:13.5px !important;font-weight:800 !important;letter-spacing:-.02em;line-height:1;color:#EDE5D2 !important;text-decoration:none !important;transition:transform .18s ease,color .18s ease;}#aside-nav .main-nav > li > a::before{content:'' !important;position:absolute;left:6px;top:50%;width:3px;height:0;margin:0;border-radius:2px;background:linear-gradient(180deg,#FFF3C8 0%,#D9A84E 100%) !important;background-image:linear-gradient(180deg,#FFF3C8 0%,#D9A84E 100%) !important;opacity:0;transform:translateY(-50%);box-shadow:0 0 10px rgba(232,198,117,.8);transition:height .18s ease,opacity .18s ease;}#aside-nav .main-nav > li > a::after{content:'→';margin-left:auto;padding-left:8px;font-size:12px;font-weight:800;color:#E8C675;opacity:0;transform:translateX(-4px);transition:opacity .18s ease,transform .18s ease;}#aside-nav .main-nav > li > a:hover,#aside-nav .main-nav > li > a:focus-visible{color:#FFF4D2 !important;transform:translateX(4px);outline:none !important;}#aside-nav .main-nav > li > a:hover::after,#aside-nav .main-nav > li > a:focus-visible::after{opacity:1;transform:translateX(0);}#aside-nav .main-nav > li.is-cur{border-color:rgba(232,198,117,.42) !important;box-shadow:0 0 22px -10px rgba(232,198,117,.55),inset 0 1px 0 rgba(255,244,214,.10);}#aside-nav .main-nav > li.is-cur > a{color:#FFF6DC !important;}#aside-nav .main-nav > li.is-cur > a::before{height:18px;opacity:1;}#aside-nav .main-nav > li.is-open > a::after{opacity:.85;transform:rotate(90deg);}#aside-nav .main-nav > li > ul.sub{display:none !important;margin:0 !important;padding:2px 8px 9px 16px !important;}#aside-nav .main-nav > li.is-open > ul.sub{display:flex !important;flex-direction:column;gap:3px;}#aside-nav .main-nav ul.sub > li{margin:0 !important;line-height:1;}#aside-nav .main-nav ul.sub > li + li{margin-top:0 !important;}#aside-nav .main-nav ul.sub > li > a{display:flex;align-items:center;justify-content:space-between;width:100%;box-sizing:border-box;padding:7px 10px !important;border-radius:8px;font-size:12.5px !important;font-weight:600 !important;line-height:1.1;color:rgba(237,229,210,.72) !important;text-decoration:none !important;text-align:left;transition:transform .16s ease,color .16s ease,background .16s ease;}#aside-nav .main-nav ul.sub > li > a:hover,#aside-nav .main-nav ul.sub > li > a:focus-visible{color:#FFE9B0 !important;background:rgba(232,198,117,.10);transform:translateX(4px);outline:none !important;}#aside-nav .main-nav ul.sub > li > a.active,#aside-nav .main-nav ul.sub > li > a.on{padding:7px 10px !important;border-radius:8px !important;font-weight:800 !important;color:#231602 !important;line-height:1.1 !important;text-align:left !important;background:linear-gradient(180deg,#F7E3A8 0%,#D9A84E 100%) !important;}#aside-nav .etc-nav{margin:14px 0 0 !important;padding:12px 0 0 !important;border-top:1px solid rgba(232,198,117,.30) !important;}#aside-nav .etc-nav li{display:block;width:100%;margin:0 !important;padding:0 !important;border:0 !important;border-radius:0 !important;background:none !important;}#aside-nav .etc-nav li + li{margin-top:2px !important;}#aside-nav .etc-nav li > a{display:flex;align-items:center;width:100%;box-sizing:border-box;padding:8px 8px 8px 10px !important;border-radius:8px;font-size:12.5px !important;font-weight:600 !important;line-height:1.1;color:#D8CFB8 !important;text-decoration:none !important;transition:transform .16s ease,color .16s ease,background .16s ease;}#aside-nav .etc-nav li > a::after{content:'→';margin-left:auto;font-size:11px;font-weight:800;color:#E8C675;opacity:0;transform:translateX(-4px);transition:opacity .16s ease,transform .16s ease;}#aside-nav .etc-nav li > a:hover,#aside-nav .etc-nav li > a:focus-visible{color:#FFE9B0 !important;background:rgba(232,198,117,.08);transform:translateX(4px);outline:none !important;}#aside-nav .etc-nav li > a:hover::after,#aside-nav .etc-nav li > a:focus-visible::after{opacity:1;transform:translateX(0);}#aside-nav .etc-nav li.na52-sideshare{margin:0 0 2px !important;}#aside-nav .na52-sideshare .na50-shbtn{display:flex !important;width:100% !important;height:36px !important;padding:0 10px !important;border-radius:8px !important;justify-content:flex-start !important;gap:6px !important;border:0 !important;background:none !important;box-shadow:none !important;color:#E8C675 !important;font-size:12.5px !important;font-weight:800 !important;transition:transform .16s ease,color .16s ease,background .16s ease;}#aside-nav .na52-sideshare .na50-shbtn:hover,#aside-nav .na52-sideshare .na50-shbtn[aria-expanded=\"true\"]{color:#FFE9B0 !important;background:rgba(232,198,117,.08) !important;transform:translateX(4px);}#aside-nav .na52-sideshare .na50-shic{font-size:13px !important;}#aside-nav #awards-search{margin:12px 0 0 !important;padding:0 !important;text-align:left !important;}#aside-nav #awards-search .award-search-form{padding:0 8px !important;background:rgba(255,255,255,.03) !important;border:1px solid rgba(232,198,117,.16) !important;border-radius:10px !important;}#aside-nav #awards-search .award-search-form input#search{width:calc(100% - 30px) !important;padding:9px 6px !important;font-size:12.5px !important;color:#EDE5D2 !important;background:transparent !important;box-shadow:none !important;}#aside-nav #awards-search .award-search-form input#search::placeholder{color:rgba(237,229,210,.45) !important;}#aside-nav #awards-search .award-search-form button[onclick]{width:30px !important;height:36px !important;font-size:16px !important;color:#E8C675 !important;}#aside-nav #login{margin:10px 0 0 !important;padding:0 !important;border:0 !important;border-radius:0 !important;background:none !important;}#aside-nav #login a{display:flex !important;align-items:center;justify-content:center;width:100%;box-sizing:border-box;height:36px;border-radius:10px;border:1px solid rgba(232,198,117,.30) !important;background:rgba(232,198,117,.06) !important;color:#F7E3A8 !important;font-size:12.5px !important;font-weight:800 !important;text-decoration:none !important;}#aside-nav #login a:hover{color:#FFF4D2 !important;background:rgba(232,198,117,.14) !important;}}body.na53-on #awards-footer .footer-logo > img{display:none !important;}body.na53-on #awards-footer .footer-info .footer-logo{flex:0 0 150px !important;}#na53-flogo{display:inline-flex;flex-direction:column;align-items:center;gap:1px;padding:2px 0;text-align:center;line-height:1;}#na53-flogo .na53-fl-tr{display:block;width:auto;height:86px;margin:0 auto 5px;filter:drop-shadow(0 10px 16px rgba(0,0,0,.65));}#na53-flogo .na53-fl-a{display:block;font-family:'Noto Serif KR',Georgia,serif;font-style:italic;font-weight:800;font-size:16px;letter-spacing:.01em;white-space:nowrap;background:linear-gradient(180deg,#FFF4CE 0%,#E8C675 52%,#B98C3C 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}#na53-flogo .na53-fl-b{display:block;margin-top:3px;font-family:'Noto Sans KR',Arial,sans-serif;font-weight:900;font-size:16px;letter-spacing:.02em;white-space:nowrap;background:linear-gradient(180deg,#FFF4CE 0%,#E8C675 52%,#B98C3C 100%);-webkit-background-clip:text;background-clip:text;color:transparent;}@media (max-width:640px){#na53-flogo .na53-fl-tr{height:104px;}#na53-flogo .na53-fl-a{font-size:19px;}#na53-flogo .na53-fl-b{font-size:19px;}}#na53-note{position:fixed;left:18px;bottom:18px;z-index:9991;width:260px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:10px 30px 10px 13px;border-radius:14px;border:1px solid rgba(232,198,117,.5);background:radial-gradient(120% 120% at 0% 0%,rgba(232,198,117,.16) 0%,rgba(232,198,117,0) 60%),linear-gradient(180deg,#181b25 0%,#080a0f 100%);box-shadow:0 22px 44px -20px rgba(0,0,0,.98),0 0 26px -12px rgba(232,198,117,.55),inset 0 1px 0 rgba(246,229,183,.16);font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;color:#F7EBD2;text-align:left;cursor:pointer;opacity:0;transform:translateY(10px);transition:opacity .3s ease,transform .3s ease;pointer-events:none;}#na53-note.is-show{opacity:1;transform:none;pointer-events:auto;}#na53-note .na53-note-t{display:block;font-size:11px;font-weight:800;color:#E8C675;letter-spacing:.01em;}#na53-note .na53-note-m{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:3px;font-size:12px;font-weight:700;line-height:1.35;color:#FFF1D2;word-break:keep-all;}#na53-note .na53-note-n{display:block;margin-top:3px;font-size:10.5px;font-weight:600;color:rgba(244,241,234,.5);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}#na53-note .na53-note-x{position:absolute;right:5px;top:5px;width:22px;height:22px;margin:0;padding:0;border-radius:50%;border:1px solid rgba(232,198,117,.3);background:rgba(255,255,255,.04);color:#F4DFA6;font-size:10px;line-height:1;cursor:pointer;}@media (prefers-reduced-motion:reduce){#na53-note{transition:none;}}#na50-toast.is-2l{border-radius:16px;padding:11px 16px 10px;}#na50-toast .na53-tsub{display:block;margin-top:3px;font-size:11.5px;font-weight:700;color:rgba(247,227,168,.85);letter-spacing:-.01em;}#na50-toast.is-tap{pointer-events:auto;cursor:pointer;}#p5-root .p5-en:empty{display:none;}#p5-root .p5-cnm i:empty{display:none;}#p5-root .p5-name{overflow-wrap:anywhere;max-width:100%;text-wrap:balance;}#p5-root .p5-cnm b{min-width:0;}@keyframes na531_fadein{from{opacity:0}to{opacity:1}}html.na531-in #na-v4tv-wrap,html.na531-in #na51-total,html.na531-in #p5-root,html.na531-in #na-bot-v1{animation:na531_fadein .17s ease-out both;}@media (prefers-reduced-motion:reduce){html.na531-in #na-v4tv-wrap,html.na531-in #na51-total,html.na531-in #p5-root,html.na531-in #na-bot-v1{animation:none !important;}}@media (min-width:1024px){#aside-nav .main-nav > li > a{color:#E2BE6E !important;}#aside-nav .main-nav > li.is-cur > a{color:#F4D48C !important;}#aside-nav .main-nav > li > a:hover,#aside-nav .main-nav > li > a:focus-visible{color:#FFE9B0 !important;}#aside-nav .main-nav > li.is-cur{border-color:rgba(232,198,117,.52) !important;}}#na-v4tv-v1.is-playing .nframe{height:calc(100% - var(--tkh)) !important;bottom:var(--tkh) !important;}@media screen and (max-width:640px){#nav-header .nab--H .nab-hwrap{justify-content:flex-start !important;gap:6px !important;padding:0 !important;}#nav-header .nab--H .nab-trophy{height:76px !important;}#nav-header .nab--H .nab-eyebrow{font-size:12px !important;}#nav-header .nab--H .nab-title{font-size:25.2px !important;margin-top:5px !important;}#nav-header .nab-spark{width:24px !important;height:24px !important;margin:-12px 0 0 -12px !important;}#nav-header .nab-spark.s2{width:11px !important;height:11px !important;margin:-5.5px 0 0 -5.5px !important;}#nav-header .nab-spark.s3{width:8px !important;height:8px !important;margin:-4px 0 0 -4px !important;}#nav-header .nab::after{content:\"\";position:absolute;inset:0;z-index:3;pointer-events:none;mix-blend-mode:screen;background-image:linear-gradient(100deg,rgba(255,255,255,0) 36%,rgba(255,240,200,.10) 43%,rgba(255,252,240,.50) 50%,rgba(255,240,200,.10) 57%,rgba(255,255,255,0) 64%);background-size:300% 100%;background-repeat:no-repeat;background-position:100% 0;animation:na532_msheen 4.8s cubic-bezier(.45,.05,.25,1) infinite;}@keyframes na532_msheen{0%{background-position:100% 0;}22%{background-position:0% 0;}100%{background-position:0% 0;}}#nav-header .nab-sheen i{animation:nab-sheen 5.2s cubic-bezier(.45,.05,.25,1) infinite !important;}#nav-header .nab-spark{animation:nab-spark 3.2s ease-in-out infinite !important;}#nav-header .nab--H .nab-title{animation:nab_title_sheen 7.5s ease-in-out infinite !important;}body:has(#na-v4tv-wrap) #header-wrapper{padding-bottom:4px !important;}}@media screen and (max-width:379px){#nav-header .nab--H .nab-trophy{height:68px !important;}#nav-header .nab--H .nab-eyebrow{font-size:11px !important;}#nav-header .nab--H .nab-title{font-size:22.5px !important;}}@media screen and (max-width:349px){#nav-header .nab--H .nab-hwrap{gap:5px !important;}#nav-header .nab--H .nab-trophy{height:56px !important;}#nav-header .nab--H .nab-eyebrow{font-size:9.5px !important;}#nav-header .nab--H .nab-title{font-size:19.5px !important;}}@media (prefers-reduced-motion:reduce){#nav-header .nab::after{animation:none !important;opacity:0 !important;}#nav-header .nab-sheen i,#nav-header .nab-spark,#nav-header .nab--H .nab-title{animation:none !important;}}#na53-vote-pop{position:fixed;inset:0;z-index:10001;display:none;align-items:center;justify-content:center;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;text-align:center;}#na53-vote-pop.is-on{display:flex;}#na53-vote-pop .na53-vp-dim{position:absolute;inset:0;background:rgba(4,6,10,.72);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);}#na53-vote-pop .na53-vp-box{position:relative;width:min(88vw,340px);box-sizing:border-box;padding:26px 22px 18px;border-radius:20px;color:#F7EBD2;border:1px solid rgba(232,198,117,.55);background:radial-gradient(120% 90% at 50% 0%,rgba(232,198,117,.20) 0%,rgba(232,198,117,0) 62%),linear-gradient(180deg,#181b25 0%,#080a0f 100%);box-shadow:0 40px 80px -30px rgba(0,0,0,.98),0 0 40px -14px rgba(232,198,117,.55),inset 0 1px 0 rgba(246,229,183,.18);animation:na53_pop .22s cubic-bezier(.22,.7,.3,1) both;}#na53-vote-pop .na53-vp-ic{font-size:34px;line-height:1;text-shadow:0 0 22px rgba(232,198,117,.6);}#na53-vote-pop .na53-vp-t{margin-top:10px;font-size:17px;font-weight:900;color:#FFF3D2;letter-spacing:-.02em;}#na53-vote-pop .na53-vp-s{margin-top:8px;font-size:12.5px;font-weight:700;color:rgba(244,241,234,.72);line-height:1.45;}#na53-vote-pop .na53-vp-b{display:flex;gap:8px;margin-top:18px;}#na53-vote-pop .na53-vp-ok{flex:1 1 0;height:42px;margin:0;border-radius:12px;border:1px solid rgba(255,224,150,.8);background:linear-gradient(180deg,#F7E3A8 0%,#E2BC6B 52%,#B98C3C 100%);color:#231602;font-family:inherit;font-size:13.5px;font-weight:900;letter-spacing:-.02em;line-height:1;cursor:pointer;}@media (prefers-reduced-motion:reduce){#na53-vote-pop .na53-vp-box{animation:none;}}#na53-vote-pop .na55-vp-next{display:block;margin-bottom:3px;font-size:13.5px;font-weight:900;color:#F7E3A8;letter-spacing:-.01em;}#na53-vote-pop .na55-vp-left{display:block;}#na53-vote-pop .na53-vp-b{display:flex;gap:8px;margin-top:18px;}#na53-vote-pop .na53-vp-ok{flex:1 1 0;}#na53-vote-pop .na53-vp-b .na53-vp-ok.na55-vp-cancel{flex:1 1 0;border:1px solid rgba(232,198,117,.45);background:rgba(255,255,255,.05);color:#F4DFA6;}#na53-vote-pop .na53-vp-login{flex:1.3 1 0;display:flex;align-items:center;justify-content:center;box-sizing:border-box;height:42px;margin:0;border-radius:12px;border:1px solid rgba(255,224,150,.8);background:linear-gradient(180deg,#F7E3A8 0%,#E2BC6B 52%,#B98C3C 100%);color:#231602;font-family:inherit;font-size:13.5px;font-weight:900;letter-spacing:-.02em;line-height:1;text-decoration:none;cursor:pointer;}#na53-vote-pop[data-kind=\"token\"] .na53-vp-t{font-size:18px;line-height:1.3;}#na53-vote-pop[data-kind=\"token\"] .na53-vp-s{font-size:13px;line-height:1.7;color:#F4E6C8;}#na55-fan-note{position:fixed;right:18px;bottom:18px;z-index:9992;width:280px;max-width:calc(100vw - 24px);box-sizing:border-box;padding:12px 32px 12px 14px;border-radius:14px;border:1px solid rgba(232,198,117,.55);background:radial-gradient(120% 120% at 0% 0%,rgba(232,198,117,.2) 0%,rgba(232,198,117,0) 60%),linear-gradient(180deg,#181b25 0%,#080a0f 100%);box-shadow:0 22px 44px -20px rgba(0,0,0,.98),0 0 26px -12px rgba(232,198,117,.6),inset 0 1px 0 rgba(246,229,183,.18);font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;color:#F7EBD2;text-align:left;opacity:0;transform:translateY(10px);transition:opacity .3s ease,transform .3s ease;pointer-events:none;}#na55-fan-note.is-show{opacity:1;transform:none;pointer-events:auto;}#na55-fan-note .na55-fn-t{display:block;font-size:11.5px;font-weight:800;color:#E8C675;letter-spacing:.01em;}#na55-fan-note .na55-fn-m{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:4px;font-size:12.5px;font-weight:700;line-height:1.4;color:#FFF1D2;word-break:keep-all;}#na55-fan-note .na55-fn-n{display:block;margin-top:4px;font-size:10.5px;font-weight:600;color:rgba(244,241,234,.55);}#na55-fan-note .na55-fn-x{position:absolute;right:5px;top:5px;width:22px;height:22px;margin:0;padding:0;border-radius:50%;border:1px solid rgba(232,198,117,.3);background:rgba(255,255,255,.04);color:#F4DFA6;font-size:10px;line-height:1;cursor:pointer;}@media (prefers-reduced-motion:reduce){#na55-fan-note{transition:none;}}body.na55-b2t-hide #back-to-top{opacity:0 !important;visibility:hidden !important;pointer-events:none !important;}/* ===== v5.6 (2026-12-25) bbs_11 · bbs_12 다크 골드 VIP 통일 개편 — 엄격 스코핑 body.na56-bbs ===== */ body.na56-bbs{background:#0b0e14 !important} body.na56-bbs .flex-cell.body{position:relative;padding-bottom:30px;background:radial-gradient(120% 46% at 50% 0%,rgba(226,190,104,.10) 0%,rgba(226,190,104,0) 60%),linear-gradient(180deg,#0b0e14 0%,#0d1119 100%)} body.na56-bbs .flex-cell.body::before{content:\"\";position:absolute;left:0;right:0;top:0;height:1px;pointer-events:none;background:linear-gradient(90deg,rgba(226,190,104,0),rgba(226,190,104,.65),rgba(226,190,104,0))} /* --- 타이틀 · 안내문 --- */ body.na56-bbs #award-wrap .user-page-header{margin-bottom:14px} body.na56-bbs #award-wrap .user-page-header .user-page-titles{text-align:left !important} body.na56-bbs #award-wrap .user-page-header .user-page-titles > strong{display:inline-block;margin-bottom:6px;font-size:clamp(24px,3vw,32px) !important;line-height:1.2;font-weight:800;letter-spacing:-.02em;background:linear-gradient(180deg,#fff8e4 0%,#f5d88f 46%,#c69843 100%);-webkit-background-clip:text;background-clip:text;color:transparent !important;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 10px rgba(226,190,104,.22))} body.na56-bbs #award-wrap .user-page-header .user-page-titles .notice{margin-top:12px;padding:11px 14px;border-radius:12px;border:1px solid rgba(226,190,104,.18);background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,.012));color:#cdc1a0 !important;font-size:12.5px !important;line-height:1.65 !important;letter-spacing:-.02em;word-break:keep-all;font-weight:500} body.na56-bbs #award-wrap .user-page-header .user-page-titles .count, body.na56-bbs #award-wrap .user-page-header .user-page-titles .num{color:#e2be68 !important;font-weight:800;letter-spacing:-.01em} /* --- 카테고리: 흰 4열 바둑판 → 다크 골드 알약 탭 --- */ body.na56-bbs #award-wrap .category{display:flex !important;flex-wrap:wrap !important;align-items:center;gap:7px;margin:14px 0 8px !important;padding:0 !important;border:0 !important;border-radius:0 !important;background:none !important;text-align:left !important;font-size:0} body.na56-bbs #award-wrap .category .button, body.na56-bbs #award-wrap .category a.button{display:inline-flex !important;align-items:center;justify-content:center;width:auto !important;height:auto !important;min-height:34px;margin:0 !important;padding:7px 13px !important;border-radius:999px !important;border:1px solid rgba(226,190,104,.28) !important;background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.015)) !important;color:#d9c58f !important;font-size:12.5px !important;font-weight:700 !important;line-height:1.25 !important;letter-spacing:-.02em;text-decoration:none !important;white-space:nowrap;box-shadow:inset 0 1px 0 rgba(255,240,200,.06);transition:border-color .18s ease,color .18s ease,box-shadow .18s ease} body.na56-bbs #award-wrap .category .button.nd-white:hover, body.na56-bbs #award-wrap .category a.button:hover{color:#fff3d0 !important;border-color:rgba(226,190,104,.62) !important} body.na56-bbs #award-wrap .category .button.nd-gray, body.na56-bbs #award-wrap .category a.nd-gray{color:#231803 !important;border-color:rgba(255,236,180,.85) !important;background:linear-gradient(180deg,#f9e9bd 0%,#e2be68 52%,#c69a45 100%) !important;box-shadow:0 6px 18px -8px rgba(226,190,104,.9),inset 0 1px 0 rgba(255,255,255,.5) !important;text-decoration:none !important} /* --- 🧭 부문 이동: 플로팅 → 카테고리 알약 줄 안으로 도킹(겹침 0px) --- */ body.na56-bbs #na52-fab.na56-docked{position:static !important;top:auto !important;right:auto !important;bottom:auto !important;left:auto !important;inset:auto !important;margin:0 0 0 auto !important;height:34px;min-height:34px;padding:0 12px 0 10px !important;border-radius:999px !important;border:1px solid rgba(226,190,104,.55) !important;background:linear-gradient(180deg,#1c2334,#0d111a) !important;color:#f6e2ab !important;font-size:12.5px !important;font-weight:800;letter-spacing:-.02em;line-height:1;box-shadow:0 8px 18px -12px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,240,200,.14);z-index:1 !important;flex:0 0 auto} /* --- 목록: 다크 글래스 카드 --- */ body.na56-bbs .bbs-skin.list{margin-top:6px} body.na56-bbs .bbs-skin.list table{width:100% !important;border-collapse:separate !important;border-spacing:0 9px !important;margin:0 !important;background:transparent !important;border:0 !important} body.na56-bbs .bbs-skin.list table thead tr{background:transparent !important} body.na56-bbs .bbs-skin.list table thead th{background:transparent !important;border:0 !important;color:#c8b27e !important;font-size:12px !important;font-weight:800;letter-spacing:.02em;padding:2px 12px 4px !important} body.na56-bbs .bbs-skin.list table tbody tr{background:linear-gradient(180deg,rgba(23,28,40,.96) 0%,rgba(12,16,23,.96) 100%) !important;box-shadow:inset 0 0 0 1px rgba(226,190,104,.16),0 14px 28px -22px rgba(0,0,0,.95);transition:box-shadow .18s easeborder-radius:16px !important} body.na56-bbs .bbs-skin.list table tbody tr:hover{box-shadow:inset 0 0 0 1px rgba(226,190,104,.52),0 18px 34px -22px rgba(0,0,0,.95)} body.na56-bbs .bbs-skin.list table tbody td{background:transparent !important;border:0 !important;color:#d9d2bd !important;font-size:13px;padding:14px 12px !important;vertical-align:middle} body.na56-bbs .bbs-skin.list table tbody td a{color:#f5ecd4 !important;font-weight:700;text-decoration:none} body.na56-bbs .bbs-skin.list table tbody td a:hover{color:#ffe9b0 !important} body.na56-bbs .bbs-skin.list table tbody td[data-na56c=\"num\"]{color:#e2be68 !important;font-weight:800;font-size:14px;letter-spacing:0} body.na56-bbs .bbs-skin.list table tbody td[data-na56c=\"title\"]{font-size:14.5px;font-weight:700;line-height:1.42;word-break:keep-all} body.na56-bbs .bbs-skin.list table tbody td[data-na56c=\"writer\"]{color:#c3b48c !important;font-size:12.5px;white-space:nowrap} body.na56-bbs .bbs-skin.list table tbody td[data-na56c=\"date\"]{color:#a1967c !important;font-size:12px;white-space:nowrap} body.na56-bbs .bbs-skin.list table tbody td[data-na56c=\"hit\"]{color:#a69a7f !important;font-size:12px} @media (max-width:639px){ body.na56-bbs.na56-cols .bbs-skin.list table{display:block !important} body.na56-bbs.na56-cols .bbs-skin.list table thead{display:none !important} body.na56-bbs.na56-cols .bbs-skin.list table tbody{display:block !important} body.na56-bbs.na56-cols .bbs-skin.list table tbody tr{display:grid !important;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:\"title num\" \"writer date\";gap:5px 10px;align-items:center;margin:0 0 9px !important;padding:13px 14px 12px !important;border-radius:16px !important;border-spacing:0 !important} body.na56-bbs.na56-cols .bbs-skin.list table tbody td{display:block !important;padding:0 !important;border:0 !important;min-width:0} body.na56-bbs.na56-cols .bbs-skin.list table tbody td[data-na56c=\"title\"]{grid-area:title} body.na56-bbs.na56-cols .bbs-skin.list table tbody td[data-na56c=\"num\"]{grid-area:num;text-align:right;font-size:12px;opacity:.9} body.na56-bbs.na56-cols .bbs-skin.list table tbody td[data-na56c=\"writer\"]{grid-area:writer} body.na56-bbs.na56-cols .bbs-skin.list table tbody td[data-na56c=\"date\"]{grid-area:date;text-align:right} body.na56-bbs.na56-cols .bbs-skin.list table tbody td[data-na56c=\"hit\"], body.na56-bbs.na56-cols .bbs-skin.list table tbody td[data-na56c=\"like\"]{display:none !important} } body.na56-bbs .bbs-skin.list .list-item{position:relative;margin:0 0 10px !important;border-radius:18px;background:linear-gradient(180deg,rgba(23,28,40,.96),rgba(12,16,23,.96));box-shadow:inset 0 0 0 1px rgba(226,190,104,.16),0 16px 30px -24px rgba(0,0,0,.95)} body.na56-bbs .bbs-skin.list .list-item > a{display:block;padding:18px 18px 15px !important;border:0 !important;border-radius:18px !important;color:#f5ecd4 !important;text-decoration:none !important} body.na56-bbs .bbs-skin.list .list-item .sec{margin:0 0 8px !important;display:flex;flex-wrap:wrap;gap:6px;align-items:center} body.na56-bbs .bbs-skin.list .list-item .sec > span{display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(226,190,104,.12);border:1px solid rgba(226,190,104,.36);color:#ebd193;font-size:11px;font-weight:800;letter-spacing:-.01em} body.na56-bbs .bbs-skin.list .list-item .title{color:#f7efd9 !important;font-size:15.5px !important;font-weight:700;line-height:1.46;letter-spacing:-.02em;word-break:keep-all} body.na56-bbs .bbs-skin.list .list-item .byline{display:flex !important;align-items:center;justify-content:space-between !important;gap:10px;margin-top:14px !important} body.na56-bbs .bbs-skin.list .list-item .byline .name{flex:1 1 auto} body.na56-bbs .bbs-skin.list .list-item > a:hover{box-shadow:inset 0 0 0 1px rgba(226,190,104,.5);border-radius:18px} body.na56-bbs .bbs-skin.list .list-item .byline .name{color:#cdbf98 !important;font-weight:700} body.na56-bbs .bbs-skin.list .list-item .byline .date{color:#978c70 !important} body.na56-bbs .bbs-skin.list .list-item .num .number{color:#e2be68 !important;font-weight:800} body.na56-bbs .bbs-skin.list .list-item .re_txt{color:#94fc13 !important} /* --- 목록: 페이지네이션 · 검색 · 버튼 --- */ body.na56-bbs .bbs-skin.list .pagination li a{color:#d9c58f !important;border-radius:10px;background:transparent !important} body.na56-bbs .bbs-skin.list .pagination li.current a, body.na56-bbs .bbs-skin.list .pagination li a.active{background:linear-gradient(180deg,#f9e9bd,#e2be68) !important;color:#231803 !important;font-weight:800;border-color:transparent !important} body.na56-bbs .bbs-skin.list .bbs-list-search form .sch-columns select{color:#f1e7cc !important;background:#11151f !important;border-color:rgba(226,190,104,.3) !important;border-radius:10px !important} body.na56-bbs .bbs-skin.list .bbs-list-search form .sch-columns.forms .input-group input#sc_word{color:#f1e7cc !important;background:#11151f !important;border-color:rgba(226,190,104,.3) !important;border-radius:10px 0 0 10px !important} body.na56-bbs .bbs-skin.list .bbs-list-search form .sch-columns.forms .input-group button#btn-search{background:linear-gradient(180deg,#f9e9bd,#e2be68) !important;color:#231803 !important;border-color:transparent !important;border-radius:0 10px 10px 0 !important} body.na56-bbs .bbs-skin .bbs-footer-btns .button, body.na56-bbs .bbs-skin.list .bbs-list-btns .button, body.na56-bbs .bbs-skin.list .top-list-btns a{display:inline-flex !important;align-items:center;gap:4px;padding:8px 14px !important;border-radius:999px !important;border:1px solid rgba(226,190,104,.42) !important;background:linear-gradient(180deg,#1c2334,#0d111a) !important;color:#f2dfa9 !important;font-size:12.5px !important;font-weight:800 !important;text-decoration:none !important;box-shadow:inset 0 1px 0 rgba(255,240,200,.12)} body.na56-bbs .bbs-skin .bbs-footer-btns .button.user-bg, body.na56-bbs .bbs-skin.list .button.user-bg{background:linear-gradient(180deg,#f9e9bd 0%,#e2be68 52%,#c69a45 100%) !important;color:#231803 !important;border-color:transparent !important} /* --- 글보기: 골드 제목 박스 · 본문 여백 · 댓글 --- */ body.na56-bbs .bbs-skin.view .header{padding:0 0 8px;border-bottom:1px solid rgba(226,190,104,.24) !important;margin-bottom:14px} body.na56-bbs .bbs-skin.view .header .header-root li{color:#b8a878 !important;font-size:12px;letter-spacing:.01em} body.na56-bbs .bbs-skin.view .header .header-title{position:relative;margin:8px 0 12px;padding:15px 16px 15px 18px;border-radius:14px;border:1px solid rgba(226,190,104,.34);border-left:4px solid #e2be68;background:linear-gradient(90deg,rgba(226,190,104,.15),rgba(226,190,104,0) 62%),linear-gradient(180deg,#151b27,#0b0e14);color:#f8e9c6 !important;font-weight:800;font-size:clamp(17px,2.4vw,24px);line-height:1.34;letter-spacing:-.02em;word-break:keep-all;box-shadow:0 18px 34px -26px rgba(0,0,0,.95)} body.na56-bbs .bbs-skin.view .header .header-info{color:#a99e84 !important;font-size:12.5px} body.na56-bbs .bbs-skin.view .header .file-viewer{color:#8e846d !important;border-color:rgba(226,190,104,.14) !important;font-size:11.5px} body.na56-bbs .bbs-skin.view .content{padding:20px 4px 26px !important;border-bottom:1px solid rgba(226,190,104,.18) !important;color:#ece3cd !important;font-size:15.5px;line-height:1.8} body.na56-bbs .bbs-skin.view .bbs-footer-btns{margin:14px 0 6px} body.na56-bbs .bbs-skin.view .reply-header strong{color:#f3e1b0;font-weight:800;letter-spacing:-.02em} body.na56-bbs .bbs-skin.view .reply-comment{background:linear-gradient(180deg,#141a26,#0b0e14) !important;border:1px solid rgba(226,190,104,.28) !important;border-radius:16px !important} body.na56-bbs .bbs-skin.view .reply-comment .cmt-container textarea{color:#f3ecd8 !important;background:#0c1018 !important;border:1px solid rgba(226,190,104,.22) !important;border-radius:12px !important} body.na56-bbs .bbs-skin.view .reply-comment .cmt-footer .button{display:inline-flex !important;align-items:center;gap:4px;padding:8px 16px !important;border-radius:999px !important;border:1px solid transparent !important;background:linear-gradient(180deg,#f9e9bd 0%,#e2be68 52%,#c69a45 100%) !important;color:#231803 !important;font-weight:800 !important;font-size:12.5px !important} body.na56-bbs .bbs-skin .reply-list .list-comments{background:linear-gradient(180deg,rgba(22,27,38,.9),rgba(11,14,20,.9));border:1px solid rgba(226,190,104,.14);border-radius:14px;padding:12px 14px;margin-bottom:10px} body.na56-bbs .bbs-skin .reply-list .list-comments .comments-content{color:#e9e0c8} body.na56-bbs .bbs-skin .reply-list .notice{color:#c9b47e !important;font-size:11.5px} /* --- VIP 스포트라이트 링 배너 (생일방 · 공연방 · 공지) --- */ #na56-vip{position:relative;margin:2px 0 16px;padding:20px 18px 16px;border-radius:22px;border:1px solid rgba(226,190,104,.42);background:radial-gradient(120% 140% at 8% 0%,rgba(226,190,104,.22) 0%,rgba(226,190,104,0) 56%),linear-gradient(160deg,#171d29 0%,#0b0e14 72%);box-shadow:0 26px 60px -32px rgba(0,0,0,.95),inset 0 1px 0 rgba(255,239,196,.16);overflow:hidden;color:#f6ecd2;text-align:left;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em} #na56-vip.na56-k-bday{border-color:rgba(240,190,120,.55);background:radial-gradient(120% 140% at 8% 0%,rgba(255,196,120,.26) 0%,rgba(226,190,104,0) 58%),linear-gradient(160deg,#1d1720 0%,#0b0e14 72%)} #na56-vip.na56-k-stage{border-color:rgba(226,196,120,.5);background:radial-gradient(120% 140% at 88% 0%,rgba(120,170,255,.16) 0%,rgba(226,190,104,0) 55%),radial-gradient(120% 140% at 8% 0%,rgba(226,190,104,.2) 0%,rgba(226,190,104,0) 56%),linear-gradient(160deg,#141a27 0%,#0b0e14 72%)} #na56-vip .na56-vip-aur{position:absolute;border-radius:50%;pointer-events:none;filter:blur(2px);opacity:.55} #na56-vip .na56-aur1{left:-46px;top:-60px;width:220px;height:220px;background:radial-gradient(circle,rgba(255,226,155,.35) 0%,rgba(255,226,155,0) 70%)} #na56-vip .na56-aur2{right:-70px;bottom:-90px;width:260px;height:260px;background:radial-gradient(circle,rgba(226,190,104,.22) 0%,rgba(226,190,104,0) 70%)} #na56-vip .na56-vip-in{position:relative;z-index:1;display:flex;align-items:center;gap:18px;min-width:0} #na56-vip .na56-vip-ring{position:relative;flex:0 0 auto;display:block;width:112px;height:112px;border-radius:50%;padding:5px;background:conic-gradient(from 210deg,#8d6a2c,#f8e5b0,#e2be68,#8d6a2c,#fff6d8,#c99a45,#8d6a2c);box-shadow:0 0 0 1px rgba(255,236,180,.45),0 0 34px rgba(226,190,104,.6),0 18px 40px -14px rgba(0,0,0,.85)} #na56-vip .na56-vip-ring::after{content:\"\";position:absolute;inset:-9px;border-radius:50%;border:1px solid rgba(255,236,180,.5);animation:na56Ring 2.6s ease-in-out infinite} #na56-vip .na56-vip-img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 22%;border:2px solid #0b0e14;background:#151a24} @keyframes na56Ring{0%,100%{opacity:.3;transform:scale(.97)}50%{opacity:.9;transform:scale(1.04)}} #na56-vip .na56-vip-copy{display:block;min-width:0;flex:1 1 auto} #na56-vip .na56-vip-k{display:block;font-size:12px;font-weight:800;letter-spacing:.04em;color:#e9cd8b} #na56-vip .na56-vip-n{display:block;margin-top:4px;font-size:clamp(20px,2.6vw,28px);font-weight:900;line-height:1.22;letter-spacing:-.02em;word-break:keep-all;background:linear-gradient(180deg,#fff7e0 0%,#f4d78c 52%,#cfa24b 100%);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent} #na56-vip .na56-vip-s{display:block;margin-top:5px;font-size:12.5px;font-weight:600;line-height:1.5;color:#cdbf9c;word-break:keep-all} #na56-vip .na56-vip-act{position:relative;z-index:1;display:flex;align-items:center;gap:8px;margin-top:14px} #na56-vip .na56-vip-btn{display:inline-flex !important;align-items:center;gap:8px;margin:0;padding:10px 16px;border-radius:999px;border:1px solid rgba(255,236,180,.85);background:linear-gradient(180deg,#f9e9bd 0%,#e2be68 52%,#c69a45 100%);color:#231803 !important;font-family:inherit;font-size:13.5px !important;font-weight:900;letter-spacing:-.02em;line-height:1.2;cursor:pointer;-webkit-appearance:none;appearance:none;box-shadow:0 10px 24px -12px rgba(226,190,104,.9),inset 0 1px 0 rgba(255,255,255,.55);transition:transform .12s ease,box-shadow .16s ease} #na56-vip .na56-vip-btn:active{transform:scale(.97)} #na56-vip .na56-vip-btn .na56-vip-cnt{display:inline-block;min-width:20px;padding:1px 6px;border-radius:999px;background:rgba(35,24,3,.85);color:#ffe9b0;font-size:11.5px;font-weight:800;line-height:1.5;text-align:center} #na56-vip .na56-vip-btn.is-on{box-shadow:0 0 0 2px rgba(255,236,180,.35),0 10px 24px -12px rgba(226,190,104,.95)} #na56-vip .na56-vip-btn.is-on .na56-vip-cnt{background:#231803;color:#ffe9b0} @media (max-width:480px){ #na56-vip{padding:16px 14px 14px;border-radius:18px} #na56-vip .na56-vip-in{gap:13px} #na56-vip .na56-vip-ring{width:84px;height:84px;padding:4px} #na56-vip .na56-vip-k{font-size:11px} #na56-vip .na56-vip-n{font-size:19px} #na56-vip .na56-vip-s{font-size:11.5px} #na56-vip .na56-vip-btn{font-size:12.5px !important;padding:9px 13px} } /* --- 무음 1회성 황금 스포트라이트 · 콘페티 (무대 조명) --- */ #na51-fx .na56-beams{position:fixed;left:50%;top:0;width:100vw;height:100vh;margin-left:-50vw;overflow:hidden;pointer-events:none} #na51-fx .na56-beams i{position:absolute;top:-14%;left:50%;width:24vw;height:128vh;transform-origin:50% 0;background:linear-gradient(180deg,rgba(255,232,170,.5) 0%,rgba(255,232,170,.14) 46%,rgba(255,232,170,0) 78%);filter:blur(10px);opacity:0;animation:na56Beam 1.9s ease-out forwards} #na51-fx .na56-beams i:nth-child(1){transform:rotate(-32deg);animation-delay:.02s} #na51-fx .na56-beams i:nth-child(2){transform:rotate(-11deg);animation-delay:.08s} #na51-fx .na56-beams i:nth-child(3){transform:rotate(12deg);animation-delay:.05s} #na51-fx .na56-beams i:nth-child(4){transform:rotate(33deg);animation-delay:.1s} #na51-fx .na56-beams.na56-b-stage i{background:linear-gradient(180deg,rgba(196,222,255,.42) 0%,rgba(255,232,170,.18) 44%,rgba(255,232,170,0) 78%)} #na51-fx .na56-beams.na56-b-notice i{width:16vw;background:linear-gradient(180deg,rgba(255,232,170,.34) 0%,rgba(255,232,170,.08) 46%,rgba(255,232,170,0) 78%)} @keyframes na56Beam{0%{opacity:0}18%{opacity:.9}100%{opacity:0}} #na51-fx .na56-flash{position:fixed;left:50%;top:16%;width:72vmin;height:72vmin;margin:-36vmin 0 0 -36vmin;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,238,186,.5) 0%,rgba(255,220,140,.16) 42%,rgba(255,220,140,0) 70%);opacity:0;animation:na56Flash 1.3s ease-out forwards} @keyframes na56Flash{0%{opacity:0;transform:scale(.4)}22%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.25)}} @media (prefers-reduced-motion:reduce){#na51-fx .na56-beams,#na51-fx .na56-flash{display:none !important;animation:none !important}#na56-vip .na56-vip-ring::after{animation:none}} /* ===== v5.6 스티어링 추가 (2026-12-25): ① 내 픽 완료 = 선명한 레드(#dc2626~#ef4444)+흰 글씨+레드 글로우 ② 투표 팝업 줄바꿈 단어 단위 ===== */ #p5-root .p5-cta.is-mypick,#p5-root .p5-vote.is-mypick{border:1px solid rgba(255,255,255,.85) !important;color:#ffffff !important;background:linear-gradient(100deg,#dc2626 0%,#ef4444 22%,#f05252 42%,#ef4444 62%,#dc2626 82%,#ef4444 100%) !important;background-size:220% 100% !important;box-shadow:0 14px 30px -14px rgba(239,68,68,.95),0 0 24px -6px rgba(239,68,68,.8),inset 0 1px 0 rgba(255,255,255,.4) !important;animation:na53_shimmer 2.8s linear infinite;} #p5-root .p5-cta.is-mypick b,#p5-root .p5-vote.is-mypick b{color:#ffffff !important;font-weight:900 !important;text-shadow:0 1px 2px rgba(127,29,29,.6) !important;} #p5-root .p5-card:has(.p5-vote.is-mypick){border-color:rgba(239,68,68,.62) !important;} #p5-root .p5-pod:has(.p5-cta.is-mypick){border-color:rgba(239,68,68,.7) !important;} #na53-vote-pop .na53-vp-t,#na53-vote-pop .na53-vp-s,#na53-vote-pop .na55-vp-next,#na53-vote-pop .na55-vp-left{word-break:keep-all;word-wrap:break-word;} /* ===== v5.6 스티어링: 4~20위 등수 숫자 잘림 수리 — 등수 열 48px(44px)·기본 간격 14px ===== */ @media (min-width:769px){ #p5-root .p5-card{grid-template-columns:48px 54px minmax(min-content,.6fr) minmax(0,1.6fr) auto !important;column-gap:14px !important;} #p5-root .p5-crk{font-size:24px !important;line-height:1.05 !important;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap;} } @media (min-width:769px) and (max-width:1099px){ #p5-root .p5-card{grid-template-columns:44px 46px minmax(min-content,.55fr) minmax(0,1.6fr) auto !important;column-gap:12px !important;} #p5-root .p5-crk{font-size:21px !important;} } @media screen and (max-width:768px){ #p5-root .p5-crk{flex:0 0 26px !important;font-size:19px !important;white-space:nowrap;} #p5-root .p5-ctop{gap:10px !important;} }";
  var CSS562="/* ===== v5.6.2 전광판 상단 3열 칼수평 — ● LIVE | 남은시간 +20% | 집계 중 37,112 표 ===== */#na51-total .na51-head{position:relative;display:grid !important;grid-template-columns:1fr auto 1fr !important;align-items:center !important;justify-content:normal !important;flex-wrap:nowrap !important;column-gap:12px !important;row-gap:0 !important;padding:12px 18px 12px !important;}#na51-total .na51-head .na51-live{grid-column:1;grid-row:1;justify-self:start;align-self:center;order:0;flex:0 0 auto !important;margin-top:0 !important;}#na51-total .na51-head #na-v49-cd{grid-column:1 / -1;grid-row:1;display:grid !important;grid-template-columns:1fr auto 1fr !important;align-items:center !important;justify-content:normal !important;gap:0 !important;width:100% !important;min-width:0 !important;margin:0 !important;padding:0 !important;border:0 !important;background:none !important;box-shadow:none !important;order:0;}#na51-total .na51-head #na-v49-cd .na49-cd-l{grid-column:2;grid-row:1;justify-self:center;align-self:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;flex:none;min-width:0;}#na51-total .na51-head #na-v49-cd .na49-lab{display:inline-flex;align-items:center;justify-content:center;gap:5px;font-size:12px;line-height:1;letter-spacing:.06em;}#na51-total .na51-head #na-v49-cd .na49-segs{gap:5px;}#na51-total .na51-head #na-v49-cd .na49-seg{gap:4px;}#na51-total .na51-head #na-v49-cd .na49-num{width:50px;height:43px;font-size:27.5px;border-radius:10px;}#na51-total .na51-head #na-v49-cd .na49-col{height:43px;font-size:18px;margin:0;}#na51-total .na51-head #na-v49-cd .na49-unit{font-size:11px;line-height:1;}#na51-total .na51-head #na-v49-cd .na49-cd-r{grid-column:3;grid-row:1;justify-self:end;align-self:center;display:flex;flex-direction:row;align-items:center;gap:6px;flex:none;}#na51-total .na51-head #na-v49-cd .na49-cd-r::before{content:none !important;display:none !important;}#na51-total .na51-head #na-v49-cd .na49-vlab{font-size:10.5px;line-height:1;gap:5px;}#na51-total .na51-head #na-v49-cd .na49-vrow{gap:4px;align-items:center;}#na51-total .na51-head #na-v49-cd .na49-vnum{font-size:24px;line-height:1;}#na51-total .na51-head #na-v49-cd .na49-vunit{font-size:11px;line-height:1;}@media (max-width:700px){#na51-total .na51-head{grid-template-columns:1fr auto 1fr !important;row-gap:7px !important;column-gap:8px !important;padding:11px 14px 8px !important;}#na51-total .na51-head #na-v49-cd{display:contents !important;}#na51-total .na51-head #na-v49-cd .na49-cd-l{grid-column:1 / -1;grid-row:1;justify-self:center;}#na51-total .na51-head .na51-live{grid-column:1;grid-row:2;justify-self:start;}#na51-total .na51-head #na-v49-cd .na49-cd-r{grid-column:3;grid-row:2;justify-self:end;}}@media (max-width:640px){#na51-total .na51-head{padding:10px 12px 8px !important;row-gap:6px !important;}#na51-total .na51-head #na-v49-cd .na49-lab{font-size:9.5px;gap:4px;}#na51-total .na51-head #na-v49-cd .na49-lab i{width:4px;height:4px;}#na51-total .na51-head #na-v49-cd .na49-segs{gap:3px;}#na51-total .na51-head #na-v49-cd .na49-seg{gap:3px;}#na51-total .na51-head #na-v49-cd .na49-num{width:30px;height:31px;font-size:18.5px;border-radius:7px;}#na51-total .na51-head #na-v49-cd .na49-col{height:31px;font-size:12px;}#na51-total .na51-head #na-v49-cd .na49-unit{font-size:9px;}#na51-total .na51-head #na-v49-cd .na49-vlab{font-size:9.5px;}#na51-total .na51-head #na-v49-cd .na49-vnum{font-size:21px;}#na51-total .na51-head #na-v49-cd .na49-vunit{font-size:10px;}}@media (max-width:379px){#na51-total .na51-head{padding:9px 10px 7px !important;}#na51-total .na51-head #na-v49-cd .na49-lab{display:inline-flex;font-size:8.5px;}#na51-total .na51-head #na-v49-cd .na49-num{width:26px;height:27px;font-size:16px;}#na51-total .na51-head #na-v49-cd .na49-col{height:27px;font-size:11px;}#na51-total .na51-head #na-v49-cd .na49-unit{font-size:8.5px;}#na51-total .na51-head #na-v49-cd .na49-vlab{font-size:8.5px;}#na51-total .na51-head #na-v49-cd .na49-vnum{font-size:18px;}#na51-total .na51-head #na-v49-cd .na49-vunit{font-size:9px;}}";
  var CSS563="#awards-container #na563-plate.na563-plate{position:relative;display:block;width:100%;margin:0 auto;padding:34px 30px 34px;box-sizing:border-box;background:radial-gradient(110% 60% at 50% -8%,rgba(230,199,117,.055) 0%,rgba(0,0,0,0) 58%),#050506;border:1px solid rgba(214,181,110,.34);border-radius:24px;box-shadow:inset 0 1px 0 rgba(255,240,200,.07),inset 0 0 0 1px rgba(0,0,0,.55),0 26px 70px rgba(0,0,0,.72);overflow:hidden;}#awards-container #na563-plate > .awards-title{display:flex !important;flex-wrap:wrap !important;align-items:center !important;justify-content:center !important;width:100% !important;margin:0 !important;padding:0 !important;}#awards-container #na563-plate > .awards-title .title{display:flex !important;flex:1 1 100% !important;align-items:center !important;justify-content:center !important;width:100% !important;margin:0 !important;padding:0 !important;}#awards-container #na563-plate .na563-eyebrow{display:flex !important;align-items:center !important;justify-content:center !important;gap:11px !important;flex:0 0 100% !important;width:100% !important;height:32px !important;margin:0 auto 12px !important;padding:0 !important;}#awards-container #na563-plate .na563-eyebrow > .today{display:inline-flex !important;align-items:center !important;justify-content:center !important;width:auto !important;height:auto !important;flex:0 0 auto !important;margin:0 !important;padding:0 !important;background:transparent !important;background-color:transparent !important;border-radius:0 !important;font-family:'Righteous',cursive !important;font-weight:400 !important;font-size:30px !important;line-height:1 !important;letter-spacing:.035em !important;color:#E6C775 !important;text-shadow:0 0 20px rgba(230,199,117,.32),0 1px 0 rgba(0,0,0,.8) !important;}#awards-container #na563-plate .na563-eyebrow .na563-dia{font-style:normal;font-size:9px;line-height:1;color:rgba(230,199,117,.78);transform:translateY(1px);}#awards-container #na563-plate .na563-eyebrow .na563-dia::before{content:'◆';}#awards-container #na563-plate .na563-eyebrow .na563-live{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:12px;line-height:1;letter-spacing:.24em;color:#E6C775;text-indent:.24em;}#awards-container #na563-plate .na563-eyebrow .na563-live::after{content:'LIVE';}#awards-container #na563-plate .na563-eyebrow .na563-dot{width:7px;height:7px;border-radius:50%;background:#E6C775;box-shadow:0 0 10px rgba(230,199,117,.85),0 0 2px rgba(255,243,204,.9);animation:na563-pulse 2.4s ease-in-out infinite;}@keyframes na563-pulse{0%,100%{opacity:1}50%{opacity:.7}}#awards-container #na563-plate > .awards-info{display:flex !important;flex-wrap:wrap !important;align-items:center !important;width:100% !important;margin:0 !important;padding:0 !important;}#awards-container #na563-plate > .awards-info .info-item.counter{display:flex !important;justify-content:center !important;align-items:center !important;flex:1 1 100% !important;flex-wrap:nowrap !important;width:100% !important;margin:42px auto 0 !important;padding:0 !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group{display:flex !important;align-items:center !important;flex:0 0 auto !important;flex-wrap:nowrap !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group:not(:first-child){margin-left:30px !important;padding-left:30px !important;border-left:1px solid rgba(255,255,255,.12) !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group.vote-count{padding-right:10px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']{display:block;font-size:33px !important;line-height:1 !important;color:rgba(255,255,255,.75) !important;font-style:normal;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']::before{display:inline-block;font-family:'fontello';font-style:normal;font-weight:400;line-height:1;width:1em;text-align:center;}#awards-container #na563-plate > .awards-info .info-item.counter .count{padding-left:16px !important;line-height:1 !important;text-align:left !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > span{display:block !important;font-size:15px !important;font-weight:400 !important;color:rgba(255,255,255,.75) !important;line-height:1.4 !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong{display:block !important;margin-top:10px !important;font-size:20px !important;font-weight:700 !important;line-height:1 !important;color:#E6C775 !important;font-variant-numeric:tabular-nums;text-shadow:0 0 16px rgba(230,199,117,.18);}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong.award-point{color:#E6C775 !important;}#awards-container #na563-plate > .awards-info .notice{width:100% !important;margin:0 !important;padding-top:22px !important;font-size:13px !important;font-weight:300 !important;line-height:1.5 !important;color:#FFE7BF !important;text-align:center !important;white-space:nowrap !important;letter-spacing:-.005em !important;}#awards-container #na563-plate > .awards-info .notice .point-text{animation:na563-blink 3s step-end infinite !important;font-weight:400 !important;}@keyframes na563-blink{50%{color:#E6C775}}#awards-container #na563-plate > .awards-info .dn-btn{width:100% !important;margin:18px auto 0 !important;text-align:center !important;font-size:0 !important;}#awards-container #na563-plate > .awards-info .dn-btn > a.na563-pill{display:inline-flex !important;align-items:center !important;justify-content:center !important;gap:10px !important;height:44px !important;min-width:166px !important;width:auto !important;padding:0 18px 0 15px !important;margin:0 5px !important;border-radius:999px !important;border:1px solid rgba(190,162,96,.58) !important;background:linear-gradient(180deg,rgba(243,224,156,.13) 0%,rgba(190,162,96,.05) 46%,rgba(12,13,16,.34) 100%) !important;box-shadow:inset 0 1px 0 rgba(255,246,220,.18),inset 0 -1px 0 rgba(0,0,0,.5),0 8px 18px rgba(0,0,0,.42),0 0 22px rgba(243,224,156,.06) !important;color:#F1E4C4 !important;text-decoration:none !important;vertical-align:middle !important;letter-spacing:0 !important;box-sizing:border-box !important;line-height:1 !important;}#awards-container #na563-plate .dn-btn > a.na563-pill .na563-pico{display:inline-flex;width:19px;height:19px;color:#E8D295;flex:0 0 auto;}#awards-container #na563-plate .dn-btn > a.na563-pill .na563-pico svg{display:block;width:100%;height:100%;}#awards-container #na563-plate .dn-btn > a.na563-pill .na563-pt{display:flex;flex-direction:column;line-height:1;gap:3.5px;text-align:left;}#awards-container #na563-plate .dn-btn > a.na563-pill small{font-family:'Noto Sans KR',sans-serif;font-weight:500;font-size:8px;letter-spacing:.16em;color:#BBA77A;white-space:nowrap;}#awards-container #na563-plate .dn-btn > a.na563-pill b{font-family:'Noto Sans KR',sans-serif;font-weight:700;font-size:15px;letter-spacing:.01em;color:#F6ECD6;white-space:nowrap;}@media (max-width:1099px) and (min-width:901px){#awards-container #na563-plate > .awards-info .notice{font-size:12.3px !important;}}@media (max-width:900px){#awards-container #na563-plate.na563-plate{padding:30px 24px 30px;}#awards-container #na563-plate > .awards-info .info-item.counter{margin-top:34px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group:not(:first-child){margin-left:16px !important;padding-left:16px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group.vote-count{padding-right:6px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']{font-size:26px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count{padding-left:10px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > span{font-size:13px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong{font-size:17px !important;}#awards-container #na563-plate > .awards-info .notice{white-space:normal !important;word-break:keep-all;}}@media (max-width:640px){#awards-container #na563-plate.na563-plate{padding:24px 16px 22px;border-radius:20px;}#awards-container #na563-plate .na563-eyebrow{height:24px !important;gap:8px !important;margin:0 auto 10px !important;}#awards-container #na563-plate .na563-eyebrow > .today{font-size:23px !important;}#awards-container #na563-plate .na563-eyebrow .na563-dia{font-size:7px;}#awards-container #na563-plate .na563-eyebrow .na563-live{font-size:10px;gap:5px !important;}#awards-container #na563-plate .na563-eyebrow .na563-dot{width:6px;height:6px;}#awards-container #na563-plate > .awards-title .title{display:block !important;text-align:center !important;}#awards-container #na563-plate > .awards-title .title > .state{display:inline-block !important;padding:6px 8px !important;font-size:12px !important;line-height:1.35 !important;vertical-align:middle !important;transform:translateY(3px) !important;}#awards-container #na563-plate > .awards-title .title .field-box{display:inline-block !important;position:relative !important;top:6px !important;width:auto !important;margin:0 0 0 8px !important;padding-top:0 !important;font-size:30px !important;line-height:1 !important;vertical-align:middle !important;}#awards-container #na563-plate > .awards-title .title > strong{display:block !important;width:100% !important;margin:10px 0 0 !important;padding-top:0 !important;font-size:30px !important;font-weight:400 !important;text-align:center !important;}#awards-container #na563-plate > .awards-title .title > strong span{letter-spacing:.08rem !important;font-size:35px !important;}#awards-container #na563-plate > .awards-info .info-item.counter{margin-top:26px !important;padding:0 !important;flex-wrap:nowrap !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group:not(:first-child){margin-left:4px !important;padding-left:4px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group.vote-count{padding-right:8px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']{font-size:21px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count{padding-left:4px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > span{font-size:12px !important;line-height:1.35 !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong{margin-top:6px !important;font-size:15px !important;}#awards-container #na563-plate > .awards-info .notice{padding-top:20px !important;font-size:13px !important;line-height:1.62 !important;white-space:normal !important;word-break:keep-all !important;}#awards-container #na563-plate > .awards-info .notice .m-txt{display:block;}#awards-container #na563-plate > .awards-info .dn-btn{margin-top:16px !important;}#awards-container #na563-plate > .awards-info .dn-btn > a.na563-pill{height:40px !important;min-width:0 !important;gap:8px !important;padding:0 14px 0 12px !important;margin:0 4px !important;}#awards-container #na563-plate .dn-btn > a.na563-pill .na563-pico{width:16px;height:16px;}#awards-container #na563-plate .dn-btn > a.na563-pill .na563-pt{gap:3px;}#awards-container #na563-plate .dn-btn > a.na563-pill small{font-size:7px;letter-spacing:.14em;}#awards-container #na563-plate .dn-btn > a.na563-pill b{font-size:13.5px;}}@media (max-width:379px){#awards-container #na563-plate.na563-plate{padding:22px 12px 20px;}#awards-container #na563-plate .na563-eyebrow > .today{font-size:21px !important;}#awards-container #na563-plate > .awards-title .title > .state{font-size:11px !important;}#awards-container #na563-plate > .awards-title .title .field-box{font-size:26px !important;}#awards-container #na563-plate > .awards-title .title > strong{font-size:26px !important;}#awards-container #na563-plate > .awards-title .title > strong span{font-size:30px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group:not(:first-child){margin-left:3px !important;padding-left:3px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']{font-size:17px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count{padding-left:3px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > span{font-size:10.5px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong{font-size:13px !important;}#awards-container #na563-plate > .awards-info .notice{font-size:12.5px !important;}#awards-container #na563-plate > .awards-info .dn-btn > a.na563-pill{height:38px !important;padding:0 11px 0 10px !important;gap:7px !important;margin:0 3px !important;}#awards-container #na563-plate .dn-btn > a.na563-pill .na563-pico{width:14px;height:14px;}#awards-container #na563-plate .dn-btn > a.na563-pill b{font-size:12.5px;}#awards-container #na563-plate .dn-btn > a.na563-pill small{font-size:6.5px;letter-spacing:.1em;}}";
  var CSS58="#awards-container #na563-plate.na563-plate{background:transparent !important;background-image:none !important;border:0 !important;border-radius:0 !important;box-shadow:none !important;padding:18px 0 24px !important;overflow:visible !important;}@media (max-width:640px){#awards-container #na563-plate.na563-plate{padding:14px 0 20px !important;}}@media (max-width:379px){#awards-container #na563-plate.na563-plate{padding:12px 0 18px !important;}}body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills::before,body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills::after{display:none !important;content:none !important;}@media (min-width:1100px){body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills{display:flex !important;flex-wrap:nowrap !important;justify-content:center !important;align-items:center !important;gap:5px !important;width:100% !important;max-width:100% !important;box-sizing:border-box !important;}body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills > a.button{flex:0 0 auto !important;height:34px !important;padding:0 9px !important;margin:0 !important;font-size:12px !important;line-height:1 !important;letter-spacing:-.03em !important;white-space:nowrap !important;box-sizing:border-box !important;}}@media (min-width:641px) and (max-width:1099px){body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills{display:grid !important;grid-template-columns:repeat(6,minmax(0,1fr)) !important;gap:6px !important;width:100% !important;box-sizing:border-box !important;}body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills > a.button{display:flex !important;align-items:center !important;justify-content:center !important;width:100% !important;min-width:0 !important;height:34px !important;padding:0 4px !important;margin:0 !important;font-size:11.5px !important;letter-spacing:-.03em !important;white-space:nowrap !important;box-sizing:border-box !important;}body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills > #na52-fab{grid-row:3 !important;grid-column:5 / span 2 !important;justify-self:end !important;width:auto !important;white-space:nowrap !important;margin:0 !important;}}@media (max-width:640px){body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills{display:grid !important;grid-template-columns:repeat(4,minmax(0,1fr)) !important;gap:6px !important;width:100% !important;box-sizing:border-box !important;}body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills > a.button{display:flex !important;align-items:center !important;justify-content:center !important;width:100% !important;min-width:0 !important;height:34px !important;padding:0 2px !important;margin:0 !important;font-size:11px !important;letter-spacing:-.04em !important;white-space:nowrap !important;box-sizing:border-box !important;}body.na56-bbs #award-wrap .flex-cell.body .button-group.category.na58-pills > #na52-fab{grid-row:4 !important;grid-column:3 / span 2 !important;justify-self:end !important;width:auto !important;white-space:nowrap !important;margin:0 !important;}}#na56-vip .na58-vip-r{position:relative;z-index:2;display:flex;align-items:center;gap:12px;margin-top:14px;}#na56-vip .na58-ve{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:0 0 auto;width:56px;height:64px;border-radius:12px;border:1px solid rgba(240,206,130,.65);background:linear-gradient(180deg,rgba(255,236,180,.16),rgba(226,190,104,.05) 46%,rgba(8,10,14,.55));box-shadow:inset 0 1px 0 rgba(255,246,220,.22),0 10px 22px -12px rgba(0,0,0,.9);line-height:1;}#na56-vip .na58-ve em{font-style:normal;font-size:9.5px;font-weight:800;letter-spacing:.16em;color:#E6C775;text-indent:.16em;}#na56-vip .na58-ve b{margin:2px 0 3px;font-size:23px;font-weight:900;line-height:1;letter-spacing:-.02em;color:#FFF3D2;font-variant-numeric:tabular-nums;}#na56-vip .na58-ve i{font-style:normal;font-size:9.5px;font-weight:700;color:#c9b47e;letter-spacing:.04em;}#na56-vip .na58-vm{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0;}#na56-vip .na58-dd{display:inline-flex;align-items:center;justify-content:center;height:24px;padding:0 11px;border-radius:999px;border:1px solid rgba(230,199,117,.5);background:rgba(230,199,117,.1);color:#F7E3A8;font-size:12px;font-weight:800;letter-spacing:.05em;white-space:nowrap;}#na56-vip .na58-dd.is-today{border-color:rgba(255,236,180,.9);background:linear-gradient(180deg,#f9e9bd 0%,#e2be68 55%,#c69a45 100%);color:#231803;box-shadow:0 8px 18px -10px rgba(226,190,104,.9);}#na56-vip .na58-dd.is-live{color:#d9cba8;}#na56-vip .na58-vgo{display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 14px;border-radius:999px;border:1px solid rgba(230,199,117,.62);background:linear-gradient(180deg,rgba(243,224,156,.12) 0%,rgba(12,13,16,.4) 100%);color:#F4DFA6 !important;font-size:12.5px;font-weight:800;letter-spacing:-.01em;line-height:1;text-decoration:none !important;white-space:nowrap;box-shadow:inset 0 1px 0 rgba(255,246,220,.16),0 8px 18px rgba(0,0,0,.38);}#na56-vip .na58-vgo:hover{background:linear-gradient(180deg,rgba(243,224,156,.22) 0%,rgba(12,13,16,.5) 100%);}#na56-vip .na58-vgo i{font-style:normal;color:#E6C775;}@media (min-width:761px){body.na56-bbsview #na56-vip[data-na58='1']{display:grid !important;grid-template-columns:minmax(0,1fr) auto !important;column-gap:22px !important;align-items:center !important;}body.na56-bbsview #na56-vip[data-na58='1'] > .na56-vip-in{grid-column:1;grid-row:1;}body.na56-bbsview #na56-vip[data-na58='1'] > .na56-vip-act{grid-column:1;grid-row:2;}body.na56-bbsview #na56-vip[data-na58='1'] > .na58-vip-r{grid-column:2;grid-row:1 / span 2;justify-self:end;margin-top:0;}}#na56-vip .na58-emblem .na58-emblem-img{object-fit:contain !important;object-position:50% 50% !important;padding:5px 0 0 !important;background:radial-gradient(circle at 50% 40%,#1a2233 0%,#0b0e14 72%) !important;}@media (max-width:640px){#na56-vip[data-na58='1'] .na58-vip-r{gap:10px;margin-top:12px;}#na56-vip .na58-ve{width:48px;height:56px;border-radius:10px;}#na56-vip .na58-ve em{font-size:8.5px;}#na56-vip .na58-ve b{font-size:20px;}#na56-vip .na58-ve i{font-size:8.5px;}#na56-vip .na58-dd{height:22px;font-size:11px;padding:0 9px;}#na56-vip .na58-vgo{height:32px;font-size:12px;padding:0 12px;}}#na58-yt{position:relative;box-sizing:border-box;width:100%;max-width:860px;margin:14px auto 0;padding:18px 20px 20px;border-radius:18px;border:1px solid rgba(232,198,117,.30);background:radial-gradient(120% 90% at 50% 0%,rgba(232,198,117,.08) 0%,rgba(232,198,117,0) 60%),linear-gradient(180deg,#0e1118 0%,#090b0f 100%);color:#E9E4D6;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;letter-spacing:-.02em;text-align:left;}#na58-yt .ny-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 0 13px;padding:0 2px;}#na58-yt .ny-ttl{display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:800;letter-spacing:-.01em;color:#F7E3A8;text-shadow:0 0 16px rgba(232,198,117,.28);}#na58-yt .ny-ttl b{font-weight:900;}#na58-yt .ny-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#E8C675;box-shadow:0 0 10px rgba(232,198,117,.8);}#na58-yt .ny-sub{font-size:11px;font-weight:600;color:rgba(233,228,214,.5);white-space:nowrap;}#na58-yt .ny-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;}#na58-yt .ny-card{position:relative;display:block;border-radius:14px;overflow:hidden;border:1px solid rgba(232,198,117,.26);background:#0b0e14;color:inherit !important;text-decoration:none !important;box-shadow:0 18px 36px -24px rgba(0,0,0,.95);transition:transform .18s ease,border-color .18s ease;}#na58-yt .ny-card:hover{transform:translateY(-2px);border-color:rgba(232,198,117,.55);}#na58-yt .ny-ph{position:relative;display:block;width:100%;aspect-ratio:16 / 9;overflow:hidden;background:#10131a;}#na58-yt .ny-ph img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s ease;}#na58-yt .ny-card:hover .ny-ph img{transform:scale(1.04);}#na58-yt .ny-ph::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,0) 46%,rgba(6,7,10,.70) 100%);}#na58-yt .ny-ch{position:absolute;left:10px;top:10px;z-index:2;display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:999px;border:1px solid rgba(232,198,117,.62);background:rgba(8,10,14,.72);color:#F7E3A8;font-size:10.5px;font-weight:800;letter-spacing:.02em;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);}#na58-yt .ny-no{position:absolute;right:11px;top:10px;z-index:2;font-size:10px;font-weight:800;letter-spacing:.16em;color:rgba(255,243,210,.72);}#na58-yt .ny-body{display:block;padding:10px 12px 12px;}#na58-yt .ny-t{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:37px;font-size:13px;font-weight:700;line-height:1.42;color:#F1ECDD;word-break:keep-all;}#na58-yt .ny-go{display:inline-flex;align-items:center;gap:4px;margin-top:7px;font-size:10.5px;font-weight:700;letter-spacing:.02em;color:rgba(232,198,117,.78);}#na58-yt .ny-go i{font-style:normal;}@media (max-width:700px){#na58-yt{margin-top:12px;padding:14px 0 12px;border-radius:14px;}#na58-yt .ny-head{padding:0 14px;margin-bottom:10px;}#na58-yt .ny-ttl{font-size:13.5px;}#na58-yt .ny-sub{font-size:10px;}#na58-yt .ny-row{display:flex;gap:10px;overflow-x:auto;padding:0 14px 4px;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;}#na58-yt .ny-row::-webkit-scrollbar{display:none;}#na58-yt .ny-card{flex:0 0 82%;max-width:82%;scroll-snap-align:start;}#na58-yt .ny-t{font-size:12.5px;}}";
  var CSS581="#awards-container #na563-plate > .awards-info .notice{white-space:normal !important;font-size:14.5px !important;font-weight:400 !important;line-height:1.5 !important;letter-spacing:-.01em !important;color:#FFEBC8 !important;padding-top:16px !important;text-shadow:0 0 14px rgba(255,231,191,.10) !important;}#awards-container #na563-plate > .awards-info .notice .na581-n1,#awards-container #na563-plate > .awards-info .notice .na581-n2{display:block !important;white-space:normal !important;word-break:keep-all !important;}#awards-container #na563-plate > .awards-info .dn-btn{margin-top:14px !important;}@media (max-width:640px){#awards-container #na563-plate > .awards-info .notice{padding-top:18px !important;font-size:15px !important;}#awards-container #na563-plate > .awards-info .dn-btn{margin-top:16px !important;}}@media (max-width:379px){#awards-container #na563-plate > .awards-info .notice{font-size:14px !important;}}@media (max-width:340px){#awards-container #na563-plate > .awards-info .notice{font-size:12.5px !important;}}@media (max-width:640px){#awards-container #na563-plate > .awards-title .title > .state{font-size:16.7px !important;padding:7px 10px !important;line-height:1.35 !important;transform:translateY(4px) !important;}#awards-container #na563-plate > .awards-title .title .field-box{font-size:41.7px !important;margin:0 0 0 10px !important;top:8px !important;}#awards-container #na563-plate > .awards-title .title > strong{font-size:41.7px !important;margin:12px 0 0 !important;line-height:1.06 !important;text-wrap:balance !important;}#awards-container #na563-plate > .awards-title .title > strong span{font-size:48.7px !important;}}@media (max-width:379px){#awards-container #na563-plate > .awards-title .title > .state{font-size:15.2px !important;}#awards-container #na563-plate > .awards-title .title .field-box{font-size:36px !important;}#awards-container #na563-plate > .awards-title .title > strong{font-size:36px !important;}#awards-container #na563-plate > .awards-title .title > strong span{font-size:41.8px !important;}}@media (max-width:640px){#awards-container #na563-plate > .awards-info .info-item.counter{width:calc(100% + 20px) !important;margin-left:-10px !important;margin-right:-10px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group:not(:first-child){margin-left:7px !important;padding-left:7px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group.vote-count{padding-right:0 !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']{font-size:23.4px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count{padding-left:4px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > span{font-size:14.4px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong{font-size:17.6px !important;margin-top:7px !important;}}@media (max-width:379px){#awards-container #na563-plate > .awards-info .info-item.counter{width:calc(100% + 20px) !important;margin-left:-10px !important;margin-right:-10px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group:not(:first-child){margin-left:6px !important;padding-left:6px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group.vote-count{padding-right:0 !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']{font-size:21px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count{padding-left:4px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > span{font-size:13px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong{font-size:17px !important;margin-top:6px !important;}}@media (max-width:340px){#awards-container #na563-plate > .awards-info .info-item.counter{width:calc(100% + 20px) !important;margin-left:-10px !important;margin-right:-10px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group:not(:first-child){margin-left:5px !important;padding-left:5px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group.vote-count{padding-right:0 !important;}#awards-container #na563-plate > .awards-info .info-item.counter .group > i[class*='icon-']{font-size:19px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count{padding-left:3px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > span{font-size:12px !important;}#awards-container #na563-plate > .awards-info .info-item.counter .count > strong{font-size:14.4px !important;margin-top:6px !important;}}@media (max-width:640px){#na53-note{left:12px !important;right:12px !important;width:auto !important;max-width:none !important;padding:8px 36px 8px 12px !important;border-radius:14px !important;}#na53-note .na53-note-t{font-size:11.5px !important;}#na53-note .na53-note-m{font-size:12.5px !important;margin-top:2px !important;}#na53-note .na53-note-n{font-size:10px !important;margin-top:1px !important;}#na53-note .na53-note-x{right:6px !important;top:50% !important;width:24px !important;height:24px !important;margin-top:-12px !important;}}";
  var CSS582="@media (max-width:640px){#na52-fab{transition:opacity .2s ease, transform .2s ease, visibility 0s linear 0s !important;}body.na582-fabtop #na52-fab:not(.na56-docked){opacity:0 !important;visibility:hidden !important;pointer-events:none !important;transform:translateY(12px) !important;transition:opacity .2s ease, transform .2s ease, visibility 0s linear .2s !important;}}";
  var CSS584="@media (max-width:640px){body #awards-container #na563-plate > .awards-info .info-item.counter{display:grid !important;grid-template-columns:repeat(3,minmax(0,1fr)) !important;align-items:center !important;justify-items:stretch !important;gap:0 !important;box-sizing:border-box !important;width:100% !important;max-width:100% !important;margin-left:0 !important;margin-right:0 !important;padding:0 8px !important;overflow:hidden !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group{display:flex !important;align-items:center !important;justify-content:center !important;flex:initial !important;min-width:0 !important;width:auto !important;max-width:100% !important;margin-left:0 !important;padding-left:0 !important;padding-right:0 !important;border-left:0 !important;box-sizing:border-box !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group:not(:first-child){margin-left:0 !important;padding-left:5px !important;border-left:1px solid rgba(255,255,255,.12) !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group > i[class*='icon-']{flex:0 0 auto !important;font-size:clamp(12.5px,3.6vw,15px) !important;line-height:1 !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group > .count{flex:0 1 auto !important;min-width:0 !important;padding-left:4px !important;line-height:1 !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group .count > span{font-size:clamp(10px,3vw,12.5px) !important;line-height:1.35 !important;white-space:nowrap !important;letter-spacing:-.025em !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group .count > strong{margin-top:5px !important;font-size:clamp(10.5px,3.4vw,16px) !important;line-height:1 !important;white-space:nowrap !important;letter-spacing:-.03em !important;font-variant-numeric:tabular-nums !important;}}@media (max-width:340px){body #awards-container #na563-plate > .awards-info .info-item.counter{padding:0 2px !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group:not(:first-child){padding-left:3px !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group > i[class*='icon-']{font-size:11.5px !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group > .count{padding-left:2px !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group .count > span{font-size:10px !important;}body #awards-container #na563-plate > .awards-info .info-item.counter > .group .count > strong{font-size:10.5px !important;}}";
  var CSS585="@media (min-width:769px){#p5-root .p5-rchip{flex:0 0 auto !important;max-width:none !important;width:auto !important;min-width:0 !important;}#p5-root .p5-cmid{flex-wrap:wrap !important;row-gap:5px !important;align-content:center !important;}}@media (min-width:769px) and (max-width:1099px){#p5-root .p5-rchip{flex:0 0 auto !important;max-width:none !important;width:auto !important;}}@media (max-width:768px){#p5-root .p5-rchip{flex:0 0 auto !important;max-width:none !important;width:auto !important;}#p5-root .p5-cj{flex:0 1 auto !important;min-width:0 !important;overflow:hidden !important;text-overflow:ellipsis !important;}}";
  var CSS586="/* v5.8.6 ① 전 후보 2줄 칼각(득표수+% / 역전 배지) ② 화보 아래 빈 구분선 2줄 제거 ④ 투표 응답 대기 잠금 */#p5-root .p5-cmid{flex-wrap:wrap !important;row-gap:0 !important;align-content:center !important;align-items:center !important;}#p5-root .p5-cmid::before{content:'';order:2;flex:0 0 100% !important;width:100%;height:0;min-height:0;margin:0;padding:0;border:0;pointer-events:none;}#p5-root .p5-cmid>.p5-cv,#p5-root .p5-cmid>.p5-cpct2,#p5-root .p5-cmid>.p5-cj{order:1;}#p5-root .p5-cmid>.p5-rchip{order:3;flex:0 0 auto !important;width:auto !important;max-width:100% !important;min-width:0 !important;margin-left:0 !important;margin-top:3px !important;justify-self:start !important;align-self:center !important;}#p5-root[data-na586-busy] .p5-vote,#p5-root[data-na586-busy] .p5-cta{pointer-events:none !important;cursor:progress !important;}#p5-root[data-na586-busy] .p5-vote{opacity:.72 !important;}#p5-root [data-na586-busy='1']{pointer-events:none !important;cursor:progress !important;}#month-select>#na58-yt~div:empty[style*='border-top:1px solid rgba(255,255,255,.35)']{display:none !important;}#p5-root .p5-cmid>.p5-rchip{overflow:hidden !important;}#p5-root .p5-cmid>.p5-rchip>.p5-rtx{display:block;flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}@media (min-width:769px){#p5-root .p5-card{grid-template-columns:42px 54px minmax(0,.6fr) minmax(0,1.6fr) auto !important;}}@media (min-width:769px) and (max-width:1099px){#p5-root .p5-card{grid-template-columns:38px 46px minmax(0,.55fr) minmax(0,1.6fr) auto !important;}}";
  var CSS587="/* v5.8.7 투표 완료 팝업 3단 — 제목 / {후보명}님께 마음이 전달되었어요 / 골드 강조 다음 투표는 HH시 MM분 이후 */#na53-vote-pop .na53-vp-t{font-size:18px;line-height:1.3;}#na53-vote-pop .na53-vp-s .na587-p2{display:block;font-size:14px;font-weight:800;color:#F4E6C8;line-height:1.55;word-break:keep-all;}#na53-vote-pop .na53-vp-s .na587-next{display:block;margin-top:8px;padding:7px 10px 6px;border-radius:10px;border:1px solid rgba(232,198,117,.6);background:linear-gradient(180deg,rgba(232,198,117,.2) 0%,rgba(232,198,117,.06) 100%);box-shadow:inset 0 1px 0 rgba(255,244,214,.16);font-size:clamp(13px,4.2vw,15.5px);font-weight:900;color:#FFE9B0;line-height:1.3;letter-spacing:-.01em;white-space:nowrap;word-break:keep-all;}";
  var CSS588="/* ===== v5.8.8 무음 맥시멈 축하 효과 — 전 순위 100% 동일 5종 풀세트 (오디오 0건) ===== */#na588-fx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10050;display:block;}#na588-rings,#na588-layer{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:10050;}.na588-ring{position:fixed;display:block;border-radius:20px;border:2px solid rgba(255,228,150,.95);box-shadow:0 0 18px rgba(255,214,120,.85),inset 0 0 18px rgba(255,214,120,.34),0 0 2px rgba(255,244,210,.9);pointer-events:none;will-change:transform,opacity;animation:na588Ring .9s cubic-bezier(.2,.7,.25,1) forwards;}.na588-ring.r2{animation-duration:1.12s;animation-delay:.16s;}@keyframes na588Ring{0%{transform:scale(1);opacity:.96}65%{opacity:.5}100%{transform:scale(1.08);opacity:0}}.na588-plus{position:fixed;display:block;font-family:'Apple SD Gothic Neo','Noto Sans KR','Malgun Gothic',Arial,sans-serif;font-weight:900;font-size:19px;line-height:1;letter-spacing:-.02em;color:#FFE9A8;-webkit-text-fill-color:transparent;background:linear-gradient(180deg,#FFFBE8 0%,#FFE08A 42%,#E0A63C 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 0 7px rgba(255,206,110,.95));white-space:nowrap;pointer-events:none;will-change:transform,opacity;animation:na588Plus 1.2s cubic-bezier(.2,.75,.2,1) forwards;}@keyframes na588Plus{0%{transform:translateY(6px) scale(.7);opacity:0}18%{transform:translateY(0) scale(1.12);opacity:1}55%{opacity:1}100%{transform:translateY(-46px) scale(1.06);opacity:0}}.na588-stamp{display:inline-flex;align-items:center;gap:4px;margin-left:6px;padding:3px 9px 3px 7px;border-radius:999px;border:1px solid rgba(255,226,150,.62);background:linear-gradient(180deg,rgba(255,226,150,.22),rgba(226,190,104,.08));color:#FFE9B0;font-size:11px;font-weight:900;line-height:1.2;letter-spacing:-.01em;white-space:nowrap;vertical-align:middle;box-shadow:0 0 12px rgba(255,206,110,.35);animation:na588Stamp .45s cubic-bezier(.2,1.4,.4,1) both;}.na588-stamp i{font-style:normal;color:#FFE08A;font-size:12px;line-height:1;text-shadow:0 0 6px rgba(255,206,110,.9);}.na588-stamp em{font-style:normal;}@keyframes na588Stamp{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}@media (prefers-reduced-motion:reduce){.na588-ring,.na588-plus{animation:none !important;opacity:0 !important}#na588-fx{display:none !important}}/* v5.8.8 게시판(bbs_11) 목록 날짜 칸 1줄 고정 — 실서식 .bbs-skin 은 list 클래스가 없다('bbs-skin dark awards-bbs') → .bbs-skin 전체 매칭 */body.na56-bbs .bbs-skin table td[data-na588date=\"1\"],body.na56-bbs .bbs-skin table th[data-na588date=\"1\"]{white-space:nowrap !important;word-break:keep-all !important;overflow-wrap:normal !important;letter-spacing:-.01em;}body.na588-bbs11 .bbs-skin table td.show-static-medium,body.na588-bbs11 .bbs-skin table th.show-static-medium{white-space:nowrap !important;word-break:keep-all !important;}";
  var CSS589="/* ===== v5.8.9 모바일 '다음 부문 투표하러 가기' 50px 슬림 1줄 도킹 바 — ✕ 닫기 전까지 상시 (16초 자동 숨김 폐지) ===== */@media (max-width:1023px){#na52-bar{flex-direction:row !important;align-items:center !important;gap:8px !important;width:min(94vw,460px) !important;height:50px !important;min-height:50px !important;max-height:50px !important;padding:0 46px 0 8px !important;border-radius:16px !important;}#na52-bar .na52-bar-top{position:absolute !important;right:7px !important;top:50% !important;transform:translateY(-50%) !important;display:block !important;margin:0 !important;padding:0 !important;}#na52-bar .na52-bar-top .na52-bar-stamp{display:none !important;}#na52-bar .na52-bar-x{display:inline-flex !important;align-items:center !important;justify-content:center !important;width:34px !important;height:34px !important;flex:0 0 34px !important;padding:0 !important;font-size:13px !important;}#na52-bar .na52-bar-foot{display:none !important;}#na52-bar .na52-bar-next{flex:1 1 auto !important;width:auto !important;min-width:0 !important;height:36px !important;margin:0 !important;padding:0 8px !important;font-size:13px !important;border-radius:11px !important;white-space:nowrap !important;overflow:hidden !important;text-overflow:ellipsis !important;}body.na52-baron #na50-toast{bottom:calc(74px + 56px + env(safe-area-inset-bottom,0px)) !important;}}";
  var CSS5810="/* ===== v5.8.10 (2026-12-27) PC 균형 · 푸터 안전 여백 · 완료 월 마감 라벨 ===== */@media (min-width:1700px){#award-wrap .row.expanded > .float-center{max-width:min(1360px,calc(100vw - 460px)) !important;margin-left:auto !important;margin-right:auto !important;}#award-wrap .row.expanded > .float-center .flex-cell.body{padding-right:60px !important;}#awards-container,#na-v4tv-v1,#na-bot-v1,#na51-total,#na-v49-cd,#na58-yt,#month-select>.survey-board,.flex-cell.body>.survey-board{max-width:100% !important;}}#awards-footer{padding-bottom:120px !important;}@media (max-width:1023px){#awards-footer{padding-bottom:calc(170px + env(safe-area-inset-bottom,0px)) !important;}}html.na510-final #awards-container #na563-plate > .awards-title .title > .state{background-color:#465064 !important;color:#EEF2F9 !important;}html.na510-final #awards-container #na563-plate .na563-eyebrow .na563-live::after{content:'마감';}html.na510-final #awards-container #na563-plate .na563-eyebrow .na563-live{color:#AAB2C2;letter-spacing:.10em;text-indent:.10em;}html.na510-final #awards-container #na563-plate .na563-eyebrow .na563-dot{background:#8E96A6;box-shadow:none;animation:none;}html.na510-final #na51-total .na51-live-t{color:#C6CCD8;text-shadow:none;letter-spacing:.06em;}html.na510-final #na51-total .na51-dot{background:#8E96A6;box-shadow:none;animation:none;}html.na510-final #na-v49-cd .na49-segs{display:none !important;}html.na510-final #na-v49-cd .na49-cd-l::after{content:'최종 확정 결과';display:block;font-size:15px;font-weight:900;line-height:1.2;letter-spacing:.02em;color:#F4DFA6;white-space:nowrap;}html.na510-final #na-v49-cd .na49-lab{font-size:11px !important;color:#D8DDE8 !important;letter-spacing:.06em !important;}html.na510-final #na-v49-cd .na49-vlab{color:#A9B8CE !important;}html.na510-final #p5-root .p5-kicker i{animation:none;background:#9AA2B2;box-shadow:none;}@media (max-width:768px){html.na510-final #na-v49-cd .na49-cd-l::after{font-size:13px;}}";
  var CSS5811="/* ===== v5.8.14 (2027-01-02) ON AIR TV UX 수리 ===== */#na-v4tv-v1 .screen{--osh:46px}#na-v4tv-v1.is-static .screen-foot{display:none !important}#na-v4tv-v1 .vote-chip{display:none;position:absolute;left:50%;top:calc((100% - var(--tkh)) / 2);transform:translate(-50%,-50%);z-index:4;align-items:center;gap:7px;padding:8px 16px 8px 13px;border-radius:999px;background:linear-gradient(180deg,rgba(32,26,13,.86) 0%,rgba(9,9,11,.92) 100%);border:1px solid rgba(234,215,172,.66);color:#F7ECD2;font-size:13.5px;font-weight:800;line-height:1;letter-spacing:-.01em;white-space:nowrap;pointer-events:none;box-shadow:0 10px 26px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.16),0 0 22px rgba(234,215,172,.18);-webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2);transition:transform .2s ease,border-color .2s ease,box-shadow .2s ease}#na-v4tv-v1.is-static .vote-chip{display:inline-flex}#na-v4tv-v1 .vote-chip .vc-dot{flex:0 0 auto;width:6px;height:6px;border-radius:50%;background:#F1D896;box-shadow:0 0 8px rgba(241,216,150,.9);animation:na4_voteDot 1.8s ease-in-out infinite}@keyframes na4_voteDot{0%,100%{opacity:1}50%{opacity:.35}}#na-v4tv-v1 .vote-chip .vc-arrow{font-size:14px;line-height:1;color:#F1D896;font-weight:700}#na-v4tv-v1.is-static .screen:hover .vote-chip{transform:translate(-50%,-50%) scale(1.05);border-color:rgba(246,238,220,.92);box-shadow:0 12px 30px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.2),0 0 30px rgba(234,215,172,.32)}#na-v4tv-v1.is-playing .osd{left:0;right:0;top:0;height:var(--osh);padding:0 10px 0 14px;gap:8px;justify-content:flex-start;background:linear-gradient(180deg,#171a1e 0%,#0a0c0e 100%);border-bottom:1px solid rgba(234,215,172,.24);box-shadow:0 8px 18px rgba(0,0,0,.42);z-index:6}#na-v4tv-v1.is-playing .osd-brand{order:1;height:30px;background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}#na-v4tv-v1.is-playing .chbar{order:2;margin-left:auto;height:30px;background:rgba(255,255,255,.04);border-color:rgba(255,255,255,.12);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}#na-v4tv-v1.is-playing .pclose{order:3;margin-left:4px}#na-v4tv-v1.is-playing .nframe{top:var(--osh) !important;height:calc(100% - var(--tkh) - var(--osh)) !important;bottom:var(--tkh) !important}@media (max-width:640px){#na-v4tv-v1 .screen{--osh:32px}#na-v4tv-v1 .vote-chip{gap:5px;padding:5px 10px 5px 9px;font-size:10.5px;box-shadow:0 6px 16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.14),0 0 14px rgba(234,215,172,.16)}#na-v4tv-v1 .vote-chip .vc-dot{width:4px;height:4px;box-shadow:0 0 6px rgba(241,216,150,.9)}#na-v4tv-v1 .vote-chip .vc-arrow{font-size:11px}#na-v4tv-v1.is-playing .osd{padding:0 5px 0 6px;gap:4px}#na-v4tv-v1.is-playing .osd-brand{height:22px;padding:0 7px 0 6px;gap:4px}#na-v4tv-v1.is-playing .chbar{height:22px}#na-v4tv-v1.is-playing .ch-chip{padding:0 5px;gap:2px}#na-v4tv-v1.is-playing .pclose{margin-left:2px}}#na-v4tv-toast{position:fixed;left:50%;bottom:26px;transform:translate(-50%,14px);z-index:2147483000;max-width:calc(100vw - 24px);padding:11px 18px;border-radius:999px;background:linear-gradient(180deg,rgba(34,27,13,.95) 0%,rgba(8,9,11,.97) 100%);border:1px solid rgba(234,215,172,.62);color:#F7ECD2;font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',sans-serif;font-size:13px;font-weight:700;line-height:1.3;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 14px 36px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.12);opacity:0;pointer-events:none;transition:opacity .22s ease,transform .22s ease}#na-v4tv-toast.is-on{opacity:1;transform:translate(-50%,0)}@media (max-width:640px){#na-v4tv-toast{bottom:18px;padding:9px 14px;font-size:11.5px}}@media (prefers-reduced-motion:reduce){#na-v4tv-v1 .vote-chip .vc-dot{animation:none !important}#na-v4tv-v1 .vote-chip,#na-v4tv-toast{transition:none !important}}";
  var CSS5815="/* ===== v5.8.15 (2027-01-02) 어워즈 한눈에 페이징 + 4~20위 등수 여백 ===== */#na-bot-v1 .nb-acts{flex-wrap:wrap;justify-content:flex-end;row-gap:6px;}#na-bot-v1 .nb-phead .nb-acts .nb-pager{margin-right:2px;}#na-bot-v1 .nb-dots[data-dots=\"fan\"]{padding-top:12px;}@media (min-width:769px){#p5-root .p5-crk{display:inline-flex !important;align-items:center;justify-content:center;justify-self:center;width:100%;min-width:0;height:auto;line-height:1.05;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:visible;}}@media (min-width:769px) and (max-width:1099px){#p5-root .p5-crk{font-size:21px !important;}}@media (max-width:768px){#p5-root .p5-crk{display:inline-flex !important;align-items:center;justify-content:center;flex:0 0 34px !important;width:34px !important;min-width:34px !important;max-width:34px !important;font-size:19px !important;line-height:1.05 !important;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:visible;}#na-bot-v1 .nb-phead{flex-wrap:wrap;row-gap:8px;}#na-bot-v1 .nb-ptitle{flex:1 1 auto;}#na-bot-v1 .nb-acts{flex:1 1 100%;justify-content:flex-end;gap:8px;row-gap:6px;}#na-bot-v1 .nb-phead .nb-acts .nb-pager{margin-right:auto;}#na-bot-v1 .nb-pager .nb-pg{width:28px;height:28px;}#na-bot-v1 .nb-dots{padding-top:10px;}}";
  var HC='highrp'+'m';
  var H="<div id=\"na-v4tv-v1\" role=\"region\" aria-label=\"네티즌 어워즈 × CBC TV — 오늘의 경제 1줄 롤링\">\n<div class=\"haloB\" aria-hidden=\"true\"></div>\n<div class=\"panelB\">\n<div class=\"screen\">\n<img class=\"screen-img is-on\" data-ch=\"0\" src=\"https://cbcnews-widget.github.io/na-widget/thumb_v4_ch1_202701.jpg?v=1\" width=\"1280\" height=\"720\" alt=\"2027.01 NEW · 1월의 베스트 스타 TOP 10 — 1월 투표 진행중 — 단박 CBC\" loading=\"eager\" decoding=\"async\">\n<img class=\"screen-img\" data-ch=\"1\" src=\"https://cbcnews-widget.github.io/na-widget/thumb_v4_ch2.jpg?v=46\" width=\"1280\" height=\"720\" alt=\"별밤 속으로 · 음악다방 — 비 오는 카페 피아노 — 단박 CBC\" loading=\"lazy\" decoding=\"async\">\n<span class=\"glass\" aria-hidden=\"true\"></span>\n<span class=\"glass-sweep\" aria-hidden=\"true\"></span>\n<span class=\"chan-flash\" aria-hidden=\"true\"></span>\n<a class=\"hit\" href=\"https://www.cbci.co.kr/survey/?sc_ym=202701&amp;utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_video&amp;utm_content=ch1\" rel=\"noreferrer\" data-track=\"2|video|ch1_video\" data-url=\"https://www.cbci.co.kr/survey/?sc_ym=202701\" aria-label=\"2027.01 NEW · 1월의 베스트 스타 TOP 10 — 1월 실시간 투표로 이동\"></a>\n<div class=\"screen-foot\">\n<span class=\"play\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" focusable=\"false\"><path d=\"M8 5.4v13.2L19 12z\"/></svg></span>\n</div>\n<span class=\"vote-chip\" aria-hidden=\"true\"><i class=\"vc-dot\"></i><span class=\"vc-txt\">1월 실시간 투표</span><span class=\"vc-arrow\">→</span></span>\n<div class=\"econ\" aria-label=\"오늘의 경제 — 1줄 롤링 속보\">\n<span class=\"econ-label\"><i class=\"econ-glint\" aria-hidden=\"true\"></i>오늘의 경제</span>\n<div class=\"econ-stage\">\n<a class=\"econ-item\" href=\"https://www.cbci.co.kr/news/articleView.html?idxno=640706&amp;utm_source=cbci_survey&amp;utm_medium=transfer&amp;utm_campaign=__HC__&amp;utm_content=pos1\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"1|article|pos1\" data-url=\"https://www.cbci.co.kr/news/articleView.html?idxno=640706\"><span class=\"econ-cat\">금시세</span><span class=\"econ-txt\">오늘 금(금값, 금시세) 1월 2일 순금 ‘살 때’ ‘팔 때’ 얼마?</span><span class=\"econ-sheen\" aria-hidden=\"true\"></span></a>\n<a class=\"econ-item\" href=\"https://www.cbci.co.kr/news/articleView.html?idxno=640692&amp;utm_source=cbci_survey&amp;utm_medium=transfer&amp;utm_campaign=__HC__&amp;utm_content=pos2\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"1|article|pos2\" data-url=\"https://www.cbci.co.kr/news/articleView.html?idxno=640692\"><span class=\"econ-cat\">증시</span><span class=\"econ-txt\">레인보우로보틱스 2%대 상승·두산로보틱스 올라…로봇주 강세</span><span class=\"econ-sheen\" aria-hidden=\"true\"></span></a>\n<a class=\"econ-item\" href=\"https://www.cbci.co.kr/news/articleView.html?idxno=640600&amp;utm_source=cbci_survey&amp;utm_medium=transfer&amp;utm_campaign=__HC__&amp;utm_content=pos3\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"1|article|pos3\" data-url=\"https://www.cbci.co.kr/news/articleView.html?idxno=640600\"><span class=\"econ-cat\">금값 전망</span><span class=\"econ-txt\">금(금값, 금시세) 순금·18K 등 가격은?…2027년 향방, 연준 긴축·달러에 달렸다</span><span class=\"econ-sheen\" aria-hidden=\"true\"></span></a>\n</div>\n<span class=\"econ-dots\" aria-hidden=\"true\"><i></i><i></i><i></i></span>\n<span class=\"econ-go\" aria-hidden=\"true\">›</span>\n</div>\n<div class=\"osd\">\n<div class=\"osd-brand\" aria-hidden=\"true\">\n<span class=\"onair-dot\"></span><span class=\"onair-txt\">ON AIR</span><span class=\"osd-sep\"></span><span class=\"osd-name\"><span class=\"osd-full\">네티즌 어워즈 × CBC TV</span><span class=\"osd-short\">CBC TV</span></span>\n</div>\n<button type=\"button\" class=\"pclose\" aria-label=\"재생 닫기\" title=\"닫기\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button>\n<nav class=\"chbar\" aria-label=\"CBC TV 채널 전환\">\n<button type=\"button\" class=\"ch-chip is-on\" data-ch=\"0\" data-track=\"2|ch|ch1\" data-url=\"https://www.cbci.co.kr/survey/?sc_ym=202701\" title=\"CH1 단박 CBC · 스타 매거진\" aria-label=\"CH1 단박 CBC — 2027.01 NEW · 1월의 베스트 스타 TOP 10\" aria-pressed=\"true\"><i class=\"ch-dot\" style=\"--ac:#8F7BF2\" aria-hidden=\"true\"></i><b class=\"ch-num\">CH1</b><span class=\"ch-name\"><span class=\"ch-long\">스타매거진</span><span class=\"ch-short\">매거진</span></span></button>\n<button type=\"button\" class=\"ch-chip\" data-ch=\"1\" data-track=\"2|ch|ch2\" data-url=\"https://www.youtube.com/watch?v=jfwqIWDnj4I\" title=\"CH2 단박 CBC · 별밤 속으로 · 음악다방 — 비 오는 카페 피아노\" aria-label=\"CH2 단박 CBC — 별밤 속으로 · 음악다방 — 비 오는 카페 피아노\" aria-pressed=\"false\"><i class=\"ch-dot\" style=\"--ac:#E8B34B\" aria-hidden=\"true\"></i><b class=\"ch-num\">CH2</b><span class=\"ch-name\"><span class=\"ch-long\">음악다방</span><span class=\"ch-short\">음악</span></span></button>\n</nav>\n</div>\n</div>\n</div>\n<div class=\"chinB\">\n<span class=\"chin-side\" aria-hidden=\"true\"></span>\n<div class=\"chin-mid\"><span class=\"pwr-led\" aria-hidden=\"true\"></span><img class=\"chin-mark\" src=\"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEQAAABICAYAAABP0VPJAAAS+klEQVR42u1cTWwUWZL+Il6Wf9N209PgdA+anelOG9qAqVm4jGQJ982HPpoetHvxAWkvPnD0wVL3SD74yMFHDj6tWLC0Fw6+YSRrdw/0TvFn/JP0qEcMpKEbsCv9V5UvYg+ZZQrjvyoXPdPSplQGu7JevfxevIgvvohMwgc4FABwEYSbW39b8H3XWSd/M+ashfYS4CvBB9Q1INcqgIxz3Kxb2Iw8JVAyjmrERAFAAavmQMg5Guf8pe/D8u+bxgX04Q7okHOnWgJxA8DFskFz7T1uPTZ7GehX1n5V+HXEYAAWQKwKCwUBsArQNkAEgAOCQ4ABgQAUoLCqIQEBESZZZaYrDHJvwbkI4GbVF0a1s4i3gy143VkLO8jAQIbIyxBhQwUFVUh6npZ93uwByPZJKoAMERpAcIiQFwsDmlHFxNrGxuTvl3+ISufR3wOQ27iAL3EHADDr+b0GZlih/Y3M2FBFQRUEhaYrvBOYewGy22eo7H/NxCACNkRDBcY3tTiRXfo+1CoukmphFf/r+dkm4uEMeMAAiFT2gODwgOw8F0UdMZqIsaY2tIKx7qWF8e2L9kEAKa3QNwD+2N45bIhH65mQFwEOCEQtAdkOTIYYTURYtzKzqXak58WTGQXwLYA/7TMGV7NFCMDdji7/X7wT0y3GGY2hyIsFARWBUeuj9P1FVSyLRR1zbx0703Ne12gJjBu1tJAbAL4GcL+9a6CB6FqGyI3UHgqGWlrI+2Mn1nqEDfJiZ15L8dIfXvwl1G2UoGIL0TIwHnmdwy7zdUtwI7Wgv6tN7LfaCZd5LTEamXs/4brp3Cd+lnATt3GhOgspJ1kPOjqv/oqcoVdiIdXst5/ZQrZbSxMZWJUoT7bv3PMnuZ1C877XNI0LINzEo/bOq0fIGXotMbRGYPzc1rKqFkTktqoz/Z33WZZ28Cl8EI5xv73z6kfGGXojcYUx5B/rYCQEkQhuM5xbDzu6/a+3kUTeD4yc1zl8xDhDr8XWmun/3SxlTQUZYo81vvXwaLdbzqt4t2iSgNHV30ZmNC/2HRR/6QeDsKYWLWx8cHyNUtewo1PVrcTshN9EuAuCm9Dv2mfEaT4LAkG2OdXyjOfDbVPFx+zgpdgrZ8OF8du48L6FTKfEy4FcbWR2N1VqPJnkIpuI0coOWthJchEoWthESglMzcRoYYM2dtBIVBYrajkTwopYNBBG59q7/C9xB877q3YH99q7htqM6V+WGFwDON7NNQzyYlFQya2r5qDIZYBA2IS/+euDCED06NPO85siXkHFZ+UsE7IGlHXZYE0FBZWacGICUISilYy7ArkGoG9rzG9Srv/oaLdnTDxHILeIw28VhcKA4LLBqtiQQRMCTH4RzucqGSfwTmQLqoMgDLSw8fJiEdcg/BMAC0UbGaxYubJlIafSN+9x8WorG/eN2ENbh0LhkkFBJVpTO2YdZ+KLp7MhAPzln/7JLWzWZUmpNyZkLdRz2vir1RV1G1SvMyFkpQCEHG/KlJ8AeGWuo2tszcqQIRpqIHJXU7Zc7WGhqCdGQfWtUy0pXY87Ps86cO6W3jycwwQ+YoNI7FSBcKXn+UIAAI87TmYZOqiKfiL4TZTAnheBMh03Gxamnp/WE0FBiFVRUAkJmIoFk6deLEwBwIOjndk6Q9fqmbORSNUL1kAMKKI10UtnXyxMpRZ3MZXxeLiBeBtVqRwMTp3iitjx++HCVz3PF4L/+dj3Fr0T1wz0biPREBP8gireSIwViWGhkTBDKBGWVsRiWWKsqgBEXiObwXrDt+a9E7e+837rn3m5mPv3cOH8muhEK5uK5ykAGomhquErjfvOvliYuo0LoNJq3vu179VZnlPAPQwFIwAuM/JiR06Hi2MAcL+ja6BB6Wojs/dG7DuB9CC5TClEKwhtbLApNtxQXDmztDAJAA+9rlGXeLiUeR9k0RILRBip9J0LF4MSEWWkhMQRGnTZuHIoR6poY4OVMjAeeJ3DLvi6Erw3ElelmdAWWwGWJYYQea2Grz/wOocB4HS4MBKJHT/Czr6BWQE4AEgV67FeOhcuBlqmqDFwB3dxDlYxuKHVw6FQtLKD1xKPn0nBeNjeNXqEndH1VGCuBb0iEAqqiETwETuj9z1/GAA2llqvvBE71UpmH1AUTcxYE72cfbkwcxfnQGXyIhMAp32lt5HY36iSkSqAJjJYERvUuzoCIM2BzPCyxPum8QoApFElFiMAVsTiY86M3mvvGjqP7xAbubwODeuId180Mli2MnX2xeKE4gLO47v3s11D6G9M2WJ1uQEgqoDq5a4giO57fm8z8eiyWMgeartCwQBaiNFAxuUKokUJlLxYNBBdvdfxefbs34KwoDrSQPSelWha49mARMaJryTvvi88s+IiSNFfUEW19tGSMMjJ00uLMw+Pd3sMup7E+N3LCAygjR0AGkWiU5sqY05THNXVGbcSUGIADhGMmGu59h63J1yYWBY745LZdq7CZYNNwfipv30flFKU7Ycz6z30AfjV5iwEwpoIHMgYAGhcHPyYHe+VxDvaRhLuCFYVkdixOpbxzmeLW2XJx+0nKgpxBGBNLX5lnOwrWR8CMAbCOAG92+eZtxYWNLGbdaQWUszWE7u2Slfawgab0MlTS09yC57vMWgoEtkFDEUzMUQRbIr0dYcLI53PnoSJZtvtHsbR5lWgwNDjX51wG5p1KlIJ0tC6lSzG0KnfL80He2mnTMJZ5xDeX6CoA00qgA3QYBsbrwDZcZs0ECNWDV8pvjr7Ipi5i3NbrPYRZqPDRJ9NFbSQ8Yp10t8VBBFUpxpSv0hQMBFIk3lO7yIwJxZCyEoVabUCcIiRtxJtrG9MUSK8DOwWXjl9bUAu/WFpPriLcziP72omLTAAIoCVBgBAFFOlFIRBWLEWzGaGAPTtUcVjYvi2KjNVNBJBCTO/X/4h+nP7CR+q2fXEdN87WtggEhk/Gy7O7BTuaiEObqpCVXsVF9FctDNrYiNOi+JKGnSHj4P9Sg2sqq7V6qg6g2CgOQBwSLJNbN7jHKUtsSoCIzr+zR4ObXttpNIyZkEVDpE3d+x+9vPX30dECDJEaSsFBXSALI0BeCV+WslLU+4hQJDOKFtHlO7Zt+eV1LEYkjvzMggOcqG6DZSDvHiLIDIskE0GolwGBJO8F2Af/5ECkiRRlb4IhA0oYpUEECLPloXWt+cpDBFIMQMAfftMqASIlP178DkpKHEkHgAoU6RvSeCBnLZTiOOT9dV4dQBUX491sxkCAFlnpGh0DFbAZXqKEqHIikJKzXdrSyhV5VeX3KDh6JuTpIoCgErmVvquYn0yp3q1Y9ZkxgEgtnt///8fu/mvB17n0+pCH0UOwS0ofdUTzucetXdedY0zsCJxRIBbZv5RGzvuG43He54vju3WvPJNaiULv/a9TUvTDLgKigB1K3CsURs77rLakTPPFybuJzrJIACsi504tbQ4slflHwCcDNgzVSAiKfv7yRZ8ADlNKLm3nnr1t5olUAcCaUKlX+5jshKz6zD8zJZAdPDJWSgaiJBXclOS5TZy4ttWqUTlb+7tQ2JoqEqerZicKRpBMGy89PfcmghiVRS3nflGY0CR/VvHOffT599FezXElXTUSudTGm9ZLGBLjl79DVWsq0CV/L8eP+7S06d7OldWIHTobair6JVEj2zCDDUolHWWlb+KULQa4/0k+X46QOijsry7EhrACYWPLOKcAlCFH0NhAWSIvLw0+CVRffewqxqYqrSspHVJoVkFwFqfK4iGdbSTqkIl0jT6X8ePu324g29qzlOTXAmgoOfFX8JZ77c+AX4x7YJ0maGWBwDg6F65DFHC4KpRydaT1oLs7Cef+adfzkYgndpJaCIAGypwmfzWYvM1AnAKF/ft96pUwqwnApFOKgClTG+rMenWI2yqQEgHsF8uoyozxSqUMkon0cIO1HH6AUAtT2zozoIhpXXUNsMDjzq6rn2Nmyj1ZtzGBXx6SEBMMn4UE08SABUMSFnxaV0VzWT82Y6T/cncL+4MyKZ1cgWVyKlKQEy2jagM3gBw+uX8zKZqrol4l7EIb8SiGTw453VNP/y0M0spWfq3Q1pHCxsUBVNnn80H9491+gbUv7rD4oja0Yfd7/aEvAPI+R/nQgC5eqpOE19XixZ2sic7ugYIACxdsalWuptl5VVQT9xrhO7Oep3XH3ldQw+OnuhVXIQQV7x1nVS1I9Wx1CkPtRgD3eac19SijZ1s/FNxkHBzR+fOKeedydBBcsGdL1EAGMGw4hzOvJyfWROZaOPdywGEpNtZErV+oI3NVRidfnT8kcdFiSq1j7ZE0x0783IxN/vpST/DPBiJ3UEjJkRi0UR89d6xz7Jf4s7OPWZkZHL1EDWZNbVoNSZ7z1u+CgBGMldWxOZa9wFFAOTVYkXiqtZCoWhjB6+snfmooTAGAFbstQZiN94RDqCY1l7qjHP9/m9+417cZgasALqfBbmCatBIVKWNJA7TJTOUa+/qP/1yNioyXdoQDZtob1DeFQoqA6OZDNZEAiJz+Xc//BA98DqHW8n05vfoCGAAaypoJvadQsOtb8trQ8n7iRzPqhOHKXRLWhJoILp296jvn302H0SQvlglLFlKLbp/tGybFFWDVRt/dSp8HPy5/URvA/Hoqu7f3cogLIuFy6b3j+1d179NP3EbAH9bqmnGPLEiNjKo1koSxaqOyHMdvvXnjzu9c+FikLfStymY+ZidVMSpDphSYYsAHGEH6yozeSp+de7lk+DeMb+3mXDLpotCB7TqZbFwDQ/8a8eJ6f8+9jvvSwD8p5QHfPHTfGiBiTY2VVsJA4jUoh7su/U8ff9YV/b8yyAI3PirvLVjGaKojZ1UwdofGCqDw6SFrXoQIpGR6ectfeeffx/c6+jsbWC+RWlzIFe4iMuJk+09YjJ3H7R3JpGyNLHZX3/hO1buCtSNUX1LhKT7O1aNioLLp1/MTwLAbPvJrGEdtqr9LWxcq4oNKEQVVhFRxjlp1i3ijDxlEAwR6lOReFUkIuiUJTvW/fxJDgBmva4hB7iqlAjMXIXdNbNB3tqpOqaxzWJZnv62Ubdr9BM2w693qbxVAkoGjDoixKoTRSqOnX7+fZBW53wiHVCiXlHNEuApAGI+bjYsqJ6fJjkIQk600CnDdqLz2ZMQAHLtXX490dVm5v582ndfbc9CGztYlnjidLh4+R2rLFnJo+PdHhWLc4bZjWvQWgWgxBMiUhlzKDP5+fPZoHTOw6Pdbj2rvwnrbRxvmWpdXnY3VtCrMGFjqw26gmCLl8wf6/SVaAiEwQZmN58Wxw/Tz9LKDpbFTjwOFy53o9t9Z6wbuIivcRMPvK7BVuZr+Rq1c2tqLU3MWBUbETBjFZNkeOY/ns0Ff9r1cxcw2/40S8xZUhpQaG8LO24kFrXpuk8AyYudPBUuXLq9UwG8JLE9aO+69ZEx/W8OuXW2h0sHhKaUnkdqIaDAUYQxNCTJXE4yteI1o+RZggfAb0lzozUV2FS5oZqEcMUnnMGPYkfOhPNjOwJS6ld90v6ZF5Nzl4m8zRq2dmvZTwYhkzrOTVXETMeLGzFa6s1TBmETilgVUlapqeX9My4ZrInNFdHY959L96Nvdxu/dPfUg/bPexvZmS6qIgY+SL97kroDFhqRk3knynyoGw4UQB0RoIjWVc9nlxYCLSt4vXd8nUadM0tPZtasXHHZ4HDNmvvxDACpMFz+d/1AYJg0Q94Ue6kcDGCPzugvcQe3cQE9LxbHX4sda/1AoPycR0l3bSTGqsSXe14EU9v9xp5cZguUcGFk+RcOiqSW0UyMSOVKz1IwsVONaF9yVwLldLgw8lqKIy3MvzhQkocqJJaxbOXKmXBhXHcpmB2I7b61lGBs2crlDFHaCay/gG2iaCJCHQh5xJfPvkjAoN16zA468Je4A8VFnFlamFiH9Klq2MbOVg/XP6K/UAAfsQNRBCsWfT3Pk21Ce6nulUWFm7gN4OzzxZkfNT6/JjLZSrxlLfoPA0RSkmhJ/MXkj85q3z+/nJ+5jf2r/1VRixJPSRK1zkHDNNpIyU09lTLJWt3IrFsyASV9syJhrHrlVHqDQPmc95MwKj5K9ZQbAL5YWpz40Tjn10TGHELUxmZL7/g5LcJJt4cBolWx42+Yzp9aWpi8kZ7z9YF3QQ0mVBrkwVHfrzNmSIHBRk6eK7SmUqZ1vf+FlVrI2+eWJN/cSIwMAesiEYgmNq2M97xYDLbPDT8XIO9OMhWaPjnpsSMDIAyoUm8LM6wq1lURl1lO+c3DO9+m+v5FZcpEo+XkcTs5Bia0IJMnXiUd0Yd5DlFN05NSYlg+6NyxrqwQ+pH0Z2QJ5DWkt53atDLPADZE3wGknnjroUylfb2uCoWErJwj6IwDnvKX5nLlAH+L/R+a8rMBUj6xnR6jteD5nihniTRrFVmAPIV6IIIAHjnOSd4QiGPnAISp4hEwNGRQTsA5MILuZ3PvPbJrGncOBUTp+D9mx/+1QUGueQAAAABJRU5ErkJggg==\" alt=\"\" aria-hidden=\"true\" width=\"68\" height=\"72\"><span class=\"chin-brand\">CBC OFFICIAL</span></div>\n<nav class=\"sns\" aria-label=\"CBC뉴스 5대 SNS 바로가기\">\n<a class=\"sbtn\" href=\"https://x.com/CBCNEWS0000?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_x\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_x\" data-url=\"https://x.com/CBCNEWS0000\" title=\"X · @CBCNEWS0000\" aria-label=\"CBC뉴스 X @CBCNEWS0000 — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.threads.com/@cbcnews_netizenawards?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_threads\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_threads\" data-url=\"https://www.threads.com/@cbcnews_netizenawards\" title=\"Threads · @cbcnews_netizenawards\" aria-label=\"CBC뉴스 Threads @cbcnews_netizenawards — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.facebook.com/cbcnewsnetizenawards/?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_facebook\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_facebook\" data-url=\"https://www.facebook.com/cbcnewsnetizenawards/\" title=\"Facebook · CBC뉴스\" aria-label=\"CBC뉴스 Facebook CBC뉴스 — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.instagram.com/cbcnews_netizenawards/?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_instagram\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_instagram\" data-url=\"https://www.instagram.com/cbcnews_netizenawards/\" title=\"Instagram · @cbcnews_netizenawards\" aria-label=\"CBC뉴스 Instagram @cbcnews_netizenawards — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077\"/></svg></span></a>\n<a class=\"sbtn\" href=\"https://www.tiktok.com/@cbcnews_official?utm_source=cbci_survey&amp;utm_medium=widget_v4_rolling_b&amp;utm_campaign=tv_sns_tiktok\" target=\"_blank\" rel=\"noopener noreferrer\" data-track=\"3|sns|sns_tiktok\" data-url=\"https://www.tiktok.com/@cbcnews_official\" title=\"TikTok · @cbcnews_official\" aria-label=\"CBC뉴스 TikTok @cbcnews_official — 새 창에서 열기\"><span class=\"sbtn-ico\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" focusable=\"false\"><path fill=\"currentColor\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg></span></a>\n</nav>\n</div>\n</div>";
  var DATA=[{"id": "", "href": "https://www.cbci.co.kr/survey/?sc_ym=202701&utm_source=cbci_survey&utm_medium=widget_v4_rolling_b&utm_campaign=tv_video&utm_content=ch1", "title": "2027.01 NEW · 1월의 베스트 스타 TOP 10 — 1월 투표 진행중", "meta": "<b>단박 CBC</b> · 2027.01 NEW", "aria": "2027.01 NEW · 1월의 베스트 스타 TOP 10 — 1월 실시간 투표로 이동", "track": "2|video|ch1_video"}, {"id": "jfwqIWDnj4I", "href": "https://www.youtube.com/watch?v=jfwqIWDnj4I&utm_source=cbci_survey&utm_medium=widget_v4_rolling_b&utm_campaign=tv_video&utm_content=ch2", "title": "별밤 속으로 · 음악다방 — 비 오는 카페 피아노", "meta": "<b>단박 CBC</b> · 55:54", "aria": "별밤 속으로 · 음악다방 — 비 오는 카페 피아노 — TV 화면에서 바로 재생", "track": "2|video|ch2_video"}];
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
      /* v5.8.14 : 영상 없는 정적 표지(1월 스타 매거진)는 새 탭을 열지 않는다 —
         현재 화면이 1월 투표 페이지(/survey/)면 투표 영역으로 부드럽게 내려가고 안내 토스트,
         그 밖이면 같은 창으로 이동한다. */
      var toastT=null;
      function showToast(msg){
        try{
          var t=document.getElementById('na-v4tv-toast');
          if(!t){t=document.createElement('div');t.id='na-v4tv-toast';t.setAttribute('role','status');document.body.appendChild(t);}
          t.textContent=msg;
          t.classList.add('is-on');
          if(toastT){clearTimeout(toastT);}
          toastT=setTimeout(function(){try{t.classList.remove('is-on');}catch(eT){}},2800);
        }catch(e){}
      }
      function staticVoteTarget(){
        var sels=['#month-select','.awards-container2','#rank-list','.flex-cell.body .survey-board','#survey-board'];
        for(var i=0;i<sels.length;i++){
          var n=document.querySelector(sels[i]);
          if(n&&n.getBoundingClientRect().height>0){return n;}
        }
        return null;
      }
      function goStatic(d){
        try{
          stopAuto();
          var href=(d&&d.href)||'';
          var want=null, here=null;
          try{ want=new URL(href,location.href).searchParams.get('sc_ym'); }catch(e0){}
          try{ here=new URLSearchParams(location.search).get('sc_ym'); }catch(e1){}
          var isSurvey=/\/survey(\/|\.html|$)/i.test(location.pathname);
          var ymOk=!want||!here||here===want;
          var tgt=(isSurvey&&ymOk)?staticVoteTarget():null;
          if(tgt){
            var y=Math.round(tgt.getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop||0)-8);
            try{ window.scrollTo({top:y,behavior:'smooth'}); }catch(e2){ window.scrollTo(0,y); }
            showToast('1월 실시간 투표 · 여기서 바로 투표하세요');
            return;
          }
          if(href){ location.href=href; }
        }catch(e){}
      }
      function playVideo(i){
        try{
          var idx=(i==null?cur:i);
          idx=((idx%DATA.length)+DATA.length)%DATA.length;
          var d=DATA[idx];
          /* v5.8.14 : 영상 ID 없는 채널(2027.01 NEW 포스터)은 새 탭 대신 현재 화면에서 투표 영역으로 이동 */
          if(!d||!d.id){ if(d){ goStatic(d); } return; }
          stopAuto();
          if(idx!==cur){apply(idx,false);}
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
          /* v5.8.14 : 영상 ID 없는 정적 표지(CH1)는 새 탭 대신 현재 창에서 이동 — ▶ 대신 투표 안내 칩 표시 */
          if(hit){ if(d&&d.id){hit.setAttribute('target','_blank');hit.setAttribute('rel','noopener noreferrer');}else{hit.removeAttribute('target');hit.setAttribute('rel','noreferrer');} }
          if(el&&el.classList){ if(d&&d.id){el.classList.remove('is-static');}else{el.classList.add('is-static');} }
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
            if(playing){ var pd=DATA[n]; if(pd&&pd.id){playVideo(n);}else{closePlayer();} }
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
      wrap.innerHTML='<style id="na-v4tv-css">'+CSS+'</style>'+'<style id="na-v4tv-css562">'+CSS562+'</style>'+'<style id="na-v4tv-css563">'+CSS563+'</style>'+'<style id="na-v4tv-css58">'+CSS58+'</style>'+'<style id="na-v4tv-css581">'+CSS581+'</style>'+'<style id="na-v4tv-css582">'+CSS582+'</style>'+'<style id="na-v4tv-css584">'+CSS584+'</style>'+'<style id="na-v4tv-css585">'+CSS585+'</style>'+'<style id="na-v4tv-css586">'+CSS586+'</style>'+'<style id="na-v4tv-css587">'+CSS587+'</style>'+'<style id="na-v4tv-css588">'+CSS588+'</style>'+'<style id="na-v4tv-css589">'+CSS589+'</style>'+'<style id="na-v4tv-css5810">'+CSS5810+'</style>'+'<style id="na-v4tv-css5811">'+CSS5811+'</style>'+'<style id="na-v4tv-css5815">'+CSS5815+'</style>'+H.replace(/__HC__/g,HC);
      var mode=place(wrap);
      if(!mode){return;}
      root=document.getElementById('na-v4tv-v1');
      if(!root){return;}
      bindClicks(root);
      setup(root);
    }catch(e){}
  }
  /* v4.5.2 : 3줄 교차 통합 나스닥 보드 · 월 선택 탭 아래(1등 후보 바로 위) · 속도 190~250s (PC 29px/s·모바일 24px/s) */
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
      var cheer=[], seen={}, na56Sp=na56SpamNew();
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
          if(na53Bad(craw)){ NA53_CHR.blk++; }else if(na56SpamOK(na56Sp, craw, '')){ cheer.push({href:chref,tgt:ca.getAttribute('target')||'',raw:craw}); }else{ NA53_CHR.dup++; }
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
      try{ window.__na53Filter=window.__na53Filter||{}; window.__na53Filter.row3={total:NA53_CHR.tot, blocked:NA53_CHR.blk, dedup:NA53_CHR.dup||0, kept:cheer.length}; }catch(eF53){}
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


  /* v4.7 */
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

  /* v4.8 */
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
      /* v5.8.15 : 팬레터 6장 × 여러 페이지 — 화면 최신 건 뒤에 2027-01-02 15:00 KST 공개 팬레터(최신순 · 같은 부문·제목 중복 제외) 스냅샷을 이어 붙임 */
      var NA52_FAN_SNAP=[{i:"367186",s:"가수부문",t:"성리 님 바쁜일정 건강챙기면서 활동 하시길 응원합니다",n:"사랑성",d:"01.02 15:03",h:0},{i:"367171",s:"네티즌대상",t:"마이진 가수님 응원합니다",n:"최명옥",d:"01.02 13:43",h:0},{i:"367170",s:"가수부문",t:"마이진 가수님 응원합니다",n:"최명옥",d:"01.02 13:43",h:0},{i:"367169",s:"브랜드부문",t:"마이진 가수님 응원합니다",n:"최명옥",d:"01.02 13:43",h:0},{i:"367131",s:"가수부문",t:"멋진 에녹 가수님 정미년 새해 복 마니마니 받으세요^^ 최강실력파 힐링보이스 언제나 사랑합니다",n:"이브처럼",d:"01.02 09:39",h:0},{i:"367122",s:"브랜드부문",t:"황영웅 가수님 민들레 감동입니다 사랑합니다",n:"안개꽃 2",d:"01.02 08:06",h:0},{i:"367121",s:"브랜드부문",t:"황영웅 가수님 사랑한다면 감동입니다 사랑합니다",n:"안개꽃 2",d:"01.02 08:06",h:0},{i:"367118",s:"브랜드부문",t:"황영웅 가수님 어여어여넘어가다오 응원합니다 사랑합니다",n:"안개꽃 2",d:"01.02 08:05",h:0},{i:"367117",s:"브랜드부문",t:"황영웅 가수님 미운사랑 응원합니다 사랑합니다",n:"안개꽃 2",d:"01.02 08:02",h:0},{i:"367113",s:"브랜드부문",t:"황영웅 가수님 황금빛인생 감동입니다 사랑합니다",n:"안개꽃 2",d:"01.02 08:01",h:0},{i:"367112",s:"브랜드부문",t:"황영웅 가수님 가을끝사이 응원합니다 사랑합니다",n:"안개꽃 2",d:"01.02 08:01",h:0},{i:"367111",s:"브랜드부문",t:"황영웅 가수님 아내에게 바치는노래 응원합니다 사랑합니다",n:"안개꽃 2",d:"01.02 07:59",h:0},{i:"367110",s:"브랜드부문",t:"황영웅 가수님 당신편 감동입니다 사랑합니다",n:"안개꽃 2",d:"01.02 07:59",h:0},{i:"367109",s:"브랜드부문",t:"황영웅 가수님 외롭구만 응원합니다 사랑합니다",n:"안개꽃 2",d:"01.02 07:59",h:0},{i:"367108",s:"브랜드부문",t:"황영웅 가수님 진짜남자야 감동입니다 사랑합니다",n:"안개꽃 2",d:"01.02 07:58",h:0},{i:"367107",s:"브랜드부문",t:"황영웅 가수님 인사동찻집 감동입니다 사랑합니다",n:"안개꽃 2",d:"01.02 07:58",h:0},{i:"367106",s:"브랜드부문",t:"황영웅 가수님 민들레 응원합니다 사랑합니다",n:"안개꽃 2",d:"01.02 07:58",h:0},{i:"367105",s:"브랜드부문",t:"황영웅 가수님 니 응원합니다 사랑합니다",n:"순돌이",d:"01.02 07:44",h:0},{i:"367103",s:"브랜드부문",t:"황영웅 가수님 오빠가돌아왔다 응원합니다 사랑합니다",n:"순돌이",d:"01.02 07:43",h:0},{i:"367101",s:"브랜드부문",t:"황영웅 가수님 뜨개옷 응원합니다 사랑합니다",n:"순돌이",d:"01.02 07:42",h:0},{i:"367100",s:"브랜드부문",t:"황영웅 가수님 꽃비 감동입니다 사랑합니다",n:"학산순돌이",d:"01.02 07:42",h:0},{i:"367098",s:"브랜드부문",t:"황영웅 가수님 망모 감동입니다 사랑합니다",n:"학산순돌이",d:"01.02 07:41",h:0},{i:"367095",s:"브랜드부문",t:"황영웅 가수님 찰리채플린 응원합니다 사랑합니다",n:"순돌이",d:"01.02 07:40",h:0},{i:"367094",s:"브랜드부문",t:"황영웅 가수님 안볼때없을때 감동입니다 사랑합니다",n:"학산순돌이",d:"01.02 07:40",h:0},{i:"367090",s:"브랜드부문",t:"황영웅 가수님 사랑이이런건가요 응원합니다 사랑합니다",n:"학산순돌이",d:"01.02 06:51",h:0},{i:"367087",s:"브랜드부문",t:"황영웅 가수님 모르리 응원합니다 사랑합니다",n:"학산순돌이",d:"01.02 06:50",h:0},{i:"367086",s:"브랜드부문",t:"황영웅 가수님 오빠가돌아왔다 감동입니다 사랑합니다",n:"순돌이",d:"01.02 06:50",h:0},{i:"367085",s:"브랜드부문",t:"황영웅 가수님 빈지게 응원합니다 사랑합니다",n:"학산순돌이",d:"01.02 06:49",h:0},{i:"367082",s:"브랜드부문",t:"황영웅 가수님 빗속을둘이서 감동입니다 사랑합니다",n:"순돌이",d:"01.02 06:48",h:0},{i:"367081",s:"브랜드부문",t:"황영웅 가수님 애가타 감동입니다 사랑합니다",n:"순돌이",d:"01.02 06:47",h:0},{i:"367079",s:"브랜드부문",t:"황영웅 가수님 나를살게하는사랑 응원합니다 사랑합니다",n:"학산순돌이",d:"01.02 06:47",h:0},{i:"367078",s:"브랜드부문",t:"황영웅 가수님 사랑한다면 응원합니다 사랑합니다",n:"학산순돌이",d:"01.02 06:46",h:0},{i:"367077",s:"브랜드부문",t:"황영웅 가수님 밤열차 감동입니다 사랑합니다",n:"순돌이",d:"01.02 06:46",h:0},{i:"367071",s:"가수부문",t:"스밍은 사랑입니다. 사랑은 실천입니다. 늘 처음처럼, 정서주!",n:"썬태양",d:"01.02 05:07",h:0},{i:"367062",s:"브랜드부문",t:"황영웅 가수님 안볼때 없을때 응원 합니다 27년 변함없이 흔들림 없이 바라보면서 응원 합니다",n:"김태숙",d:"01.02 02:23",h:0}];
      var fanAll=fans.slice(),fanKeySeen={};
      (function(){
        var i,k;
        for(i=0;i<fanAll.length;i++){ fanKeySeen[(fanAll[i].sec||'')+'|'+fanAll[i].t]=1; }
        for(i=0;i<NA52_FAN_SNAP.length&&fanAll.length<30;i++){
          var sf=NA52_FAN_SNAP[i], sk=(sf.s||'')+'|'+sf.t;
          if(fanKeySeen[sk]){ continue; }
          fanKeySeen[sk]=1;
          fanAll.push({href:'/bbs/view.html?idxno='+sf.i, sec:sf.s, t:sf.t, name:sf.n, hot:!!sf.h, date:sf.d});
        }
        if(fanAll.length>30){ fanAll=fanAll.slice(0,30); }
      })();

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

      /* v5.8.15 : 팬레터 6장 · 생일·스케줄 8장 페이지 넘김 (끝↔처음 순환) */
      var FAN_PER=6, fanPages=Math.max(1,Math.ceil(fanAll.length/FAN_PER));
      var DAY_PER=8, dayPages=Math.max(1,Math.ceil(days.length/DAY_PER));

      var box=document.createElement('section');
      box.id='na-bot-v1';
      box.setAttribute('aria-label','네티즌 어워즈 하단 통합');
      box.innerHTML=
        '<header class="nb-head">'+
          '<div class="nb-id"><span class="nb-mark"></span><b>NETIZEN AWARDS</b><span>어워즈 한눈에</span></div>'+
          '<nav class="nb-tabs" role="tablist">'+
            '<button type="button" class="nb-tab is-on" role="tab" aria-selected="true" data-pane="fan">팬레터<em>'+esc(fanCount)+'</em></button>'+
            '<button type="button" class="nb-tab" role="tab" aria-selected="false" data-pane="day">생일·스케줄<em>'+days.length+'</em></button>'+
          '</nav>'+
        '</header>'+
        '<div class="nb-pane is-on" data-pane="fan" role="tabpanel">'+
          '<div class="nb-phead">'+
            '<div class="nb-ptitle">팬레터 <b>'+esc(fanCount)+'</b> <small>팬들의 한마디</small></div>'+
            '<div class="nb-acts">'+
              '<div class="nb-pager" data-pager="fan">'+
                '<button type="button" class="nb-pg" data-act="prev" aria-label="이전 6개">‹</button>'+
                '<span class="nb-pgno"><b>1</b> / '+fanPages+'</span>'+
                '<button type="button" class="nb-pg" data-act="next" aria-label="다음 6개">›</button>'+
              '</div>'+
              '<a class="nb-btn" href="/bbs/writeForm.html?mode=input&amp;table=bbs_12" target="_top">팬레터 쓰기</a>'+
              '<a class="nb-link" href="/bbs/list.html?table=bbs_12" target="_top">전체 보기 ›</a>'+
            '</div>'+
          '</div>'+
          '<div class="nb-fans"></div>'+
          '<div class="nb-dots" data-dots="fan"></div>'+
        '</div>'+
        '<div class="nb-pane" data-pane="day" role="tabpanel">'+
          '<div class="nb-phead">'+
            '<div class="nb-ptitle">스타의 생일 · 스케줄 <small>오늘부터</small></div>'+
            '<div class="nb-acts">'+
              '<div class="nb-pager" data-pager="day">'+
                '<button type="button" class="nb-pg" data-act="prev" aria-label="이전 8개">‹</button>'+
                '<span class="nb-pgno"><b>1</b> / '+dayPages+'</span>'+
                '<button type="button" class="nb-pg" data-act="next" aria-label="다음 8개">›</button>'+
              '</div>'+
              '<a class="nb-link nb-dayall" href="/bbs/list.html?table=bbs_11" target="_top">전체 보기 ›</a>'+
            '</div>'+
          '</div>'+
          '<div class="nb-days"></div>'+
          '<div class="nb-dots" data-dots="day"></div>'+
        '</div>';

      anchor0.parentNode.insertBefore(box,anchor0);
      if(document.body){document.body.classList.add('na-bot-on');}

      /* ---- fan pane : 6장 페이징 (끝↔처음 순환) ---- */
      var fanPage=0;
      function renderFan(){
        var slice=fanAll.slice(fanPage*FAN_PER,fanPage*FAN_PER+FAN_PER);
        var grid=box.querySelector('.nb-fans');
        var dots=box.querySelector('.nb-dots[data-dots="fan"]');
        grid.innerHTML=slice.map(function(f){
          return '<a class="nb-fan" href="'+esc(f.href)+'" target="_top">'+
            '<span class="nb-fan-top"><span class="nb-chip">'+esc(f.sec||'팬레터')+'</span>'+(f.hot?'<span class="nb-hot">HOT</span>':'')+'</span>'+
            '<span class="nb-fan-t">'+esc(f.t)+'</span>'+
            '<span class="nb-fan-m"><b>'+esc(f.name)+'</b><i>·</i><span>'+esc(f.date)+'</span></span></a>';
        }).join('');
        var dn=box.querySelector('.nb-pane[data-pane="fan"] .nb-pgno');if(dn){dn.innerHTML='<b>'+(fanPage+1)+'</b> / '+fanPages;}
        dots.innerHTML=fanAll.length?Array.apply(null,{length:fanPages}).map(function(_,i){return '<button type="button" class="nb-dot'+(i===fanPage?' is-on':'')+'" data-i="'+i+'" aria-label="'+(i+1)+'페이지"></button>';}).join(''):'';
      }
      /* ---- day pane : 8장 페이징 (끝↔처음 순환) ---- */
      var dayPage=0;
      function ddLabel(n){return n===0?'D-DAY':'D-'+n;}
      function renderDay(){
        var slice=days.slice(dayPage*DAY_PER,dayPage*DAY_PER+DAY_PER);
        var grid=box.querySelector('.nb-days');
        var dots=box.querySelector('.nb-dots[data-dots="day"]');
        grid.innerHTML=slice.map(function(d){
          return '<a class="nb-day k-'+d.kind+'" href="'+esc(d.href)+'" target="_blank">'+
            '<span class="nb-day-top"><span class="nb-day-kind">'+(d.kind==='birth'?'생일':'공연')+'</span><span class="nb-day-dd">'+ddLabel(d.dday)+'</span></span>'+
            '<span class="nb-day-name">'+esc(d.name)+'</span>'+
            (d.sub?'<span class="nb-day-sub">'+esc(d.sub)+'</span>':'')+
            '<span class="nb-day-date">'+esc(d.date)+'</span>'+
            '<span class="nb-day-cta"><span>'+esc(d.cta)+'</span><i>›</i></span></a>';
        }).join('');
        var dn=box.querySelector('.nb-pane[data-pane="day"] .nb-pgno');if(dn){dn.innerHTML='<b>'+(dayPage+1)+'</b> / '+dayPages;}
        dots.innerHTML=days.length?Array.apply(null,{length:dayPages}).map(function(_,i){return '<button type="button" class="nb-dot'+(i===dayPage?' is-on':'')+'" data-i="'+i+'" aria-label="'+(i+1)+'페이지"></button>';}).join(''):'';
      }
      renderFan();
      renderDay();
      box.addEventListener('click',function(e){
        var t=e.target.closest?e.target.closest('.nb-pg, .nb-dot'):null;
        if(!t){return;}
        var pn=t.closest?t.closest('.nb-pane'):null;
        var pane=pn?pn.getAttribute('data-pane'):'day';
        if(pane==='fan'){
          if(t.classList.contains('nb-dot')){fanPage=(+t.getAttribute('data-i')||0)%fanPages;}
          else if(t.getAttribute('data-act')==='prev'){fanPage=(fanPage-1+fanPages)%fanPages;}
          else if(t.getAttribute('data-act')==='next'){fanPage=(fanPage+1)%fanPages;}
          renderFan();
        }else{
          if(t.classList.contains('nb-dot')){dayPage=(+t.getAttribute('data-i')||0)%dayPages;}
          else if(t.getAttribute('data-act')==='prev'){dayPage=(dayPage-1+dayPages)%dayPages;}
          else if(t.getAttribute('data-act')==='next'){dayPage=(dayPage+1)%dayPages;}
          renderDay();
        }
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
      /* v5.8.11 : 부문 링크 월 구표기 하드코딩 제거 — 주소 sc_ym 우선 · 없으면 현재 KST 월 · 최후 fallback 202701 */
      var PILL_YM=(function(){try{var m=String(location.search||'').match(/[?&]sc_ym=(\d{6})/);if(m){return m[1];}}catch(e0){}try{var d=new Date(Date.now()+9*3600*1000);return d.getUTCFullYear()+('0'+(d.getUTCMonth()+1)).slice(-2);}catch(e2){}return '202701';})();
      bar.innerHTML=GROUPS.map(function(g){
        return '<div class="nb-pw" data-g="'+g.k+'">'+
          '<button type="button" class="nb-pill" aria-expanded="false" aria-haspopup="menu">'+g.k+'<i class="nb-caret"></i></button>'+
          '<div class="nb-drop" role="menu">'+
            '<div class="nb-drop-h"><b>'+g.k+'부문</b><em>'+g.subs.length+'개 부문</em></div>'+
            '<div class="nb-drop-grid">'+g.subs.map(function(s){
              return '<a role="menuitem" href="/survey/index.html?sc_category='+s[0]+'&amp;sc_ym='+PILL_YM+'">'+s[1]+'<i>›</i></a>';
            }).join('')+'</div>'+
            '<div class="nb-drop-f"><a href="/survey/index.html?sc_ym='+PILL_YM+'">부문 전체 보기</a><a href="/bbs/list.html?table=bbs_11">공지 · 게시판</a></div>'+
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

      try{box.__naBotData={news:news.length,fans:fanAll.length,fansLive:fans.length,fanCount:fanCount,fanPages:fanPages,days:days.length,dayPages:dayPages};}catch(e9){}
    }catch(e){}
  }

  /* v4.9 ③ LIVE 카운트다운 디지털 세그먼트 계기판 */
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

  /* v4.9 ⑤ 5번 유성 빛 링 1·2·3등 시상대 + 4~10위 팬심 표차 칩 + 11위 더보기 */
  /* v5.3.1 초깔끔 패치 */
  var NA531_MAP={
    'SV215':{'19023':'21세기 대군부인','19022':'굿파트너2','19021':'재혼 황후','19020':'오싹한 연애','19019':'탁류','19017':'태풍상사','19016':'우주메리미','19014':'문무','19015':'옆자리, 프란체스카'},
    'SV216':{'19012':'20세기 소녀','19013':'살목지','19011':'어쩔수가없다','19010':'암살자들','19009':'귀공자','19008':'30일','19007':'좀비딸','19006':'전지적 독자 시점','19005':'슬픈열대','19004':'세계의 주인'},
    'SV244':{'19033':'선재 업고 튀어','19030':'열녀박씨 계약결혼뎐','19032':'이상한 변호사 우영우','19031':'연인','19029':'킹더랜드','19028':'사랑의 불시착','19027':'마이 데몬','19026':'옷소매 붉은 끝동','19025':'갯마을 차차차','19024':'사랑 후에 오는 것들'},
    'SV225':{'19093':'정서주','19092':'장한별','19091':'정동원','19090':'펭수','19089':'이찬원','19088':'덱스','19086':'아이키','19087':'추성훈','19085':'김국진','19084':'쯔양'}
  };
  var NA531_EFIX={'SV216':{'19011':'NO OTHER CHOICE'}};
  var NA531_CAT={'SV215':'드라마대상','SV216':'영화대상','SV244':'명작대상','SV225':'셀럽대상','SV222':'음반대상','SV223':'교양대상'};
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
        var ansV=vb?(vb.getAttribute('data-answer')||''):'';
        if(!ansV){ try{ var pin=el.querySelector('[data-answer]'); if(pin){ ansV=pin.getAttribute('data-answer')||''; } }catch(eA0){} }
        if(!ansV){ try{ ansV=el.getAttribute('data-answer')||''; }catch(eA1){} }
        var barEl=el.querySelector('.graph .bar'), bar=pct;
        if(barEl){var bm=(barEl.getAttribute('style')||'').match(/[\d.]+/); if(bm){bar=parseFloat(bm[0]);}}
        data.push({n:parseInt((numEl.textContent||'').trim(),10)||0,name:nmEl?nmEl.textContent.trim():'',en:enEl?enEl.textContent.trim():'',img:img?(img.getAttribute('src')||''):'',vote:vote,join:join,pct:pct,bar:bar,links:links,ans:ansV||null});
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
        return '<span class="p5-rchip'+(hot?' p5-hot':'')+'"><span class="p5-rtx">'+txt+'</span></span>';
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
      var awardName=titleTxt.replace(/^.*?\d{2}\.\d{2}\s*/,'').replace(/\s*(?:진행중|완료)\s*/g,' ').trim()||'가수부문 네오스타상';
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
          if(typeof na586IsBusy==='function'&&na586IsBusy()){ ev.preventDefault(); ev.stopPropagation(); return; }
          var t=ev.target;
          while(t&&t!==root&&!(t.classList&&(t.classList.contains('p5-cta')||t.classList.contains('p5-vote')))){t=t.parentNode;}
          if(!t||t===root||!t.getAttribute){return;}
          var ans=t.getAttribute('data-answer')||'';
          var hit=null;
          var vbs=rl.querySelectorAll('.list-item .vote-btn, .list-item .vote-btn_ok, .list-item button[data-answer]');
          if(ans){
            for(var k=0;k<vbs.length;k++){
              if(vbs[k].getAttribute('data-answer')===ans){hit=vbs[k];break;}
            }
          }
          if(!hit){
            try{
              var rkEl=t.closest?t.closest('[data-rank]'):null;
              var rk2=parseInt(rkEl?(rkEl.getAttribute('data-rank')||'0'):'0',10)||0;
              if(rk2>0){
                var ce=rl.querySelectorAll('.list-item'), cc=0, c2;
                for(c2=0;c2<ce.length;c2++){
                  if(ce[c2].querySelector('.num')&&ce[c2].querySelector('.title strong')){
                    cc++;
                    if(cc===rk2){ hit=ce[c2].querySelector('.vote-btn, .vote-btn_ok, button[data-answer]'); break; }
                  }
                }
              }
            }catch(eR56){}
          }
          if(!ans&&hit&&hit.getAttribute){ ans=hit.getAttribute('data-answer')||''; }
          try{ window.__na56VoteClick={t:Date.now(), ans:ans||'', hit:!!hit, dis:hit?!!hit.disabled:null}; }catch(eV56){}
          if(!hit){ return; }
          if(t.classList&&t.classList.contains('is-voted')){
            try{ if(hit.disabled){ hit.disabled=false; hit.removeAttribute('disabled'); } }catch(eD56){}
            hit.click();
            return;
          }
          if(typeof na586BusyStart==='function'){ try{ na586BusyStart(ans||''); }catch(eB1){} }
          try{ na588ClickArm(t, ans||''); }catch(e5){}
          setTimeout(function(){try{ if(hit.disabled){ hit.disabled=false; hit.removeAttribute('disabled'); } hit.click(); }catch(e6){}},140);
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

  /* v5.0 ① 다크 골드 '↗ 공유' 접힘 알약 + 5색 팝오버 */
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

  /* v5.0 ② 투표 클릭 황금 축포 + 안드로이드 미세 진동 + 맞춤 응원 토스트 */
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
  /* v5.0 ④ 투표 완료 실시간 동기화 */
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

  /* v5.1 ① 손그림 통짜 나스닥 전광판 */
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

  /* v5.1 ③ 골드벨 + 황금 하트 + 별풍선 축하 (0KB 순수 CSS/JS + 인라인 SVG) */
  /* v5.8.8 (2026-12-26) ❤️BOSS 확정 — 전 순위(1~20등+) 100% 동일 맥시멈 축하 5종 풀세트.
   * 기존 1·2·3등 tier 차별화(first/hot/normal) 제거 → 공용 window.naCelebrateFX(el, {kind:'vote'}) 1줄 위임(절대 무음). */
  function fxV51(btn){
    try{ naCelebrateFX(btn, {kind:'vote'}); }catch(e){}
  }

  /* v5.2 ② 왼쪽 사이드바 입주 청소 */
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

  /* v5.2 ④ 손그림 풀와이드 나스닥 전광판 */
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
      /* 사이트 공유 위임 핸들러는 #awards-container 안 .sns-btns 만 받는다(jQuery .on('click','.sns-btns')). */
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

  /* v5.2 ⑤ 게임형 4대 요소 (localStorage · 0원 · 서버 부하 0 · KST 날짜) */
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
    if(n>=30){return {k:'legend', ic:'👑', nm:'최고의 팬!', next:0};}
    if(n>=15){return {k:'gold', ic:'🏆', nm:'응원 '+n+'단계', next:30};}
    if(n>=5){return {k:'silver', ic:'🥈', nm:'응원 '+n+'단계', next:15};}
    if(n>=1){return {k:'rookie', ic:'🌱', nm:'응원 '+n+'단계', next:5};}
    return {k:'none', ic:'✨', nm:'첫 투표하면 응원 1단계!', next:1};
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
  function na52CurCode(){ try{ return na532CurCode()||''; }catch(e){ return ''; } }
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
      if(gn){gn.textContent=(st.t>0)?('누적 '+st.t+'표'+(g.next?(' · 다음 단계까지 '+(g.next-st.t)+'표'):' · 최고의 팬!')):'아직 0표 · 첫 투표로 시작!';}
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
    try{ na589BarBack(); }catch(e589b){}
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
        try{ bar.__na589Seen=1; if(!na589Slim()){ bar.__t=setTimeout(na52BarHide, 16000); } }catch(e2){}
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
    try{toastV50(ok?'복사 완료! 카톡·팬카페에 붙여넣어 자랑해 보세요.':'복사에 실패했어요', {pri:1});}catch(e2){}
  }
  function na52CopyText(txt){
    try{
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(txt).then(function(){try{toastV50('복사 완료! 카톡·팬카페에 붙여넣어 자랑해 보세요.', {pri:1});}catch(e0){}}, function(){na52CopyFB(txt);});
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
        setTimeout(function(){try{toastV50('🎉 응원 단계 올라갔어요! '+after.ic+' '+after.nm);}catch(e2){}}, 2700);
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
        +'<div class="na52-bar-foot"><span class="na52-badge" id="na52-bar-badge"></span><button type="button" class="na52-bar-cert">💬 카톡·팬카페 자랑</button></div>';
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
          if(t.closest&&t.closest('.na52-bar-x')){ try{bar.__na589Closed=1;}catch(e589x){} na52BarHide(); return;}
          if(t.closest&&t.closest('.na52-bar-cert')){na52Cert(); return;}
          if(t.closest&&t.closest('.na52-bar-next')){na52BarHide(); na52SheetOpen(); return;}
        }catch(e){}
      },false);

      na52RenderSheet();
      try{hotV52();}catch(e4){}
    }catch(e){}
  }

  /* v5.3 그랜드 파이널 10종 */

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
  var NA53_CHR={tot:0,blk:0,dup:0};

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
      var rec=null, code='';
      try{
        code=String(na52CurCode()||'').toUpperCase();
        if(code){
          var r=na53Store()[code];
          if(r&&(r.ans||r.n||r.name)){ var t=parseInt(r.t,10)||0; if(t&&Date.now()-t<=NA53_COOL){ rec=r; } }
        }
      }catch(e1){}
      var last=null;
      try{ last=na561LastGet(); if(last){ var lt=parseInt(last.t,10)||0; if(!(lt&&Date.now()-lt<=NA53_COOL)){ last=null; } } }catch(eL){}
      var hasBtn=function(ans){
        try{ var bs=document.querySelectorAll('#p5-root button[data-answer]'); for(var i=0;i<bs.length;i++){ if(String(bs[i].getAttribute('data-answer'))===String(ans)){return true;} } }catch(e2){}
        return false;
      };
      var btnOfRank=function(n){
        try{
          var cs=document.querySelectorAll('#p5-root [data-rank]');
          for(var i=0;i<cs.length;i++){
            if(String(cs[i].getAttribute('data-rank'))===String(n)){
              var b=cs[i].querySelector('button[data-answer], button.p5-cta, button.p5-vote');
              if(b){ return b; }
            }
          }
        }catch(e2){}
        return null;
      };
      var ansOfBtn=function(b){ try{ return b?String(b.getAttribute('data-answer')||''):''; }catch(e){ return ''; } };
      var ansOfName=function(nm){
        try{
          var cs=document.querySelectorAll('#p5-root [data-rank]');
          for(var i=0;i<cs.length;i++){
            var ne=cs[i].querySelector('.p5-name, .p5-cnm b');
            var tx=ne?String(ne.textContent||'').replace(/\s+/g,' ').trim():'';
            if(tx&&tx===String(nm)){ var b=cs[i].querySelector('button[data-answer], button.p5-cta, button.p5-vote'); if(b){ return {ans:ansOfBtn(b), rank:(parseInt(cs[i].getAttribute('data-rank'),10)||0)}; } }
          }
        }catch(e2){}
        return null;
      };
      if(rec){
        var recAns=String(rec.ans||''), recN=parseInt(rec.n,10)||0, recNm=String(rec.name||'').replace(/\s+/g,' ').trim();
        if(recAns&&hasBtn(recAns)){ return {on:true, ans:recAns, rank:recN, name:recNm, src:'ls'}; }
        if(recN){ var rb=btnOfRank(recN); if(rb){ return {on:true, ans:(ansOfBtn(rb)||recAns), rank:recN, name:recNm, src:'ls-rank'}; } }
        if(recNm){ var nb=ansOfName(recNm); if(nb){ return {on:true, ans:(nb.ans||recAns), rank:(nb.rank||recN), name:recNm, src:'ls-name'}; } }
        return {on:true, ans:recAns, rank:recN, name:recNm, src:'ls-raw'};
      }
      if(last){
        var la=String(last.ans||''), ln=parseInt(last.n,10)||0, lnm=String(last.name||'').replace(/\s+/g,' ').trim();
        if(la&&hasBtn(la)){ return {on:true, ans:la, rank:ln, name:lnm, src:'ls-last'}; }
        if(lnm&&code&&String(last.code||'').toUpperCase()===code){ var nb2=ansOfName(lnm); if(nb2){ return {on:true, ans:(nb2.ans||la), rank:(nb2.rank||ln), name:lnm, src:'ls-last-name'}; } }
      }
      if(srv){ return {on:true, ans:String(srv), rank:0, name:'', src:'srv'}; }
      return {on:false, ans:'', rank:0, name:''};
    }catch(e){ return {on:false, ans:'', rank:0, name:''}; }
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
      try{
        if(lk&&lk.on){
          var f561=String(lk.ans||'');
          if(!f561&&lk.rank){
            try{ var fc=document.querySelectorAll('#p5-root [data-rank]'); for(var fi=0;fi<fc.length;fi++){ if(String(fc[fi].getAttribute('data-rank'))===String(lk.rank)){ var fb=fc[fi].querySelector('button[data-answer]'); if(fb){ f561=String(fb.getAttribute('data-answer')||''); } break; } } }catch(e561r){}
          }
          if(f561){ na561ForcePick(f561, {sync:true}); }
        }
      }catch(e531p){}
      for(i=0;i<btns.length;i++){
        var c=btns[i],an=c.getAttribute('data-answer'),m=map[an]||{voted:false,disabled:false};
        nextAns[an]=m.voted;
        var isCta=c.classList.contains('p5-cta');
        var mine561=false;
        if(lk.on){
          if(lk.ans && String(an)===String(lk.ans)){ mine561=true; }
          else if(lk.rank && (function(){ try{ var cc=c.closest?c.closest('[data-rank]'):null; return !!cc&&(parseInt(cc.getAttribute('data-rank'),10)||0)===lk.rank; }catch(e561c){ return false; } })() && !(an && lk.ans && String(an)!==String(lk.ans))){ mine561=true; }
          else if(lk.name && (function(){ try{ var cc2=c.closest?c.closest('[data-rank]'):null; var ne=cc2?cc2.querySelector('.p5-name, .p5-cnm b'):null; var tx=ne?String(ne.textContent||'').replace(/\s+/g,' ').trim():''; return !!tx&&tx===String(lk.name); }catch(e561n){ return false; } })() && !(an && lk.ans && String(an)!==String(lk.ans))){ mine561=true; }
        }
        if(lk.on){
          if(mine561){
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
      var pri=(opt.pri!=null)?opt.pri:(String(msg||'').indexOf('복사 완료!')===0?1:0);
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
      try{ if(navigator.vibrate){navigator.vibrate([10,22,16]);} }catch(e2){}
      try{ na532VotePop({kind:'again', left:na532LeftMs()}); }catch(e5){}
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
          if(typeof na586IsBusy==='function'&&na586IsBusy()){ ev.preventDefault(); ev.stopPropagation(); if(ev.stopImmediatePropagation){ev.stopImmediatePropagation();} return; }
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
      var st={total:all.length,blocked:0,dedup:0,kept:0,cleanKeyword:0};
      var na56Sp=na56SpamNew();
      for(i=0;i<all.length;i++){
        var f=all[i], t=String(f&&f.t||'').replace(/\s+/g,' ').trim();
        if(!t||!na53CleanOK(t)){ st.blocked++; continue; }
        if(!na56SpamOK(na56Sp, t, (f&&f.name)||'')){ st.dedup++; continue; }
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
      var is640=false; try{ is640=!!(window.matchMedia&&window.matchMedia('(max-width:640px)').matches); }catch(e6){}
      if(is640){ var ad6=na52AdInsets(); el.style.left='12px'; el.style.right='12px'; el.style.bottom='calc('+Math.max(130, ad6.b+12)+'px + env(safe-area-inset-bottom,0px))'; return; }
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
          var mob588=false; try{ mob588=!!(window.matchMedia&&window.matchMedia('(max-width:1023px)').matches); }catch(eM588){}
          var sels=mob588?['#back-to-top']:['#p5-root .p5-stage','#p5-root .p5-cardssec','#back-to-top'];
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

  function na531FixNames(data){
    try{
      var code='';
      var q=(location.search||'').match(/[?&]sc_category=(SV\d+)/i);
      if(q){ code=q[1].toUpperCase(); }
      if(!code){
        var qn=(location.search||'').match(/[?&]sc_category=(\d{2,4})(?:&|$)/i);
        if(qn){ var cn='SV'+parseInt(qn[1],10); if(NA531_CAT[cn]||NA531_MAP[cn]){ code=cn; } }
      }
      if(!code){
        var sels=document.querySelectorAll('select.awards-btn-title2, select.awards-btn-title');
        for(var si=0;si<sels.length;si++){ var sv=String(sels[si].value||''); if(/^SV\d+$/.test(sv)){ code=sv.toUpperCase(); break; } }
      }
      if(!code){
        var acts=document.querySelectorAll('#aside-nav .main-nav a.active, #mobile-nav .main-nav a.active');
        for(var ai=0;ai<acts.length;ai++){ var am=String(acts[ai].getAttribute('href')||'').match(/sc_category=(SV\d+)/); if(am){ code=am[1].toUpperCase(); break; } }
      }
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

  /* v5.3.1 [초긴급] 투표 완료 즉시 잠금 */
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
  function na531AfterVoteAjax(kind, data, opts, errText){
    try{
      var ans='';
      try{
        var d=opts&&opts.data;
        if(d&&typeof d==='object'){ ans=String(d.answer||''); }
        else if(typeof d==='string'){ var mm=d.match(/(?:^|&)answer=([^&]+)/); if(mm){ ans=decodeURIComponent(mm[1]); } }
      }catch(e0){}
      if(!ans){ try{ ans=String(window.__na55VoteAns||''); }catch(e00){} }
      if(!ans){ return; }
      var btn=null, bs=document.querySelectorAll('#rank-list .list-item button[data-answer]'), i;
      for(i=0;i<bs.length;i++){ if(String(bs[i].getAttribute('data-answer'))===ans){ btn=bs[i]; break; } }
      var ok=false, already=false, msg561='';
      if(kind==='error'){
        if(na55IsTokenMsg(errText)){ window.__na532Alerted=1; try{ na55TokenPop(); }catch(eT){} try{ na588ClickFlush('drop'); }catch(eF588d){} return; }
        ok=true;
      }
      else{
        try{
          var r=(data&&data.result!==undefined)?data.result:(data&&data['result']);
          ok=(r===true||r===1||String(r).toLowerCase()==='true'||String(r)==='1');
          var msg=String((data&&(data.msg||data['message']))||'');
          msg561=msg;
          if(!ok && NA561_ALREADY.test(msg)){ already=true; }
          if(na55IsTokenMsg(msg)){ window.__na532Alerted=1; try{ na55TokenPop(); }catch(eT){} try{ na588ClickFlush('drop'); }catch(eF588e){} return; }
        }catch(e1){}
      }
      if(!ok&&!already){ return; }
      if(already && !ok){
        /* v5.8.6 ③ already 거절 — 클릭한 후보를 '내 픽 완료'로 굳히지 않는다: 강제 픽 저장·vote-btn_ok·내 픽 잠금 금지 */
        try{ if(btn){ btn.disabled=false; try{ btn.removeAttribute('disabled'); }catch(eR0){} } }catch(eR1){}
        try{ na588ClickFlush('already'); }catch(eF588a){}
        try{ na588RevivePick(msg561); }catch(eF588b){}
        try{ syncVotedV50(); }catch(eR2){}
        try{
          if(!window.__na532Alerted){
            var w586=na561WhenOf(msg561), n586=na561NoteOf(msg561);
            var lf586=na532FmtLeft(na532LeftMs())||'4시간';
            var op586={kind:'again', leftTxt:lf586};
            if(w586){ op586.when=w586; }
            if(n586){ op586.note=n586; }
            na532VotePop(op586);
          }
        }catch(eR3){}
        try{ if(typeof na586BusyEnd==='function'){ na586BusyEnd('already'); } }catch(eR4){}
        return;
      }
      if(btn && !/(^|\s)vote-btn_ok(\s|$)/.test(String(btn.className||''))){
        try{
          btn.classList.remove('vote-btn');
          btn.classList.add('vote-btn_ok');
          btn.disabled=true;
          if(!/투표\s*완료|VOTED/.test(String(btn.textContent||''))){
            btn.innerHTML='<strong><img src="/survey/image/vote-btn_ok.png" border="0"><span>투표완료</span><em>VOTED</em></strong>';
          }
        }catch(e2){}
      }
      try{ na561ForcePick(ans); }catch(e561f){}
      try{ syncVotedV50(); }catch(e3){}
      try{ setTimeout(function(){ try{ syncVotedV50(); }catch(e3b){} }, 90); }catch(e3c){}
      try{ setTimeout(function(){ try{ syncVotedV50(); }catch(e3d){} }, 600); }catch(e3e){}
      try{ if(ok){ na588ClickFlush('ok'); } }catch(eF588c){}
      try{ if(ok&&!window.__na532Alerted){ na532VotePop({kind:'ok'}); } }catch(eP){}
      try{ if(ok){ na588VoteFire(ans); } }catch(eFX588){}
      try{
        if(already && !ok && !window.__na532Alerted){
          var w561=na561WhenOf(msg561), n561=na561NoteOf(msg561);
          var lf561=na532FmtLeft(na532LeftMs())||'4시간';
          var op561={kind:'again', leftTxt:lf561};
          if(w561){ op561.when=w561; }
          if(n561){ op561.note=n561; }
          na532VotePop(op561);
        }
      }catch(eP2){}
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
            /* v5.8.7 ③ 한 클릭 안 중복 발사(호스트 vote() 2회 호출 등) 차단 — 같은 answer POST 가 진행 중(12s)이면 두 번째는 보내지 않는다 */
            var qk587='';
            try{ var dq587=o.data; qk587=(dq587&&typeof dq587==='object')?String(dq587.answer||''):String(dq587||'').replace(/^.*?(?:^|&)answer=([^&]*).*$/,'$1'); }catch(eQ587){}
            try{
              if(qk587){
                window.__na586Sent=window.__na586Sent||{};
                var st587=parseInt(window.__na586Sent[qk587],10)||0;
                if(st587 && (Date.now()-st587)<12000){ window.__na586DupDrop=(window.__na586DupDrop||0)+1; return {}; }
                window.__na586Sent[qk587]=Date.now();
              }
            }catch(eS587){}
            o.__na531w=1;
            var os=o.success, oe=o.error;
            o.success=function(data){
              window.__na532VoteCtx=1; window.__na532Alerted=0; window.__na55ErrTok=0;
              try{ na55VoteAns(o); }catch(eA){}
              try{ if(typeof os==='function'){ os.apply(this, arguments); } }catch(e1){}
              window.__na532VoteCtx=0;
              try{ na531AfterVoteAjax('success', data, o); }catch(e2){}
              try{ if(typeof na586BusyEnd==='function'){ na586BusyEnd('resp'); } }catch(eB2){}
              try{ if(qk587&&window.__na586Sent){ delete window.__na586Sent[qk587]; } }catch(eD587){}
            };
            o.error=function(xhr){
              window.__na532VoteCtx=1; window.__na532Alerted=0; window.__na55ErrTok=0; window.__na55ErrText='';
              var eb0=null, ebHtml='';
              try{ na55VoteAns(o); }catch(eA){}
              try{
                var ea=window.__na55VoteAns||'';
                var ebs0=document.querySelectorAll('#rank-list .list-item button[data-answer]');
                for(var ei0=0;ei0<ebs0.length;ei0++){ if(String(ebs0[ei0].getAttribute('data-answer'))===String(ea)){ eb0=ebs0[ei0]; break; } }
                if(eb0){ ebHtml=eb0.innerHTML; }
              }catch(e0b){}
              try{ var rt=(xhr&&(xhr.responseText||''))||''; window.__na55ErrText=rt; if(na55IsTokenMsg(rt)){ window.__na55ErrTok=1; } }catch(eR){}
              try{ if(typeof oe==='function'){ oe.apply(this, arguments); } }catch(e1){}
              try{
                if(window.__na55ErrTok&&eb0){
                  eb0.classList.remove('vote-btn_ok');
                  eb0.classList.add('vote-btn');
                  eb0.disabled=false; try{ eb0.removeAttribute('disabled'); }catch(eD){}
                  if(ebHtml){ eb0.innerHTML=ebHtml; }
                }
              }catch(eU){}
              window.__na532VoteCtx=0; window.__na55ErrTok=0;
              try{ na531AfterVoteAjax('error', null, o, window.__na55ErrText||''); }catch(e2){}
              try{ if(typeof na586BusyEnd==='function'){ na586BusyEnd('err'); } }catch(eB3){}
              try{ if(qk587&&window.__na586Sent){ delete window.__na586Sent[qk587]; } }catch(eD587b){}
            };
          }
        }catch(e0){}
        return _ajax.apply(this, arguments);
      };
      jq.ajax.__na531=1;
    }catch(e){}
  }

  /* ===== v5.3.2 (2026-12-25) ① 가수부문 기본 순서 고정 =====
   * PC 왼쪽 사이드바 #aside-nav .main-nav · 모바일 전체메뉴 #mobile-nav .main-nav · 🧭 부문 이동 시트(na52Cats 가 사이드바 DOM 을 그대로 파싱) 모두
   * 가수부문 서브 순서 = ① 남자가수상(SV24) ② 여자가수상(SV25) ③ 음반대상(SV222) ④ 최고그룹상(SV29) ⑤ 네오스타상(SV221).
   * li 노드 자체를 옮겨 a.active · href · target · class 100% 무손실, 다른 부문 순서·링크 무변경. */
  var NA532_SINGER=['SV24','SV25','SV222','SV29','SV221'];
  function na532SingerOrder(){
    try{
      var navs=document.querySelectorAll('#aside-nav .main-nav, #mobile-nav .main-nav');
      for(var n=0;n<navs.length;n++){
        var lis=navs[n].children;
        for(var i=0;i<lis.length;i++){
          var li=lis[i]; if(!li||li.tagName!=='LI'){continue;}
          var head=null, ch=li.children, c;
          for(c=0;c<ch.length;c++){ if(ch[c].tagName==='A'){head=ch[c];break;} }
          if(!head){continue;}
          if(String(head.textContent||'').replace(/\s+/g,' ').trim().indexOf('가수부문')<0){continue;}
          var ul=null;
          for(c=0;c<ch.length;c++){ if(ch[c].tagName==='UL'){ul=ch[c];break;} }
          if(!ul){continue;}
          var items=[], k;
          for(k=0;k<ul.children.length;k++){ if(ul.children[k].tagName==='LI'){items.push(ul.children[k]);} }
          if(items.length<2){continue;}
          var buckets={}, rest=[];
          for(k=0;k<items.length;k++){
            var a=items[k].querySelector('a'), h=a?String(a.getAttribute('href')||''):'';
            var mm=h.match(/[?&]sc_category=(SV\d+)/), code=mm?mm[1]:'';
            var pos=NA532_SINGER.indexOf(code);
            if(pos>=0){ if(!buckets[pos]){buckets[pos]=[];} buckets[pos].push(items[k]); }
            else{ rest.push(items[k]); }
          }
          var ordered=[];
          for(k=0;k<NA532_SINGER.length;k++){ if(buckets[k]){ ordered=ordered.concat(buckets[k]); } }
          ordered=ordered.concat(rest);
          for(k=0;k<ordered.length;k++){ if(ul.children[k]!==ordered[k]){ ul.insertBefore(ordered[k], ul.children[k]||null); } }
          li.setAttribute('data-na532-order','1');
        }
      }
      try{ if(document.getElementById('na52-cats')&&typeof na52RenderSheet==='function'){ na52RenderSheet(); } }catch(e1){}
    }catch(e){}
  }

  /* ===== v5.3.2 (2026-12-25) ③ 0.001초 다크 커튼 해제 — boot 끝에서 html.na532-boot 제거 ===== */
  function na532Done(){
    try{
      var h=document.documentElement;
      if(h&&h.classList.contains('na532-boot')){
        h.classList.remove('na532-boot');
        try{ if(window.__na532){ window.__na532.off=Math.round((window.performance&&performance.now)?performance.now():0); } }catch(e0){}
        try{
          /* 커튼이 걷히는 순간 v5.3.1 0.17초 은은한 페이드가 보이도록 한 번 더 재생 */
          var reduce=false; try{ reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(eR){}
          if(!reduce){ h.classList.remove('na531-in'); void h.offsetWidth; h.classList.add('na531-in'); setTimeout(function(){ try{ h.classList.remove('na531-in'); }catch(e2){} }, 420); }
        }catch(eF){}
      }
    }catch(e){}
  }

  /* ===== v5.3.2/v5.4 — 부문 코드(SVxxx) 1:1 고정 추출 + 새로고침 A/B 잠금 복원 + 다크 골드 유리 투표 팝업 =====
   * ① na532CurCode(): URL sc_category → 활성 링크 → select value → select 선택 텍스트 → 부문명 제목 → document.title 순서로 1:1 고정.
   * ② na53LockOf(): localStorage 'na53_pick_v1' 4시간 쿨타임 내 기록이면 서버가 .vote-btn 을 내려줘도 무조건 잠금(답 id·순위 폴백).
   * ③ na532VotePop(): 투표 성공/이미 투표/4시간 안내 + 잠긴 버튼 재클릭 → 다크 골드 유리 팝업 + 실시간 남은 쿨타임(O시간 O분).
   * ④ na532AlertHook(): surveyVoteAjax 구간의 투표 관련 alert() 만 가로채 팝업으로 표시. 일반 alert() 는 100% 원본 통과. */
  var NA532_NAME={'네오스타상':'SV221','여자가수상':'SV25','음반대상':'SV222','최고그룹상':'SV29','남자가수상':'SV24','남자연기상':'SV27','여자연기상':'SV28','영화대상':'SV216','드라마대상':'SV215','명작대상':'SV244','대스타상':'SV210','대배우상':'SV226','스포츠대상':'SV218','프로야구상':'SV245','교양대상':'SV223','방송대상':'SV224','셀럽대상':'SV225','기업인대상':'SV231','기업대상':'SV230','팬북대상':'SV238','CF모델상':'SV228','넷그랑프리':'SV243','불멸의스타':'SV247','불멸의총수':'SV248'};
  function na532NameCode(txt){
    try{
      var t=String(txt||'').replace(/\s+/g,' ').trim(); if(!t){return '';}
      for(var k in NA532_NAME){ if(Object.prototype.hasOwnProperty.call(NA532_NAME,k)&&t.indexOf(k)>=0){ return NA532_NAME[k]; } }
    }catch(e){}
    return '';
  }
  function na532CurCode(){
    try{ var m=String(location.search||'').match(/[?&]sc_category=(SV\d+)/i); if(m){ return m[1].toUpperCase(); } }catch(e0){}
    try{ var mn=String(location.search||'').match(/[?&]sc_category=(\d{2,4})(?:&|$)/i); if(mn){ return 'SV'+parseInt(mn[1],10); } }catch(eN){}
    try{
      var acts=document.querySelectorAll('#aside-nav .main-nav a.active, #mobile-nav .main-nav a.active');
      for(var i=0;i<acts.length;i++){ var mm=String(acts[i].getAttribute('href')||'').match(/sc_category=(SV\d+)/); if(mm){ return mm[1]; } }
    }catch(e1){}
    try{
      var sels=document.querySelectorAll('select.awards-btn-title2, select.awards-btn-title');
      for(var j=0;j<sels.length;j++){ var v=String(sels[j].value||''); if(/^SV\d+$/.test(v)){ return v; } }
    }catch(e2){}
    try{
      var sels2=document.querySelectorAll('select.awards-btn-title2, select.awards-btn-title');
      for(var j2=0;j2<sels2.length;j2++){ try{ var so=sels2[j2].options[sels2[j2].selectedIndex]; var c2=na532NameCode(so?so.text:''); if(c2){ return c2; } }catch(eS){} }
    }catch(e3){}
    try{ var ts=document.querySelector('#awards-container .awards-title .title strong'); var c3=na532NameCode(ts?ts.textContent:''); if(c3){ return c3; } }catch(e4){}
    try{ var c4=na532NameCode(document.title||''); if(c4){ return c4; } }catch(e5){}
    return '';
  }
  function na532LeftMs(){
    try{
      var code=na52CurCode();
      if(code){ var r=na53Store()[code]; if(r){ var t=parseInt(r.t,10)||0; if(t){ var left=(t+NA53_COOL)-Date.now(); if(left>0){ return left; } } } }
    }catch(e){}
    return 0;
  }
  function na532FmtLeft(ms){
    try{
      if(!ms||ms<=0){ return ''; }
      var mins=Math.floor(ms/60000); if(mins<1){ mins=1; }
      var h=Math.floor(mins/60), m=mins%60;
      if(h>0){ return h+'시간 '+m+'분'; }
      return m+'분';
    }catch(e){ return ''; }
  }
  function na532VotePopClose(){
    try{
      var box=document.getElementById('na53-vote-pop'); if(!box){return;}
      box.classList.remove('is-on'); box.setAttribute('aria-hidden','true');
      if(box.__t){ clearTimeout(box.__t); box.__t=null; }
    }catch(e){}
  }
  function na532VotePop(o){
    try{
      o=o||{};
      var kind=(o.kind==='ok')?'ok':'again';
      var leftTxt=o.leftTxt||na532FmtLeft(o.left||0)||'4시간';
      var box=document.getElementById('na53-vote-pop');
      if(!box){
        box=document.createElement('div'); box.id='na53-vote-pop'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','투표 안내'); box.setAttribute('aria-hidden','true');
        box.innerHTML='<div class="na53-vp-dim"></div><div class="na53-vp-box"><div class="na53-vp-ic" aria-hidden="true"></div><div class="na53-vp-t"></div><div class="na53-vp-s"></div><div class="na53-vp-b"><button type="button" class="na53-vp-ok">확인</button></div></div>';
        document.body.appendChild(box);
        box.addEventListener('click', function(ev){
          try{
            var t=ev.target;
            if(t===box||(t.classList&&t.classList.contains('na53-vp-dim'))||(t.closest&&(t.closest('.na53-vp-ok')||t.closest('.na53-vp-x')))){ na532VotePopClose(); }
          }catch(e){}
        }, false);
        document.addEventListener('keydown', function(ev){
          try{ if(ev&&(ev.key==='Escape'||ev.keyCode===27)){ na532VotePopClose(); } }catch(e){}
        }, false);
      }
      if(box.getAttribute('data-kind')==='token'){
        var b0=box.querySelector('.na53-vp-b');
        if(b0){ b0.innerHTML='<button type="button" class="na53-vp-ok">확인</button>'; }
      }
      var ic=box.querySelector('.na53-vp-ic'), tt=box.querySelector('.na53-vp-t'), ss=box.querySelector('.na53-vp-s');
      /* v5.8.7 (2026-12-26) ❤️BOSS 확정 — 투표 결과 팝업은 한 가지 긍정 문구로 통일 ('이미 투표하셨습니다!' 삭제)
         1) 제목: 투표가 완료되었습니다!
         2) {후보명}님께 마음이 전달되었어요
         3) 다음 투표는 {HH시 MM분} 이후 (골드 강조 · 한 줄 · 서버가 준 시각 그대로) */
      /* v5.8.8 스티어링(19:20) 결과 구분: ok = '투표가 완료되었습니다!' + 방금 클릭한 후보명 / again = '이미 이번 턴 투표에 참여하셨어요!' + 실제 투표한 후보명 */
      var nm587='';
      if(kind==='ok'){
        try{ nm587=na55NameFromDomByAns(window.__na55VoteAns||''); }catch(eN587a){}
        if(!nm587){ try{ nm587=na55PickName(); }catch(eN587){} }
      }else{
        try{ nm587=na588PickNameOnly(); }catch(eN587b){}
      }
      var next587='';
      try{
        if(kind==='ok'){ next587=na55NextVoteTxt('ok', 0); }
        else if(o.when){
          var hm587=String(o.when).match(/(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분)?/);
          if(hm587){ next587=(hm587[1].length<2?'0'+hm587[1]:hm587[1])+'시'+(hm587[2]?(' '+(hm587[2].length<2?'0'+hm587[2]:hm587[2])+'분'):''); }
          else{ next587=String(o.when); }
        }else{ next587=na55NextVoteTxt('again', o.left||na532LeftMs()); }
      }catch(eT587){}
      if(!next587){ next587='4시간 뒤'; }
      var esc587=function(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); };
      if(ic){ ic.textContent=(kind==='ok')?'🎉':'💛'; }
      if(tt){ tt.textContent=(kind==='ok')?'투표가 완료되었습니다!':'이미 이번 턴 투표에 참여하셨어요!'; }
      if(ss){
        if(kind==='ok'){
          ss.innerHTML='<span class="na587-p2">'+(nm587?esc587(nm587)+'님께 마음이 전달되었어요':'마음이 전달되었어요')+'</span><b class="na587-next">다음 투표는 '+esc587(next587)+' 이후</b>';
        }else{
          ss.innerHTML='<span class="na587-p2">'+(nm587?esc587(nm587)+'님께 소중한 한 표가 전달되어 있어요':'이미 소중한 한 표가 전달되어 있어요')+'</span><b class="na587-next">다음 투표는 '+esc587(next587)+' 이후</b>';
        }
      }
      /* v5.8.12 (2027-01-02) 폭죽 직후 '지금 1표' 연결 — 초박빙 접전 바로가기 1줄 (남자연기상 박보검·이준기·로몬 → SV27 · SV27에서는 다음 초박빙 SV221) */
      try{
        var pk=box.querySelector('.na512-pick');
        if(!pk){
          pk=document.createElement('div'); pk.className='na512-pick';
          var bb512=box.querySelector('.na53-vp-b');
          if(bb512&&bb512.parentNode){ bb512.parentNode.insertBefore(pk,bb512); }
          else{ var bx512=box.querySelector('.na53-vp-box'); if(bx512){ bx512.appendChild(pk); } }
        }
        var curC512=na532CurCode();
        var pkHref512='https://www.cbci.co.kr/survey/?sc_ym=202701&sc_category=SV27';
        var pkTxt512='🔥 지금 1표! 남자연기상 박보검·이준기·로몬 1표 차 접전';
        if(curC512==='SV27'){ pkHref512='https://www.cbci.co.kr/survey/?sc_ym=202701&sc_category=SV221'; pkTxt512='🔥 지금 1표! 네오스타상 김중연 vs 진욱 초박빙 접전'; }
        pk.innerHTML='<a href="'+pkHref512+'" style="display:block;margin:12px 0 2px;padding:10px 12px;border-radius:10px;background:#1d1a12;border:1px solid #c9a24a;color:#ffe7a8;font-weight:800;font-size:13.5px;line-height:1.42;text-decoration:none;text-align:center;letter-spacing:-.2px">'+pkTxt512+' ▶ 지금 1표 찍기</a>';
      }catch(ePK512){}
      box.setAttribute('data-kind', kind);
      box.setAttribute('aria-hidden','false');
      box.classList.add('is-on');
      if(box.__t){ clearTimeout(box.__t); }
      box.__t=setTimeout(function(){ try{ na532VotePopClose(); }catch(e){} }, 6000);
      try{ window.__na532PopAt=(window.performance&&performance.now)?performance.now():0; }catch(e3){}
    }catch(e){}
  }
  function na532AlertHook(){
    try{
      if(window.__na532Alert){ return; }
      var orig=window.alert;
      window.__na532Alert=orig;
      window.alert=function(msg){
        try{
          var t=String(msg==null?'':msg);
          var hard=NA561_HARD.test(t);
          if(window.__na532VoteCtx || hard){
            if(na55IsTokenMsg(t) || (window.__na55ErrTok && /투표\s*하?였|투표\s*완료/.test(t))){
              window.__na532Alerted=1;
              try{ na55TokenPop(); }catch(eT){}
              return;
            }
            if(hard || /투표\s*하?였|투표\s*완료|이미|중복|4\s*시간/.test(t)){
              var isAlready=NA561_ALREADY.test(t);
              if(isAlready){
                var lm=t.match(/\d+\s*시간(?:\s*\d+\s*분)?/);
                var lft=na532FmtLeft(na532LeftMs());
                if(!lft&&lm){ lft=lm[0]; }
                var when561=na561WhenOf(t), note561=na561NoteOf(t);
                try{ na561LockFromAlert(); }catch(eL){}
                try{ na588ClickFlush('already'); }catch(eF588f){}
                try{ na588RevivePick(when561||t); }catch(eR588){}
                var op561={kind:'again', leftTxt:(lft||'4시간')};
                if(when561){ op561.when=when561; }
                if(note561){ op561.note=note561; }
                na532VotePop(op561);
              }else{
                try{ na588ClickFlush('ok'); }catch(eF588g){}
                na532VotePop({kind:'ok'});
              }
              window.__na532Alerted=1;
              return;
            }
          }
        }catch(e){}
        return orig.apply(window, arguments);
      };
    }catch(e){}
  }

  /* ===== v5.5 (2026-12-25) ① 팬레터 전송 성공 축포·별풍선 + 내 응원글 미니 유리 알림 (욕설 120% 필터 통과) =====
   * /bbs/writeForm.html?mode=input&table=bbs_12 의 실제 form#writeForm submit 를 캡처해 1회성 플래그를 sessionStorage 에 저장하고,
   * 전송 성공으로 도착한 페이지에서 골드벨·황금 하트·별풍선·컨페티 + 미니 유리 알림을 즉시 1회 재생 후 소비(삭제).
   * 빈 글 · 전송 실패(검증 취소·작성 페이지 잔류) · 로그인 페이지 · 게스트 → 발동 0. */
  var NA55_FAN_KEY='na55_fan_sent_v1';
  var NA55_FAN_TTL=180000;
  function na55FanTxt(raw){ try{ return String(raw==null?'':raw).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim(); }catch(e){ return ''; } }
  function na55FanClear(){ try{ sessionStorage.removeItem(NA55_FAN_KEY); }catch(e){} }
  function na55FanStore(txt){
    try{
      var t=na55FanTxt(txt); if(!t){ return; }
      var bad=false; try{ bad=!!(typeof na53Bad==='function'&&na53Bad(t)); }catch(e0){}
      var short=(t.length>60)?(t.slice(0,60)+'…'):t;
      try{ sessionStorage.setItem(NA55_FAN_KEY, JSON.stringify({t:Date.now(), ok:!bad, txt:bad?'':short})); }catch(e1){}
    }catch(e){}
  }
  function na55FanFormWrite(f){
    try{
      if(!f||f.tagName!=='FORM'){ return false; }
      var ta=f.querySelector('textarea[name="content"], textarea#content');
      if(!ta){ return false; }
      var id=String(f.id||f.getAttribute('name')||''), ac=String(f.getAttribute('action')||'');
      if(!/writeform/i.test(id) && !/write/i.test(ac)){ return false; }
      var tbl=''; try{ var hi=f.querySelector('input[name="table"]'); tbl=hi?String(hi.value||'').replace(/\s+/g,''):''; }catch(e0){}
      if(tbl && tbl!=='bbs_12'){ return false; }
      var txt=na55FanTxt(ta.value);
      if(!txt){ return false; }
      na55FanStore(txt);
      return true;
    }catch(e){ return false; }
  }
  function na55FanHook(){
    try{
      if(window.__na55FanHooked){ return; }
      window.__na55FanHooked=1;
      document.addEventListener('submit', function(ev){
        try{
          var f=ev&&ev.target; if(!f||f.tagName!=='FORM'){ return; }
          var did=na55FanFormWrite(f);
          if(did){ setTimeout(function(){ try{ if(ev.defaultPrevented){ na55FanClear(); } }catch(e1){} }, 0); }
        }catch(e){}
      }, true);
      try{
        var orig=null;
        try{ orig=window.HTMLFormElement&&HTMLFormElement.prototype.submit; }catch(eA){}
        if(orig&&!orig.__na55fan){
          HTMLFormElement.prototype.submit=function(){
            try{ na55FanFormWrite(this); }catch(e2){}
            return orig.apply(this, arguments);
          };
          HTMLFormElement.prototype.submit.__na55fan=1;
        }
      }catch(e3){}
    }catch(e){}
  }
  function na55FanArrive(){
    try{
      var raw=null; try{ raw=sessionStorage.getItem(NA55_FAN_KEY); }catch(e0){ return; }
      if(!raw){ return; }
      try{ sessionStorage.removeItem(NA55_FAN_KEY); }catch(e1){}
      var o=null; try{ o=JSON.parse(raw); }catch(e2){ o=null; }
      if(!o||!o.t){ return; }
      if(Date.now()-o.t>NA55_FAN_TTL){ return; }
      var pth=String(location.pathname||'');
      if(/writeForm\.html/i.test(pth)){ return; }
      if(document.getElementById('writeForm')){ return; }
      if(/login\.html/i.test(pth)){ return; }
      na55FanCelebrate(o);
    }catch(e){}
  }
  function na55FanCelebrate(o){
    try{
      var reduce=false; try{ reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e0){}
      if(!reduce){ try{ na55FxAt(Math.round((window.innerWidth||390)/2), Math.round(Math.max(140,(window.innerHeight||800)*0.3))); }catch(e1){} }
      var showNote=!!(o&&o.ok&&o.txt);
      if(showNote){ try{ na55FanNote(o.txt); }catch(e2){} }
      try{ window.__na55Fan={at:Date.now(), ok:!!(o&&o.ok), txt:(o&&o.txt)||'', note:showNote, fx:!reduce}; }catch(e3){}
    }catch(e){}
  }
  function na55FxAt(x,y){
    try{
      var reduce=false; try{ reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e0){}
      if(reduce){ return; }
      var host=document.getElementById('na51-fx');
      if(!host){ host=document.createElement('div'); host.id='na51-fx'; host.setAttribute('aria-hidden','true'); document.body.appendChild(host); }
      if(host.__t51){ clearTimeout(host.__t51); host.__t51=null; }
      if(host.__t55){ clearTimeout(host.__t55); host.__t55=null; }
      while(host.firstChild){ host.removeChild(host.firstChild); }
      var frag=document.createDocumentFragment(), i;
      var bits=[];
      for(i=0;i<10;i++){ bits.push('na51-h-gold'); }
      for(i=0;i<4;i++){ bits.push('na51-h-pink'); }
      for(i=0;i<2;i++){ bits.push('na51-h-gold na51-st'); }
      for(i=0;i<bits.length;i++){
        var h=document.createElement('i'); h.className='na51-h '+bits[i];
        var hx=x+(Math.random()*2-1)*24, hy=y+(Math.random()*2-1)*10;
        h.style.left=hx.toFixed(1)+'px'; h.style.top=hy.toFixed(1)+'px';
        h.style.setProperty('--dx',((Math.random()*2-1)*120).toFixed(1)+'px');
        h.style.setProperty('--dy',(-(90+Math.random()*170)).toFixed(0)+'px');
        h.style.setProperty('--rot',(Math.random()*80-40).toFixed(0)+'deg');
        h.style.setProperty('--sz',(14+Math.round(Math.random()*10))+'px');
        h.style.setProperty('--dur',(1.45+Math.random()*0.7).toFixed(2)+'s');
        h.style.setProperty('--dly',(Math.random()*0.16).toFixed(2)+'s');
        frag.appendChild(h);
      }
      var BAL=['s','s','s','s','h','h'];
      for(i=0;i<BAL.length;i++){
        var b=document.createElement('span'); b.className='na51-bal '+(BAL[i]==='h'?'na51-bal-heart':'na51-bal-star');
        b.style.left=(x+(Math.random()*2-1)*34).toFixed(1)+'px'; b.style.top=(y-6).toFixed(1)+'px';
        b.style.setProperty('--dx',((Math.random()*2-1)*60).toFixed(1)+'px');
        b.style.setProperty('--dy',(-(200+Math.random()*180)).toFixed(0)+'px');
        b.style.setProperty('--bs',(24+Math.round(Math.random()*9))+'px');
        b.style.setProperty('--dur',(2.05+Math.random()*0.85).toFixed(2)+'s');
        b.style.setProperty('--dly',(0.04+Math.random()*0.26).toFixed(2)+'s');
        b.innerHTML='<span class="na51-bal-b"><b>'+(BAL[i]==='h'?'♥':'★')+'</b></span><em class="na51-bal-s"></em>';
        frag.appendChild(b);
      }
      var bell=document.createElement('span'); bell.className='na51-bell';
      bell.style.left=x.toFixed(1)+'px'; bell.style.top=(y-8).toFixed(1)+'px';
      bell.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><defs><linearGradient id="na51bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF9E0"/><stop offset=".34" stop-color="#F5DC96"/><stop offset=".62" stop-color="#C9963F"/><stop offset=".86" stop-color="#F7E2A8"/><stop offset="1" stop-color="#B8862F"/></linearGradient></defs><path d="M32 5.6c-1.9 0-3.4 1.5-3.4 3.4v1.7C21.3 12.6 16.5 19 16.5 26.6v10.2c0 2.4-1.1 4.4-2.9 6-.8.7-.3 2 .8 2h35.2c1.1 0 1.6-1.3.8-2-1.8-1.6-2.9-3.6-2.9-6V26.6c0-7.6-4.8-14-12.1-15.9v-1.7c0-1.9-1.5-3.4-3.4-3.4z" fill="url(#na51bg)" stroke="#7E5A1C" stroke-width="1.2"/><path d="M26.2 50.4c.6 3.7 3 6.2 5.8 6.2s5.2-2.5 5.8-6.2z" fill="#E8C675" stroke="#7E5A1C" stroke-width="1.2"/><ellipse cx="25.4" cy="23" rx="2.8" ry="6.4" transform="rotate(16 25.4 23)" fill="#fff" opacity=".55"/></svg>';
      frag.appendChild(bell);
      try{ na53Confetti(frag); }catch(e53c){}
      host.appendChild(frag);
      host.__t55=setTimeout(function(){ try{ while(host.firstChild){host.removeChild(host.firstChild);} }catch(e9){} }, 3900);
    }catch(e){}
  }
  function na55FanNoteRect(a,b){ return !(a.right<=b.left+0.5||a.left>=b.right-0.5||a.bottom<=b.top+0.5||a.top>=b.bottom-0.5); }
  function na55FanNotePlace(el){
    try{
      var isM=false; try{ isM=!!(window.matchMedia&&window.matchMedia('(max-width:1023px)').matches); }catch(e0){}
      el.style.top='auto'; el.style.bottom='auto'; el.style.left='auto'; el.style.right='auto';
      if(!isM){ el.style.right='18px'; el.style.bottom='18px'; return; }
      var ad={t:0,b:0}; try{ if(typeof na52AdInsets==='function'){ ad=na52AdInsets()||ad; } }catch(e1){}
      var cands=[{bottom:ad.b+74+14,right:12},{bottom:ad.b+74+14,left:12},{top:ad.t+8,right:12},{top:ad.t+8,left:12}];
      var col=[],i;
      var fab=document.getElementById('na52-fab');
      if(fab){ var fr=fab.getBoundingClientRect(); if(fr.width>0){ col.push(fr); } }
      var b2t=document.getElementById('back-to-top');
      if(b2t){ try{ var cs0=getComputedStyle(b2t); if(cs0.display!=='none'&&cs0.visibility!=='hidden'){ var rr0=b2t.getBoundingClientRect(); if(rr0.width>0){ col.push(rr0); } } }catch(eB){} }
      var ins=document.querySelectorAll('ins.adsbygoogle');
      for(i=0;i<ins.length;i++){ try{ var cs=getComputedStyle(ins[i]); if(cs.position==='fixed'){ var r0=ins[i].getBoundingClientRect(); if(r0.width>20&&r0.height>20){ col.push(r0); } } }catch(eI){} }
      var vb=document.querySelectorAll('#p5-root .p5-cta, #p5-root .p5-vote');
      for(i=0;i<vb.length;i++){ var r1=vb[i].getBoundingClientRect(); if(r1.width>0&&r1.bottom>0&&r1.top<window.innerHeight){ col.push(r1); } }
      var k;
      for(k=0;k<cands.length;k++){
        var c=cands[k];
        el.style.top=(c.top!=null)?c.top+'px':'auto';
        el.style.bottom=(c.bottom!=null)?c.bottom+'px':'auto';
        el.style.left=(c.left!=null)?c.left+'px':'auto';
        el.style.right=(c.right!=null)?c.right+'px':'auto';
        var r=el.getBoundingClientRect(), hit=false;
        for(i=0;i<col.length;i++){ if(na55FanNoteRect(r,col[i])){ hit=true; break; } }
        if(!hit){ return; }
      }
      el.style.top=(ad.t+8)+'px'; el.style.bottom='auto'; el.style.left='12px'; el.style.right='auto';
    }catch(e){}
  }
  function na55FanNote(txt){
    try{
      var el=document.getElementById('na55-fan-note');
      if(!el){
        el=document.createElement('div'); el.id='na55-fan-note'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite');
        el.innerHTML='<button type="button" class="na55-fn-x" aria-label="닫기">✕</button><span class="na55-fn-t">🎆 내 응원글 등록 완료!</span><span class="na55-fn-m"></span><span class="na55-fn-n">팬레터에 올라갔어요 · 응원 감사합니다!</span>';
        document.body.appendChild(el);
        el.addEventListener('click', function(ev){ try{ if(ev.target&&ev.target.closest&&ev.target.closest('.na55-fn-x')){ el.classList.remove('is-show'); } }catch(e){} }, false);
      }
      var mm=el.querySelector('.na55-fn-m'); if(mm){ mm.textContent='"'+txt+'"'; }
      na55FanNotePlace(el);
      el.classList.remove('is-show');
      void el.offsetWidth;
      el.classList.add('is-show');
      if(el.__ht){ clearTimeout(el.__ht); }
      el.__ht=setTimeout(function(){ try{ el.classList.remove('is-show'); }catch(e){} }, 8000);
    }catch(e){}
  }

  /* ===== v5.5 ② 투표 완료 감동 문구 — 내 픽 이름 + 다음 투표 KST 시각(HH시 MM분) ===== */
  function na55FmtKstHM(ms){
    try{
      var d=new Date(ms+9*3600000);
      var h=d.getUTCHours(), m=d.getUTCMinutes();
      return (h<10?'0':'')+h+'시 '+((m<10?'0':'')+m)+'분';
    }catch(e){ return ''; }
  }
  function na55NextVoteTxt(kind, leftMs){
    try{
      var next=0;
      var code=''; try{ code=na52CurCode(); }catch(e0){}
      var rec=null; try{ if(code){ rec=na53Store()[code]||null; } }catch(e1){}
      var t=rec?(parseInt(rec.t,10)||0):0;
      if(kind==='ok'){ next=Date.now()+NA53_COOL; }
      else if(t&&Date.now()-t<=NA53_COOL){ next=t+NA53_COOL; }
      else{ next=Date.now()+(leftMs&&leftMs>0?leftMs:NA53_COOL); }
      var s=na55FmtKstHM(next);
      return s||'4시간 뒤';
    }catch(e){ return '4시간 뒤'; }
  }
  function na55VoteAns(o){
    try{
      var d=o&&o.data;
      if(d&&typeof d==='object'){ window.__na55VoteAns=String(d.answer||''); }
      else if(typeof d==='string'){ var mm=d.match(/(?:^|&)answer=([^&]+)/); if(mm){ window.__na55VoteAns=decodeURIComponent(mm[1]); } }
    }catch(e){}
  }
  function na55NameFromDomByAns(ans){
    try{
      if(!ans){ return ''; }
      var bs=document.querySelectorAll('#p5-root button[data-answer]');
      for(var i=0;i<bs.length;i++){
        if(String(bs[i].getAttribute('data-answer'))===String(ans)){
          var c=bs[i].closest?bs[i].closest('[data-rank]'):null;
          var ne=c?c.querySelector('.p5-name, .p5-cnm b'):null;
          var n=ne?String(ne.textContent||'').replace(/\s+/g,' ').trim():'';
          if(n){ return n.replace(/님$/,''); }
        }
      }
    }catch(e){}
    return '';
  }
  function na55PickName(){
    try{
      var code=na52CurCode();
      if(code){
        var r=na53Store()[code];
        if(r){ var n0=String(r.name||'').replace(/\s+/g,' ').trim(); if(n0){ return n0.replace(/님$/,''); } }
      }
    }catch(e0){}
    try{
      var b=document.querySelector('#p5-root .is-mypick');
      if(b){
        var c=b.closest?b.closest('[data-rank]'):null;
        var ne=c?c.querySelector('.p5-name, .p5-cnm b'):null;
        var n1=ne?String(ne.textContent||'').replace(/\s+/g,' ').trim():'';
        if(n1){ return n1.replace(/님$/,''); }
      }
    }catch(e1){}
    try{ var n2=na55NameFromDomByAns(window.__na55VoteAns||''); if(n2){ return n2; } }catch(e2){}
    return '';
  }

  /* ===== v5.5 ④ [007] 토큰 만료 → 다크 골드 유리 팝업 '로그인이 풀렸습니다' (절대 투표 완료로 오인·잠금 금지) ===== */
  function na55IsTokenMsg(t){
    try{
      var s=String(t==null?'':t);
      if(!s){ return false; }
      if(/api\s*토큰/i.test(s)){ return true; }
      if(/사용할\s*수\s*없는\s*토큰/.test(s)){ return true; }
      if(/토큰[\s\S]{0,12}(만료|사용할\s*수\s*없|유효하지)/.test(s)){ return true; }
      if(/\[\s*007\s*\]/.test(s) && /토큰|token/i.test(s)){ return true; }
      return false;
    }catch(e){ return false; }
  }
  function na55TokenPop(){
    try{
      var now=Date.now();
      if(window.__na55TokAt && (now-window.__na55TokAt)<900){ return; }
      window.__na55TokAt=now;
      var box=document.getElementById('na53-vote-pop');
      if(!box){
        box=document.createElement('div'); box.id='na53-vote-pop'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label','로그인 안내'); box.setAttribute('aria-hidden','true');
        box.innerHTML='<div class="na53-vp-dim"></div><div class="na53-vp-box"><div class="na53-vp-ic" aria-hidden="true"></div><div class="na53-vp-t"></div><div class="na53-vp-s"></div><div class="na53-vp-b"></div></div>';
        document.body.appendChild(box);
        box.addEventListener('click', function(ev){
          try{
            var t=ev.target;
            if(t===box||(t.classList&&t.classList.contains('na53-vp-dim'))||(t.closest&&(t.closest('.na53-vp-ok')||t.closest('.na53-vp-x')))){ na532VotePopClose(); }
          }catch(e){}
        }, false);
        document.addEventListener('keydown', function(ev){
          try{ if(ev&&(ev.key==='Escape'||ev.keyCode===27)){ na532VotePopClose(); } }catch(e){}
        }, false);
      }
      var ic=box.querySelector('.na53-vp-ic'), tt=box.querySelector('.na53-vp-t'), ss=box.querySelector('.na53-vp-s'), bb=box.querySelector('.na53-vp-b');
      if(ic){ ic.textContent='🔑'; }
      if(tt){ tt.textContent='로그인이 풀렸습니다'; }
      if(ss){ ss.innerHTML='화면을 오래 열어 두셔서 자동으로 로그아웃되었습니다.<br>아래 [로그인] 버튼을 누르시면 바로 투표하실 수 있어요.'; }
      if(bb){
        bb.innerHTML='<button type="button" class="na53-vp-ok na55-vp-cancel">닫기</button>'
          +'<a class="na53-vp-login" href="/member/login.html?backUrl='+encodeURIComponent(String(location.pathname||'')+String(location.search||''))+'">로그인</a>';
      }
      box.setAttribute('data-kind','token');
      box.setAttribute('aria-hidden','false');
      box.classList.add('is-on');
      if(box.__t){ clearTimeout(box.__t); box.__t=null; }
      try{ window.__na532PopAt=(window.performance&&performance.now)?performance.now():0; }catch(e3){}
    }catch(e){}
  }

  /* ===== v5.5 ③ 모바일 네이티브 <select> 가수부문 순서 고정 — 선택 값(selected) 보존 · change 이벤트 0 ===== */
  function na55SelectOrder(){
    try{
      var sels=document.querySelectorAll('select.awards-btn-title2, select.awards-btn-title');
      for(var s=0;s<sels.length;s++){
        var sel=sels[s]; if(!sel||!sel.options||sel.options.length<5){ continue; }
        if(sel.__na55ord){ continue; }
        var prevVal=String(sel.value||'');
        var opts=[], k;
        for(k=0;k<sel.options.length;k++){ opts.push(sel.options[k]); }
        var slots=[], bucket={}, cnt=0;
        for(k=0;k<opts.length;k++){
          var v=String(opts[k].value||'').toUpperCase();
          var pos=NA532_SINGER.indexOf(v);
          if(pos>=0){ slots.push(k); if(!bucket[pos]){ bucket[pos]=[]; } bucket[pos].push(opts[k]); cnt++; }
        }
        if(cnt<2){ sel.__na55ord=1; continue; }
        var ord=[], n=0;
        for(k=0;k<NA532_SINGER.length;k++){ if(bucket[k]){ ord=ord.concat(bucket[k]); n+=bucket[k].length; } }
        if(n!==cnt){ sel.__na55ord=1; continue; }
        var inOrder=(slots.length===NA532_SINGER.length);
        if(inOrder){ for(k=0;k<slots.length;k++){ if(String(opts[slots[k]].value||'').toUpperCase()!==NA532_SINGER[k]){ inOrder=false; break; } } }
        if(!inOrder){
          var par=opts[slots[0]].parentNode;
          var ref=opts[slots[slots.length-1]].nextSibling;
          for(k=0;k<ord.length;k++){ par.insertBefore(ord[k], ref); }
        }
        if(prevVal && String(sel.value||'')!==prevVal){ try{ sel.value=prevVal; }catch(eV){} }
        sel.__na55ord=1;
      }
    }catch(e){}
  }

  /* ===== v5.5 ⑤ #back-to-top(^) 이 투표 버튼을 가리면 자동 숨김 — 모바일 '투표 안 눌림' 해소 ===== */
  function na55B2tGuard(){
    try{
      if(window.__na55B2tOn){ return; }
      window.__na55B2tOn=1;
      var raf=null;
      function hb(a,b){ return !(a.right<=b.left+0.5||a.left>=b.right-0.5||a.bottom<=b.top+0.5||a.top>=b.bottom-0.5); }
      function upd(){
        try{
          var bt=document.getElementById('back-to-top');
          if(!bt){ document.body.classList.remove('na55-b2t-hide'); return; }
          var cs=getComputedStyle(bt);
          if(cs.display==='none'){ document.body.classList.remove('na55-b2t-hide'); return; }
          var br=bt.getBoundingClientRect();
          if(br.width<1||br.height<1){ document.body.classList.remove('na55-b2t-hide'); return; }
          var hitAny=false;
          var bs=document.querySelectorAll('#p5-root .p5-cta, #p5-root .p5-vote');
          for(var i=0;i<bs.length;i++){
            var r=bs[i].getBoundingClientRect();
            if(r.width<1||r.height<1){ continue; }
            if(r.bottom<0||r.top>window.innerHeight){ continue; }
            if(hb(br,r)){ hitAny=true; break; }
          }
          document.body.classList.toggle('na55-b2t-hide', hitAny);
        }catch(e1){}
      }
      function onScroll(){ if(raf){ return; } if(window.requestAnimationFrame){ raf=window.requestAnimationFrame(function(){ raf=null; upd(); }); } else { raf=setTimeout(function(){ raf=null; upd(); }, 50); } }
      window.addEventListener('scroll', onScroll, {passive:true});
      window.addEventListener('resize', onScroll);
      setInterval(upd, 700);
      upd();
      window.__na55B2tUpd=upd;
    }catch(e){}
  }

  try{
    window.__na55={ selectOrder:na55SelectOrder, fanStore:na55FanStore, fanArrive:na55FanArrive, fanCelebrate:na55FanCelebrate,
      fanNote:na55FanNote, fxAt:na55FxAt, pickName:na55PickName, nextVoteTxt:na55NextVoteTxt, fmtKst:na55FmtKstHM,
      tokenPop:na55TokenPop, isTokenMsg:na55IsTokenMsg, votePop:na532VotePop,
      b2tUpd:function(){ try{ if(window.__na55B2tUpd){ window.__na55B2tUpd(); } }catch(e){} } };
  }catch(eX){}

  /* ===== v5.6 (2026-12-25) ① 반복 도배 자동 차단 — ● LIVE 전광판 3행 · 팬레터 미니 유리 알림 =====
   * 같은 수집 목록에서 동일/유사 텍스트(공백·특수문자·숫자 제거 정규화 비교) 또는 동일 작성자·짧은 동일 스타명 반복이 2회 이상이면
   * 첫 정상 1건만 남기고 나머지는 자동 숨김. 기존 na53Bad 욕설·비속어 120% 필터는 그대로 병행 적용. */
  var NA56_STAR={'신승훈':'/news/photo/survey/202309/474_20230926185.jpg','조용필':'/news/photo/survey/202302/62_20230231413.jpg','김완선':'/news/photo/survey/202308/422_202308301840.jpg','이선희':'/news/photo/survey/202302/60_20230231412.jpg','나훈아':'/news/photo/survey/202302/55_2023023149.jpg','구창모':'/news/photo/survey/202601/1355_20260191857.jpg','남진':'/news/photo/survey/202302/56_20230231410.jpg','이은하':'/news/photo/survey/202510/1298_202510291657.jpg','이미자':'/news/photo/survey/202302/59_20230231411.jpg','김범룡':'/news/photo/survey/202311/557_202311291719.jpg','21세기 대군부인':'/news/photo/survey/202601/1373_202601291830.jpg','굿파트너2':'/news/photo/survey/202611/1549_20261129219.jpg','재혼 황후':'/news/photo/survey/202611/1552_202611292111.jpg','오싹한 연애':'/news/photo/survey/202607/1492_202607301625.jpg','탁류':'/news/photo/survey/202510/1290_202510282239.jpg','너 말고 다른 연애':'/news/photo/survey/202609/1519_20260928150.jpg','태풍상사':'/news/photo/survey/202510/1289_202510282238.jpg','우주메리미':'/news/photo/survey/202510/1288_202510282236.jpg','문무':'/news/photo/survey/202611/1550_202611292110.jpg','옆자리, 프란체스카':'/news/photo/survey/202611/1551_202611292110.jpg','20세기 소녀':'/news/photo/survey/202406/786_202406271849.jpg','살목지':'/news/photo/survey/202603/1419_202603271818.jpg','어쩔수가없다':'/news/photo/survey/202509/1268_202509291810.jpg','암살자들':'/news/photo/survey/202609/1515_202609281452.jpg','귀공자':'/news/photo/survey/202602/1402_202602271737.jpg','30일':'/news/photo/survey/202310/512_202310302227.jpg','좀비딸':'/news/photo/survey/202508/1247_202508291813.jpg','전지적 독자 시점':'/news/photo/survey/202512/1364_202512291833.jpg','슬픈열대':'/news/photo/survey/202611/1554_202611292112.jpg','세계의 주인':'/news/photo/survey/202611/1553_202611292111.jpg','허웅':'/news/photo/survey/202305/214_20230525176.jpg','김연아':'/news/photo/survey/202303/109_202303271843.jpg','손흥민':'/news/photo/survey/202303/113_20230327193.jpg','이강인':'/news/photo/survey/202307/111_202307251856.jpg','김도영':'/news/photo/survey/202404/717_20240428235.jpg','김연경':'/news/photo/survey/202303/115_202303281753.jpg','윤이나':'/news/photo/survey/202411/967_20241127190.jpg','이정후':'/news/photo/survey/202303/112_202303271911.jpg','안세영':'/news/photo/survey/202310/526_202310302240.jpg','이현중':'/news/photo/survey/202611/1556_202611292133.jpg','김지훈':'/news/photo/survey/202511/729_20251141432.jpg','김중연':'/news/photo/survey/202308/390_20230830164.jpg','진욱':'/news/photo/survey/202403/680_202403261840.jpg','유채훈':'/news/photo/survey/202306/274_202306261855.jpg','성리':'/news/photo/survey/202606/1463_202606261550.jpg','김산하':'/news/photo/survey/202609/1512_202609281041.jpg','조민규':'/news/photo/survey/202311/544_202311291659.jpg','이솔로몬':'/news/photo/survey/202304/122_202304251647.jpg','김용빈':'/news/photo/survey/202502/1053_202502242237.jpg','남승민':'/news/photo/survey/202304/121_202304251646.jpg','박민수':'/news/photo/survey/202308/391_20230830167.jpg','하루':'/news/photo/survey/202607/1485_202607292350.jpg','천록담':'/news/photo/survey/202504/1107_202504281732.jpg','유지우':'/news/photo/survey/202608/1494_202608201610.jpg','이수연':'/news/photo/survey/202604/1434_202604272229.jpg','황윤성':'/news/photo/survey/202608/1497_20260823228.jpg','최재명':'/news/photo/survey/202503/1081_202503262336.jpg','환희':'/news/photo/survey/202505/1132_202505282338.jpg','에이투오 라이트':'/news/photo/survey/202610/1528_202610282117.jpg','오스틴킴':'/news/photo/survey/202504/424_202504302325.jpg','손태진':'/news/photo/survey/202306/79_20230681429.jpg','유재석':'/news/photo/survey/202305/233_202305301427.jpg','이찬원':'/news/photo/survey/202302/10_20230231223.jpg','강호동':'/news/photo/survey/202305/229_202305301426.jpg','기안84':'/news/photo/survey/202306/276_202306261856.jpg','전현무':'/news/photo/survey/202401/628_202401292157.jpg','이승기':'/news/photo/survey/202305/235_202305301428.jpg','주우재':'/news/photo/survey/202407/800_20240729188.jpg','장도연':'/news/photo/survey/202406/775_202406262250.jpg','허경환':'/news/photo/survey/202610/1529_202610282118.jpg','정서주':'/news/photo/survey/202506/1187_202506291047.jpg','장한별':'/news/photo/survey/202607/1490_202607301556.jpg','정동원':'/news/photo/survey/202504/1115_20250429195.jpg','펭수':'/news/photo/survey/202306/296_202306262226.jpg','덱스':'/news/photo/survey/202307/338_202307271832.jpg','아이키':'/news/photo/survey/202603/1417_202603261844.jpg','추성훈':'/news/photo/survey/202502/1069_20250226218.jpg','김국진':'/news/photo/survey/202608/1507_20260824192.jpg','쯔양':'/news/photo/survey/202406/780_202406271825.jpg','정영주':'/news/photo/survey/202406/774_202406262223.jpg','김원해':'/news/photo/survey/202406/772_202406262214.jpg','최수종':'/news/photo/survey/202304/138_202304251656.jpg','채시라':'/news/photo/survey/202402/658_202402281726.jpg','한석규':'/news/photo/survey/202304/156_202304251743.jpg','이병헌':'/news/photo/survey/202302/30_202302241829.jpg','김혜수':'/news/photo/survey/202302/38_20230231355.jpg','조한철':'/news/photo/survey/202410/937_202410292222.jpg','이일화':'/news/photo/survey/202412/1001_20241229032.jpg','전도연':'/news/photo/survey/202302/72_20230223196.jpg','황영웅':'/news/photo/survey/202401/251_2024013168.jpg','변우석':'/news/photo/survey/202511/707_202511121150.jpg','장민호':'/news/photo/survey/202302/12_20230231225.jpg','김혜윤':'/news/photo/survey/202407/732_202407281148.jpg','민수현':'/news/photo/survey/202602/389_20260251437.jpg','박지현':'/news/photo/survey/202304/120_202304251646.jpg','양지은':'/news/photo/survey/202306/17_20230681429.jpg','삼성전자':'/news/photo/survey/202308/439_202308311746.jpg','현대자동차':'/news/photo/survey/202309/441_2023091021.jpg','LG':'/news/photo/survey/202309/442_2023091021.jpg','한화오션':'/news/photo/survey/202505/1164_20250531014.jpg','SK그룹':'/news/photo/survey/202309/440_2023091021.jpg','롯데':'/news/photo/survey/202308/448_202308311755.jpg','신세계':'/news/photo/survey/202308/446_202308311754.jpg','현대로템':'/news/photo/survey/202507/1219_202507301626.jpg','효성':'/news/photo/survey/202605/1458_20260528196.jpg','한국전력':'/news/photo/survey/202508/1249_202508291814.jpg','이재용':'/news/photo/survey/202308/429_202308311428.jpg','정의선':'/news/photo/survey/202308/430_202308311429.jpg','정용진':'/news/photo/survey/202308/438_202308311437.jpg','이부진':'/news/photo/survey/202308/436_202308311435.jpg','신동빈':'/news/photo/survey/202308/434_202308311433.jpg','구광모':'/news/photo/survey/202308/432_202308311432.jpg','최태원':'/news/photo/survey/202308/431_202308311430.jpg','김동관':'/news/photo/survey/202604/1428_202604272226.jpg','이재현':'/news/photo/survey/202308/437_202308311436.jpg','조현준':'/news/photo/survey/202605/1457_20260528191.jpg','빈예서':'/news/photo/survey/202405/740_202405281913.jpg','리베란테':'/news/photo/survey/202511/730_20251141433.jpg','에녹':'/news/photo/survey/202304/119_202304251645.jpg','춘길':'/news/photo/survey/202506/1172_2025062904.jpg','포르테나':'/news/photo/survey/202306/260_202306261846.jpg','마이진':'/news/photo/survey/202406/764_202406251917.jpg','송가인':'/news/photo/survey/202306/15_20230681429.jpg','진원':'/news/photo/survey/202511/613_20251141431.jpg','서영택':'/news/photo/survey/202501/539_20250128142.jpg','송민준':'/news/photo/survey/202601/1367_202601281833.jpg','박창근':'/news/photo/survey/202302/8_20230231221.jpg','영탁':'/news/photo/survey/202302/9_20230231222.jpg','강형호':'/news/photo/survey/202305/204_20230525171.jpg','박서진':'/news/photo/survey/202305/203_20230525171.jpg','안성훈':'/news/photo/survey/202305/197_202305251658.jpg','홍이삭':'/news/photo/survey/202312/614_2023122803.jpg','임영웅':'/news/photo/survey/202302/11_20230231224.jpg','이세영':'/news/photo/survey/202306/275_202306261856.jpg','선재 업고 튀어':'/news/photo/survey/202404/715_202404282250.jpg','열녀박씨 계약결혼뎐':'/news/photo/survey/202311/550_20231129174.jpg','이상한 변호사 우영우':'/news/photo/survey/202303/88_202303271716.jpg','연인':'/news/photo/survey/202307/353_202307282129.jpg','킹더랜드':'/news/photo/survey/202306/311_202306262245.jpg','사랑의 불시착':'/news/photo/survey/202303/92_202303271732.jpg','마이 데몬':'/news/photo/survey/202405/748_202405291856.jpg','옷소매 붉은 끝동':'/news/photo/survey/202309/463_202309202314.jpg','갯마을 차차차':'/news/photo/survey/202602/1401_202602271734.jpg','사랑 후에 오는 것들':'/news/photo/survey/202410/951_202410301148.jpg','KIA 타이거즈':'/news/photo/survey/202409/887_202409252312.jpg','삼성라이온즈':'/news/photo/survey/202409/890_202409252314.jpg','롯데자이언츠':'/news/photo/survey/202409/889_202409252313.jpg','한화이글스':'/news/photo/survey/202409/892_202409252315.jpg','LG트윈스':'/news/photo/survey/202409/884_202409252311.jpg','NC다이노스':'/news/photo/survey/202409/885_202409252311.jpg','SSG랜더스':'/news/photo/survey/202409/886_202409252312.jpg','키움히어로즈':'/news/photo/survey/202409/891_202409252314.jpg','KT위즈':'/news/photo/survey/202409/883_202409252310.jpg','두산베어스':'/news/photo/survey/202409/888_202409252313.jpg','신해철':'/news/photo/survey/202511/1327_20251128192.jpg','이순재':'/news/photo/survey/202610/1533_202610291430.jpg','김정호':'/news/photo/survey/202511/1324_20251128191.jpg','배호':'/news/photo/survey/202511/1326_20251128192.jpg','안성기':'/news/photo/survey/202610/1534_202610291432.jpg','최불암':'/news/photo/survey/202610/1540_202610301133.jpg','장현':'/news/photo/survey/202511/1329_20251128193.jpg','김광석':'/news/photo/survey/202511/1322_20251128191.jpg','송해':'/news/photo/survey/202610/1539_202610291844.jpg','유재하':'/news/photo/survey/202511/1328_20251128193.jpg','이병철':'/news/photo/survey/202601/1387_202601301723.jpg','정주영':'/news/photo/survey/202601/1388_202601301724.jpg','유일한':'/news/photo/survey/202601/1386_202601301723.jpg','박태준':'/news/photo/survey/202601/1384_202601301722.jpg','신격호':'/news/photo/survey/202601/1385_202601301722.jpg','최종현':'/news/photo/survey/202601/1390_202601301725.jpg','구본무':'/news/photo/survey/202601/1381_202601301720.jpg','박두병':'/news/photo/survey/202601/1383_202601301721.jpg','김종희':'/news/photo/survey/202601/1382_202601301721.jpg','조중훈':'/news/photo/survey/202601/1389_202601301724.jpg','김다현':'/news/photo/survey/202306/131_20230671747.jpg','강혜연':'/news/photo/survey/202306/126_20230681449.jpg','홍성윤':'/news/photo/survey/202603/1413_202603261838.jpg','홍지윤':'/news/photo/survey/202302/23_20230231345.jpg','홍자':'/news/photo/survey/202305/199_202305251658.jpg','김소연':'/news/photo/survey/202406/778_202406262254.jpg','김태연':'/news/photo/survey/202304/130_202304251652.jpg','나영':'/news/photo/survey/202511/820_202511121141.jpg','이예준':'/news/photo/survey/202610/1530_202610291423.jpg','전유진':'/news/photo/survey/202306/129_20230671750.jpg','화사':'/news/photo/survey/202309/471_202309252231.jpg','이소나':'/news/photo/survey/202603/1412_202603261838.jpg','미스김':'/news/photo/survey/202406/784_202406271839.jpg','배아현':'/news/photo/survey/202404/709_202404261858.jpg','정유지':'/news/photo/survey/202611/1541_202611271838.jpg','로몬':'/news/photo/survey/202512/1345_202512261644.jpg','로운':'/news/photo/survey/202410/926_202410291835.jpg','서인국':'/news/photo/survey/202603/1414_202603261840.jpg','이준기':'/news/photo/survey/202305/208_20230525174.jpg','박보검':'/news/photo/survey/202307/327_202307251838.jpg','김남길':'/news/photo/survey/202501/1017_202501272223.jpg','이민호':'/news/photo/survey/202303/81_20230327173.jpg','장근석':'/news/photo/survey/202304/137_202304251655.jpg','장기용':'/news/photo/survey/202511/1310_202511272351.jpg','나인우':'/news/photo/survey/202403/678_202403261840.jpg','이준호':'/news/photo/survey/202306/268_202306261851.jpg','서강준':'/news/photo/survey/202503/1100_202503301158.jpg','배인혁':'/news/photo/survey/202312/616_202312291552.jpg','엄태구':'/news/photo/survey/202407/805_202407291828.jpg','박형식':'/news/photo/survey/202411/960_202411271840.jpg','송강':'/news/photo/survey/202405/744_202405291850.jpg','김선호':'/news/photo/survey/202305/206_20230525173.jpg','박지훈':'/news/photo/survey/202505/1135_202505282344.jpg','박윤호':'/news/photo/survey/202611/1546_202611271840.jpg','황정음':'/news/photo/survey/202309/464_202309251859.jpg','박은빈':'/news/photo/survey/202302/39_20230231355.jpg','김지원':'/news/photo/survey/202403/677_202403261840.jpg','안은진':'/news/photo/survey/202309/462_202309202312.jpg','전여빈':'/news/photo/survey/202505/1138_202505282348.jpg','손예진':'/news/photo/survey/202302/70_20230223191.jpg','김유정':'/news/photo/survey/202312/590_202312271842.jpg','박민영':'/news/photo/survey/202509/1262_202509291450.jpg','임윤아':'/news/photo/survey/202309/473_202309252242.jpg','정소민':'/news/photo/survey/202408/859_202408291825.jpg','공승연':'/news/photo/survey/202603/1415_202603261841.jpg','김세정':'/news/photo/survey/202411/977_202411282324.jpg','장나라':'/news/photo/survey/202303/84_20230327175.jpg','안희연':'/news/photo/survey/202607/1483_202607292349.jpg','설인아':'/news/photo/survey/202610/1532_202610291425.jpg','채수빈':'/news/photo/survey/202610/1527_202610282115.jpg','클라라':'/news/photo/survey/202611/1548_202611271844.jpg','포르테 디 콰트로':'/news/photo/survey/202312/579_20231227181.jpg','포레스텔라':'/news/photo/survey/202306/136_20230681431.jpg','라포엠':'/news/photo/survey/202306/68_20230681428.jpg','에스에프나인':'/news/photo/survey/202411/962_202411271846.jpg','뉴진스':'/news/photo/survey/202306/46_20230681428.jpg','방탄소년단':'/news/photo/survey/202306/48_20230681428.jpg','베스티':'/news/photo/survey/202610/1522_20261028213.jpg','잔나비':'/news/photo/survey/202308/69_20230831756.jpg','리센느':'/news/photo/survey/202412/987_20241228141.jpg','트와이스':'/news/photo/survey/202302/54_2023023148.jpg','코르티스':'/news/photo/survey/202508/1232_202508282341.jpg','악뮤':'/news/photo/survey/202308/376_202308301450.jpg','블랙핑크':'/news/photo/survey/202306/49_20230681428.jpg','아일릿':'/news/photo/survey/202404/706_202404252159.jpg','아이브':'/news/photo/survey/202306/52_20230681429.jpg','르세라핌':'/news/photo/survey/202302/47_2023023142.jpg','베이비몬스터':'/news/photo/survey/202404/701_202404252156.jpg','에이티즈':'/news/photo/survey/202403/700_202403282215.jpg'};
  function na56Norm(s){
    try{
      var t=String(s==null?'':s).toLowerCase();
      try{ if(t.normalize){ t=t.normalize('NFKC'); } }catch(e0){}
      t=t.replace(/[^가-힣a-z]/g,'');
      t=t.replace(/(.)\1{2,}/g,'$1');
      return t;
    }catch(e){ return ''; }
  }
  function na56SpamNew(){ return {k:{}, a:{}, s:{}}; }
  function na56StarOf(txt){
    try{
      var t=String(txt==null?'':txt).replace(/\s+/g,' ').trim();
      var m=t.match(/^(.{1,12}?)\s*(?:가수님|배우님|님)/);
      if(m){ return na56Norm(m[1]); }
    }catch(e){}
    return '';
  }
  function na56SpamOK(st, txt, author){
    try{
      if(!st||!st.k){ st={k:{},a:{},s:{}}; }
      var k=na56Norm(txt);
      if(!k){ return true; }
      if(st.k[k]){ return false; }
      for(var e in st.k){
        if(!Object.prototype.hasOwnProperty.call(st.k,e)){ continue; }
        if(e.length>=4 && k.length>=4 && (e.indexOf(k)===0 || k.indexOf(e)===0) && Math.abs(e.length-k.length)<=4){ return false; }
      }
      st.k[k]=1;
      if(author){
        var a=na56Norm(author);
        if(a.length>=2){
          if(st.a[a]){ return false; }
          st.a[a]=1;
        }
      }
      var star=na56StarOf(txt);
      if(star && k.length<=12){
        if(st.s[star]){ return false; }
        st.s[star]=1;
      }
      return true;
    }catch(e){ return true; }
  }

  /* ===== v5.6 (2026-12-25) ③ bbs_11 · bbs_12 다크 골드 VIP 통일 개편 =====
   * 엄격 스코핑: /bbs/list.html · /bbs/view.html + table=bbs_11|bbs_12 일 때만(body.na56-bbs).
   * 다른 게시판(bbs_1 등)·기사뷰·/survey/ 에는 1px도 영향 없음. */
  var NA56_OPEN_RE=/오픈|개막|결선|이벤트|축하|런칭|공개|발표|시작/;
  function na56Esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function na56BbsInfo(){
    try{
      var p=String(location.pathname||'');
      var isView=/\/bbs\/view\.html$/i.test(p);
      var isList=/\/bbs\/list\.html$/i.test(p);
      if(!isView && !isList){ return null; }
      var q=String(location.search||'');
      var m=q.match(/[?&]table=(bbs_\d+)/i);
      var tbl=m?m[1].toLowerCase():'';
      if(!tbl){
        var ins=document.querySelectorAll('input[name="table"]');
        for(var i=0;i<ins.length;i++){ var v=String(ins[i].value||'').toLowerCase(); if(/^bbs_\d+$/.test(v)){ tbl=v; break; } }
      }
      if(!tbl){
        var a=document.querySelector('.button-group.category a[href*="table=bbs_"]');
        if(a){ var mm=String(a.getAttribute('href')||'').match(/table=(bbs_\d+)/i); if(mm){ tbl=mm[1].toLowerCase(); } }
      }
      if(tbl!=='bbs_11' && tbl!=='bbs_12'){ return null; }
      var skin=document.querySelector('.bbs-skin');
      if(!skin && isView){ return null; }
      return {tbl:tbl, view:isView, list:isList, skin:skin, idxno:na56Idxno()};
    }catch(e){ return null; }
  }
  function na56Idxno(){
    try{
      var m=String(location.search||'').match(/[?&]idxno=(\d+)/);
      if(m){ return m[1]; }
      var i=document.querySelector('input[name="parent_idxno"]');
      if(i&&i.value){ return String(i.value).replace(/[^0-9]/g,'')||'0'; }
    }catch(e){}
    return '0';
  }
  function na56KindOf(title){
    try{
      var bc='';
      var b=document.querySelector('.bbs-skin .breadcrumbs');
      if(b){ bc=String(b.textContent||'').replace(/\s+/g,''); }
      if(/스타의생일/.test(bc)){ return 'bday'; }
      if(/스타스케줄/.test(bc)){ return 'stage'; }
      var t=String(title||'');
      if(/공연방|콘서트|무대|스케줄/.test(t)){ return 'stage'; }
      if(/생일/.test(t)){ return 'bday'; }
    }catch(e){}
    return 'notice';
  }
  function na56StarMatch(title){
    try{
      var t=String(title||''), best='';
      for(var k in NA56_STAR){
        if(!Object.prototype.hasOwnProperty.call(NA56_STAR,k)){ continue; }
        if(t.indexOf(k)>=0 && k.length>best.length){ best=k; }
      }
      if(best){ return {name:best, img:NA56_STAR[best]}; }
    }catch(e){}
    return null;
  }
  function na56NameGuess(title){
    try{
      var t=String(title||'').replace(/\s+/g,' ').trim();
      var m=t.match(/^[^\[]*\[[^\]]*\]\s*(.+?)\s*(?:♥|·|｜|\||▶|님|생일|축하|응원)/);
      if(m){
        var c=m[1].replace(/[✨🎂🎤🎬♬🔥🎉❤️]/g,'').replace(/\s+/g,' ').trim();
        if(c && c.length<=20){ return c; }
      }
      var t2=t.replace(/\[[^\]]*\]/g,' ').replace(/[✨🎂🎤♬♥🔥🎉❤️·▶|｜]/g,' ').replace(/\s+/g,' ').trim();
      var m2=t2.match(/^(.{1,20}?)\s*(?:님|가수님|배우님)/);
      if(m2){ return m2[1].trim(); }
      return (t2.split(' ')[0]||'').slice(0,12);
    }catch(e){ return ''; }
  }
  function na56CountGet(k){
    try{
      var raw=localStorage.getItem(k); if(!raw){ return 0; }
      var o=JSON.parse(raw);
      if(o && typeof o==='object'){ return parseInt(o.n,10)||0; }
      return parseInt(raw,10)||0;
    }catch(e){ return 0; }
  }
  function na56CatPills(info){
    try{
      var as=document.querySelectorAll('.flex-cell.body .button-group.category a');
      for(var i=0;i<as.length;i++){
        var a=as[i], t=String(a.textContent||'').replace(/\s+/g,' ').trim();
        if(info.tbl==='bbs_11'){
          if(t==='스타의생일'){ a.setAttribute('data-na56orig',t); a.textContent='🎂 생일방'; }
          else if(t==='스타스케줄'){ a.setAttribute('data-na56orig',t); a.textContent='🎤 공연방'; }
        }
      }
    }catch(e){}
  }
  function na56DockFab(info){
    try{
      var fab=document.getElementById('na52-fab'); if(!fab){ return; }
      var cat=document.querySelector('.flex-cell.body .button-group.category');
      if(!cat){ return; }
      if(fab.parentNode!==cat){ cat.appendChild(fab); }
      fab.classList.add('na56-docked');
      try{ if(typeof window.__na53FabUpd==='function'){ window.__na53FabUpd(); } }catch(e0){}
      try{ if(typeof window.__na55B2tUpd==='function'){ window.__na55B2tUpd(); } }catch(e1){}
    }catch(e){}
  }
  function na56ListUp(info){
    try{
      var tables=document.querySelectorAll('.bbs-skin.list table');
      var tagged=0;
      for(var ti=0;ti<tables.length;ti++){
        var ths=tables[ti].querySelectorAll('thead th');
        for(var i=0;i<ths.length;i++){
          var t=String(ths[i].textContent||'').replace(/\s+/g,'');
          var k='';
          if(/번호/.test(t)){ k='num'; }
          else if(/제목/.test(t)){ k='title'; }
          else if(/글쓴이|작성자|이름/.test(t)){ k='writer'; }
          else if(/날짜|일시|일자|등록일/.test(t)){ k='date'; }
          else if(/조회/.test(t)){ k='hit'; }
          else if(/추천|공감|좋아요/.test(t)){ k='like'; }
          if(k){ ths[i].setAttribute('data-na56c',k); tagged++; }
        }
        if(tagged){
          var rows=tables[ti].querySelectorAll('tbody tr');
          for(var r=0;r<rows.length;r++){
            var tds=rows[r].children;
            for(var c=0;c<tds.length && c<ths.length;c++){
              var kk=ths[c]?ths[c].getAttribute('data-na56c'):'';
              if(kk){ tds[c].setAttribute('data-na56c',kk); }
            }
          }
        }
      }
      if(tagged){ document.body.classList.add('na56-cols'); }
    }catch(e){}
  }
  function na56Burst(kind){
    try{
      var reduce=false; try{ reduce=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e0){}
      if(reduce){ return; }
      var host=document.getElementById('na51-fx');
      if(!host){ host=document.createElement('div'); host.id='na51-fx'; host.setAttribute('aria-hidden','true'); document.body.appendChild(host); }
      if(host.__t51){ clearTimeout(host.__t51); host.__t51=null; }
      if(host.__t55){ clearTimeout(host.__t55); host.__t55=null; }
      if(host.__t56){ clearTimeout(host.__t56); host.__t56=null; }
      while(host.firstChild){ host.removeChild(host.firstChild); }
      var frag=document.createDocumentFragment(), i;
      var k=(kind==='bday'||kind==='stage')?kind:'notice';
      var beams=document.createElement('span'); beams.className='na56-beams na56-b-'+k;
      beams.innerHTML='<i></i><i></i><i></i><i></i>';
      frag.appendChild(beams);
      var flash=document.createElement('span'); flash.className='na56-flash na56-b-'+k;
      frag.appendChild(flash);
      var x=Math.round((window.innerWidth||390)/2), y=Math.round(Math.max(120, Math.min(300,(window.innerHeight||800)*0.22)));
      var bits=[];
      if(k==='bday'){ for(i=0;i<16;i++){ bits.push('na51-h-gold'); } for(i=0;i<8;i++){ bits.push('na51-h-pink'); } for(i=0;i<3;i++){ bits.push('na51-h-gold na51-st'); } }
      else if(k==='stage'){ for(i=0;i<12;i++){ bits.push('na51-h-gold'); } for(i=0;i<4;i++){ bits.push('na51-h-gold na51-st'); } }
      else{ for(i=0;i<10;i++){ bits.push('na51-h-gold'); } }
      for(i=0;i<bits.length;i++){
        var h=document.createElement('i'); h.className='na51-h '+bits[i];
        h.style.left=(x+(Math.random()*2-1)*42).toFixed(1)+'px';
        h.style.top=(y+(Math.random()*2-1)*16).toFixed(1)+'px';
        h.style.setProperty('--dx',((Math.random()*2-1)*150).toFixed(1)+'px');
        h.style.setProperty('--dy',(-(110+Math.random()*210)).toFixed(0)+'px');
        h.style.setProperty('--rot',(Math.random()*80-40).toFixed(0)+'deg');
        h.style.setProperty('--sz',(15+Math.round(Math.random()*11))+'px');
        h.style.setProperty('--dur',(1.5+Math.random()*0.75).toFixed(2)+'s');
        h.style.setProperty('--dly',(Math.random()*0.2).toFixed(2)+'s');
        frag.appendChild(h);
      }
      var BAL=(k==='stage')?['s','s','s','h','h','s']:((k==='bday')?['s','s','h','h']:[]);
      for(i=0;i<BAL.length;i++){
        var b=document.createElement('span'); b.className='na51-bal '+(BAL[i]==='h'?'na51-bal-heart':'na51-bal-star');
        b.style.left=(x+(Math.random()*2-1)*40).toFixed(1)+'px'; b.style.top=(y-6).toFixed(1)+'px';
        b.style.setProperty('--dx',((Math.random()*2-1)*70).toFixed(1)+'px');
        b.style.setProperty('--dy',(-(210+Math.random()*180)).toFixed(0)+'px');
        b.style.setProperty('--bs',(24+Math.round(Math.random()*9))+'px');
        b.style.setProperty('--dur',(2.05+Math.random()*0.85).toFixed(2)+'s');
        b.style.setProperty('--dly',(0.04+Math.random()*0.26).toFixed(2)+'s');
        b.innerHTML='<span class="na51-bal-b"><b>'+(BAL[i]==='h'?'♥':'★')+'</b></span><em class="na51-bal-s"></em>';
        frag.appendChild(b);
      }
      try{ na53Confetti(frag); }catch(e3){}
      host.appendChild(frag);
      host.__t56=setTimeout(function(){ try{ while(host.firstChild){ host.removeChild(host.firstChild); } }catch(e9){} }, 4200);
      try{ window.__na56Fx={kind:k, at:Date.now()}; }catch(e4){}
    }catch(e){}
  }
  function na56ViewUp(info){
    try{
      var skin=info.skin; if(!skin){ return; }
      var header=skin.querySelector('header.header')||skin.querySelector('.header');
      if(!header){ return; }
      if(header.querySelector('#na56-vip')){ return; }
      var titleEl=header.querySelector('.header-title');
      var title=titleEl?String(titleEl.textContent||'').replace(/\s+/g,' ').trim():'';
      if(!title){ return; }
      var kind=na56KindOf(title);
      var idx=info.idxno||'0';
      var sm=(kind==='notice')?null:na56StarMatch(title);
      var guess=na56NameGuess(title);
      var name=sm?sm.name:(guess||'');
      if(sm && guess && guess.indexOf(sm.name)>=0 && !/^\d/.test(guess)){ name=guess; }
      var img=sm?sm.img:'';
      var kick, sub, btnTxt;
      if(kind==='bday'){ kick='🎂 HAPPY BIRTHDAY'; sub='오늘의 주인공을 함께 축하해요!'; btnTxt='🎂 생일 축하해요!'; }
      else if(kind==='stage'){ kick='🎤 ON STAGE'; sub='무대 위 주인공을 함께 응원해요!'; btnTxt='🎤 공연 기대돼요!'; }
      else{ kick='🎆 네티즌 어워즈 공지'; sub='네티즌 어워즈의 새로운 소식을 확인해 보세요.'; btnTxt='🎆 기대돼요!'; }
      var headLine=(kind==='notice')?kick:(kick+(name?(' · '+name):''));
      var cntKey='na56_cheer_'+info.tbl+'_'+idx;
      var cnt=na56CountGet(cntKey);
      var h='';
      h+='<section class="na56-vip na56-k-'+kind+'" id="na56-vip" data-kind="'+kind+'" data-photo="'+(img?'1':'0')+'" data-tbl="'+na56Esc(info.tbl)+'" role="region" aria-label="'+na56Esc(headLine)+'">';
      h+='<span class="na56-vip-aur na56-aur1" aria-hidden="true"></span><span class="na56-vip-aur na56-aur2" aria-hidden="true"></span>';
      h+='<div class="na56-vip-in">';
      if(img){ h+='<span class="na56-vip-ring"><img class="na56-vip-img" src="'+na56Esc(img)+'" alt="'+na56Esc(name)+' 공식 프로필 사진" loading="eager" decoding="async"></span>'; }
      h+='<span class="na56-vip-copy"><span class="na56-vip-k">'+na56Esc(headLine)+'</span>';
      if(kind==='notice'){ h+='<strong class="na56-vip-n">'+na56Esc(title.length>70?(title.slice(0,70)+'…'):title)+'</strong>'; }
      else{ h+='<strong class="na56-vip-n">'+na56Esc(name||(kind==='bday'?'생일 축하':'무대 응원'))+'</strong>'; }
      h+='<span class="na56-vip-s">'+na56Esc(sub)+'</span></span></div>';
      h+='<div class="na56-vip-act"><button type="button" class="na56-vip-btn'+(cnt>0?' is-on':'')+'" data-na56-btn="'+kind+'"><span class="na56-vip-bt">'+btnTxt+'</span><b class="na56-vip-cnt" aria-label="축하 카운트">'+cnt+'</b></button></div>';
      h+='</section>';
      var box=document.createElement('div'); box.innerHTML=h;
      var vip=box.firstChild;
      header.insertBefore(vip, header.firstChild);
      var btn=vip.querySelector('.na56-vip-btn');
      var cntEl=vip.querySelector('.na56-vip-cnt');
      if(btn){
        btn.addEventListener('click', function(ev){
          try{
            ev.preventDefault();
            var n=na56CountGet(cntKey);
            if(n<1){ n=1; try{ localStorage.setItem(cntKey, JSON.stringify({n:1, t:Date.now()})); }catch(e0){} }
            if(cntEl){ cntEl.textContent=String(n); }
            btn.classList.add('is-on');
            na56Burst(kind);
            try{ window.__na56Cheer={kind:kind, key:cntKey, n:n, at:Date.now()}; }catch(e1){}
          }catch(e){}
        }, false);
      }
      var fxOK=(kind==='bday'||kind==='stage'||(kind==='notice'&&NA56_OPEN_RE.test(title)));
      if(fxOK){
        var sk='na56_fx_'+info.tbl+'_'+idx;
        var done=false; try{ done=!!sessionStorage.getItem(sk); }catch(e2){}
        if(!done){
          try{ sessionStorage.setItem(sk,'1'); }catch(e3){}
          setTimeout(function(){ try{ na56Burst(kind); }catch(e4){} }, 380);
        }
      }
      try{ window.__na56Vip={kind:kind, name:name, photo:!!img, img:img, title:title, key:cntKey}; }catch(e5){}
    }catch(e){}
  }
  function na56BbsInit(){
    try{
      var info=na56BbsInfo(); if(!info){ return; }
      document.body.classList.add('na56-bbs');
      document.body.classList.add(info.tbl==='bbs_11'?'na56-bbs11':'na56-bbs12');
      if(info.view){ document.body.classList.add('na56-bbsview'); } else { document.body.classList.add('na56-bbslist'); }
      try{ window.__na56Bbs={tbl:info.tbl, view:info.view, list:info.list, idxno:info.idxno}; }catch(e0){}
      na56CatPills(info);
      na56DockFab(info);
      if(info.list){ na56ListUp(info); }
      if(info.view){ na56ViewUp(info); }
    }catch(e){}
  }
  try{
    window.__na56={ norm:na56Norm, spamNew:na56SpamNew, spamOK:na56SpamOK, starOf:na56StarOf,
      bbsInfo:na56BbsInfo, burst:na56Burst, kindOf:na56KindOf, starMatch:na56StarMatch, nameGuess:na56NameGuess,
      countGet:na56CountGet, bbsInit:na56BbsInit, catPills:na56CatPills, dockFab:na56DockFab,
      grade:function(n){ try{ return na52Grade(n); }catch(e){ return null; } }, starCount:(function(){ var n=0; for(var z in NA56_STAR){ if(Object.prototype.hasOwnProperty.call(NA56_STAR,z)){ n++; } } return n; })() };
  }catch(eX){}

  /* ===== v5.6.1 (2026-12-25) 초특급 핫픽스 — ① 하얀 alert() 원천 차단 ② already 즉시 레드 잠금+저장 ③ F5 localStorage 100% 복원 =====
   * ① NA561_HARD: '다음 투표는 … 이후에 가능 / 4시간마다 / 24시간 기준' 문구는 __na532VoteCtx 여부와 무관하게 항상 다크 골드 유리 팝업으로 가로챈다(날짜·시간·괄호 안내 추출).
   * ② already 응답·alert 가로채기 순간 na561ForcePick(ans) → na53_pick_v1[code] + na561_pick_last_v1 강제 저장 → syncVotedV50 즉시 레드 ✓ 내 픽 완료.
   * ③ F5 새로고침 후 na53LockOf 는 localStorage 를 1순위로 복원(ans → rank → name 폴백 · 버튼 data-answer 가 비어도 rank 로 잠금).
   * ④ window.__na561Diag() — 현재 부문코드·저장값·na53LockOf 결과 1줄 진단. */
  var NA561_LAST_LS='na561_pick_last_v1';
  var NA561_HARD=/이후에\s*가능|다음\s*투표는|4\s*시간\s*마다|24\s*시간\s*기준/;
  var NA561_ALREADY=/이미|중복|4\s*시간|이후에\s*가능|다음\s*투표는/;
  function na561LastGet(){
    try{ var raw=localStorage.getItem(NA561_LAST_LS); if(raw){ var o=JSON.parse(raw); if(o&&typeof o==='object'){ return o; } } }catch(e){}
    return null;
  }
  function na561LastSet(code, ans, n, nm, t){
    try{ var tt=parseInt(t,10)||Date.now(); localStorage.setItem(NA561_LAST_LS, JSON.stringify({code:String(code||''), ans:String(ans||''), n:parseInt(n,10)||0, name:String(nm||''), t:tt})); }catch(e){}
  }
  function na561WhenOf(t){
    try{
      var s=String(t==null?'':t);
      var m=s.match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일[^\d]{0,10}(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분)?/);
      if(m){ return parseInt(m[1],10)+'월 '+parseInt(m[2],10)+'일 '+parseInt(m[3],10)+'시'+(m[4]!==undefined?(' '+parseInt(m[4],10)+'분'):''); }
      var m2=s.match(/(\d{1,2})\s*시\s*(\d{1,2})\s*분/);
      if(m2){ var d=new Date(Date.now()+9*3600000); return (d.getUTCMonth()+1)+'월 '+d.getUTCDate()+'일 '+parseInt(m2[1],10)+'시 '+parseInt(m2[2],10)+'분'; }
    }catch(e){}
    return '';
  }
  function na561NoteOf(t){
    try{
      var s=String(t==null?'':t);
      var m=s.match(/\(\s*([^()\n]*(?:4\s*시간|24\s*시간)[^()\n]*?)\s*\)/);
      if(m){ return m[1].replace(/\s+/g,' ').trim(); }
    }catch(e){}
    return '';
  }
  function na561BtnOfAns(ans){
    try{
      var bs=document.querySelectorAll('#p5-root button[data-answer]');
      for(var i=0;i<bs.length;i++){ if(String(bs[i].getAttribute('data-answer'))===String(ans)){ return bs[i]; } }
    }catch(e){}
    return null;
  }
  function na561CardOf(b){ try{ return b&&b.closest?b.closest('[data-rank]'):null; }catch(e){ return null; } }
  function na561NameOfCard(card){
    try{ var el=card?card.querySelector('.p5-name, .p5-cnm b'):null; return el?String(el.textContent||'').replace(/\s+/g,' ').trim():''; }catch(e){ return ''; }
  }
  /* ② already/ok 공통 — ans 기준 레드 잠금 + localStorage 강제 저장(ans·n·name·t) */
  function na561ForcePick(ans, opts){
    try{
      ans=String(ans==null?'':ans);
      if(!ans){ return false; }
      var code=''; try{ code=String(na52CurCode()||'').toUpperCase(); }catch(e0){}
      var st={}; try{ st=na53Store(); }catch(e1){}
      var cb=na561BtnOfAns(ans);
      var card=na561CardOf(cb);
      var nm=na561NameOfCard(card);
      var n=card?(parseInt(card.getAttribute('data-rank'),10)||0):0;
      if(!nm){ try{ nm=na55NameFromDomByAns(ans); }catch(e2){} }
      var old=(code&&st[code])?st[code]:null;
      var o=old||{};
      if(!n){ n=parseInt(o.n,10)||0; }
      if(!nm){ nm=String(o.name||''); }
      var keepT=0;
      if(old && String(old.ans)===ans){ keepT=parseInt(old.t,10)||0; }
      /* v5.8.6 ② syncVotedV50 동기화 경로(opts.sync)는 t 를 재무장하지 않는다 — 기존 기록 t 유지(만료 포함) · 신규 기록이면 1회만 */
      var t;
      if(opts&&opts.sync){ t=keepT||(old?(parseInt(old.t,10)||Date.now()):Date.now()); }
      else{ t=(keepT&&Date.now()-keepT<=NA53_COOL)?keepT:Date.now(); }
      if(!code){ try{ code=String((na561LastGet()||{}).code||''); }catch(e3){} }
      if(code){
        st[code]={n:n, ans:ans, name:nm, t:t};
        try{ localStorage.setItem(NA53_PICK_LS, JSON.stringify(st)); }catch(e4){}
        try{ na561LastSet(code, ans, n, nm, t); }catch(e5){}
      }else{
        try{ na561LastSet('', ans, n, nm, t); }catch(e6){}
      }
      try{ window.__na561Pick={code:code, ans:ans, n:n, name:nm, t:t, at:Date.now()}; }catch(e7){}
      return true;
    }catch(e){ return false; }
  }
  /* ② alert() 가로채기 시점 안전망 — 직전 클릭한 data-answer(__na55VoteAns) 기준으로 즉시 잠금·저장·동기화 */
  function na561LockFromAlert(){
    /* v5.8.6 ③ already alert 가로채기 — 클릭한 후보를 '내 픽 완료'로 굳히지 않는다(강제 픽 저장·잠금 금지) · 응답 대기 잠금만 해제 */
    try{ if(typeof na586BusyEnd==='function'){ na586BusyEnd('already'); } }catch(e){}
    return false;
  }
  function na561Diag(){
    var out={ver:'v5.8.15', code:'', ls:null, last:null, lock:null, mypick:0, done:0, p5btns:0};
    try{ out.code=String(na52CurCode()||''); }catch(e){}
    try{ out.ls=localStorage.getItem(NA53_PICK_LS); }catch(e){}
    try{ var l=na561LastGet(); out.last=l?JSON.stringify(l):null; }catch(e){}
    try{
      var map={}, rl=document.getElementById('rank-list');
      if(rl){
        var ns=rl.querySelectorAll('.list-item [data-answer]');
        for(var i=0;i<ns.length;i++){
          var a=ns[i].getAttribute('data-answer'); if(!a){ continue; }
          var v=isVotedEl(ns[i]);
          var d=!!(ns[i].disabled===true||(ns[i].getAttribute&&ns[i].getAttribute('disabled')!==null));
          if(!map[a]){ map[a]={voted:v,disabled:d}; } else { if(v){map[a].voted=true;} if(d){map[a].disabled=true;} }
        }
      }
      out.lock=na53LockOf(map);
    }catch(e){}
    try{ out.mypick=document.querySelectorAll('#p5-root .is-mypick').length; out.done=document.querySelectorAll('#p5-root .is-done').length; out.p5btns=document.querySelectorAll('#p5-root button[data-answer]').length; }catch(e){}
    return out;
  }
  try{ window.__na561Diag=na561Diag; window.__na561ForcePick=na561ForcePick; window.__na561WhenOf=na561WhenOf; }catch(e561x){}

  /* ===== v5.6.3 (2026-12-25) 원판 리모델링 — 트로피 0(17:18 ❤️BOSS 확정) · 골드 26.12 ◆ ● LIVE · 3칸 카운터(12월 투표 실시간) · 1줄 안내문 · 다크 골드 알약 ===== */
  var NA563_CODES=['SV24','SV25','SV27','SV28','SV29','SV210','SV215','SV216','SV218','SV221','SV222','SV223','SV224','SV225','SV226','SV228','SV230','SV231','SV238','SV243','SV244','SV245','SV247','SV248'];
  var NA563_SUM_KEY='na57_month_sum_v1';
  var NA563_SUM_TTL=300000;
  var NA563_ST={busy:0, ym:'', month:null, cache:null};

  function na563Esc(s){ try{ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }catch(e){ return ''; } }
  function na563Fmt(n){ try{ return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,','); }catch(e){ return ''; } }
  function na563Kst(){ try{ return new Date(Date.now()+9*3600*1000); }catch(e){ return new Date(); } }
  function na563YM(){
    try{ var m=String(location.search||'').match(/[?&]sc_ym=(\d{6})/); if(m){ return m[1]; } }catch(e0){}
    try{ var d=na563Kst(); return d.getUTCFullYear()+('0'+(d.getUTCMonth()+1)).slice(-2); }catch(e2){}
    return '202701';
  }
  function na563MonthLabel(ym){ try{ return parseInt(String(ym).slice(4,6),10)+'월 투표'; }catch(e){ return '월 투표'; } }

  /* 12월 투표 — 24개 부문 페이지 .group.vote-count .award-point 합산 · 5분 localStorage 캐시 (v5.7 검증 로직 재사용) */
  function na563SumGet(ym){
    try{
      var o=JSON.parse(localStorage.getItem(NA563_SUM_KEY)||'null');
      if(o&&o.ym===ym&&typeof o.sum==='number'&&o.sum>0){ return o; }
    }catch(e){}
    return null;
  }
  function na563SumPut(o){ try{ localStorage.setItem(NA563_SUM_KEY, JSON.stringify(o)); }catch(e){} }
  function na563FetchCat(ym, code){
    try{
      if(typeof fetch!=='function'){ return Promise.reject(new Error('no fetch')); }
      var url='/survey/index.html?sc_ym='+encodeURIComponent(ym)+'&sc_category='+encodeURIComponent(code);
      return fetch(url,{credentials:'same-origin'}).then(function(r){
        if(!r.ok){ throw new Error('http '+r.status); }
        return r.text();
      }).then(function(h){
        var i=String(h||'').indexOf('class="group vote-count"');
        if(i<0){ return null; }
        var seg=h.slice(i,i+900);
        var m=seg.match(/class="award-point">([\d,]+)</);
        if(!m){ return null; }
        var v=parseInt(String(m[1]).replace(/,/g,''),10);
        return (v>0?v:null);
      });
    }catch(e){ return Promise.reject(e); }
  }
  function na563MonthShow(sum){
    try{
      var el=document.getElementById('na563-month'); if(!el){ return; }
      if(sum==null||isNaN(sum)||sum<=0){ el.textContent='—'; return; }
      el.textContent=na563Fmt(sum);
      NA563_ST.month=sum;
    }catch(e){}
  }
  function na563SumStart(ym, apply){
    try{
      var cached=na563SumGet(ym);
      NA563_ST.cache=cached;
      if(cached&&(Date.now()-cached.t)<NA563_SUM_TTL){ apply(cached.sum,cached); return; }
      if(NA563_ST.busy||typeof fetch!=='function'){ return; }
      NA563_ST.busy=1;
      var codes=NA563_CODES.slice(), idx=0, res={}, okN=0, active=0, done=false;
      function finish(){
        if(done){ return; } done=true; NA563_ST.busy=0;
        var out=null, i, c, all=true, s=0, v={};
        if(okN>=codes.length){
          for(i=0;i<codes.length;i++){ c=codes[i]; v[c]=res[c]; s+=res[c]; }
          out={ym:ym,t:Date.now(),sum:s,v:v};
        }else if(okN>0&&cached&&cached.v){
          for(i=0;i<codes.length;i++){ c=codes[i]; var x=(res[c]!=null?res[c]:(cached.v[c]!=null?cached.v[c]:null)); if(x==null){ all=false; break; } v[c]=x; s+=x; }
          if(all){ out={ym:ym,t:Date.now(),sum:s,v:v}; }
        }
        if(out){ na563SumPut(out); NA563_ST.cache=out; apply(out.sum,out); }
        try{ window.__na563Sum={ok:okN,total:codes.length,sum:out?out.sum:null}; }catch(eS){}
      }
      function pump(){
        if(idx>=codes.length&&active===0){ finish(); return; }
        while(active<4&&idx<codes.length){
          var code=codes[idx++]; active++;
          (function(cd){
            na563FetchCat(ym,cd).then(function(v){
              active--; if(v!=null){ res[cd]=v; okN++; } pump();
            },function(){ active--; pump(); });
          })(code);
        }
      }
      pump();
    }catch(e){ NA563_ST.busy=0; }
  }

  /* 원판 헤더 리모델링 — DOM 은 원판 그대로 살리고 판때기·눈썹·12월 투표 칸·알약만 */
  function na563Head(){
    try{
      if(document.getElementById('na563-plate')){ return; }
      var cont=document.getElementById('awards-container'); if(!cont){ return; }
      var at=null, info=null, i, ch;
      for(i=0;i<cont.children.length;i++){
        ch=cont.children[i];
        if(!ch.classList){ continue; }
        if(!at&&ch.classList.contains('awards-title')){ at=ch; }
        else if(!info&&ch.classList.contains('awards-info')){ info=ch; }
      }
      if(!at||!info){ return; }

      var plate=document.createElement('section');
      plate.id='na563-plate'; plate.className='na563-plate';
      plate.setAttribute('aria-label','네티즌 어워즈');
      cont.insertBefore(plate, at);
      plate.appendChild(at); plate.appendChild(info);

      /* ① 골드 26.12 ◆ ● LIVE — .today 글자(26.12)는 그대로, 장식 ◆·●·LIVE 는 CSS ::before/::after */
      var today=at.querySelector('.today');
      var eb=document.createElement('div'); eb.className='na563-eyebrow';
      if(today){ at.insertBefore(eb, today); eb.appendChild(today); }
      else { at.insertBefore(eb, at.firstChild); }
      var dia=document.createElement('i'); dia.className='na563-dia'; dia.setAttribute('aria-hidden','true'); eb.appendChild(dia);
      var live=document.createElement('span'); live.className='na563-live'; live.setAttribute('aria-hidden','true');
      var dot=document.createElement('i'); dot.className='na563-dot'; live.appendChild(dot); eb.appendChild(live);

      /* ③ 3칸 카운터 — 총투표수 | 12월 투표 | 부문별누적 */
      var counter=info.querySelector('.info-item.counter');
      if(counter){
        var gCount=counter.querySelector('.group.vote-count');
        var ym=na563YM(); NA563_ST.ym=ym;
        if(!counter.querySelector('.group.vote-month')){
          var gm=document.createElement('div'); gm.className='group vote-month';
          gm.innerHTML='<i class="icon-calendar" aria-hidden="true"></i><div class="count"><span>'+na563Esc(na563MonthLabel(ym))+'</span><strong class="award-point" id="na563-month">—</strong></div>';
          if(gCount){ counter.insertBefore(gm, gCount); } else { counter.appendChild(gm); }
        }
        var cached=na563SumGet(ym);
        if(cached){ na563MonthShow(cached.sum); }
        na563SumStart(ym, function(sum){ try{ na563MonthShow(sum); }catch(eM){} });
      }

      /* ⑤ Google Play · App Store — 다크 골드 알약 (원본 href 100% 그대로) */
      var dn=info.querySelector('.dn-btn');
      if(dn){
        var gp=dn.querySelector('a.google'), as=dn.querySelector('a.appstore');
        var gpSvg='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>';
        var asSvg='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>';
        if(gp){ gp.className='google na563-pill na563-gp'; gp.setAttribute('rel','noopener'); gp.setAttribute('aria-label','Google Play에서 네티즌 어워즈 앱 받기'); gp.innerHTML='<span class="na563-pico" aria-hidden="true">'+gpSvg+'</span><span class="na563-pt"><small>GET IT ON</small><b>Google Play</b></span>'; }
        if(as){ as.className='appstore na563-pill na563-as'; as.setAttribute('rel','noopener'); as.setAttribute('aria-label','App Store에서 네티즌 어워즈 앱 받기'); as.innerHTML='<span class="na563-pico" aria-hidden="true">'+asSvg+'</span><span class="na563-pt"><small>DOWNLOAD ON THE</small><b>App Store</b></span>'; }
      }
      try{ document.body.classList.add('na563-on'); }catch(eB){}
    }catch(e){}
  }
  window.__na563Head=na563Head;
  window.__na563Diag=function(){
    try{
      var el=document.getElementById('na563-month');
      return {ver:'v5.6.3', ym:NA563_ST.ym, month:NA563_ST.month, shown:el?el.textContent:null, cache:NA563_ST.cache, busy:NA563_ST.busy, plate:!!document.getElementById('na563-plate')};
    }catch(e){ return {ver:'v5.6.3'}; }
  };

  /* ===== v5.8 (2026-12-25) 마무리 5종 — ① 헤더 오픈형(CSS58) ② 12월 투표 = 당월 후보 득표 합산(5분 캐시) ③ 알약 정렬(CSS58) ④ VIP 배너 오른쪽(날짜 엠블럼 · D-XX/TODAY!/진행중 · 투표하러 가기 → · 정품 엠블럼) ⑤ 하단 유튜브 3채널 화보 3장(재생 버튼 0 · 1시간 정각 로테이션 · API 0) ===== */
  var NA58_SUM_KEY='na58_month_sum_v1';
  var NA58_SUM_TTL=300000;
  var NA58_ST={busy:0, ym:'', month:null, cache:null};
  var NA58_MON=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  /* 유튜브 3채널 최신 공개 영상 풀 — work/ growth 스캔 JSON 에서 생성(_v58_1225/yt_pool.json) · 추후 items 배열에 추가만 하면 자동 편입 · API 쿼터 0 */
  var NA58_YT={"danbake":{"label":"단박 CBC","channelId":"UCjkoqtVO-bu-OKBAJSMG5Ow","items":[{"id":"IRaOya_aTP0","title":"임지연, SBS 연기대상 2관왕…'멋진 신세계'→'얼라이크' 1인 2역 #shorts","at":"2027-01-02T02:20:19Z"},{"id":"G3a4lJp04fc","title":"[단박에 속보] 미국·이스라엘, 이란 대규모 공습…테헤란·마슈하드 폭발·IDF \"미사일 식별\" #shorts","at":"2027-01-01T23:48:16Z"},{"id":"R2IVPzMUSM8","title":"[속보] 트럼프 '중국차 금지법'(CVSA) 서명… 中 \"강력한 보복 조치\" 예고 · 최소 15년 금지 #Shorts","at":"2027-01-01T19:13:33Z"},{"id":"Q6qreTNtZAQ","title":"지금은? 문상민 1위 | 1/1 단박에 베스트 10 몰아보기","at":"2027-01-01T12:30:31Z"},{"id":"bJhqhkYMzfY","title":"아폴로 13호 — \"휴스턴, 문제가 생겼다\" 87시간의 기적 | 보이지 않던 세상","at":"2027-01-01T10:00:24Z"},{"id":"Nt2ZeY7lyRE","title":"2천만 원짜리 에르메스 버킨, 원래는 비행기 '멀미 봉투'에서 태어났다 | 이 브랜드의 비밀 EP.07","at":"2027-01-01T07:30:40Z"},{"id":"V-LWAjSDh5I","title":"자동차를 세상에 알린 건, 남편 몰래 떠난 아내였다 | 이 브랜드의 비밀 EP.06 (메르세데스-벤츠·1888)","at":"2027-01-01T05:30:11Z"},{"id":"36KSFLOTSKI","title":"[속보] 김정은 '탄도탄 요격' 성공 주장…\"관건적 돌파구\" · 실제 성공은 미확인 #Shorts","at":"2027-01-01T03:07:14Z"},{"id":"wYleJe_CoLg","title":"문상민, KBS 연기대상 3년 연속 MC→우수상 2관왕…'은애하는 도적님아' #shorts","at":"2027-01-01T02:20:04Z"},{"id":"ZcK24R5zu6I","title":"[단박에 속보] 트럼프, 정제동 수입에 15% 관세…2027년 1월 1일 0시 1분 EST 발효 예정, 2028년엔 30% #shorts","at":"2026-12-31T19:25:56Z"},{"id":"ZUp0nUHwFk4","title":"그날이 오면 — 심훈, 1930 | 별밤 책방 감성 B컷 ③ · DJ 정윤슬","at":"2026-12-31T12:30:24Z"},{"id":"uUNiQKj70wo","title":"허리케인 헌터 — 태풍의 눈으로 들어가는 유일한 비행기 | 2027 슈퍼 태풍 전망 | 보이지 않던 세상","at":"2026-12-31T10:00:18Z"}]},"world":{"label":"월드 CBC","channelId":"UCVej_jGq2J2ZnBJsq-UqX3Q","items":[{"id":"6Se8bshVa4s","title":"Lamborghini Was Built by a Tractor Factory — The 10-Lira Clutch, 1963 (4K)","at":"2027-01-01T14:30:13Z"},{"id":"aHG1t2ROD80","title":"Ferrari's Prancing Horse Was Never Ferrari's — A WWI Pilot's Wing Emblem, 1923 (4K)","at":"2027-01-01T13:30:23Z"},{"id":"f584HVLNviE","title":"124 in a 55: Florida Deputy Stops a Honda at Twice the Limit — Bodycam (4K)","at":"2027-01-01T12:30:16Z"},{"id":"HGmSMwGtD4c","title":"Behind the Rotor Blades: Inside a CH-47 Chinook — 4,733 HP Each (4K)","at":"2027-01-01T01:30:17Z"},{"id":"uYHYxnQK_Gg","title":"Apollo 13 — 87 Hours: How a Failed Moon Mission Came Home","at":"2027-01-01T00:30:16Z"},{"id":"G_wi2oTWbDM","title":"Lim Young-woong: Ten Years, Two Trophies — 2026 TMA and One Million in the Seats (4K)","at":"2026-12-31T16:30:19Z"},{"id":"uFAw9JuxzHM","title":"The Logo Cost $35 — Nike's Swoosh, 1971 (4K)","at":"2026-12-31T14:30:03Z"},{"id":"Ds-A8HihNKs","title":"He Cut the Lid Flat — Louis Vuitton, 1854 (4K)","at":"2026-12-31T13:30:31Z"},{"id":"bekwoKAalBw","title":"A Stolen Mazda at 70 MPH: Two Rolls Into a Ditch — Florida Bodycam (4K)","at":"2026-12-31T12:30:04Z"},{"id":"fN74sSxPG70","title":"2026 in Hardware: LCAC, USS Idaho, Artemis II, Reaper — DVIDS 4K Year in Review","at":"2026-12-31T01:30:03Z"},{"id":"A9k-N9Th2AU","title":"Hubble — 35 Years: The Broken Mirror That Redrew the Universe","at":"2026-12-31T00:30:04Z"},{"id":"szJwqfH0Cq4","title":"Lim Jiyeon: One Body, Two Souls — 'My Royal Nemesis' and the SBS Grand Prize (4K)","at":"2026-12-30T16:30:28Z"}]},"deepworld":{"label":"CGN","channelId":"UCYAYJC0MffwMkzcZEBVE0PQ","items":[{"id":"yfg2RffkgB0","title":"US, Israel Launch Major Strikes on Iran; IDF Identifies Missiles | CBC GLOBAL NEWS 4K #Shorts","at":"2027-01-01T23:49:13Z"},{"id":"RbHA0eM7NRc","title":"China Vows 'Strong Retaliation' After Trump Signs Connected Vehicle Ban | CBC GLOBAL NEWS 4K #Shorts","at":"2027-01-01T19:14:26Z"},{"id":"QizZGGyubJs","title":"Kim Jong Un Claims Ballistic Missile Intercept Success | CBC GLOBAL NEWS 4K #Shorts","at":"2027-01-01T03:10:26Z"},{"id":"c7YZcwdD3wg","title":"Trump Raises Canada Auto Tariffs to 35% from 25% | CBC GLOBAL NEWS 4K #Shorts","at":"2027-01-01T03:06:26Z"},{"id":"IUnRdaLZ5JY","title":"France Shuts ID Portal After Data Breach, Sites Offline 3 Days | CBC GLOBAL NEWS 4K #Shorts","at":"2027-01-01T01:34:40Z"},{"id":"tJeJs8WEqzE","title":"10-Year Yield Jumps to 5.19% on Iran Strike Report, Copper Tariff | CBC GLOBAL NEWS 4K #Shorts","at":"2027-01-01T01:33:48Z"},{"id":"cUUaO682GVY","title":"BREAKING: Türkiye Says Russian S-400 Systems Have Left the Country, Opening F-35 Path #shorts","at":"2026-12-30T09:42:52Z"},{"id":"odab1PHZ3VU","title":"[Breaking] Russia Strikes Kyiv with Missiles & Drones Hours Before New Year Ceasefire #shorts","at":"2026-12-30T03:02:09Z"},{"id":"ywFUykdZxTc","title":"BREAKING: Cuba Severs Diplomatic Ties With U.S. After Strike, Expels Diplomats #shorts","at":"2026-12-28T21:04:39Z"},{"id":"cpAvQxn4BlQ","title":"BREAKING: Putin Admits Russian Kh-101 Missile Violated Finland Airspace #shorts","at":"2026-12-28T20:58:46Z"},{"id":"NAxyup9a0fA","title":"BREAKING: UK 'Concerned' Over U.S. Strike on Cuba, Urges Respect for International Law #shorts","at":"2026-12-28T14:51:31Z"},{"id":"A3Ija75teaA","title":"BREAKING: Singapore Charges Megaspeed Over $162M Nvidia Chip Server Transfer #shorts","at":"2026-12-28T14:49:21Z"}]}};

  function na58Esc(s){ try{ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }catch(e){ return ''; } }
  function na58Kst(){ try{ return new Date(Date.now()+9*3600*1000); }catch(e){ return new Date(); } }
  function na58YM(){ try{ var d=na58Kst(); return d.getUTCFullYear()+('0'+(d.getUTCMonth()+1)).slice(-2); }catch(e){ return '202701'; } }

  /* ---------- ② 12월 투표 — 24개 활성 부문의 '이번 달 후보 득표' 합산 (5분 localStorage 캐시) ----------
   * 후보 카드: <span class="count">46,106 <em>득표</em></span> → 부문 페이지 전체 합.
   * (v5.6.3 의 .group.vote-count .award-point 는 '부문별누적(전체 기간)' 이라 총투표수와 거의 같아 보이던 오류 → 후보 득표 합으로 교체) */
  function na58SumGet(ym){
    try{
      var o=JSON.parse(localStorage.getItem(NA58_SUM_KEY)||'null');
      if(o&&o.ym===ym&&typeof o.sum==='number'&&o.sum>0){ return o; }
    }catch(e){}
    return null;
  }
  function na58SumPut(o){ try{ localStorage.setItem(NA58_SUM_KEY, JSON.stringify(o)); }catch(e){} }
  function na58FetchCat(ym, code){
    try{
      if(typeof fetch!=='function'){ return Promise.reject(new Error('no fetch')); }
      var url='/survey/index.html?sc_ym='+encodeURIComponent(ym)+'&sc_category='+encodeURIComponent(code);
      return fetch(url,{credentials:'same-origin'}).then(function(r){
        if(!r.ok){ throw new Error('http '+r.status); }
        return r.text();
      }).then(function(h){
        var s=String(h||'');
        var re=/<span[^>]*class="[^"]*\bcount\b[^"]*"[^>]*>\s*([\d,]+)\s*<em[^>]*>\s*득표\s*<\/em>/g;
        var m, sum=0, n=0;
        while((m=re.exec(s))){
          var v=parseInt(String(m[1]).replace(/,/g,''),10);
          if(v>0){ sum+=v; n++; }
        }
        if(!n){ return null; }
        return sum>0?sum:null;
      });
    }catch(e){ return Promise.reject(e); }
  }
  function na58SumStart(ym, apply){
    try{
      var cached=na58SumGet(ym);
      NA58_ST.cache=cached;
      if(cached&&(Date.now()-cached.t)<NA58_SUM_TTL){ apply(cached.sum,cached); return; }
      if(NA58_ST.busy||typeof fetch!=='function'){ return; }
      NA58_ST.busy=1;
      var codes=NA563_CODES.slice(), idx=0, res={}, okN=0, active=0, done=false;
      function finish(){
        if(done){ return; } done=true; NA58_ST.busy=0;
        var out=null, i, c, all=true, s=0, v={};
        if(okN>=codes.length){
          for(i=0;i<codes.length;i++){ c=codes[i]; v[c]=res[c]; s+=res[c]; }
          out={ym:ym,t:Date.now(),sum:s,v:v};
        }else if(okN>0&&cached&&cached.v){
          for(i=0;i<codes.length;i++){ c=codes[i]; var x=(res[c]!=null?res[c]:(cached.v[c]!=null?cached.v[c]:null)); if(x==null){ all=false; break; } v[c]=x; s+=x; }
          if(all){ out={ym:ym,t:Date.now(),sum:s,v:v}; }
        }
        if(out){ na58SumPut(out); NA58_ST.cache=out; apply(out.sum,out); }
        try{ window.__na58Sum={ok:okN,total:codes.length,sum:out?out.sum:null,at:Date.now()}; }catch(eS){}
      }
      function pump(){
        if(idx>=codes.length&&active===0){ finish(); return; }
        while(active<4&&idx<codes.length){
          var code=codes[idx++]; active++;
          (function(cd){
            na58FetchCat(ym,cd).then(function(v){
              active--; if(v!=null){ res[cd]=v; okN++; } pump();
            },function(){ active--; pump(); });
          })(code);
        }
      }
      pump();
    }catch(e){ NA58_ST.busy=0; }
  }
  /* na563Head 보다 먼저 실행 — v5.6.3 의 12월 투표 합산 함수를 당월 후보 득표 합산으로 갈아끼운다(원본 CSS563·DOM 무손상) */
  function na58Pre(){
    try{
      na563SumGet=function(ym){ return na58SumGet(ym); };
      na563SumPut=function(o){ na58SumPut(o); };
      na563SumStart=function(ym, apply){ na58SumStart(ym, apply); };
      try{ localStorage.removeItem('na57_month_sum_v1'); }catch(e0){}
    }catch(e){}
  }

  /* ---------- ④ 생일방 · 공연방 VIP 배너 오른쪽 완성 ---------- */
  function na58VipDate(title){
    try{
      var m=String(title||'').match(/\[\s*(\d{1,2})\s*[.\/]\s*(\d{1,2})\s*\]/);
      if(!m){ return null; }
      var mm=parseInt(m[1],10), dd=parseInt(m[2],10);
      if(mm<1||mm>12||dd<1||dd>31){ return null; }
      var now=na58Kst();
      var today=Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
      var t=Date.UTC(now.getUTCFullYear(), mm-1, dd);
      var diff=Math.round((t-today)/86400000);
      var state=diff>0?('D-'+diff):(diff===0?'TODAY!':'진행중');
      var cls=diff>0?'':(diff===0?'is-today':'is-live');
      return {mm:mm, dd:dd, diff:diff, state:state, cls:cls};
    }catch(e){ return null; }
  }
  function na58VipUp(){
    try{
      var vip=document.getElementById('na56-vip');
      if(!vip||vip.getAttribute('data-na58')==='1'){ return; }
      var info=window.__na56Vip||{};
      var kind=String(info.kind||vip.getAttribute('data-kind')||'');
      if(kind!=='bday'&&kind!=='stage'){ return; }
      var inn=vip.querySelector('.na56-vip-in'); if(!inn){ return; }
      var title=String(info.title||'');
      /* 후보 명단(/survey/)에 없는 스타 → 왼쪽 원형 자리에 정품 Unite the World 원형 엠블럼 */
      if(!inn.querySelector('.na56-vip-ring')){
        var ring=document.createElement('span');
        ring.className='na56-vip-ring na58-emblem';
        ring.setAttribute('aria-hidden','true');
        ring.innerHTML='<img class="na56-vip-img na58-emblem-img" src="https://cbcnews-widget.github.io/na-widget/official_trophy_v4.png" alt="" loading="lazy" decoding="async">';
        inn.insertBefore(ring, inn.firstChild);
      }
      /* 오른쪽 — 날짜 엠블럼 + D-XX / TODAY! / 진행중 + 투표하러 가기 → */
      var d=na58VipDate(title);
      var side=document.createElement('aside');
      side.className='na58-vip-r';
      var h='';
      if(d){
        h+='<span class="na58-ve" aria-label="'+na58Esc(d.mm+'월 '+d.dd+'일 '+(kind==='bday'?'생일':'공연'))+'"><em>'+NA58_MON[d.mm-1]+'</em><b>'+d.dd+'</b><i>'+(kind==='bday'?'생일':'공연')+'</i></span>';
      }
      h+='<span class="na58-vm"><span class="na58-dd'+(d?' '+d.cls:' is-live')+'">'+(d?d.state:'진행중')+'</span>'+
        '<a class="na58-vgo" href="/survey/index.html?sc_ym='+encodeURIComponent(na58YM())+'" target="_top">투표하러 가기 <i aria-hidden="true">→</i></a></span>';
      side.innerHTML=h;
      vip.appendChild(side);
      vip.setAttribute('data-na58','1');
      try{ window.__na58Vip={kind:kind, date:d?(d.mm+'.'+d.dd):null, state:d?d.state:'진행중', emblem:!vip.getAttribute('data-photo')||vip.getAttribute('data-photo')==='0'}; }catch(e1){}
    }catch(e){}
  }

  /* ---------- ⑤ 하단 유튜브 3채널 화보 3장 ---------- */
  function na58YtHour(){ try{ return Math.floor((Date.now()+9*3600000)/3600000); }catch(e){ return 0; } }
  /* v5.8.9 (2026-12-26) 화보 최신작 자동 로테이션 — v5.8.3 EP.01 1번 칸 영구 고정 해제(❤️BOSS 확정).
     1·2·3번 모두 채널별 '최신 3편' 안에서 매시 정각 교체 · 날짜 오프셋(+하루)으로 같은 시각 다음 날과 겹치지 않음.
     풀 데이터는 GitHub Actions 가 매시 갱신하는 yt_pool.json 을 fetch 해 교체(실패 시 내장 스냅샷 폴백). */
  function na589YtIdx(hour, top){
    try{
      if(!(top>1)){ return 0; }
      var day=Math.floor(hour/24);
      return (((hour+day)%top)+top)%top;
    }catch(e){ return 0; }
  }
  function na58YtPick(ch, hour){
    try{
      var it=(NA58_YT[ch]&&NA58_YT[ch].items)||[];
      if(!it.length){ return null; }
      var top=Math.min(3, it.length);
      return it[na589YtIdx(hour, top)];
    }catch(e){ return null; }
  }
  function na58YtCard(ch, hour, n){
    try{
      var c=NA58_YT[ch]; var v=na58YtPick(ch,hour);
      if(!c||!v){ return ''; }
      var id=encodeURIComponent(v.id);
      var href=v.url?v.url:('https://www.youtube.com/watch?v='+id);
      var q=(v&&v.q)?('?v='+encodeURIComponent(v.q)):'';
      var thumb='https://i.ytimg.com/vi/'+id+'/maxresdefault.jpg'+q;
      var fb='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'+q;
      return '<a class="ny-card" href="'+href+'" target="_blank" rel="noopener" data-na58ch="'+ch+'" data-na58id="'+na58Esc(v.id)+'">'+
        '<span class="ny-ph"><img src="'+thumb+'" alt="'+na58Esc(c.label+' — '+v.title)+'" loading="lazy" decoding="async" data-fb="'+fb+'">'+
        '<span class="ny-ch">'+na58Esc(c.label)+'</span><span class="ny-no">0'+n+'</span></span>'+
        '<span class="ny-body"><span class="ny-t">'+na58Esc(v.title)+'</span><span class="ny-go">지금 보기 <i aria-hidden="true">→</i></span></span></a>';
    }catch(e){ return ''; }
  }
  function na58YtBuild(hour){
    try{
      var sec=document.getElementById('na58-yt'); if(!sec){ return; }
      var row=sec.querySelector('.ny-row'); if(!row){ return; }
      row.innerHTML=na58YtCard('danbake',hour,1)+na58YtCard('world',hour,2)+na58YtCard('deepworld',hour,3);
      var imgs=row.querySelectorAll('img[data-fb]');
      for(var i=0;i<imgs.length;i++){
        (function(im){
          im.addEventListener('error', function(){ try{ var f=im.getAttribute('data-fb'); if(f&&im.src!==f){ im.src=f; } }catch(e){} });
        })(imgs[i]);
      }
      sec.setAttribute('data-h', String(hour));
      var ids={};
      for(var k in NA58_YT){ if(Object.prototype.hasOwnProperty.call(NA58_YT,k)){ var v=na58YtPick(k,hour); ids[k]=v?v.id:null; } }
      try{ window.__na58Yt={hour:hour, ids:ids, count:row.children.length, lazy:row.querySelectorAll('img').length}; }catch(e1){}
    }catch(e){}
  }
  function na58YtArm(){
    try{
      var now=Date.now();
      var ms=3600000-(now%3600000)+700;
      setTimeout(function(){
        try{ na589YtRefresh(); }catch(e9r){}
        try{ if(document.getElementById('na58-yt')){ na58YtBuild(na58YtHour()); } }catch(e){}
        na58YtArm();
      }, ms);
    }catch(e){}
  }
  function na58YtUp(){
    try{
      if(document.getElementById('na58-yt')){ return; }
      var bot=document.getElementById('na-bot-v1');
      if(!bot||!bot.parentNode){ return; }
      var sec=document.createElement('section');
      sec.id='na58-yt';
      sec.setAttribute('aria-label','CBC 3채널 화보');
      sec.innerHTML='<header class="ny-head"><span class="ny-ttl"><i class="ny-dot" aria-hidden="true"></i><b>CBC 3채널 화보</b></span><span class="ny-sub">매 시 정각 새 화보 · 최신작 3편</span></header><div class="ny-row"></div>';
      bot.parentNode.insertBefore(sec, bot.nextSibling);
      na58YtBuild(na58YtHour());
      try{ na589YtRefresh(); }catch(e9y){}
      if(!window.__na58YtArmed){ window.__na58YtArmed=1; na58YtArm(); }
      window.__na58YtAt=function(h){ try{ na58YtBuild(h); return window.__na58Yt; }catch(e){ return null; } };
    }catch(e){}
  }

  /* ③ bbs_11(공지사항) 목록·글보기 알약 줄에만 na58-pills 마커 부여 (CSS58 이 bbs_12 를 건드리지 않게) */
  function na58BbsPills(){
    try{
      var b=window.__na56Bbs; if(!b||b.tbl!=='bbs_11'){ return; }
      var cat=document.querySelector('#award-wrap .flex-cell.body .button-group.category');
      if(cat){ cat.classList.add('na58-pills'); }
      try{ window.__na58Pills={tbl:b.tbl, marked:!!(cat&&cat.classList.contains('na58-pills'))}; }catch(e1){}
    }catch(e){}
  }

  function na58After(){
    try{ na58BbsPills(); }catch(e0){}
    try{ na58VipUp(); }catch(e1){}
    try{ na58YtUp(); }catch(e2){}
  }
  window.__na58Diag=function(){
    try{
      var plate=document.getElementById('na563-plate');
      var pcs=plate?getComputedStyle(plate):null;
      var el=document.getElementById('na563-month');
      var yt=document.getElementById('na58-yt');
      var cards=yt?yt.querySelectorAll('.ny-card').length:0;
      return {ver:'v5.8.15', month:el?el.textContent:null, sum:NA58_ST.cache?NA58_ST.cache.sum:null,
        plate:!!plate, plateBorder:pcs?(pcs.borderTopWidth+' '+pcs.borderTopColor):null, plateRadius:pcs?pcs.borderRadius:null,
        plateShadow:pcs?pcs.boxShadow:null, plateBg:pcs?pcs.backgroundColor:null,
        yt:!!yt, ytCards:cards, ytHour:yt?yt.getAttribute('data-h'):null, ytData:window.__na58Yt||null,
        vip:window.__na58Vip||null};
    }catch(e){ return {ver:'v5.8.15'}; }
  };

  /* ===== v5.8.1 (2026-12-25) 모바일 위계 확대 · 안내문 2줄 · 토스트 하단 이동 =====
     ① 안내문 2줄 정리 — '실시간 진행은 앱에서 바로 확인할 수 있습니다.' 삭제
        1줄: 네티즌 어워즈는 매월 1일부터 말일까지 진행됩니다.
        2줄: (투표는 60초 이내 집계 반영)
     ② CSS581 — 모바일(≤640) 타이틀 +38~40% · 3칸 카운터 +20% & 간격 · 토스트 하단 슬림 카드
     ③ na53NotePlace(≤640) — 화면 하단 슬림 카드 (부문이동 FAB 86+34 위 · 고정광고 회피) → 상단 26.12 가림 0px */
  var NA581_ST={notice:false, ver:'v5.8.15'};

  function na581Notice(){
    try{
      if(NA581_ST.notice){ return; }
      var nt=document.querySelector('#na563-plate > .awards-info .notice')||document.querySelector('#awards-container .notice');
      if(!nt){ return; }
      if(nt.getAttribute('data-na581')==='1'){ NA581_ST.notice=true; return; }
      nt.innerHTML='<span class="na581-n1">네티즌 어워즈는 매월 1일부터 말일까지 진행됩니다.</span><span class="na581-n2">(투표는 <span class="point-text">60초</span> 이내 집계 반영)</span>';
      nt.setAttribute('data-na581','1');
      NA581_ST.notice=true;
    }catch(e){}
  }

  function na581After(){
    try{ na581Notice(); }catch(e0){}
    try{ if(window.__na581Timer){clearInterval(window.__na581Timer);} window.__na581Timer=setInterval(function(){ try{ na581Notice(); }catch(e1){} }, 2500); }catch(e2){}
    try{ window.__na581NotePlace=na53NotePlace; }catch(e3){}
  }
  window.__na581Diag=function(){
    try{
      var nt=document.querySelector('#na563-plate > .awards-info .notice');
      var note=document.getElementById('na53-note');
      var nr=null, nb=null;
      if(note){ var r=note.getBoundingClientRect(); nr=[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)]; nb=getComputedStyle(note).bottom; }
      var ncs=nt?getComputedStyle(nt):null;
      return {ver:'v5.8.15', noticeMarked: nt?nt.getAttribute('data-na581'):null,
        noticeText: nt?(nt.innerText||'').replace(/\s+/g,' ').trim():null,
        noticeLines: (nt&&ncs)?Math.round((nt.getBoundingClientRect().height-parseFloat(ncs.paddingTop))/parseFloat(ncs.lineHeight)):null,
        noticeFs: ncs?ncs.fontSize:null,
        noteShown: note?note.classList.contains('is-show'):false, noteRect:nr, noteBottom:nb};
    }catch(e){ return {ver:'v5.8.15'}; }
  };

  /* ===== v5.8.2 (2026-12-25) 모바일 맨 위 🧭 부문 이동 FAB 숨김 =====
     ≤640px 전용 · scrollY < 260 이면 #na52-fab(도킹 알약 .na56-docked 제외) 숨김
     (opacity 0 · visibility hidden · pointer-events none · translateY 12px · 전환 0.2s ease)
     · 260 이상 내려가면 즉시 표시 · 맨 위 420 미만에서 안내문(.notice)과 실제로 겹칠 때만 추가 숨김
     · PC(≥641px) · 태블릿 · 도킹 알약 · 다른 기능 100% 무변경 */
  var NA582_TOPY=260;
  var NA582_GUARDY=420;
  var NA582_ST={hide:false, y:0, bound:false};

  function na582Overlap(){
    try{
      var fab=document.getElementById('na52-fab');
      var nt=document.querySelector('#na563-plate .notice');
      if(!fab||!nt){ return false; }
      if(fab.classList.contains('na56-docked')){ return false; }
      var fr=fab.getBoundingClientRect(), nr=nt.getBoundingClientRect();
      if(fr.width<=0||nr.width<=0){ return false; }
      var ty=0;
      try{
        var tr=getComputedStyle(fab).transform;
        if(tr&&tr!=='none'){
          var mm=tr.match(/matrix\(([^)]+)\)/);
          if(mm){ var pp=mm[1].split(','); ty=parseFloat(pp[5])||0; }
        }
      }catch(e0){}
      var ft=fr.top-ty, fb=fr.bottom-ty;
      return (fb>nr.top+1 && ft<nr.bottom-1 && fr.right>nr.left+1 && fr.left<nr.right-1);
    }catch(e1){ return false; }
  }

  function na582Apply(){
    try{
      var isM=false;
      try{ isM=!!(window.matchMedia&&window.matchMedia('(max-width:640px)').matches); }catch(e0){}
      var y=(typeof window.pageYOffset==='number')?window.pageYOffset:(window.scrollY||0);
      NA582_ST.y=y;
      var hide=false;
      if(isM){
        hide=(y<NA582_TOPY);
        if(!hide && y<NA582_GUARDY){ hide=na582Overlap(); }
      }
      if(hide!==NA582_ST.hide){
        NA582_ST.hide=hide;
        if(hide){ document.body.classList.add('na582-fabtop'); }
        else{ document.body.classList.remove('na582-fabtop'); }
      }
    }catch(e){}
  }

  function na582After(){
    try{ na582Apply(); }catch(e0){}
    try{
      if(!NA582_ST.bound){
        NA582_ST.bound=true;
        var raf=null;
        var go=function(){
          try{
            if(raf){ return; }
            var fn=function(){ raf=null; try{ na582Apply(); }catch(e1){} };
            raf=(window.requestAnimationFrame&&window.requestAnimationFrame(fn))||setTimeout(fn,16);
          }catch(e2){ try{ na582Apply(); }catch(e3){} }
        };
        window.addEventListener('scroll', go, {passive:true});
        window.addEventListener('resize', go);
        window.addEventListener('orientationchange', go);
        if(window.__na582Timer){ clearInterval(window.__na582Timer); }
        window.__na582Timer=setInterval(function(){ try{ na582Apply(); }catch(e5){} }, 700);
        window.__na582Go=go;
      }
    }catch(e4){}
  }
  window.__na582Diag=function(){
    try{
      var fab=document.getElementById('na52-fab');
      var fcs=fab?getComputedStyle(fab):null;
      return {ver:'v5.8.15', topY:NA582_TOPY, guardY:NA582_GUARDY, y:NA582_ST.y, hide:NA582_ST.hide,
        bodyTop:document.body.classList.contains('na582-fabtop'),
        fab: fab?{disp:fcs.display, op:fcs.opacity, vis:fcs.visibility, pe:fcs.pointerEvents, tr:fcs.transform, docked:fab.classList.contains('na56-docked')}:null};
    }catch(e){ return {ver:'v5.8.15'}; }
  };

  /* ===== v5.8.6 (2026-12-26) ④ 투표 연타 중복 POST 잠금 + 구조 버그 2건 =====
     ① 응답 대기 중: #p5-root data-na586-busy · 모든 투표 버튼/후보 잠금(캡처·버블 클릭 차단 · pointer-events none) → 첫 클릭 1회만 POST
     ② syncVotedV50 → na561ForcePick({sync:true}) 은 t 를 재무장하지 않는다(기존 기록 t 유지 · na561LastSet 도 t 유지)
     ③ already 거절: 클릭한 후보를 ✓ 내 픽 완료로 굳히지 않는다(na531AfterVoteAjax · na561LockFromAlert)
     ④ CBC 3채널 화보 아래 빈 가로 구분선 2줄 숨김(na586DivClean) · 진단 window.__na586Diag() */
  var NA586_BUSY_TTL=15000;
  var NA586_ST={busy:false, ans:'', at:0, timer:0, done:0, endReason:'', divGone:0};
  function na586IsBusy(){ try{ return !!(NA586_ST.busy && (Date.now()-NA586_ST.at) < NA586_BUSY_TTL); }catch(e){ return false; } }
  function na586BusyStart(ans){
    try{
      if(na586IsBusy()){ return false; }
      NA586_ST.busy=true; NA586_ST.ans=String(ans||''); NA586_ST.at=Date.now();
      var root=document.getElementById('p5-root');
      if(root){ root.setAttribute('data-na586-busy', NA586_ST.ans||'1'); root.setAttribute('aria-busy','true'); }
      var bs=document.querySelectorAll('#p5-root button[data-answer]');
      for(var i=0;i<bs.length;i++){
        var b=bs[i];
        b.setAttribute('data-na586-busy','1');
        if(b.classList){ b.classList.add('is-na586busy'); }
        if(NA586_ST.ans && String(b.getAttribute('data-answer')||'')===NA586_ST.ans){
          b.setAttribute('aria-busy','true');
          try{ var cd=b.closest?b.closest('[data-rank]'):null; if(cd){ cd.setAttribute('data-na586-busy','1'); cd.setAttribute('aria-busy','true'); } }catch(eC){}
        }
      }
      if(NA586_ST.timer){ clearTimeout(NA586_ST.timer); }
      NA586_ST.timer=setTimeout(function(){ try{ na586BusyEnd('timeout'); }catch(eT){} }, NA586_BUSY_TTL);
      try{ window.__na586Busy={on:true, ans:NA586_ST.ans, at:NA586_ST.at}; }catch(eW){}
      return true;
    }catch(e){ return false; }
  }
  function na586BusyEnd(reason){
    try{
      var was=NA586_ST.busy;
      NA586_ST.busy=false; NA586_ST.ans=''; NA586_ST.at=0;
      if(NA586_ST.timer){ clearTimeout(NA586_ST.timer); NA586_ST.timer=0; }
      if(was){ NA586_ST.done++; NA586_ST.endReason=String(reason||''); }
      var root=document.getElementById('p5-root');
      if(root){ root.removeAttribute('data-na586-busy'); root.removeAttribute('aria-busy'); }
      var bs=document.querySelectorAll('#p5-root [data-na586-busy]');
      for(var i=0;i<bs.length;i++){
        var b=bs[i];
        b.removeAttribute('data-na586-busy'); b.removeAttribute('aria-busy');
        if(b.classList){ b.classList.remove('is-na586busy'); }
      }
      try{ window.__na586Busy={on:false, ans:'', at:0}; }catch(eW2){}
      return was;
    }catch(e){ return false; }
  }
  function na586DivClean(){
    try{
      var yt=document.getElementById('na58-yt'); if(!yt){ return 0; }
      var n=yt.nextElementSibling, c=0;
      while(n){
        var nx=n.nextElementSibling;
        try{
          if(n.tagName==='DIV' && !n.id && !(n.className&&String(n.className).trim()) && n.children.length===0 && !String(n.textContent||'').trim()){
            var st=n.getAttribute('style')||'';
            if(/border-top\s*:\s*1px\s+solid/.test(st) && /padding-top\s*:/.test(st)){
              if(n.style){ n.style.setProperty('display','none','important'); }
              n.setAttribute('data-na586-gone','1');
              c++;
            }
          }
        }catch(e0){}
        n=nx;
      }
      NA586_ST.divGone=c;
      return c;
    }catch(e){ return 0; }
  }
  function na586After(){
    try{ na586DivClean(); }catch(e0){}
  }
  window.__na586Diag=function(){
    try{
      var root=document.getElementById('p5-root');
      return {ver:'v5.8.15', busy:NA586_ST.busy, busyAns:NA586_ST.ans, busyAttr:!!(root&&root.getAttribute('data-na586-busy')),
        done:NA586_ST.done, endReason:NA586_ST.endReason, divGone:NA586_ST.divGone, dupDrop:(window.__na586DupDrop||0),
        goneEls:document.querySelectorAll('[data-na586-gone="1"]').length, yt:!!document.getElementById('na58-yt')};
    }catch(e){ return {ver:'v5.8.15'}; }
  };

  /* ===== v5.8.8 (2026-12-26) 무음 맥시멈 축하 효과 — 전 순위 100% 동일 5종 풀세트 · window.naCelebrateFX(targetEl, opts) =====
     ❤️BOSS 확정: 1~20등+ 어느 순위든 축하 효과는 100% 동일한 맥시멈 5종(기존 1·2·3등 차별화 제거 — 1·2·3등은 포디움 크기로 이미 예우 완료).
      ① 2단 황금 폭죽 + 샴페인 컨페티(중앙 1차 폭발 → 0.25s 뒤 좌우 골드 샤워 · 초경량 Canvas)
      ② 카드 골드 파동 링 2겹(클릭한 카드 테두리에서 금빛 파동 확산)
      ③ +1 황금 숫자(표수 옆에서 금빛 +1 이 떠오르며 페이드아웃)
      ④ 모바일 2단 햅틱 진동 navigator.vibrate([30,40,60]) (미지원·아이폰 자동 패스)
      ⑤ 황금 응원 스탬프(내 픽 완료 옆 작은 금별 ★ + '오늘 n번째 응원' 배지 · localStorage 일일 카운터)
     ** 절대 100% 완전 무음 — 오디오 요소·오디오 API·소리 0건. **
     공용 1줄 호출: window.naCelebrateFX(targetEl, {kind:'vote'|'bday'|'stage'|'notice'|'comment'|'fan', label:'+1'}) */
  var NA588_LS='na588_cheer_day_v1';
  var NA588_ST={calls:0, at:0, kind:'', key:'', n:0, haptic:0, canvas:0, rings:0, plus:0, stamp:0, last:null, lastKey:'', lastKeyAt:0, keyAt:{},
    bc:{tables:0, cols:0, tagged:0, cells:0, lines2:0, before2:0}};

  function na588Day(){
    try{
      var d=new Date(Date.now()+9*3600000), m=d.getUTCMonth()+1, dd=d.getUTCDate();
      return d.getUTCFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd;
    }catch(e){ return ''; }
  }
  function na588CheerNext(){
    try{
      var day=na588Day(), o=null;
      try{ o=JSON.parse(localStorage.getItem(NA588_LS)||'null'); }catch(e0){ o=null; }
      var n=(o&&o.d===day)?(parseInt(o.n,10)||0):0;
      n=n+1;
      try{ localStorage.setItem(NA588_LS, JSON.stringify({d:day, n:n, t:Date.now()})); }catch(e1){}
      return n;
    }catch(e){ return 1; }
  }
  function na588Reduce(){ try{ return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e){ return false; } }
  function na588Resolve(targetEl){
    try{
      if(!targetEl){ return null; }
      if(typeof targetEl==='string'){ return document.querySelector(targetEl); }
      if(targetEl.nodeType===1){ return targetEl; }
    }catch(e){}
    return null;
  }
  function na588CardOf(el){
    try{ if(el&&el.closest){ return el.closest('#p5-root [data-rank]'); } }catch(e){}
    return null;
  }
  function na588BtnOf(el){
    try{
      if(!el){ return null; }
      if(el.tagName==='BUTTON'){ return el; }
      if(el.querySelector){ return el.querySelector('button.p5-cta, button.p5-vote, button[data-answer]'); }
    }catch(e){}
    return null;
  }
  /* ① 2단 황금 폭죽 + 샴페인 컨페티 — 초경량 Canvas (rAF 1루프 · ~2.6s 뒤 자동 소멸 · 무음) */
  function na588Canvas(){
    try{
      if(na588Reduce()||!window.requestAnimationFrame){ return null; }
      var old=document.getElementById('na588-fx'); if(old&&old.parentNode){ old.parentNode.removeChild(old); }
      var cv=document.createElement('canvas'); cv.id='na588-fx'; cv.setAttribute('aria-hidden','true');
      document.body.appendChild(cv);
      var dpr=Math.min(2, window.devicePixelRatio||1);
      var W=window.innerWidth||390, H=window.innerHeight||800;
      cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr);
      var cx=cv.getContext('2d'); if(!cx){ return null; }
      cx.setTransform(dpr,0,0,dpr,0,0);
      var GOLD=['#FFF6D8','#FFE39A','#F7C964','#E8A93C','#FFF0BC','#D99A33'];
      var P=[];
      function pnow(){ return (window.performance&&performance.now)?performance.now():Date.now(); }
      var t0=pnow();
      function burst(x,y,n,a0,a1,s0,s1){
        for(var i=0;i<n;i++){
          var a=a0+Math.random()*(a1-a0), sp=s0+Math.random()*(s1-s0);
          P.push({k:'p', x:x, y:y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, g:0.115, fr:0.985,
            r:1.3+Math.random()*1.9, c:GOLD[(Math.random()*GOLD.length)|0], life:46+Math.random()*32, age:0, tail:Math.random()<0.35});
        }
      }
      function confetti(n){
        for(var i=0;i<n;i++){
          var left=Math.random()<0.5;
          var x=left?(Math.random()*W*0.28):(W-Math.random()*W*0.28);
          P.push({k:'c', x:x, y:-14-Math.random()*40, vx:(Math.random()*2-1)*0.8, vy:1.8+Math.random()*2.2, g:0.025, fr:1,
            w:5+Math.random()*5, h:8+Math.random()*7, rot:Math.random()*Math.PI*2, vr:(Math.random()*2-1)*0.16, sw:Math.random()*Math.PI*2,
            c:GOLD[(Math.random()*GOLD.length)|0], life:150+Math.random()*70, age:0});
        }
      }
      burst(W/2, H*0.40, 54, 0, Math.PI*2, 3.2, 10.4);
      var info={at:Date.now(), w:W, h:H, bursts:1, confetti:0, frames:0, peak:0, ended:false};
      window.__na588CanvasInfo=info;
      var sideDone=false, cfDone=false, raf=0;
      function frame(){
        var t=pnow()-t0;
        if(!sideDone && t>=250){
          sideDone=true;
          burst(W*0.16, H*0.48, 34, -Math.PI*0.85, -Math.PI*0.15, 2.8, 9.2);
          burst(W*0.84, H*0.48, 34, -Math.PI*0.85, -Math.PI*0.15, 2.8, 9.2);
          confetti(26); info.bursts=3; info.confetti=26;
        }
        if(!cfDone && t>=520){ cfDone=true; confetti(26); info.confetti=52; }
        cx.globalCompositeOperation='destination-out';
        cx.fillStyle='rgba(0,0,0,0.26)';
        cx.fillRect(0,0,W,H);
        cx.globalCompositeOperation='lighter';
        var alive=0, i;
        for(i=P.length-1;i>=0;i--){
          var p=P[i];
          p.age++; if(p.age>p.life){ P.splice(i,1); continue; }
          p.vy+=p.g; p.vx*=p.fr; p.vy*=p.fr; p.x+=p.vx; p.y+=p.vy;
          if(p.k==='c'){
            p.rot+=p.vr; p.sw+=0.09; p.x+=Math.sin(p.sw)*0.5;
            if(p.y>H+30){ P.splice(i,1); continue; }
            cx.save(); cx.translate(p.x,p.y); cx.rotate(p.rot);
            cx.fillStyle=p.c; cx.globalAlpha=Math.max(0,1-Math.max(0,(p.age-(p.life-26))/26));
            cx.fillRect(-p.w/2,-p.h/2,p.w,p.h); cx.restore(); cx.globalAlpha=1;
          }else{
            var fa=1-p.age/p.life;
            cx.fillStyle=p.c; cx.globalAlpha=Math.max(0,fa);
            cx.beginPath(); cx.arc(p.x,p.y,p.r*(0.6+fa*0.6),0,6.2832); cx.fill();
            if(p.tail){ cx.globalAlpha=Math.max(0,fa*0.35); cx.beginPath(); cx.arc(p.x-p.vx*1.6,p.y-p.vy*1.6,p.r*0.7,0,6.2832); cx.fill(); }
            cx.globalAlpha=1;
          }
          alive++;
        }
        cx.globalCompositeOperation='source-over';
        info.frames++; if(alive>info.peak){ info.peak=alive; }
        if(alive>0 && t<2600){ raf=window.requestAnimationFrame(frame); }
        else{
          try{ cx.clearRect(0,0,W,H); }catch(eC){}
          if(cv.parentNode){ cv.parentNode.removeChild(cv); }
          info.ended=true;
        }
      }
      raf=window.requestAnimationFrame(frame);
      return cv;
    }catch(e){ return null; }
  }
  /* ② 카드 골드 파동 링 2겹 */
  function na588Rings(el){
    try{
      if(!el||na588Reduce()){ return 0; }
      var card=na588CardOf(el)||el;
      var r=card.getBoundingClientRect(); if(r.width<10||r.height<10){ return 0; }
      var layer=document.getElementById('na588-rings');
      if(!layer){ layer=document.createElement('div'); layer.id='na588-rings'; layer.setAttribute('aria-hidden','true'); document.body.appendChild(layer); }
      var rad='20px'; try{ var rr=getComputedStyle(card).borderRadius; if(rr&&rr!=='0px'){ rad=rr; } }catch(e0){}
      for(var k=0;k<2;k++){
        var ring=document.createElement('i'); ring.className='na588-ring'+(k?' r2':'');
        ring.style.left=r.left.toFixed(1)+'px'; ring.style.top=r.top.toFixed(1)+'px';
        ring.style.width=r.width.toFixed(1)+'px'; ring.style.height=r.height.toFixed(1)+'px';
        ring.style.borderRadius=rad;
        layer.appendChild(ring);
      }
      setTimeout(function(){ try{ if(layer&&layer.parentNode){ layer.parentNode.removeChild(layer); } }catch(e1){} }, 1500);
      return 2;
    }catch(e){ return 0; }
  }
  /* ③ +1 황금 숫자 — 표수 옆에서 떠오르며 페이드아웃 */
  function na588Plus(el,label){
    try{
      if(na588Reduce()){ return 0; }
      var card=na588CardOf(el);
      var anchor=card?(card.querySelector('.p5-vnum')||card.querySelector('.p5-cv b')||card.querySelector('.p5-cv')):null;
      var r=anchor?anchor.getBoundingClientRect():(el&&el.getBoundingClientRect?el.getBoundingClientRect():null);
      if(!r||(r.width===0&&r.height===0)){ return 0; }
      var layer=document.getElementById('na588-layer');
      if(!layer){ layer=document.createElement('div'); layer.id='na588-layer'; layer.setAttribute('aria-hidden','true'); document.body.appendChild(layer); }
      var sp=document.createElement('span'); sp.className='na588-plus'; sp.textContent=String(label||'+1');
      var x=anchor?(r.right+6):(r.left+r.width/2), y=anchor?(r.top+r.height/2):(r.top+2);
      sp.style.left=Math.round(x)+'px'; sp.style.top=Math.round(y-10)+'px';
      layer.appendChild(sp);
      setTimeout(function(){ try{ if(sp.parentNode){ sp.parentNode.removeChild(sp); } }catch(e1){} }, 1350);
      return 1;
    }catch(e){ return 0; }
  }
  /* ④ 모바일 2단 햅틱 진동 (안드로이드 · 미지원/아이폰 자동 패스) */
  function na588Haptic(){
    try{ if(navigator.vibrate){ navigator.vibrate([30,40,60]); NA588_ST.haptic++; return true; } }catch(e){}
    return false;
  }
  /* ⑤ 황금 응원 스탬프 — 내 픽 완료 옆 작은 금별 ★ + '오늘 n번째 응원' 배지 */
  function na588Stamp(el, n, text){
    try{
      if(!el){ return null; }
      var btn=na588BtnOf(el); if(!btn||!btn.parentNode){ return null; }
      var card=na588CardOf(el);
      var host=btn.parentNode;
      var ex=card?card.querySelector('.na588-stamp'):null;
      if(!ex){
        ex=document.createElement('span'); ex.className='na588-stamp';
        ex.innerHTML='<i aria-hidden="true">★</i><em></em>';
        if(btn.nextSibling){ host.insertBefore(ex, btn.nextSibling); } else { host.appendChild(ex); }
      }
      var em=ex.querySelector('em');
      var txt=text||('오늘 '+n+'번째 응원');
      if(em){ em.textContent=txt; }
      ex.setAttribute('data-na588n', String(n));
      return ex;
    }catch(e){ return null; }
  }
  /* 통합 진입점 — 어디서든 1줄: window.naCelebrateFX(targetEl, opts) */
  function naCelebrateFX(targetEl, opts){
    var st=NA588_ST;
    try{
      opts=opts||{};
      var el=na588Resolve(targetEl);
      var kind=String(opts.kind||'vote');
      var key=String(opts.key||'');
      if(!key && el){
        try{
          var b0=na588BtnOf(el), c0=na588CardOf(el);
          key=String((b0&&b0.getAttribute&&b0.getAttribute('data-answer'))||(c0&&c0.getAttribute&&c0.getAttribute('data-answer'))||'');
          if(!key&&c0){ key='r'+String(c0.getAttribute('data-rank')||''); }
        }catch(eK){}
      }
      st.keyAt=st.keyAt||{};
      if(kind==='vote' && key && (Date.now()-(st.keyAt[key]||0))<8000 && !opts.force){ return {ok:false, skip:'dup', key:key}; }
      var reduce=na588Reduce();
      var n=0;
      if(opts.count!==false){ n=na588CheerNext(); }
      st.calls++; st.at=Date.now(); st.kind=kind; st.n=n; st.key=key; st.lastKey=key; st.lastKeyAt=Date.now();
      if(key){ st.keyAt[key]=Date.now(); }
      if(!reduce){ na588Canvas(); st.canvas++; st.rings+=na588Rings(el); st.plus+=na588Plus(el, opts.label||'+1'); }
      na588Haptic();
      var se=null;
      if(opts.stamp!==false && el){ se=na588Stamp(el, n, opts.badge||''); if(se){ st.stamp++; } }
      st.last={kind:kind, key:key, n:n, at:st.at, reduce:reduce, stamp:!!se,
        el: el?(el.tagName+(el.className?('.'+String(el.className).split(' ').join('.')):'')):null};
      try{ window.__na588Last=st.last; }catch(eL){}
      return {ok:true, kind:kind, n:n, key:key, stamp:!!se, reduce:reduce};
    }catch(e){ return {ok:false}; }
  }
  try{ window.naCelebrateFX=naCelebrateFX; }catch(eW){}

  /* 투표 성공(ok) → 해당 answer 의 p5 버튼을 찾아 1줄 발사 */
  function na588VoteFire(ans){
    try{
      var a=String(ans||''); if(!a){ return null; }
      var bs=document.querySelectorAll('#p5-root button[data-answer]'), b=null;
      for(var i=0;i<bs.length;i++){ if(String(bs[i].getAttribute('data-answer'))===a){ b=bs[i]; break; } }
      if(!b){ return null; }
      return naCelebrateFX(b, {kind:'vote', key:a});
    }catch(e){ return null; }
  }

  /* 게시판·생일·공연 — 위젯이 안전하게 잡을 수 있는 호스트 이벤트 훅 (전부 공용 모듈 1줄 호출) */
  function na588Hook(){
    try{
      if(window.__na588Hooked){ return; }
      window.__na588Hooked=1;
      document.addEventListener('click', function(ev){
        try{
          var t=ev.target; if(!t||!t.closest){ return; }
          var vb=t.closest('.na56-vip-btn');
          if(vb){
            var vip=vb.closest('#na56-vip'), kd=(vip&&vip.getAttribute('data-kind'))||'bday';
            var kind=(kd==='bday'||kd==='stage')?kd:'notice';
            naCelebrateFX(vb, {kind:kind, count:true});
            return;
          }
          /* 댓글 등록(응원하기) 버튼 — 로그인: #reply-write-btn · 비회원 닉네임 확인: #name_btn · 비회원 확인: #no-member-write */
          var rb=t.closest('#reply-write-btn, #name_btn, #no-member-write');
          if(rb){
            try{ window.__na588CommentAt=Date.now(); }catch(e1){}
            naCelebrateFX(rb, {kind:'comment', count:true, stamp:false});
            return;
          }
        }catch(e){}
      }, true);
      document.addEventListener('submit', function(ev){
        try{
          var f=ev&&ev.target;
          if(!f||f.tagName!=='FORM'){ return; }
          if(f.id==='reply-form'){
            try{ sessionStorage.setItem('na588_comment_pending', String(Date.now())); }catch(e0){}
            if(!window.__na588CommentAt || (Date.now()-window.__na588CommentAt)>900){
              naCelebrateFX(f.querySelector('.cmt-footer .button, #reply-write-btn')||f, {kind:'comment', count:true, stamp:false});
            }
          }
        }catch(e){}
      }, true);
    }catch(e){}
  }
  /* 댓글 등록 후 새로고침된 글보기에서 도착 축하 (na55FanArrive 와 같은 방식 · 90초 TTL) */
  function na588Arrive(){
    try{
      var raw=null; try{ raw=sessionStorage.getItem('na588_comment_pending'); }catch(e0){ return; }
      if(!raw){ return; }
      try{ sessionStorage.removeItem('na588_comment_pending'); }catch(e1){}
      var t=parseInt(raw,10)||0;
      if(!t || (Date.now()-t)>90000){ return; }
      if(!/\/bbs\/view\.html$/i.test(String(location.pathname||''))){ return; }
      setTimeout(function(){ try{ naCelebrateFX(document.getElementById('reply')||null, {kind:'comment', count:true, stamp:false}); }catch(e){} }, 500);
    }catch(e){}
  }
  /* bbs_11 목록 날짜 칸 1줄 고정 — 실서식 .bbs-skin 은 list 클래스가 없다('bbs-skin dark awards-bbs') → .bbs-skin table 전체 매칭 */
  function na588BbsFix(){
    try{
      var info=window.__na56Bbs; if(!info||!info.list){ return; }
      try{ if(info.tbl==='bbs_11'){ document.body.classList.add('na588-bbs11'); } }catch(eB){}
      var tables=document.querySelectorAll('.bbs-skin table');
      var bc=NA588_ST.bc; bc.tables=tables.length;
      var ti, i, r;
      for(ti=0;ti<tables.length;ti++){
        var tb=tables[ti];
        var ths=tb.querySelectorAll('thead th');
        if(!ths.length){ ths=tb.querySelectorAll('tr th'); }
        var idx=-1;
        for(i=0;i<ths.length;i++){
          var tx=String(ths[i].textContent||'').replace(/\s+/g,'');
          if(tx && /날짜|등록일|작성일|일시|일자/.test(tx)){ idx=i; break; }
        }
        if(idx<0){ continue; }
        bc.cols++;
        if(ths[idx]){ ths[idx].setAttribute('data-na588date','1'); }
        var rows=tb.querySelectorAll('tbody tr');
        for(r=0;r<rows.length;r++){
          var td=rows[r].children[idx]; if(!td||td.tagName!=='TD'){ continue; }
          if(!td.getAttribute('data-na56c')){ td.setAttribute('data-na56c','date'); }
          td.setAttribute('data-na588date','1');
          bc.tagged++;
        }
      }
      var ds=document.querySelectorAll('.bbs-skin td[data-na588date="1"]');
      bc.cells=ds.length; bc.lines2=0;
      for(i=0;i<ds.length;i++){
        try{
          var rg=document.createRange(); rg.selectNodeContents(ds[i]);
          var rects=rg.getClientRects(), lines=0, lastTop=-999, q;
          for(q=0;q<rects.length;q++){ if(rects[q].width<1){ continue; } if(Math.abs(rects[q].top-lastTop)>3){ lines++; lastTop=rects[q].top; } }
          if(lines>1){ bc.lines2++; }
        }catch(eM){}
      }
    }catch(e){}
  }
  /* ===== v5.8.8 스티어링(19:20) — already 정직 팝업 / 클릭 토스트·미니폭죽 보류 / 내 픽 레드 복원 / 모바일 다음 투표 바 ===== */
  function na588PickNameOnly(){
    try{
      var code=na52CurCode();
      if(code){ var r=na53Store()[code]; if(r){ var n0=String(r.name||'').replace(/\s+/g,' ').trim(); if(n0){ return n0.replace(/님$/,''); } } }
    }catch(e0){}
    try{
      var b=document.querySelector('#p5-root .is-mypick');
      if(b){ var c=b.closest?b.closest('[data-rank]'):null; var ne=c?c.querySelector('.p5-name, .p5-cnm b'):null; var n1=ne?String(ne.textContent||'').replace(/\s+/g,' ').trim():''; if(n1){ return n1.replace(/님$/,''); } }
    }catch(e1){}
    return '';
  }
  function na588WhenEpoch(w){
    try{
      var m=String(w||'').match(/(\d{1,2})\s*월\s*(\d{1,2})\s*일\s*(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분)?/);
      if(!m){ return 0; }
      var d=new Date(Date.now()+9*3600000), y=d.getUTCFullYear();
      var mo=parseInt(m[1],10), dd=parseInt(m[2],10), hh=parseInt(m[3],10), mi=m[4]?parseInt(m[4],10):0;
      var t=Date.UTC(y, mo-1, dd, hh-9, mi, 0);
      if(t < Date.now()-20*86400000){ t=Date.UTC(y+1, mo-1, dd, hh-9, mi, 0); }
      return t||0;
    }catch(e){ return 0; }
  }
  /* already 응답 + 잠금 꺼짐 + 보관된 내 픽 이름 → 실제 투표 후보 카드를 빨간 '내 픽 완료'로 복원(새로고침 유지) */
  function na588RevivePick(whenTxt){
    try{
      var code=String(na52CurCode()||'').toUpperCase(); if(!code){ return null; }
      var lk=null; try{ lk=na53LockOf({}); }catch(e0){}
      if(lk&&lk.on){ return null; }
      var nm=''; try{ nm=na588PickNameOnly(); }catch(e1){}
      if(!nm){ return null; }
      var bs=document.querySelectorAll('#p5-root [data-rank] button[data-answer]'), hit=null, i;
      for(i=0;i<bs.length;i++){
        var c=bs[i].closest?bs[i].closest('[data-rank]'):null;
        var ne=c?c.querySelector('.p5-name, .p5-cnm b'):null;
        var tx=ne?String(ne.textContent||'').replace(/\s+/g,' ').trim():'';
        if(tx && tx===nm){ hit=bs[i]; break; }
      }
      if(!hit){ return null; }
      var ans=String(hit.getAttribute('data-answer')||''); if(!ans){ return null; }
      var card=hit.closest?hit.closest('[data-rank]'):null;
      var n=card?(parseInt(card.getAttribute('data-rank'),10)||0):0;
      var e=na588WhenEpoch(whenTxt);
      var t=(e && e>Date.now()) ? (e-NA53_COOL) : Date.now();
      var st=na53Store();
      st[code]={n:n, ans:ans, name:nm, t:t};
      try{ localStorage.setItem(NA53_PICK_LS, JSON.stringify(st)); }catch(e2){}
      try{ na561LastSet(code, ans, n, nm, t); }catch(e3){}
      try{ window.__na588Revived={ans:ans, name:nm, t:t, code:code, at:Date.now()}; }catch(e4){}
      return {ans:ans, name:nm, t:t, code:code};
    }catch(e){ return null; }
  }
  /* 클릭 순간 토스트·미니 폭죽(fxV50) 보류 → 서버가 ok 일 때만 발동, already 면 폐기 */
  var NA588_CLICK={el:null, ans:'', at:0, t:0, fired:false};
  function na588ClickArm(el, ans){
    try{
      if(NA588_CLICK.t){ clearTimeout(NA588_CLICK.t); NA588_CLICK.t=0; }
      NA588_CLICK.el=el||null; NA588_CLICK.ans=String(ans||''); NA588_CLICK.at=Date.now(); NA588_CLICK.fired=false;
      NA588_CLICK.t=setTimeout(function(){
        try{ if(!NA588_CLICK.fired && NA588_CLICK.el){ NA588_CLICK.fired=true; NA588_CLICK.t=0; fxV50(NA588_CLICK.el); } }catch(e0){}
      }, 1600);
    }catch(e){}
  }
  function na588ClickFlush(which){
    try{
      if(NA588_CLICK.t){ clearTimeout(NA588_CLICK.t); NA588_CLICK.t=0; }
      if(NA588_CLICK.fired){ return false; }
      if(!NA588_CLICK.el || (Date.now()-NA588_CLICK.at)>6000){ return false; }
      NA588_CLICK.fired=true;
      if(which==='ok'){ try{ fxV50(NA588_CLICK.el); }catch(e2){} return true; }
      return false;
    }catch(e){ return false; }
  }
  /* 모바일: 쿨다운(이번 부문 4시간) 중에도 '다음 투표' 플로팅 바를 띄운다 (페이지 로드 1회 · 16초 · ✕ 닫기) */
  function na588BarResume(){
    try{
      var bar=document.getElementById('na52-bar'); if(!bar){ return; }
      var mob=false; try{ mob=!!(window.matchMedia&&window.matchMedia('(max-width:1023px)').matches); }catch(e0){ return; }
      if(!mob){ return; }
      var code=String(na52CurCode()||'').toUpperCase(); if(!code){ return; }
      var rec=na53Store()[code]; if(!rec){ return; }
      var t=parseInt(rec.t,10)||0; if(!t){ return; }
      var left=(t+NA53_COOL)-Date.now(); if(left<=0){ return; }
      var st=na52Load(), g=null;
      try{ g=na52Grade(parseInt(st.t,10)||1); }catch(eG){ g=null; }
      if(!g){ return; }
      na52BarShow(st, String(rec.name||''), g);
      var stEl=bar.querySelector('.na52-bar-stamp');
      if(stEl){ stEl.innerHTML='다음 투표는 <b>'+na55FmtKstHM(t+NA53_COOL)+'</b> 이후 · 다른 부문은 지금 바로!'; }
    }catch(e){}
  }
  /* ===== v5.8.9 (2026-12-26) 모바일 '다음 부문' 슬림 1줄 도킹 바 상시 고정 + CBC 3채널 화보 최신작 자동 갱신 ===== */
  function na589Slim(){
    try{ return !!(window.matchMedia&&window.matchMedia('(max-width:1023px)').matches); }catch(e){ return false; }
  }
  /* 바를 시트 열기 때문에 잠깐 숨긴 경우 → 시트를 닫으면 다시 표시(✕ 로 닫은 경우는 제외) */
  function na589BarBack(){
    try{
      if(!na589Slim()){ return; }
      var bar=document.getElementById('na52-bar'); if(!bar){ return; }
      if(bar.__na589Closed||!bar.__na589Seen){ return; }
      bar.classList.add('is-show'); document.body.classList.add('na52-baron');
    }catch(e){}
  }
  var NA589_YT_URL='https://cbcnews-widget.github.io/na-widget/yt_pool.json';
  var NA589_ST={live:0, at:'', n:0, err:''};
  function na589YtOk(j){
    try{
      if(!j||typeof j!=='object'){ return false; }
      var ks=['danbake','world','deepworld'], i, k, n=0;
      for(i=0;i<ks.length;i++){
        var c=j[ks[i]]; if(!c||!c.items||!c.items.length){ return false; }
        var ok=0;
        for(k=0;k<c.items.length;k++){ var it=c.items[k]; if(it&&it.id&&/^[A-Za-z0-9_-]{11}$/.test(String(it.id))&&it.title){ ok++; } }
        if(ok>=3){ n++; }
      }
      return n===3;
    }catch(e){ return false; }
  }
  function na589YtApply(j){
    try{
      var ks=['danbake','world','deepworld'], i, k;
      for(i=0;i<ks.length;i++){
        var ch=ks[i], src=j[ch], dst=NA58_YT[ch];
        if(!dst){ dst=NA58_YT[ch]={label:src.label||ch, channelId:src.channelId||'', items:[]}; }
        var arr=[];
        for(k=0;k<src.items.length&&arr.length<12;k++){
          var it=src.items[k];
          if(it&&it.id&&it.title){ arr.push({id:String(it.id), title:String(it.title), at:String(it.at||'')}); }
        }
        if(arr.length>=3){ dst.items=arr; if(src.label){ dst.label=String(src.label); } if(src.channelId){ dst.channelId=String(src.channelId); } }
      }
      return true;
    }catch(e){ return false; }
  }
  function na589YtRefresh(){
    try{
      if(!window.fetch||!window.JSON||!document.getElementById('na58-yt')){ return; }
      fetch(NA589_YT_URL+'?ts='+Date.now(), {mode:'cors', cache:'no-store', credentials:'omit'}).then(function(r){
        if(!r||!r.ok){ throw new Error('http '+((r&&r.status)||0)); }
        return r.json();
      }).then(function(j){
        try{
          if(!na589YtOk(j)||!na589YtApply(j)){ NA589_ST.err='bad'; return; }
          NA589_ST.live=1; NA589_ST.at=String(j.generated_at||''); NA589_ST.n=(NA589_ST.n||0)+1; NA589_ST.err='';
          var sec=document.getElementById('na58-yt');
          if(sec){ sec.setAttribute('data-src','yt_pool.json'); sec.setAttribute('data-pool', NA589_ST.at); }
          na58YtBuild(na58YtHour());
        }catch(e1){}
      }).catch(function(err){ try{ NA589_ST.err=String((err&&err.message)||err).slice(0,60); }catch(e2){} });
    }catch(e){}
  }
  window.__na589Diag=function(){
    try{
      var yt=document.getElementById('na58-yt');
      var tabs=document.querySelectorAll('#na-bot-v1 .nb-tab'), a=[], i;
      for(i=0;i<tabs.length;i++){ a.push(tabs[i].getAttribute('data-pane')); }
      var on=document.querySelector('#na-bot-v1 .nb-tab.is-on'), pane=document.querySelector('#na-bot-v1 .nb-pane.is-on');
      var bar=document.getElementById('na52-bar'), br=null;
      if(bar){ var r=bar.getBoundingClientRect(); br=[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]; }
      return {ver:'v5.8.15', tabs:a, tabOn:on?on.getAttribute('data-pane'):null, paneOn:pane?pane.getAttribute('data-pane'):null,
        newsTabs:document.querySelectorAll('#na-bot-v1 .nb-tab[data-pane="news"]').length,
        newsPane:document.querySelectorAll('#na-bot-v1 .nb-pane[data-pane="news"]').length,
        yt:{src:yt?yt.getAttribute('data-src'):null, hour:yt?yt.getAttribute('data-h'):null, ids:window.__na58Yt||null,
          live:NA589_ST.live, at:NA589_ST.at, n:NA589_ST.n, err:NA589_ST.err},
        bar:{h:br?br[3]:0, r:br, cls:bar?String(bar.className):null, slim:na589Slim(),
          closed:!!(bar&&bar.__na589Closed), seen:!!(bar&&bar.__na589Seen)}};
    }catch(e){ return {ver:'v5.8.15'}; }
  };
  /* ===== v5.8.10 (2026-12-27) PC 중앙 정렬 가드 + 완료 월(마감) 라벨 ===== */
  var NA510_ST={off:0, fix:0, w:0, fin:0};
  function na510Fc(){
    try{
      var ac=document.getElementById('article-control');
      var fc=ac||null;
      if(!fc){
        var cs=document.querySelectorAll('#award-wrap .float-center'), i;
        for(i=0;i<cs.length;i++){ if(cs[i].querySelector&&cs[i].querySelector('#article-control')){ fc=cs[i]; break; } }
      }
      while(fc&&fc!==document.body&&!(fc.classList&&fc.classList.contains('float-center'))){ fc=fc.parentElement; }
      if(fc&&fc.classList&&fc.classList.contains('float-center')){ return fc; }
    }catch(e){}
    return null;
  }
  /* PC(≥1024) 만 — 보이는 중심이 뷰포트 정중앙과 어긋나면 margin-left 로 되돌린다. 정상(0px)이면 아무 것도 안 한다. */
  function na510Fit(){
    try{
      var fc=na510Fc(); if(!fc){ return; }
      var de=document.documentElement;
      var vw=de.clientWidth||window.innerWidth||0;
      if(!vw){ return; }
      if(fc.__na510m){ try{ fc.style.removeProperty('margin-left'); }catch(e0){} fc.__na510m=0; }
      if(vw<1024){ NA510_ST.off=0; NA510_ST.fix=0; NA510_ST.w=Math.round(fc.getBoundingClientRect().width); return; }
      var k, r, want, d;
      for(k=0;k<5;k++){
        r=fc.getBoundingClientRect();
        want=(vw-r.width)/2;
        d=Math.round(want-r.left);
        if(Math.abs(d)<=2){ break; }
        var cur=parseFloat(window.getComputedStyle(fc).marginLeft)||0;
        try{ fc.style.setProperty('margin-left',(cur+d)+'px','important'); fc.__na510m=1; }catch(e1){ break; }
      }
      r=fc.getBoundingClientRect();
      NA510_ST.w=Math.round(r.width);
      NA510_ST.off=Math.round((vw/2)-(r.left+r.width/2));
      NA510_ST.fix=fc.__na510m?1:0;
    }catch(e){}
  }
  /* 완료된 과거 월 — 호스트 .state 글자가 '완료' 이거나 sc_ym 이 현재(KST) YYYYMM 보다 이전이면 true */
  function na510IsFinal(){
    try{
      var st=document.querySelector('#awards-container .awards-title .state, .awards-title .state');
      if(st && /완료/.test(String(st.textContent||''))){ return true; }
      var ym='';
      try{ var m=String(location.search||'').match(/[?&]sc_ym=(\d{6})/); if(m){ ym=m[1]; } }catch(e0){}
      if(!ym){ try{ ym=na563YM(); }catch(e1){} }
      var d=new Date(Date.now()+9*3600000);
      var cur=d.getUTCFullYear()+('0'+(d.getUTCMonth()+1)).slice(-2);
      return !!(ym && cur && String(ym)<String(cur));
    }catch(e){ return false; }
  }
  function na510Final(){
    try{
      if(NA510_ST.fin){ return; }
      if(!na510IsFinal()){ return; }
      NA510_ST.fin=1;
      try{ document.documentElement.classList.add('na510-final'); }catch(e0){}
      try{ var lt=document.querySelector('#na51-total .na51-live-t'); if(lt){ lt.textContent='마감'; } }catch(e1){}
      try{ var lab=document.querySelector('#na-v49-cd .na49-lab'); if(lab){ lab.innerHTML='<i></i>투표 마감'; } }catch(e2){}
      try{ var vlab=document.querySelector('#na-v49-cd .na49-vlab'); if(vlab){ vlab.innerHTML='<i class="na49-vdot"></i>최종 집계'; } }catch(e3){}
      try{ var cdel=document.getElementById('na-v49-cd'); if(cdel){ cdel.setAttribute('aria-label','투표 마감 · 최종 확정 결과'); } }catch(e4){}
      try{ var kk=document.querySelector('#p5-root .p5-kicker'); if(kk){ kk.innerHTML='<i></i>FINAL PODIUM'; } }catch(e5){}
      try{ var hr=document.querySelector('#p5-root .p5-hr'); if(hr){ hr.textContent='최종 확정 득표 기준'; } }catch(e6){}
    }catch(e){}
  }
  function na510After(){
    try{ na510Final(); }catch(e0){}
    /* ND소프트 스킨 <head> 에 조기 숨김(#na-prehide)을 넣어 준 경우 — 부트 끝나면 반드시 해제 */
    try{ var ph=document.getElementById('na-prehide'); if(ph&&ph.parentNode){ ph.parentNode.removeChild(ph); } }catch(e5){}
    try{ na510Fit(); }catch(e1){}
    try{ setTimeout(function(){ try{ na510Fit(); }catch(e){} }, 500); }catch(e2){}
    try{ setTimeout(function(){ try{ na510Fit(); }catch(e){} }, 1600); }catch(e3){}
    try{
      if(!window.__na510Arm){
        window.__na510Arm=1;
        var tmr=0;
        window.addEventListener('resize', function(){ try{ clearTimeout(tmr); tmr=setTimeout(function(){ try{ na510Fit(); }catch(e){} }, 160); }catch(e){} });
      }
    }catch(e4){}
  }
  window.__na510Diag=function(){
    try{
      var fc=na510Fc(), r=fc?fc.getBoundingClientRect():null, vw=document.documentElement.clientWidth||window.innerWidth||0;
      return {ver:'v5.8.15', fin:NA510_ST.fin, w:NA510_ST.w, off:NA510_ST.off, fix:NA510_ST.fix, vw:vw,
        left:r?Math.round(r.left):null, right:r?Math.round(r.right):null,
        footerPad:(function(){ try{ var f=document.getElementById('awards-footer'); return f?getComputedStyle(f).paddingBottom:null; }catch(e0){ return null; } })(),
        labels:{ live:(function(){ var e=document.querySelector('#na51-total .na51-live-t'); return e?String(e.textContent||''):null; })(),
          lab:(function(){ var e=document.querySelector('#na-v49-cd .na49-lab'); return e?String(e.textContent||'').replace(/\s+/g,' ').trim():null; })(),
          vlab:(function(){ var e=document.querySelector('#na-v49-cd .na49-vlab'); return e?String(e.textContent||'').replace(/\s+/g,' ').trim():null; })(),
          kick:(function(){ var e=document.querySelector('#p5-root .p5-kicker'); return e?String(e.textContent||'').replace(/\s+/g,' ').trim():null; })(),
          hr:(function(){ var e=document.querySelector('#p5-root .p5-hr'); return e?String(e.textContent||'').replace(/\s+/g,' ').trim():null; })(),
          eyebrowLive:(function(){ try{ var e=document.querySelector('#na563-plate .na563-live'); if(!e){ return null; } return getComputedStyle(e,'::after').content; }catch(e1){ return null; } })() }};
    }catch(e){ return {ver:'v5.8.15'}; }
  };
  function na588Init(){
    try{ na588Hook(); }catch(e0){}
    try{ na588BbsFix(); }catch(e1){}
    try{ setTimeout(function(){ try{ na588BbsFix(); }catch(e){} }, 600); }catch(e2){}
    try{ na588Arrive(); }catch(e3){}
    try{ na588BarResume(); }catch(e4){}
  }
  window.__na588Diag=function(){
    try{
      var st=NA588_ST, ds=document.querySelectorAll('.bbs-skin td[data-na588date="1"]'), lines2=0, i;
      for(i=0;i<ds.length;i++){
        try{
          var rg=document.createRange(); rg.selectNodeContents(ds[i]);
          var rects=rg.getClientRects(), lines=0, lastTop=-999, q;
          for(q=0;q<rects.length;q++){ if(rects[q].width<1){ continue; } if(Math.abs(rects[q].top-lastTop)>3){ lines++; lastTop=rects[q].top; } }
          if(lines>1){ lines2++; }
        }catch(e){}
      }
      var stmp=document.querySelector('.na588-stamp');
      return {ver:'v5.8.15', calls:st.calls, kind:st.kind, n:st.n, haptic:st.haptic, canvas:st.canvas, rings:st.rings, plus:st.plus, stamp:st.stamp,
        last:st.last, canvasInfo:window.__na588CanvasInfo||null,
        canvasEl:!!document.getElementById('na588-fx'), ringsEl:document.querySelectorAll('.na588-ring').length,
        plusEl:document.querySelectorAll('.na588-plus').length, stampEl:!!stmp,
        stampTxt:stmp?String(stmp.textContent||'').replace(/\s+/g,' ').trim():null,
        audioTags:document.querySelectorAll('audio, audio source').length,
        bbs:{tables:st.bc.tables, cols:st.bc.cols, tagged:st.bc.tagged, cells:ds.length, lines2:lines2},
        cheerLS:(function(){ try{ return localStorage.getItem(NA588_LS); }catch(e){ return null; } })()};
    }catch(e){ return {ver:'v5.8.15'}; }
  };

  function boot(){try{ if(window.__na532){ window.__na532.boot0=Math.round((window.performance&&performance.now)?performance.now():0); } }catch(e){} try{na532SingerOrder();}catch(e){} try{na55SelectOrder();}catch(e){} try{put();}catch(e){} try{buildNq();}catch(e){} try{logoV47();}catch(e){} try{botV48();}catch(e){} try{cdV49();}catch(e){} try{podV49();}catch(e){} try{expandAllV50();}catch(e){} try{shareV50();}catch(e){} try{initVotedV50();}catch(e){} try{plateV51();}catch(e){} try{sideV52();}catch(e){} try{pillKillV52();}catch(e){} try{plateV52();}catch(e){} try{gameV52();}catch(e){} try{shareMoveV52();}catch(e){} try{hotV52();}catch(e){} try{plateV53();}catch(e){} try{sideAccV531();}catch(e){} try{hookV53();}catch(e){} try{na531AjaxHook();}catch(e){} try{na532AlertHook();}catch(e){} try{footerV53();}catch(e){} try{noteV53();}catch(e){} try{fabV53();}catch(e){} try{na55FanHook();}catch(e){} try{na55FanArrive();}catch(e){} try{na55B2tGuard();}catch(e){} try{syncVotedV50();}catch(e){} try{na532Done();}catch(e){} try{na58Pre();}catch(e){} try{na563Head();}catch(e){} try{na56BbsInit();}catch(e){} try{na58After();}catch(e){} try{na581After();}catch(e){} try{na582After();}catch(e){} try{na586After();}catch(e){} try{na588Init();}catch(e){} try{na510After();}catch(e){} try{setTimeout(function(){try{syncVotedV50();}catch(e){}},260);}catch(e){} try{setTimeout(function(){try{syncVotedV50();}catch(e){}},900);}catch(e){}}
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',boot);}
  else{boot();}
}catch(err){}})();
