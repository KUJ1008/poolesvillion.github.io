import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import { bank, type Question } from './questions';

type Attempt = { value: string; accepted: string; points: number; tier: string; corrected: boolean; questionIndex: number };
type Game = { date: string; ids: string[]; index: number; attempts: Attempt[]; deadline: number; done: boolean };
type Screen = 'home' | 'play' | 'results';
const storageKey = 'poolesvillion.daily.v3';
const ROUND_SECONDS = 25;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const hash = (s: string) => Array.from(s).reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const dailyQuestions = (date: string) => {
  const list = [...bank];
  let seed = hash(date + 'poolesvillion-flight');
  for (let i = list.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list.slice(0, 7);
};
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
const editDistance = (a: string, b: string) => {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const old = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = old;
    }
  }
  return row[b.length];
};
const readGame = (date: string): Game | null => {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || 'null') as Game | null;
    return value?.date === date && Array.isArray(value.attempts) && Array.isArray(value.ids) ? value : null;
  } catch { return null; }
};
const storeGame = (game: Game) => { try { localStorage.setItem(storageKey, JSON.stringify(game)); } catch { /* Local save is optional. */ } };

function Falcon({ className = '' }: { className?: string }) {
  return <svg className={'falcon ' + className} viewBox="0 0 64 48" role="img" aria-label="Pixel-art falcon">
    <path d="M3 24 15 18 24 4 30 17 42 8 39 22 60 17 49 29 34 31 27 45 22 32 8 36 15 26Z" fill="currentColor"/>
    <path d="m24 17 9 4-8 4-6-3Z" fill="#fff1c4"/><path d="m33 21 10 2-9 4-6-2Z" fill="#11131a"/>
    <path d="m48 21 12-4-9 10Z" fill="#e7b83f"/><path d="m25 31-5 13 9-8 7 8-2-13Z" fill="#e7b83f"/>
  </svg>;
}

