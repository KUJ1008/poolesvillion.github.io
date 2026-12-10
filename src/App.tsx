import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import { bank, testRunTwo, type Question } from './questions';

type Attempt = { value: string; accepted: string; points: number; tier: string; corrected: boolean; questionIndex: number };
type Game = { date: string; run: 1 | 2; ids: string[]; index: number; attempts: Attempt[]; deadline: number; done: boolean; revealed?: boolean };
type Screen = 'home' | 'play' | 'reveal' | 'results';
const storageKey = 'poolesvillion.test.v6';
const ROUND_SECONDS = 25;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const hash = (s: string) => Array.from(s).reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const dailyQuestions = (date: string, run: 1 | 2) => {
  const source = run === 1 ? bank : testRunTwo;
  const list = [...source];
  let seed = hash(date + 'poolesvillion-flight');
  for (let i = list.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list.slice(0, 7);
};
const normalize = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, '');
const erf = (x: number) => {
  const sign = x < 0 ? -1 : 1;
  const z = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * z);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  return sign * y;
};
const estimatedPercentile = (score: number) => Math.max(0, Math.min(99, Math.round(50 * (1 + erf((score - 280) / (160 * Math.SQRT2))))));
const editDistance = (a: string, b: string) => {
  const rows = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) rows[i][0] = i;
  for (let j = 0; j <= b.length; j++) rows[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
      }
    }
  }
  return rows[a.length][b.length];
};
const readGame = (date: string, run: 1 | 2): Game | null => {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey + '.' + run) || 'null') as Game | null;
    return value?.date === date && value.run === run && Array.isArray(value.attempts) && Array.isArray(value.ids) ? value : null;
  } catch { return null; }
};
const storeGame = (game: Game) => { try { localStorage.setItem(storageKey + '.' + game.run, JSON.stringify(game)); } catch { /* Local save is optional. */ } };

function Falcon({ className = '' }: { className?: string }) {
  return <svg className={'falcon ' + className} viewBox="0 0 180 120" role="img" aria-label="Peregrine falcon soaring with wings spread" xmlns="http://www.w3.org/2000/svg">
    <g className="falcon-wings">
      <path d="M83 48 C67 34 48 16 15 5 L27 22 4 15 21 34 2 30 23 49 8 49 37 67 57 71 88 67Z" fill="#10151c" stroke="#05080c" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M97 48 C113 34 132 16 165 5 L153 22 176 15 159 34 178 30 157 49 172 49 143 67 123 71 92 67Z" fill="#10151c" stroke="#05080c" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M17 8 37 27 25 24 48 48 33 43 58 64 39 58 22 42Z" fill="#252d37"/>
      <path d="M163 8 143 27 155 24 132 48 147 43 122 64 141 58 158 42Z" fill="#252d37"/>
      <path d="M34 22 51 37 43 36 65 57 53 54 73 67 58 65 43 49Z" fill="#d5a12e"/>
      <path d="M146 22 129 37 137 36 115 57 127 54 107 67 122 65 137 49Z" fill="#d5a12e"/>
      <path d="M12 31 30 47 20 44 39 60 25 55 9 42Z" fill="#090d13"/>
      <path d="M168 31 150 47 160 44 141 60 155 55 171 42Z" fill="#090d13"/>
    </g>
    <path d="M79 47 C78 38 85 29 95 27 C106 25 117 31 122 41 L135 44 126 52 115 54 C109 67 104 80 98 91 L90 112 84 91 76 108 78 84 67 70Z" fill="#171d26" stroke="#05080c" strokeWidth="3" strokeLinejoin="round"/>
    <path d="M91 46 C96 38 108 37 116 44 L112 57 102 66 89 60Z" fill="#c99b35"/>
    <path d="M91 55 100 59 94 71 86 84 82 72Z" fill="#9e7427"/>
    <path d="M105 57 114 53 111 68 101 83 96 75Z" fill="#c99b35"/>
    <path d="M91 65 99 70 94 76 87 72Z M104 72 111 66 106 80 98 86Z" fill="#e5bd54"/>
    <path d="M118 38 C126 31 137 31 145 37 L136 42 128 42Z" fill="#171d26" stroke="#05080c" strokeWidth="2"/>
    <path d="M139 37 151 42 139 46 133 43Z" fill="#e8b83f" stroke="#7b541b" strokeWidth="2"/>
    <path d="M150 42 143 48 140 42Z" fill="#111820"/>
    <path d="M129 36 Q133 30 138 35 L134 40Z" fill="#f4cf63"/>
    <circle cx="134" cy="37" r="2.3" fill="#090c11"/>
    <path d="M123 43 119 51 126 48" fill="none" stroke="#e8b83f" strokeWidth="3"/>
    <path d="M88 88 78 104 85 100 91 91 96 106 101 97 99 85Z" fill="#e8b83f" stroke="#805819" strokeWidth="2"/>
    <path d="M83 101 78 108 M91 100 89 110 M98 99 102 107" stroke="#e8b83f" strokeWidth="3" strokeLinecap="round"/>
  </svg>;
}

