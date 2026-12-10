'use strict';
/* W Sound Plot — W RF Plot 실시간 RF·배터리 아이콘 시험 (v186)
   ① 공연 시트의 INPUT 패치 행에 RF·배터리 아이콘이 매칭되어 그려지는지
      (이름이 달라도 번호+브랜드로: 'W/L3(Sax Ens)' ↔ 수신기 'MIC 3')
   ② 송신기 꺼짐(NoLink)은 초록/빨강이 아니라 회색 'standby'
   ③ 화면을 다시 그리지 않고 아이콘만 1초 안에 갱신되는지 (storage 이벤트 · 폴링)
   실행: NODE_PATH=/workspace/.local/devdeps/node_modules node test/rf-live-icons.js [앱폴더] */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('/workspace/.local/devdeps/node_modules/jsdom');

const ARG = process.argv[2] || '/workspace/w-sound-plot-site';
const LIVE_URL = ARG.indexOf('http') === 0;
const APP_DIR = LIVE_URL ? null : ARG;
const PORT = 8923;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let pass = 0, fail = 0;
function ok(cond, label, extra) {
  if (cond) { pass++; console.log('  PASS  ' + label); }
  else { fail++; console.log('  FAIL  ' + label + (extra !== undefined ? '  → ' + String(extra).slice(0, 400) : '')); }
}

const PROJECT = {
  id: 'proj-rf',
  title: 'RF 시험 공연',
  date: '2026-12-10',
  venue: '구미문화예술회관',
  designer: '테스트',
  inputs: [
    { ch: 1, name: 'MC 강연자', mic: 'SKM6000 1', gear: 'Sennheiser SKM6000 1', wireless: true, loc: 'AES/EBU 1' },
    { ch: 2, name: '초청가수 김태용', mic: 'SKM6000 2', gear: 'Sennheiser SKM6000 2', wireless: true, loc: 'AES/EBU 2' },
    { ch: 3, name: 'W/L3(Sax Ens)', mic: 'SKM6000 3', gear: 'Sennheiser SKM6000 3', wireless: true, loc: 'AES/EBU 3' },
    { ch: 4, name: 'W/L4(Sax Ens)', mic: 'SKM6000 4', gear: 'Sennheiser SKM6000 4', wireless: true, loc: 'AES/EBU 4' },
  ],
  outputs: [],
};

const LIVE = {
  at: Date.now(),
  source: 'bridge',
  channels: [
    { name: 'MC 강연자', sheetName: 'MC 강연자', recvName: 'MIC 1', ch: '1', slot: 1, brand: 'Sennheiser', model: 'EM 6000', rssi: -52, battery: 92, txOff: false, link: 'ok' },
    { name: '초청가수 김태용', sheetName: '초청가수 김태용', recvName: 'MIC 2', ch: '2', slot: 2, brand: 'Sennheiser', model: 'EM 6000', rssi: -68, battery: 40, txOff: false, link: 'ok' },
    /* 이름이 다른 채널 — 번호+브랜드로만 찾을 수 있다 */
    { name: 'MIC 3', sheetName: '', recvName: 'MIC 3', ch: '', slot: 1, brand: 'Sennheiser', model: 'EM 6000', rssi: -60, battery: 55, txOff: false, link: 'ok' },
    { name: 'MIC 4', sheetName: '', recvName: 'MIC 4', ch: '', slot: 2, brand: 'Sennheiser', model: 'EM 6000', rssi: null, battery: null, txOff: true, link: 'ok' },
  ],
};

function serveStatic() {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.json': 'application/json' };
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const p = req.url.split('?')[0];
      const file = path.join(APP_DIR, p === '/' ? 'index.html' : p);
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); return res.end('no'); }
        res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
        res.end(data);
      });
    });
    srv.listen(PORT, '127.0.0.1', () => resolve(srv));
  });
}

