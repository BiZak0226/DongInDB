/**
 * CW331 부산 — 로컬/배포용 Express 서버
 * 실행: node server.js
 * 포트: 환경변수 PORT 또는 기본 8080
 */

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;
const DATA_DIR = path.join(__dirname, 'data');

// ── 미들웨어 ─────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));
app.use(express.static(__dirname));  // HTML/CSS/JS 정적 파일 서빙

// ── 헬퍼 ─────────────────────────────────────────────────
function readJSON(filename) {
  const file = path.join(DATA_DIR, filename);
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}

function writeJSON(filename, data) {
  const file = path.join(DATA_DIR, filename);
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
}

// ── BOOTHS API ────────────────────────────────────────────

// GET /api/booths — 전체 목록
app.get('/api/booths', (req, res) => {
  res.json(readJSON('booths.json'));
});

// GET /api/booths/:id — 단일 부스
app.get('/api/booths/:id', (req, res) => {
  const booths = readJSON('booths.json');
  const booth = booths.find(b => b.id === req.params.id);
  if (!booth) return res.status(404).json({ error: '부스를 찾을 수 없어요' });
  res.json(booth);
});

// PUT /api/booths/:id — 부스 수정 (편집 가능 필드만)
app.put('/api/booths/:id', (req, res) => {
  const booths = readJSON('booths.json');
  const idx = booths.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: '부스를 찾을 수 없어요' });

  // 공지 데이터(id, name, numbers, spec, days)는 덮어쓰지 않음
  const PROTECTED = ['id', 'name', 'numbers', 'displayNumber', 'spec', 'days'];
  const updated = { ...booths[idx] };
  for (const [key, val] of Object.entries(req.body)) {
    if (!PROTECTED.includes(key)) updated[key] = val;
  }
  booths[idx] = updated;
  writeJSON('booths.json', booths);
  res.json({ ok: true, booth: updated });
});

// PATCH /api/booths/:id — 부스 일부 필드 업데이트
app.patch('/api/booths/:id', (req, res) => {
  const booths = readJSON('booths.json');
  const idx = booths.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: '부스를 찾을 수 없어요' });
  booths[idx] = { ...booths[idx], ...req.body };
  writeJSON('booths.json', booths);
  res.json({ ok: true });
});

// ── ARTISTS API ───────────────────────────────────────────

// GET /api/artists
app.get('/api/artists', (req, res) => {
  res.json(readJSON('artists.json'));
});

// GET /api/artists/:id
app.get('/api/artists/:id', (req, res) => {
  const artists = readJSON('artists.json');
  const artist = artists.find(a => a.id === req.params.id);
  if (!artist) return res.status(404).json({ error: '참여자를 찾을 수 없어요' });
  res.json(artist);
});

// POST /api/artists — 참여자 추가
app.post('/api/artists', (req, res) => {
  const artists = readJSON('artists.json');
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: 'id가 필요해요' });
  if (artists.find(a => a.id === id)) return res.status(409).json({ error: '이미 존재하는 id예요' });
  const newArtist = { tags: [], links: {}, events: [], avatar: '', ...req.body };
  artists.push(newArtist);
  writeJSON('artists.json', artists);
  res.status(201).json({ ok: true, artist: newArtist });
});

// PUT /api/artists/:id — 참여자 수정
app.put('/api/artists/:id', (req, res) => {
  const artists = readJSON('artists.json');
  const idx = artists.findIndex(a => a.id === req.params.id);
  if (idx === -1) {
    // 없으면 새로 생성
    const newArtist = { tags: [], links: {}, events: [], avatar: '', ...req.body, id: req.params.id };
    artists.push(newArtist);
    writeJSON('artists.json', artists);
    return res.status(201).json({ ok: true, artist: newArtist });
  }
  artists[idx] = { ...artists[idx], ...req.body, id: req.params.id };
  writeJSON('artists.json', artists);
  res.json({ ok: true, artist: artists[idx] });
});

// DELETE /api/artists/:id — 참여자 삭제
app.delete('/api/artists/:id', (req, res) => {
  const artists = readJSON('artists.json');
  const next = artists.filter(a => a.id !== req.params.id);
  if (next.length === artists.length) return res.status(404).json({ error: '참여자를 찾을 수 없어요' });
  writeJSON('artists.json', next);
  res.json({ ok: true });
});

// ── WORKS API (작품 태그 목록) ────────────────────────────

app.get('/api/works', (req, res) => {
  res.json(readJSON('works.json'));
});