function PixelBalloon({ className = '' }: { className?: string }) {
  return <svg className={'pixel-balloon ' + className} viewBox="0 0 80 112" aria-hidden="true" shapeRendering="crispEdges">
    <path d="M40 2 54 5 67 17 74 35 72 54 62 72 52 83 28 83 18 72 8 54 6 35 13 17 26 5Z" fill="#e8dfc6" stroke="#5b5362" strokeWidth="3"/>
    <path d="M26 5 16 14 10 34 12 54 22 72 31 82 24 82 14 70 6 52 5 33 12 14Z" fill="#e8795e"/>
    <path d="M38 3 34 18 34 69 40 84 46 69 46 18 42 3Z" fill="#e9584e" stroke="#a94342" strokeWidth="2"/>
    <path d="M53 6 64 17 70 35 68 53 59 70 51 81 47 81 56 59 58 35 55 17Z" fill="#f3ead6" stroke="#aaa08f" strokeWidth="2"/>
    <path d="M25 83H55L51 92H29Z" fill="#a74f3b"/><path d="M30 92H50V104H30Z" fill="#80583d" stroke="#493a32" strokeWidth="3"/>
    <path d="M36 91V103M44 91V103M30 98H50" stroke="#b17a4e" strokeWidth="2"/>
    <path d="M38 83 40 73 43 83 42 90 38 90Z" fill="#ffb33d"/>
  </svg>;
}

function PixelPlane({ className = '' }: { className?: string }) {
  return <svg className={'pixel-plane ' + className} viewBox="0 0 112 48" aria-hidden="true" shapeRendering="crispEdges">
    <path d="M4 22H43L55 3H65L62 22H105V29H62L68 44H58L44 29H4Z" fill="#26394a" stroke="#172635" strokeWidth="3"/>
    <path d="M43 23 56 8H61L56 23Z" fill="#b9d5df"/><path d="M70 24H97V27H70Z" fill="#f0bd58"/>
    <path d="M12 22H35V25H12Z" fill="#7f9aaa"/>
  </svg>;
}