(async () => {
  const srv = LIVE_URL ? { close() {} } : await serveStatic();
  const APP_URL = LIVE_URL ? ARG : 'http://127.0.0.1:' + PORT + '/index.html';
  const vc = new VirtualConsole();
  const errs = [];
  vc.on('jsdomError', (e) => errs.push(e.message.split('\n')[0]));
  const dom = await JSDOM.fromURL(APP_URL, {
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    virtualConsole: vc,
    beforeParse(window) {
      window.fetch = () => Promise.reject(new Error('no network in test'));
      try {
        window.localStorage.setItem('sdt_projects_v1', JSON.stringify([PROJECT]));
        window.localStorage.setItem('sdt_active_proj_v1', 'proj-rf');
        window.localStorage.setItem('wrf_live_v1', JSON.stringify(LIVE));
        window.localStorage.setItem('wrf_sheet_v1', JSON.stringify([
          { name: 'W/L3(Sax Ens)', freq: 473000000, group: 'U1', ch: '3' },
          { name: 'W/L4(Sax Ens)', freq: 474000000, group: 'U1', ch: '4' },
        ]));
      } catch (e) {}
    },
  });
  const w = dom.window, doc = w.document;

  try {
    await sleep(1500);
    /* INPUT 패치 탭 열기 */
    const gotoInputs = () => {
      /* 앱 내부 탭 전환 — 화면에 [INPUT 패치] 탭 버튼이 있으면 누른다 */
      const all = Array.from(doc.querySelectorAll('button, a'));
      const btn = all.filter((b) => /INPUT|인아웃|패치/.test(b.textContent || '') && b.getBoundingClientRect && true)[0];
      if (btn) { btn.click(); return true; }
      return false;
    };
    gotoInputs();
    await sleep(400);
    let icons = Array.from(doc.querySelectorAll('.rf-mini'));
    if (!icons.length) {
      /* 공연 화면이 안 열렸으면 작업 화면으로 강제 전환 시도 */
      try { w.eval("try{viewMode='workspace';currentTab='inputs';render();}catch(e){}"); } catch (e) {}
      await sleep(500);
      icons = Array.from(doc.querySelectorAll('.rf-mini'));
    }
    ok(icons.length > 0, 'RF 아이콘 ' + icons.length + '개가 그려짐');
    if (!icons.length) throw new Error('아이콘 없음 — 화면 구조 확인 필요');

    const byIdx = {};
    icons.forEach((el) => { byIdx[el.getAttribute('data-rf-idx')] = el; });
    console.log('    아이콘 상태: ' + icons.map((el) => (el.getAttribute('data-rf-idx') || '?') + ':' + el.className.replace('rf-mini', '').trim()).join(' | '));

    ok(/live/.test(byIdx['0'].className), 'CH1 (rssi -52) 초록 live', byIdx['0'].className);
    ok(/warn/.test(byIdx['1'].className), 'CH2 (rssi -68) 주황 warn', byIdx['1'].className);
    ok(/live|warn/.test(byIdx['2'].className), 'CH3 — 이름이 달라도(번호+브랜드) 매칭됨', byIdx['2'].className);
    ok(/standby/.test(byIdx['3'].className), 'CH4 — 송신기 꺼짐(NoLink) 회색 standby', byIdx['3'].className);

    console.log('\n[2] 전체 리렌더 없이 아이콘만 갱신 — storage 이벤트');
    const marker = doc.createElement('i');
    marker.id = 'renderMarker';
    doc.body.appendChild(marker);
    const next = JSON.parse(JSON.stringify(LIVE));
    next.at = Date.now() + 1000;
    next.channels[3].txOff = false;
    next.channels[3].rssi = -58;
    next.channels[3].battery = 77;
    w.localStorage.setItem('wrf_live_v1', JSON.stringify(next));
    w.dispatchEvent(new w.StorageEvent('storage', { key: 'wrf_live_v1', newValue: JSON.stringify(next) }));
    await sleep(150);
    const after = Array.from(doc.querySelectorAll('.rf-mini')).filter((el) => el.getAttribute('data-rf-idx') === '3')[0];
    ok(!!after && /live|warn/.test(after.className), 'CH4 아이콘이 초록/주황으로 바뀜', after && after.className);
    ok(!!doc.getElementById('renderMarker'), '전체 리렌더가 일어나지 않음 (표식 유지)');

    console.log('\n[3] 폴링(1초)으로도 따라오는지 — storage 이벤트 없이 값만 바꿈');
    const third = JSON.parse(JSON.stringify(next));
    third.at = Date.now() + 5000;
    third.channels[0].rssi = -88;
    w.localStorage.setItem('wrf_live_v1', JSON.stringify(third));
    await sleep(1400);
    const ch1 = Array.from(doc.querySelectorAll('.rf-mini')).filter((el) => el.getAttribute('data-rf-idx') === '0')[0];
    ok(!!ch1 && /danger/.test(ch1.className), 'CH1 아이콘이 빨강으로 바뀜(1초 확인)', ch1 && ch1.className);

    console.log('\n[4] 오류');
    ok(errs.length === 0, '스크립트 오류 없음', errs.slice(0, 3).join(' / '));
  } catch (e) {
    fail++;
    console.log('  FAIL  예외: ' + e.stack);
    console.log('  오류 로그: ' + errs.slice(0, 5).join(' / '));
  } finally {
    dom.window.close();
    srv.close();
  }
  console.log('\n결과: PASS ' + pass + ' · FAIL ' + fail);
  process.exit(fail ? 1 : 0);
})();
