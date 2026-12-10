import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock3, Copy, Volume2, VolumeX } from 'lucide-react';
import { bank, type Question } from './questions';

type Entry = { answer: string; points: number; accepted: boolean; tier: string; timedOut: boolean };
type Game = { date: string; ids: string[]; index: number; entries: Entry[]; deadline: number | null; done: boolean };
type Screen = 'home' | 'play' | 'feedback' | 'results';

const storageKey = 'poolesvillion.daily.v2';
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
const readGame = (date: string): Game | null => {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || 'null') as Game | null;
    return value?.date === date && Array.isArray(value.entries) && Array.isArray(value.ids) ? value : null;
  } catch { return null; }
};
const storeGame = (game: Game) => { try { localStorage.setItem(storageKey, JSON.stringify(game)); } catch { /* local save is optional */ } };

function Falcon({ className = '' }: { className?: string }) {
  return <svg className={'falcon ' + className} viewBox="0 0 64 48" role="img" aria-label="Pixel-art falcon">
    <path d="M4 23 18 17 26 5 31 17 43 10 39 23 58 19 48 30 34 31 27 43 23 31 10 35 16 26Z" fill="currentColor" />
    <path d="m26 17 8 5-8 3-5-3Z" fill="#f8f0db" />
    <path d="m34 22 8 2-8 3-5-2Z" fill="#11131a" />
    <path d="m47 22 11-3-8 8Z" fill="#d9a52b" />
    <path d="m25 31-4 11 8-7 5 7-1-12Z" fill="#d9a52b" />
  </svg>;
}