export default function App() {
  const [date, setDate] = useState(today);
  const [selectedRun, setSelectedRun] = useState<1 | 2>(1);
  const [game, setGame] = useState<Game | null>(() => readGame(today(), 1));
  const [screen, setScreen] = useState<Screen>('home');
  const [answer, setAnswer] = useState('');
  const [notice, setNotice] = useState('');
  const [pendingCorrection, setPendingCorrection] = useState<string | null>(null);
  const [now, setNow] = useState(Date.now());
  const [copied, setCopied] = useState(false);
  const questions = useMemo(() => { const source = selectedRun === 1 ? bank : testRunTwo; return game && game.run === selectedRun ? game.ids.map(id => source.find(q => q.id === id)).filter((q): q is Question => !!q) : dailyQuestions(date, selectedRun); }, [game, date, selectedRun]);
  const question = game && !game.done ? questions[game.index] : undefined;
  const seconds = game && !game.done ? Math.max(0, Math.ceil((game.deadline - now) / 1000)) : 0;
  const total = game?.run === selectedRun ? game.attempts.reduce((sum, item) => sum + item.points, 0) : 0;
  const currentAttempts = game?.run === selectedRun ? game.attempts.filter(item => item.questionIndex === game.index) : [];
  const currentAccepted = currentAttempts.filter(item => item.points > 0);
  const altitude = Math.min(100, total / 7);
  const altitudeFeet = total * 10;
  const percentile = estimatedPercentile(total);
  const answeredIds = new Set(currentAccepted.map(item => item.accepted));
  const timePercent = Math.max(0, Math.min(100, (seconds / ROUND_SECONDS) * 100));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
      const currentDate = today();
      if (currentDate !== date) {
        const saved = readGame(currentDate, selectedRun);
        setDate(currentDate);
        setGame(saved);
        setScreen('home');
      }
    }, 200);
    return () => window.clearInterval(timer);
  }, [date, selectedRun]);

  const save = (next: Game) => { storeGame(next); setGame(next); };
  const revealTimeout = () => {
    if (!game || game.done || screen !== 'play') return;
    setAnswer('');
    const timedOut = { ...game, revealed: true };
    save(timedOut);
    setNotice('TIME EXPIRED — NO ANSWER SUBMITTED');
    setPendingCorrection(null);
    setScreen('reveal');
  };

  const nextQuestion = () => {
    if (!game || game.done) return;
    const nextIndex = game.index + 1;
    if (nextIndex >= 7) {
      const completed: Game = { ...game, index: 7, done: true };
      save(completed);
      setScreen('results');
      return;
    }
    const next: Game = { ...game, index: nextIndex, deadline: Date.now() + ROUND_SECONDS * 1000, revealed: false };
    save(next);
    setAnswer('');
    setNotice('');
    setPendingCorrection(null);
    setScreen('play');
  };

  useEffect(() => {
    if (screen === 'play' && game && !game.done && seconds === 0) revealTimeout();
  }, [seconds, screen, game?.index, game?.deadline]);

  const start = () => {
    const saved = readGame(date, selectedRun);
    if (saved && !saved.done) { setGame(saved); setScreen(saved.revealed ? 'reveal' : 'play'); return; }
    const selected = dailyQuestions(date, selectedRun);
    const next: Game = { date, run: selectedRun, ids: selected.map(q => q.id), index: 0, attempts: [], deadline: Date.now() + ROUND_SECONDS * 1000, done: false };
    save(next);
    setAnswer('');
    setNotice('');
    setPendingCorrection(null);
    setScreen('play');
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!game || !question || !answer.trim() || game.done || Date.now() >= game.deadline) return;
    if (pendingCorrection) {
      setAnswer(pendingCorrection);
      setNotice('CORRECTED TO ' + pendingCorrection.toUpperCase() + ' — PRESS ENTER TO SUBMIT');
      setPendingCorrection(null);
      return;
    }
    const raw = answer.trim();
    const normalized = normalize(raw);
    const choices = question.answers.flatMap(item => [item.answer, ...(item.aliases ?? [])].map(alias => ({ item, alias })));
    let match = choices.find(choice => normalize(choice.alias) === normalized);
    if (!match && normalized.length >= 4) {
      const byAnswer = new Map<string, { item: typeof choices[number]['item']; distance: number }>();
      for (const choice of choices) {
        const distance = editDistance(normalized, normalize(choice.alias));
        const prior = byAnswer.get(choice.item.answer);
        if (!prior || distance < prior.distance) byAnswer.set(choice.item.answer, { item: choice.item, distance });
      }
      const ranked = [...byAnswer.values()].sort((a, b) => a.distance - b.distance);
      const limit = normalized.length >= 12 ? 3 : normalized.length >= 7 ? 2 : 1;
      const best = ranked[0];
      const second = ranked[1];
      const unambiguous = !!best && (!second || second.distance > best.distance);
      if (best && best.distance <= limit && unambiguous) {
        setPendingCorrection(best.item.answer);
        setNotice('DID YOU MEAN “' + best.item.answer.toUpperCase() + '”? PRESS ENTER TO ACCEPT OR KEEP TYPING.');
        return;
      }
    }
    if (!match) {
      setNotice('NOT FOUND — 0 POINTS. TRY ANOTHER ANSWER.');
      setAnswer('');
      return;
    }
    const canonical = match.item.answer;
    if (answeredIds.has(canonical)) {
      setNotice('ALREADY FOUND — 0 POINTS. TRY A DIFFERENT ANSWER.');
      setAnswer('');
      return;
    }
    const nextAttempt: Attempt = { value: raw, accepted: canonical, points: match.item.points, tier: match.item.tier, corrected: false, questionIndex: game.index };
    save({ ...game, attempts: [...game.attempts, nextAttempt], revealed: true });
    setAnswer('');
    setPendingCorrection(null);
    setNotice('ANSWER LOCKED: ' + canonical.toUpperCase());
    setScreen('reveal');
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
      <button className="brand" onClick={() => setScreen('home')}><span className="brand-crest"><Falcon/></span><span>POOLESVILLION</span></button>
      <div className="top-meta"><span className="live-dot"/> THE DAILY FLIGHT · RUN {selectedRun} <span className="top-date">{date}</span></div>
      <div className="top-tag">BLACK &amp; GOLD DIVISION</div>
    </header>
    <main className={screen === 'play' ? 'main-game' : ''}>
      {screen === 'home' && <section className="landing">
        <div className="sky-scene home-scene"><div className="sun-disc"/><div className="cloud cloud-one"/><div className="cloud cloud-two"/><div className="cloud cloud-three"/><div className="distant-ridge"/><div className="launch-tower"><span/></div><Falcon className="hero-falcon"/><div className="scene-label">Poolesville, Maryland <span>39.14° N / 77.42° W</span></div></div>
        <div className="landing-copy"><div className="eyebrow">THE Poolesville Daily Challenge</div><h1>POOLES<br/><span>VILLION.</span></h1><p className="tagline">Think rare. Fly higher.</p><p className="intro">Seven open-ended prompts. Twenty-five seconds per prompt.<br/>Try as many answers as you like. Your first valid answer earns the points.</p>
          <div className="run-switch"><span>TEST FLIGHT</span><button className={selectedRun === 1 ? 'selected' : ''} onClick={() => { setSelectedRun(1); setGame(readGame(date, 1)); setScreen('home'); }}>RUN 1</button><button className={selectedRun === 2 ? 'selected' : ''} onClick={() => { setSelectedRun(2); setGame(readGame(date, 2)); setScreen('home'); }}>RUN 2</button></div><div className="mission-stats"><div><b>07</b><small>PROMPTS</small></div><i/><div><b>25<span>s</span></b><small>PER PROMPT</small></div><i/><div><b>∞</b><small>TRIES / PROMPT</small></div></div>
          <button className="launch-button" onClick={start}><span>▲</span> {readGame(date, selectedRun) ? readGame(date, selectedRun)!.done ? 'REPLAY FLIGHT' : 'RESUME FLIGHT' : 'BEGIN FLIGHT'} <span>▲</span></button>
          <div className="rarity-guide"><span>THE RARER THE ANSWER, THE HIGHER YOU FLY</span><div><b>FIRST FLIGHT <i>+10</i></b><b>WINGED <i>+30</i></b><b>HIGH SOARER <i>+60</i></b><b>STRATOSPHERE <i>+85</i></b><b>ONE IN A POOLESVILLION <i>+100</i></b></div></div><div className="howto"><span>▼</span> HOW TO PLAY <p>Seven prompts. Unlimited attempts for 25 seconds. Misses score zero; your first valid answer reveals its flight tier and points.</p></div>
        </div><div className="bottom-coordinate">ONE DAILY FLIGHT <span>·</span> NEW CHALLENGE AT MIDNIGHT ET</div>
      </section>}

      {screen === 'play' && game && question && <section className="game-screen">
        <div className="game-hud"><div><small>FLIGHT SCORE</small><b>{String(total).padStart(4, '0')}</b></div><div className="question-progress">{Array.from({length: 7}, (_, i) => <i key={i} className={i < game.index ? 'done' : i === game.index ? 'current' : ''}/>)}</div><div className="timer-readout"><small>PROMPT {game.index + 1}/7 · TIME LEFT</small><b className={seconds <= 7 ? 'urgent' : ''}>00:{String(seconds).padStart(2, '0')}</b></div></div>
        <div className="timer-track" aria-label={seconds + ' seconds remaining'}><i style={{ width: timePercent + '%' }}/></div>
        <div className="flight-world">
          <div className="world-scroll" style={{ top: (-400 + altitude * 4) + '%' }}>
            <div className="altitude-layer forest-layer"/><div className="altitude-layer cloud-layer"/><div className="altitude-layer balloon-layer"/><div className="altitude-layer aircraft-layer"/><div className="altitude-layer stratosphere-layer"/><div className="altitude-layer everest-layer"/><div className="world-sun"/>
            <div className="world-cloud cloud-a"/><div className="world-cloud cloud-b"/><div className="world-cloud cloud-c"/>
            <PixelPlane className="plane-one"/><PixelPlane className="plane-two"/>
            <PixelBalloon className="balloon-one"/><PixelBalloon className="balloon-two"/>
            <div className="distant-mountain mountain-one"/><div className="distant-mountain mountain-two"/>
          </div>
          <div className="altitude-scale"><span>7,000 FT · SUMMIT</span><span>5,000 FT</span><span>3,000 FT</span><span>1,000 FT</span><span>TAKEOFF · 0 FT</span></div>
          <div className="falcon-marker" style={{ top: `calc(62% - ${altitude * 0.44}%)` }}><Falcon/></div>
          <div className="flight-caption"><b>ALTITUDE GAIN</b><span>{altitudeFeet.toLocaleString()} FT</span></div>
        </div>
        <div className="prompt-panel">
          <div className="prompt-kicker">PROMPT {game.index + 1} OF 7 <span>·</span> {question.category}</div>
          <h2>{question.prompt}</h2>
          <p>Keep trying until an answer is accepted or the 25-second timer expires.</p>
          <form onSubmit={submit}><input autoFocus value={answer} onChange={event => { setAnswer(event.target.value); setPendingCorrection(null); }} placeholder="ENTER AN ANSWER..." aria-label="Your answer" autoComplete="off"/><button type="submit" disabled={!answer.trim()} aria-label={pendingCorrection ? "Accept correction" : "Submit answer"}><ArrowRight size={20}/></button></form>
          <div className={'answer-notice ' + (notice.startsWith('NOT FOUND') ? 'not-found' : notice.startsWith('ALREADY') ? 'duplicate' : 'found')}>{notice || 'UNLIMITED ATTEMPTS · ONE POINT-SCORING ANSWER'}</div>
          <div className="accepted-strip"><span>YOUR ANSWER</span><div>{currentAccepted.length ? currentAccepted.map(item => <b key={item.accepted}>{item.accepted} <i>+{item.points}</i></b>) : <small>NO ANSWER SCORED YET</small>}</div></div>
        </div>
      </section>}


      {screen === 'reveal' && game && question && <section className="reveal-screen">
        <div className="reveal-world">
          <div className="world-scroll" style={{ top: (-400 + altitude * 4) + '%' }}>
            <div className="altitude-layer forest-layer"/><div className="altitude-layer cloud-layer"/><div className="altitude-layer balloon-layer"/><div className="altitude-layer aircraft-layer"/><div className="altitude-layer stratosphere-layer"/><div className="altitude-layer everest-layer"/>
            <div className="world-sun"/><div className="world-cloud cloud-a"/><div className="world-cloud cloud-b"/><div className="world-cloud cloud-c"/>
            <PixelPlane className="plane-one"/><PixelPlane className="plane-two"/>
            <PixelBalloon className="balloon-one"/><PixelBalloon className="balloon-two"/>
            <div className="distant-mountain mountain-one"/><div className="distant-mountain mountain-two"/>
          </div>
          <div className="reveal-falcon" style={{ top: `calc(62% - ${altitude * 0.44}%)` }}><Falcon/></div>
          <div className="reveal-hud"><span>ALTITUDE</span><b>{altitudeFeet.toLocaleString()} FT</b></div>
          <div className="reveal-card">
            <div className="reveal-bubbles">◌ ◦</div>
            <div className="reveal-tier">{currentAccepted[0]?.tier ?? (notice.startsWith('NOT FOUND') ? 'NOT FOUND' : notice.startsWith('ALREADY') ? 'ALREADY FOUND' : 'TIME EXPIRED')}</div>
            <h2>{currentAccepted[0]?.accepted ?? (notice.startsWith('NOT FOUND') ? 'ANSWER NOT RECOGNIZED' : notice.startsWith('ALREADY') ? 'DUPLICATE ANSWER' : 'NO ANSWER')}</h2>
            <div className="reveal-points">{currentAccepted[0] ? '+' + currentAccepted[0].points + ' PTS' : '0 PTS'} <span>·</span> {currentAccepted[0] ? 'CLIMB ' + currentAccepted[0].points * 10 + ' FT' : 'NO ALTITUDE GAIN'}</div>
            <p>{currentAccepted[0] ? 'Your answer has been recorded. The falcon climbs!' : notice.startsWith('NOT FOUND') ? 'No match found. Try another answer while the timer is running.' : notice.startsWith('ALREADY') ? 'You already found that answer. Try a different one.' : 'The window closed before an answer was submitted.'}</p>
          </div>
        </div>
        <div className="reveal-footer"><div><small>TOTAL FLIGHT SCORE</small><b>{total} <span>PTS</span></b></div><div><small>PROMPT</small><b>{game.index + 1} / 7</b></div><button className="launch-button" onClick={nextQuestion}>{game.index === 6 ? 'VIEW FLIGHT RESULTS' : 'NEXT PROMPT'} <span>▲</span></button></div>
      </section>}

      {screen === 'results' && game && <section className="results-screen">
        <div className="eyebrow">FLIGHT LOG · RUN {game.run} · {game.date}</div><div className="results-heading"><div><small>FINAL FLIGHT SCORE</small><b>{total}</b><span>PTS</span></div><div className="final-falcon"><Falcon/><small>{total} FLIGHT POINTS</small></div></div>
        <h1>FLIGHT COMPLETE.</h1><p className="results-subtitle">All accepted answers from this seven-prompt test set.</p>
        <div className="result-flight"><div className="result-sky"><div className="result-cloud"/><Falcon className="result-bird"/></div><div className="result-altitude"><i style={{width: altitude + '%'}}/></div></div><section className="score-analysis">
          <div className="score-analysis-heading"><div><small>DAILY FLIGHT DISTRIBUTION</small><b>YOUR SCORE: {total} / 700</b></div><div className="percentile-readout"><strong>{percentile}%</strong><span>ESTIMATED PERCENTILE</span></div></div>
          <svg className="score-curve" viewBox="0 0 760 190" role="img" aria-label={`Estimated score distribution. Your score is ${total} out of 700.`}>
            <defs><linearGradient id="curveFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#5bd2df" stopOpacity=".28"/><stop offset="100%" stopColor="#5bd2df" stopOpacity="0"/></linearGradient></defs>
            <path d="M24 148 C120 148 150 132 210 82 C255 45 295 24 350 24 C415 24 455 62 505 103 C560 145 625 148 736 148 L736 164 L24 164Z" fill="url(#curveFill)"/>
            <path d="M24 148 C120 148 150 132 210 82 C255 45 295 24 350 24 C415 24 455 62 505 103 C560 145 625 148 736 148" fill="none" stroke="#59c7d7" strokeWidth="3"/>
            <line x1={24 + total / 700 * 712} y1="18" x2={24 + total / 700 * 712} y2="164" stroke="#f06b9b" strokeWidth="2"/><circle cx={24 + total / 700 * 712} cy="148" r="6" fill="#f06b9b"/>
            <text x="24" y="184" fill="#8498a9" fontSize="12">0</text><text x="736" y="184" fill="#8498a9" fontSize="12" textAnchor="end">700</text>
            <text x={Math.min(690, Math.max(34, 24 + total / 700 * 712))} y="13" fill="#f06b9b" fontSize="12" textAnchor="middle">YOU</text>
          </svg>
          <p>MODELLED SCORE DISTRIBUTION · LIVE PLAYER RESULTS ARE NOT CONNECTED YET.</p>
        </section>
        <div className="answer-archive">{questions.map((q, i) => {
          const found = game.attempts.filter(item => item.questionIndex === i);
          const possible = q.answers;
          return <details className="archive-question" key={q.id}><summary><span>0{i + 1} · {q.category} — {q.prompt}</span><b>{found.reduce((sum, item) => sum + item.points, 0)} PTS</b><i>{possible.length} POSSIBLE ANSWERS</i></summary><div className="archive-answers">{possible.map(item => {
            const wasFound = found.some(entry => entry.accepted === item.answer);
            return <div className={'archive-answer ' + (wasFound ? 'was-found' : '')} key={item.answer}><span>{item.answer}</span><small>{wasFound ? 'FOUND' : item.tier}</small><b>+{item.points}</b></div>;
          })}</div></details>;
        })}</div>
        <button className="share-button" onClick={() => setScreen('home')}>← BACK TO HOME · SWITCH TEST RUN</button><button className="share-button" onClick={share}><Copy size={16}/>{copied ? 'COPIED TO CLIPBOARD' : 'COPY FLIGHT GRID'}</button><p className="return-note">TEST RUN {game.run} COMPLETE · SWITCH RUNS TO PLAY AGAIN</p>
      </section>}
    </main>
    <footer><span>Poolesville High School</span><b>BLACK &amp; GOLD · FLY FALCONS</b><span>EST. DAILY</span></footer>
  </div>;
}