app.post('/api/works', (req, res) => {
  const works = readJSON('works.json');
  const { id, name } = req.body;
  if (!id || !name) return res.status(400).json({ error: 'id와 name이 필요해요' });
  if (works.find(w => w.id === id)) return res.status(409).json({ error: '이미 존재하는 id예요' });
  const work = { id, name, aliases: [], category: 'other', ...req.body };
  works.push(work);
  writeJSON('works.json', works);
  res.status(201).json({ ok: true, work });
});

app.put('/api/works/:id', (req, res) => {
  const works = readJSON('works.json');
  const idx = works.findIndex(w => w.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: '작품을 찾을 수 없어요' });
  works[idx] = { ...works[idx], ...req.body, id: req.params.id };
  writeJSON('works.json', works);
  res.json({ ok: true });
});

app.delete('/api/works/:id', (req, res) => {
  const works = readJSON('works.json');
  const next = works.filter(w => w.id !== req.params.id);
  if (next.length === works.length) return res.status(404).json({ error: '작품을 찾을 수 없어요' });
  writeJSON('works.json', next);
  res.json({ ok: true });
});

// ── EVENTS API ────────────────────────────────────────────

app.get('/api/events', (req, res) => {
  res.json(readJSON('events.json'));
});

app.post('/api/events', (req, res) => {
  const events = readJSON('events.json');
  const { id } = req.body;
  if (!id) return res.status(400).json({ error: 'id가 필요해요' });
  if (events.find(e => e.id === id)) return res.status(409).json({ error: '이미 존재하는 id예요' });
  events.push(req.body);
  writeJSON('events.json', events);
  res.status(201).json({ ok: true });
});

app.put('/api/events/:id', (req, res) => {
  const events = readJSON('events.json');
  const idx = events.findIndex(e => e.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: '행사를 찾을 수 없어요' });
  events[idx] = { ...events[idx], ...req.body, id: req.params.id };
  writeJSON('events.json', events);
  res.json({ ok: true });
});

// ── SYNC API (작가 동기화) ────────────────────────────────
// POST /api/sync/artists
// booths.json의 artists 항목을 스캔해서 artists.json과 비교 후 반환
app.post('/api/sync/artists/preview', (req, res) => {
  const booths  = readJSON('booths.json');
  const artists = readJSON('artists.json');

  // 부스에서 참조되는 모든 artist id 수집
  const boothArtistIds = [...new Set(booths.flatMap(b => b.artists || []))];

  const result = boothArtistIds.map(aid => {
    const inArtists = artists.find(a => a.id === aid);
    return {
      id: aid,
      inArtists: !!inArtists,
      artistData: inArtists || null,
      booths: booths.filter(b => (b.artists||[]).includes(aid)).map(b => ({ id: b.id, name: b.name }))
    };
  });

  res.json({
    total: result.length,
    missing: result.filter(r => !r.inArtists).length,
    existing: result.filter(r => r.inArtists).length,
    items: result
  });
});

// POST /api/sync/artists/apply  — 실제 동기화 실행
app.post('/api/sync/artists/apply', (req, res) => {
  // body: { actions: [{ id, action: 'add'|'skip'|'overwrite', data? }] }
  const { actions } = req.body;
  if (!actions) return res.status(400).json({ error: 'actions가 필요해요' });

  const artists = readJSON('artists.json');
  const booths  = readJSON('booths.json');
  let added = 0, updated = 0, skipped = 0;

  actions.forEach(({ id, action, data }) => {
    const idx = artists.findIndex(a => a.id === id);
    if (action === 'skip') { skipped++; return; }

    const boothsForArtist = booths.filter(b => (b.artists||[]).includes(id));
    const events = boothsForArtist.map(b => ({ name: '코믹월드 331 부산', booth: b.id, days: b.days }));

    if (action === 'add' && idx === -1) {
      artists.push({ id, nickname: id, bio: '', tags: [], links: {}, events, avatar: '', ...(data||{}) });
      added++;
    } else if (action === 'overwrite' && idx !== -1) {
      artists[idx] = { ...artists[idx], ...(data||{}), id, events };
      updated++;
    }
  });

  writeJSON('artists.json', artists);
  res.json({ ok: true, added, updated, skipped });
});


app.get('/api/health', (req, res) => {
  res.json({ ok: true, booths: readJSON('booths.json').length, artists: readJSON('artists.json').length });
});

// ── 시작 ─────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  서버 시작: http://localhost:${PORT}`);
  console.log(`📦  부스 데이터: ${readJSON('booths.json').length}개`);
});