export default function App() {
  const [date, setDate] = useState(today);
  const [game, setGame] = useState<Game | null>(() => readGame(today()));
  const [screen, setScreen] = useState<Screen>(() => readGame(today()) ? (readGame(today())!.done ? 'results' : 'play') : 'home');
  const [answer, setAnswer] = useState('');
  const [notice, setNotice] = useState('');
  const [now, setNow] = useState(Date.now());
  const [copied, setCopied] = useState(false);
  const questions = useMemo(() => game ? game.ids.map(id => bank.find(q => q.id === id)).filter((q): q is Question => !!q) : dailyQuestions(date), [game, date]);
  const question = game && !game.done ? questions[game.index] : undefined;
  const seconds = game && !game.done ? Math.max(0, Math.ceil((game.deadline - now) / 1000)) : 0;
  const total = game?.attempts.reduce((sum, item) => sum + item.points, 0) ?? 0;
  const currentAttempts = game?.attempts.filter(item => item.questionIndex === game.index) ?? [];
  const currentAccepted = currentAttempts.filter(item => item.points > 0);
  const altitude = Math.min(96, Math.round(total / 5));
  const answeredIds = new Set(currentAccepted.map(item => item.accepted));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
      const currentDate = today();
      if (currentDate !== date) {
        const saved = readGame(currentDate);
        setDate(currentDate);
        setGame(saved);
        setScreen(saved?.done ? 'results' : saved ? 'play' : 'home');
      }
    }, 200);
    return () => window.clearInterval(timer);
  }, [date]);

  const save = (next: Game) => { storeGame(next); setGame(next); };
  const finishQuestion = () => {
    if (!game || game.done || Date.now() < game.deadline) return;
    const nextIndex = game.index + 1;
    const next: Game = { ...game, index: nextIndex, deadline: Date.now() + ROUND_SECONDS * 1000, done: nextIndex >= 7 };
    save(next);
    setAnswer('');
    setNotice('');
    if (next.done) setScreen('results');
  };

  useEffect(() => {
    if (screen === 'play' && game && !game.done && seconds === 0) finishQuestion();
  }, [seconds, screen, game?.index, game?.deadline]);

  const start = () => {
    if (game?.done) { setScreen('results'); return; }
    if (game) { setScreen('play'); return; }
    const selected = dailyQuestions(date);
    const next: Game = { date, ids: selected.map(q => q.id), index: 0, attempts: [], deadline: Date.now() + ROUND_SECONDS * 1000, done: false };
    save(next);
    setScreen('play');
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!game || !question || !answer.trim() || game.done || Date.now() >= game.deadline) return;
    const raw = answer.trim();
    const normalized = normalize(raw);
    const choices = question.answers.flatMap(item => [item.answer, ...(item.aliases ?? [])].map(alias => ({ item, alias })));
    let match = choices.find(choice => normalize(choice.alias) === normalized);
    let corrected = false;
    if (!match && normalized.length >= 4) {
      const ranked = choices.map(choice => ({ ...choice, distance: editDistance(normalized, normalize(choice.alias)) })).sort((a, b) => a.distance - b.distance);
      const limit = normalized.length >= 9 ? 2 : 1;
      if (ranked[0] && ranked[0].distance <= limit && (!ranked[1] || ranked[1].distance > ranked[0].distance)) {
        match = ranked[0];
        corrected = true;
      }
    }
    if (!match) {
      setNotice('NOT FOUND — TRY ANOTHER ANSWER');
      return;
    }
    const canonical = match.item.answer;
    if (answeredIds.has(canonical)) {
      setNotice('ALREADY FOUND — TRY A DIFFERENT ANSWER');
      return;
    }
    const nextAttempt: Attempt = { value: raw, accepted: canonical, points: match.item.points, tier: match.item.tier, corrected, questionIndex: game.index };
    save({ ...game, attempts: [...game.attempts, nextAttempt] });
    setAnswer('');
    setNotice(corrected ? 'AUTO-CORRECTED: ' + canonical.toUpperCase() + '  +' + match.item.points : 'FOUND: ' + canonical.toUpperCase() + '  +' + match.item.points);
  };

  const share = async () => {
    if (!game) return;
    const grid = questions.map((_, i) => game.attempts.some(item => item.questionIndex === i) ? '🟨' : '⬛').join('');
    const text = 'POOLESVILLION · ' + game.date + '\n' + total + ' FLIGHT POINTS\n' + grid;
    try { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  };

  return <div className="app-shell">
    <div className="scanlines"/>
    <header className="topbar">
      <button className="brand" onClick={() => setScreen(game?.done ? 'results' : 'home')}><span className="brand-crest"><Falcon/></span><span>POOLESVILLION</span></button>
      <div className="top-meta"><span className="live-dot"/> THE DAILY FLIGHT <span className="top-date">{date}</span></div>
      <div className="top-tag">BLACK &amp; GOLD DIVISION</div>
    </header>
    <main className={screen === 'play' ? 'main-game' : ''}>
      {screen === 'home' && <section className="landing">
        <div className="sky-scene home-scene"><div className="sun-disc"/><div className="cloud cloud-one"/><div className="cloud cloud-two"/><div className="cloud cloud-three"/><div className="distant-ridge"/><div className="launch-tower"><span/></div><Falcon className="hero-falcon"/><div className="scene-label">POOLesVILLE, MARYLAND <span>39.14° N / 77.42° W</span></div></div>
        <div className="landing-copy"><div className="eyebrow">THE POOLesVILLE DAILY CHALLENGE</div><h1>POOLES<br/><span>VILLION.</span></h1><p className="tagline">Think rare. Fly higher.</p><p className="intro">Seven open-ended prompts. Twenty-five seconds per prompt.<br/>Find as many answers as you can. Rare answers score more.</p>
          <div className="mission-stats"><div><b>07</b><small>PROMPTS</small></div><i/><div><b>25<span>s</span></b><small>PER PROMPT</small></div><i/><div><b>∞</b><small>ATTEMPTS</small></div></div>
          <button className="launch-button" onClick={start}><span>▲</span> {game ? game.done ? 'VIEW FLIGHT LOG' : 'RESUME FLIGHT' : 'BEGIN DESCENT'} <span>▲</span></button>
          <div className="howto"><span>▼</span> HOW TO PLAY <p>Enter as many valid answers as possible before time runs out. +10, +30, +60, +85, or +100 for a Poolesvillion answer.</p></div>
        </div><div className="bottom-coordinate">ONE DAILY FLIGHT <span>·</span> NEW CHALLENGE AT MIDNIGHT ET</div>
      </section>}

      {screen === 'play' && game && question && <section className="game-screen">
        <div className="game-hud"><div><small>FLIGHT SCORE</small><b>{String(total).padStart(4, '0')}</b></div><div className="question-progress">{Array.from({length: 7}, (_, i) => <i key={i} className={i < game.index ? 'done' : i === game.index ? 'current' : ''}/>)}</div><div className="timer-readout"><small>PROMPT {game.index + 1}/7 · TIME LEFT</small><b className={seconds <= 7 ? 'urgent' : ''}>00:{String(seconds).padStart(2, '0')}</b></div></div>
        <div className="flight-world">
          <div className="world-sun"/><div className="world-cloud cloud-a"/><div className="world-cloud cloud-b"/><div className="world-cloud cloud-c"/>
          <div className="altitude-scale"><span>HIGH</span><span/><span/><span/><span>HANGAR</span></div>
          <div className="flight-lane"><div className="flight-track"/><div className="falcon-marker" style={{bottom: 'calc(' + altitude + '% - 22px)'}}><Falcon/></div></div>
          <div className="groundline"/><div className="flight-caption"><b>ALTITUDE</b><span>{total} FT</span></div>
          <div className="flight-stars">✦　·　✧　　·　✦</div>
        </div>
        <div className="prompt-panel">
          <div className="prompt-kicker">PROMPT {game.index + 1} OF 7 <span>·</span> {question.category}</div>
          <h2>{question.prompt}</h2>
          <p>Keep going — every unique accepted answer earns points.</p>
          <form onSubmit={submit}><input autoFocus value={answer} onChange={event => setAnswer(event.target.value)} placeholder="ENTER AN ANSWER..." aria-label="Your answer" autoComplete="off"/><button type="submit" disabled={!answer.trim()} aria-label="Submit answer"><ArrowRight size={20}/></button></form>
          <div className={'answer-notice ' + (notice.startsWith('NOT FOUND') ? 'not-found' : notice.startsWith('ALREADY') ? 'duplicate' : 'found')}>{notice || 'UNLIMITED GUESSES · ONE SCORE PER UNIQUE ANSWER'}</div>
          <div className="accepted-strip"><span>FOUND THIS ROUND</span><div>{currentAccepted.length ? currentAccepted.map(item => <b key={item.accepted}>{item.accepted} <i>+{item.points}</i></b>) : <small>NO ANSWERS YET — TAKE YOUR SHOT</small>}</div></div>
        </div>
      </section>}

      {screen === 'results' && game && <section className="results-screen">
        <div className="eyebrow">DAILY FLIGHT LOG · {game.date}</div><div className="results-heading"><div><small>FINAL FLIGHT SCORE</small><b>{total}</b><span>PTS</span></div><div className="final-falcon"><Falcon/><small>{total} FLIGHT POINTS</small></div></div>
        <h1>FLIGHT COMPLETE.</h1><p className="results-subtitle">Every accepted answer from today’s seven prompts.</p>
        <div className="result-flight"><div className="result-sky"><div className="result-cloud"/><Falcon className="result-bird"/></div><div className="result-altitude"><i style={{width: altitude + '%'}}/></div></div>
        <div className="answer-archive">{questions.map((q, i) => {
          const found = game.attempts.filter(item => item.questionIndex === i);
          const possible = q.answers;
          return <article className="archive-question" key={q.id}><header><span>0{i + 1} · {q.category}</span><b>{found.reduce((sum, item) => sum + item.points, 0)} PTS</b></header><h2>{q.prompt}</h2><div className="archive-answers">{possible.map(item => {
            const wasFound = found.some(entry => entry.accepted === item.answer);
            return <div className={'archive-answer ' + (wasFound ? 'was-found' : '')} key={item.answer}><span>{item.answer}</span><small>{wasFound ? 'FOUND' : item.tier}</small><b>+{item.points}</b></div>;
          })}</div></article>;
        })}</div>
        <button className="share-button" onClick={share}><Copy size={16}/>{copied ? 'COPIED TO CLIPBOARD' : 'COPY FLIGHT GRID'}</button><p className="return-note">ONE DAILY FLIGHT · COME BACK TOMORROW</p>
      </section>}
    </main>
    <footer><span>POOLesVILLE HIGH SCHOOL</span><b>BLACK &amp; GOLD · FLY FALCONS</b><span>EST. DAILY</span></footer>
  </div>;
}