export default function App() {
  const [date, setDate] = useState(today);
  const [game, setGame] = useState<Game | null>(() => readGame(today()));
  const [screen, setScreen] = useState<Screen>(() => {
    const saved = readGame(today());
    return saved?.done ? 'results' : saved ? (saved.deadline === null ? 'feedback' : 'play') : 'home';
  });
  const [answer, setAnswer] = useState('');
  const [now, setNow] = useState(Date.now());
  const [copied, setCopied] = useState(false);
  const [muted, setMuted] = useState(true);
  const questions = useMemo(() => game ? game.ids.map(id => bank.find(q => q.id === id)).filter((q): q is Question => !!q) : dailyQuestions(date), [game, date]);
  const question = game && !game.done ? questions[game.index] : undefined;
  const seconds = game?.deadline ? Math.max(0, Math.ceil((game.deadline - now) / 1000)) : 0;
  const total = game?.entries.reduce((sum, entry) => sum + entry.points, 0) ?? 0;
  const altitude = Math.round((total / 700) * 100);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
      const currentDate = today();
      if (currentDate !== date) {
        const saved = readGame(currentDate);
        setDate(currentDate);
        setGame(saved);
        setScreen(saved?.done ? 'results' : saved ? (saved.deadline === null ? 'feedback' : 'play') : 'home');
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [date]);

  const save = (next: Game) => { storeGame(next); setGame(next); };
  const submit = (value = answer, timedOut = false) => {
    if (!game || !question || game.done || game.deadline === null) return;
    const candidate = timedOut ? undefined : question.answers.find(item => [item.answer, ...(item.aliases ?? [])].some(alias => normalize(alias) === normalize(value)));
    const entries = [...game.entries, { answer: value.trim(), points: candidate?.points ?? 0, accepted: !!candidate, tier: candidate?.tier ?? '', timedOut }];
    const index = game.index + 1;
    const next: Game = { ...game, index, entries, done: index === 7, deadline: null };
    save(next);
    setAnswer('');
    setScreen(index === 7 ? 'results' : 'feedback');
  };

  useEffect(() => {
    if (screen === 'play' && game && !game.done && game.deadline !== null && seconds === 0) submit('', true);
  }, [seconds, screen]);

  const start = () => {
    if (game?.done) { setScreen('results'); return; }
    if (game) {
      if (game.deadline === null && game.entries.length > 0) setScreen('feedback');
      else setScreen('play');
      return;
    }
    const selected = dailyQuestions(date);
    const next: Game = { date, ids: selected.map(q => q.id), index: 0, entries: [], deadline: Date.now() + 25000, done: false };
    save(next);
    setScreen('play');
  };
  const continueGame = () => {
    if (!game) return;
    if (game.index >= 7) { setScreen('results'); return; }
    save({ ...game, deadline: Date.now() + 25000 });
    setScreen('play');
  };
  const share = async () => {
    if (!game) return;
    const grid = game.entries.map(entry => !entry.accepted ? '⬛' : entry.points >= 90 ? '🟨' : entry.points >= 70 ? '🟧' : entry.points >= 45 ? '🟫' : '⬜').join('');
    const text = 'POOLESVILLION · ' + game.date + '\n' + total + '/700 FLIGHT POINTS\n' + grid;
    try { await navigator.clipboard.writeText(text); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); }
  };
  const currentEntry = game && game.entries.length ? game.entries[game.entries.length - 1] : undefined;
  const previousQuestion = game && game.index > 0 ? questions[game.index - 1] : undefined;

  return <div className="app-shell">
    <div className="scanlines" />
    <header className="topbar">
      <button className="brand" onClick={() => setScreen(game?.done ? 'results' : 'home')}><span className="brand-crest"><Falcon /></span><span>POOLESVILLION</span></button>
      <div className="top-meta"><span className="live-dot" /> THE DAILY FLIGHT <span className="top-date">{date}</span></div>
      <button className="sound-toggle" onClick={() => setMuted(!muted)} aria-label={muted ? 'Sound off' : 'Sound on'}>{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button>
    </header>

    <main>
      {screen === 'home' && <section className="landing">
        <div className="sky-scene home-scene">
          <div className="sun-disc" />
          <div className="cloud cloud-one" /><div className="cloud cloud-two" /><div className="cloud cloud-three" />
          <div className="distant-ridge" />
          <div className="launch-tower"><span /></div>
          <Falcon className="hero-falcon" />
          <div className="scene-label">POOLesVILLE, MARYLAND <span>39.14° N / 77.42° W</span></div>
        </div>
        <div className="landing-copy">
          <div className="eyebrow">SEVEN PROMPTS · ONE DAILY FLIGHT</div>
          <h1>THE DAILY<br/><span>FLIGHT.</span></h1>
          <p className="tagline">Think different. Fly higher.</p>
          <p className="intro">Seven open-ended prompts. Twenty-five seconds each.<br/>The rarer your answer, the higher your falcon flies.</p>
          <div className="mission-stats"><div><b>07</b><small>PROMPTS</small></div><i/><div><b>25<span>s</span></b><small>SECONDS EACH</small></div><i/><div><b>700</b><small>MAX ALTITUDE</small></div></div>
          <button className="launch-button" onClick={start}><span>▲</span> {game ? game.done ? 'VIEW FLIGHT RESULTS' : 'RESUME FLIGHT' : 'BEGIN FLIGHT'} <span>▲</span></button>
          <div className="howto"><span>▼</span> HOW TO PLAY <p>Type any valid answer. Obvious answers score low. Deep cuts send your falcon soaring.</p></div>
        </div>
        <div className="bottom-coordinate">DAILY CHALLENGE <span>·</span> NEW FLIGHT AT MIDNIGHT ET</div>
      </section>}

      {screen === 'play' && game && question && <section className="game-screen">
        <div className="game-hud"><div><small>FLIGHT SCORE</small><b>{total.toString().padStart(3, '0')}</b></div><div className="question-progress">{Array.from({length: 7}, (_, i) => <i key={i} className={i < game.index ? 'done' : i === game.index ? 'current' : ''}/>)}</div><div className="timer-readout"><small>TIME</small><b className={seconds <= 7 ? 'urgent' : ''}>00:{String(seconds).padStart(2, '0')}</b></div></div>
        <div className="flight-world">
          <div className="world-sun" /><div className="world-cloud cloud-a" /><div className="world-cloud cloud-b" /><div className="world-cloud cloud-c" />
          <div className="altitude-scale"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div>
          <div className="altitude-track"><div className="altitude-fill" style={{height: altitude + '%'}}/><div className="falcon-marker" style={{bottom: 'calc(' + altitude + '% - 13px)'}}><Falcon/></div></div>
          <div className="groundline" />
          <div className="flight-caption"><b>ALTITUDE</b><span>{total} / 700</span></div>
        </div>
        <div className="prompt-panel">
          <div className="prompt-kicker">PROMPT {game.index + 1} OF 7 <span>·</span> {question.category}</div>
          <h2>{question.prompt}</h2>
          <p>Give one answer. Rarer answers earn more flight points.</p>
          <form onSubmit={event => { event.preventDefault(); if (answer.trim()) submit(); }}>
            <input autoFocus value={answer} onChange={event => setAnswer(event.target.value)} placeholder="Type your answer..." aria-label="Your answer" />
            <button type="submit" disabled={!answer.trim()} aria-label="Submit answer"><ArrowRight size={20}/></button>
          </form>
          <div className="answer-note"><span>↳</span> ONE ANSWER PER PROMPT <span className="right-note">CASE DOESN’T MATTER</span></div>
        </div>
        <button className="exit-link" onClick={() => setScreen('home')}><ArrowLeft size={14}/> RETURN TO HANGAR</button>
      </section>}

      {screen === 'feedback' && game && currentEntry && previousQuestion && <section className="feedback-screen">
        <div className="feedback-scene">
          <div className="feedback-cloud cloud-one"/><div className="feedback-cloud cloud-two"/>
          <Falcon className="feedback-falcon" />
          <div className="flight-trail"/>
          <div className="altitude-pop">+{currentEntry.points}<small>FLIGHT POINTS</small></div>
        </div>
        <div className="feedback-copy">
          <div className="eyebrow">PROMPT {game.index} COMPLETE</div>
          <h2>{currentEntry.accepted ? 'GOOD FLIGHT.' : currentEntry.timedOut ? 'TIME’S UP.' : 'NOT IN THE FIELD GUIDE.'}</h2>
          <p className="feedback-prompt">{previousQuestion.prompt}</p>
          <div className="answer-reveal"><small>{currentEntry.accepted ? currentEntry.tier.toUpperCase() + ' ANSWER' : 'EXAMPLE ACCEPTED ANSWER'}</small><b>{currentEntry.accepted ? currentEntry.answer : previousQuestion.examples}</b></div>
          <div className="feedback-score"><span>YOUR FLIGHT SCORE</span><b>{total}<small> / 700</small></b></div>
          <button className="launch-button" onClick={continueGame}>{game.index === 7 ? 'VIEW FLIGHT LOG' : 'NEXT PROMPT'} <span>▲</span></button>
        </div>
      </section>}

      {screen === 'results' && game && <section className="results-screen">
        <div className="eyebrow">DAILY FLIGHT LOG · {game.date}</div>
        <div className="results-heading"><div><small>FINAL FLIGHT SCORE</small><b>{total}</b><span>/ 700</span></div><div className="final-falcon"><Falcon/><small>{altitude}% ALTITUDE</small></div></div>
        <h1>{total >= 500 ? 'SOARING HIGH.' : total >= 250 ? 'NICE FLIGHT.' : 'KEEP CLIMBING.'}</h1>
        <p className="results-subtitle">Your answers charted a flight through today’s prompts.</p>
        <div className="result-flight"><div className="result-sky"><div className="result-cloud"/><Falcon style={undefined} className="result-bird" /></div><div className="result-altitude"><i style={{width: altitude + '%'}}/></div><small>HANGAR <span>ALTITUDE {altitude}%</span> HIGHER GROUND</small></div>
        <div className="flight-log"><div className="log-head">FLIGHT LOG <span>RARER ANSWERS FLY HIGHER</span></div>{questions.map((q, i) => { const entry = game.entries[i]; return <div className="log-row" key={q.id}><span className="log-number">0{i + 1}</span><div className="log-answer"><b>{q.prompt}</b><small>{entry?.accepted ? entry.answer + ' · ' + entry.tier : entry?.timedOut ? 'Time expired · ' + q.examples : 'Not accepted · ' + q.examples}</small></div><strong>{entry?.points ?? 0}</strong></div>; })}</div>
        <button className="share-button" onClick={share}><Copy size={16}/>{copied ? 'COPIED TO CLIPBOARD' : 'COPY FLIGHT GRID'}</button>
        <p className="return-note">ONE DAILY FLIGHT · COME BACK TOMORROW</p>
      </section>}
    </main>
    <footer><span>POOLESVILLE HIGH SCHOOL</span><b>BLACK & GOLD · FLY FALCONS</b><span>EST. DAILY</span></footer>
  </div>;
}
