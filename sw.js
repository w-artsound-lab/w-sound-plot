/* W ArtSound Lab · 서비스 워커 (PWA 오프라인 캐시)
   앱을 수정해 배포할 때마다 아래 CACHE_VERSION 을 올려 주세요.
   (예: 'wal-pro-v7' → 'wal-pro-v8') 그래야 고객 화면에 새 버전이 뜹니다.

   - 화면(HTML)은 '네트워크 우선': 인터넷이 있으면 항상 최신 화면을 보여 주고,
     오프라인일 때만 캐시를 씁니다. (예전 화면이 남는 문제 방지)
   - 아이콘·매니페스트 같은 고정 파일은 '캐시 우선': 빠르고 오프라인에서도 동작.
   - v126: 앱 설치 안내 팝업을 화면 정가운데 카드로
   - v127: 무대 요소 크기 조절 · 그룹 정렬 · 새 업데이트 알림 배너 (v3.2)
   - v128: W Sound Plot 아이콘을 W 로고 가족(아크·배치 노드)으로 교체
   - v130: 헤더 로고를 새 아이콘으로 (배지에 꽉 차게)
   - v131: 앱 아이콘·헤더 배지를 마스터 W 본체로 통일 · 자산 캐시 v3.5
   - v132: 전체 초기화가 정말로 다 지워지도록 수정(최근 작업 0) · 최근 작업에서 공연 하나만 삭제 (v3.3)
   - v133: 앱 아이콘·헤더 배지 포인트를 우측 상단 큰 마크로 (스피커 캐비닛+콘+음파) · 자산 캐시 3.6
   - v137: 설명서(guide.html) 하단에 앱 설치 버튼 · 자동 업데이트 안내 · 설치 안내 카드
   - v138: W Stage Meet 회의 결과(.json) 불러오기 (새 공연 · ☰ 메뉴) · 회의 노트를 공연 화면에
   - v144: LED·영상 스크린 세로 높이 하한 48px → 14px(얇은 LED 배너) · 얇아지면 라벨만 남김
   - v145: 배치도 아이콘 INPUT/OUTPUT 채널 연결 · 아이콘 그룹 접기/펼치기 · 꽹과리와 클래식·밴드 악기 추가
   - v146: 배치도 드래그 사각형 다중 선택 · ⌘/Ctrl·Shift+클릭 선택 · Esc 선택 해제 · Delete 삭제
   - v147: LED·영상·무대 아이콘을 무대 위쪽 빈 띠에 놓아 다른 아이콘과 겹치지 않게
   - v148: 헤더 설명서 알약을 토글 스위치 높이에 맞춰 24px·11px로
   - v149: 전체 사용장비 목록을 화면 폭에 따라 1~3열 카드 그리드로
   - v150: 얇은 LED 막대에서는 세로 크기 핸들이 노드 가운데를 가리지 않게 아래로 내림
   - v151: 최근 작업 삭제 버튼 정리 · 스탠드 종류별 집계 · 라이더 파일 배지
   - v152: 디지털 믹서 채널 내보내기(18종 콘솔) · 한글 이름 발음 영문 변환 · 미리보기 편집
   - v153: 믹서 내보내기 다듬기 — 이름 끝 번호 유지 · WING/X Air 색 이름 표시 · SQ/Qu 6자 규격
   - v154: 불러오는 방법을 콘솔별 1→2→3 순서로 (내보내기 창 · 설명서 STEP 7)
   - v156: [이 앱에 대해서](아이콘·버전·최종 업데이트·마지막 업데이트 요약·제작사) · 1단계 보유 장비 목록 접기 · v3.4
   - v157: 푸터 [이 앱에 대해서] 버튼 영문 라벨 · 자산 캐시
   - v158: 이 앱에 대해서 빌드 표기(sw v158)
   - v159: 공연장·공연명 자동 추천(자동완성) · 이름으로 찾을 때 예전 주소를 보내지 않고 서버가 확인한 주소로 스스로 고침 · v3.5
   - v160: 이름·공연장 입력 예시에서 특정 개인·기관 이름을 빼고 빈칸으로 정리
   - v161: 쓰지 않는 '구글 드라이브에서 라이더 연결' 창과 개인 메일 버튼을 앱 코드에서 완전히 제거
   - v163: 설명서(guide.html) 한·영 문체를 공식 매뉴얼 문체로 정리(구어체·홍보 표현 제거) · 문구 변경이므로 새 기능 안내는 그대로
   - v164: 화면 전체를 Apple / iOS 네이티브 스타일로 (시스템 팔레트·프로스티드 헤더·세그먼트 탭·인셋 카드·바텀 시트) · 기능·저장 키 그대로
   - v165: 공연장 일정에서 지난 공연은 숨기고 오늘 이후 남은 공연부터 (지난 공연 N건 보기 토글)
   - v166: 바텀시트(모달) 회색 핸들을 아래로 끌어 닫기 · 톡 눌러 닫기 (터치·마우스)
   - v169: 전체 화면 툴바 장면 이름이 잘리지 않게
   - v174: 앱 간 연동 ON AIR 도트를 골드→시안 그라데이션에서 빨간색(#FF3B30) + 빨간 펄스 링으로
   - v175: 설명서 '고급 기능(Pro)' 괄호 표기를 Pro 필 배지로 통일
   - v177: 홈·전체 탭 1줄 요약 다이어트 · 사용장비 카드 2열(와이드 확장) · 배치도 통합 1줄 아이콘 툴바 · SNAPSHOT 도면 아래로 · 바텀시트 위로 끌어 확장 · 해외 공연장 배지 (v3.7)
   - v168: 인아웃 시트 가로스크롤·CH 고정·열 선택 · 배치도 잠금/전체화면/장면 이름/다중 선택 · 라이더 접힘 · RF 미니 · 체크리스트 편집
   - v182: W Stage Meet 회의 결과 도착 팝업에 [미리보기] — 반영 전에 INPUT/OUTPUT 채널·스탠드·요청사항·체크리스트를 애플 시트로 먼저 보고 [이대로 반영하기]/[취소]. 최근 회의 목록에도 [미리보기] (한/영/중/일)
   - v186: W RF Plot 실시간 RF·배터리 아이콘을 storage 이벤트 + 1초 확인으로 즉시 갱신(전체 리렌더 없이 아이콘만) · 이름이 달라도 번호+브랜드로 매칭(W/L3(Sax Ens) ↔ MIC 3) · 송신기 꺼짐(NoLink)은 회색 대기 아이콘
   - v184: 배치도 10종 개선 — 전체 사용장비 창고 보관/불출 토글 · 그룹 이름 수정 · 1개 선택 중앙 정렬 · 최소 높이에서도 리사이즈 핸들 · OUTPUT 수량만큼 스피커 개별 배치 · 남/여 사람 아이콘 · 아이콘 선택 목록 복구 · 소스 복사+채널 위치 삽입 · Undo/Redo를 + 옆으로 · 배치도 프리셋(저장/불러오기 · 코드로 다른 기기 전송)
*/
const CACHE_VERSION = 'wal-pro-v192';   /* v192: 인아웃 시트 표에 RF·배터리 미니 아이콘 복구 · W RF Plot 클라우드 중계 1.8초 폴링(켜 두지 않아도 RF 아이콘이 초록으로) */
   /* v187: 공연 코드 [공유]·?show= 뷰어/자동참가·역할 선택(수동 스태프 입력 제거) */
/* v139: 공통 토글 스위치 · 딥 네이비/시안 브랜드 컬러 · W Stage Meet 회의 결과 받기 */
const CACHE_NAME = 'wal-artsound-lab-' + CACHE_VERSION;

const PRECACHE = [
  './',
  './index.html',
  './guide.html',
  './i18n-ja-zh.js',
  './manifest.webmanifest?v=3.7',
  './icon.svg?v=3.7',
  './icon-192.png?v=3.7',
  './icon-512.png?v=3.7',
  './icon-maskable-512.png?v=3.7',
  './apple-touch-icon.png?v=3.7'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(PRECACHE.map((u) => cache.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isDocumentRequest(req, url) {
  if (req.mode === 'navigate') return true;
  const p = url.pathname;
  return p.endsWith('/') || p.endsWith('/index.html') || p.endsWith('/guide.html');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  // 1) 화면(HTML) — 네트워크 우선, 실패하면 캐시
  if (isDocumentRequest(req, url)) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // 2) 그 밖의 파일 — 캐시 우선, 없으면 네트워크
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});

/* 새 버전 알림 배너의 [지금 적용] → 대기 중인 워커를 바로 활성화 */
self.addEventListener('message', (event) => {
  try {
    if (event && event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  } catch (e) {}
});
