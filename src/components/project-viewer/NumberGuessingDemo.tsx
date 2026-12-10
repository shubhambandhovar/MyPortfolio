import { useState, type FormEvent } from 'react';

type GamePhase = 'setup' | 'playing' | 'round-over';

export default function NumberGuessingDemo() {
  const [playerName, setPlayerName] = useState('Player');
  const [lowerInput, setLowerInput] = useState('1');
  const [upperInput, setUpperInput] = useState('20');
  const [guessInput, setGuessInput] = useState('');

  const [phase, setPhase] = useState<GamePhase>('setup');
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [target, setTarget] = useState<number>(10);
  const [attemptsLeft, setAttemptsLeft] = useState(3);
  const [guesses, setGuesses] = useState<{ val: number; hint: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [logs, setLogs] = useState<string[]>([
    'Welcome to the number guessing game! (TypeScript Browser Adaptation)',
  ]);

  const appendLog = (line: string) => setLogs((prev) => [...prev.slice(-18), line]);

  const startRound = (e?: FormEvent) => {
    e?.preventDefault();
    setError(null);
    const name = playerName.trim() || 'Player';
    const lo = Number.parseInt(lowerInput, 10);
    const hi = Number.parseInt(upperInput, 10);

    if (Number.isNaN(lo) || Number.isNaN(hi)) {
      setError('Lower and upper bounds must be valid integers.');
      return;
    }
    if (lo >= hi) {
      setError('Lower bound must be strictly less than Upper bound.');
      return;
    }
    if (hi - lo > 100000) {
      setError('Keep bound span under 100,000 for clean playability.');
      return;
    }

    const secret = Math.floor(Math.random() * (hi - lo + 1)) + lo;
    setTarget(secret);
    setAttemptsLeft(3);
    setGuesses([]);
    setGuessInput('');
    setPhase('playing');
    appendLog(`Welcome, ${name}! Round ${round}: pick a number between ${lo} and ${hi} (3 attempts).`);
  };

  const submitGuess = (e: FormEvent) => {
    e.preventDefault();
    if (phase !== 'playing') return;
    setError(null);

    const g = Number.parseInt(guessInput, 10);
    const lo = Number.parseInt(lowerInput, 10);
    const hi = Number.parseInt(upperInput, 10);

    if (Number.isNaN(g)) {
      setError('Please enter a valid integer guess.');
      return;
    }
    if (g < lo || g > hi) {
      setError(`Enter a number within your chosen bounds (${lo} to ${hi}).`);
      return;
    }

    const remaining = attemptsLeft - 1;
    let hint = '';
    if (g < target) {
      hint = remaining > 0 ? 'Too low — try higher!' : `Too low (target was ${target})`;
    } else if (g > target) {
      hint = remaining > 0 ? 'Too high — try lower!' : `Too high (target was ${target})`;
    } else {
      hint = 'Exact match! (+5 points)';
    }

    const nextGuesses = [...guesses, { val: g, hint }];
    setGuesses(nextGuesses);
    setGuessInput('');

    if (g === target) {
      const nextScore = score + 5;
      setScore(nextScore);
      setAttemptsLeft(remaining);
      setPhase('round-over');
      appendLog(`Guess #${nextGuesses.length}: ${g} -> Congrats ${playerName.trim() || 'Player'}! Score: ${nextScore}`);
      return;
    }

    if (remaining <= 0) {
      setAttemptsLeft(0);
      setPhase('round-over');
      appendLog(`Guess #${nextGuesses.length}: ${g} -> Better luck next time! Target was ${target}. Score: ${score}`);
      return;
    }

    setAttemptsLeft(remaining);
    appendLog(`Guess #${nextGuesses.length}: ${g} -> ${hint} (${remaining} left)`);
  };

  const resetAll = () => {
    setScore(0);
    setRound(1);
    setGuesses([]);
    setGuessInput('');
    setError(null);
    setPhase('setup');
    setLogs(['Game state reset. Ready for a fresh session!']);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-5 rounded-2xl border border-white/10 bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <span className="rounded-full bg-crimson/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-crimson-2">
              Browser Adaptation (TypeScript)
            </span>
            <h3 className="mt-1.5 font-display text-2xl tracking-wide text-bone">
              Random Number Guessing Game
            </h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-ink px-4 py-2 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-mist">Score</p>
              <p className="font-mono text-xl font-bold text-bone">{score}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-ink px-4 py-2 text-center">
              <p className="text-[10px] font-bold uppercase tracking-wider text-mist">Attempts</p>
              <p className="font-mono text-xl font-bold text-crimson-2">{attemptsLeft}/3</p>
            </div>
          </div>
        </div>

        {error && (
          <div role="alert" className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-200">
            {error}
          </div>
        )}

        {phase === 'setup' && (
          <form onSubmit={startRound} className="space-y-4">
            <div>
              <label htmlFor="ng-name" className="block text-xs font-semibold text-bone">
                Player Name (`myName`)
              </label>
              <input
                id="ng-name"
                type="text"
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                maxLength={32}
                className="focus-ring mt-1.5 w-full rounded-lg border border-white/15 bg-ink px-3.5 py-2 text-sm text-bone"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="ng-lower" className="block text-xs font-semibold text-bone">
                  Lower Bound
                </label>
                <input
                  id="ng-lower"
                  type="number"
                  value={lowerInput}
                  onChange={(e) => setLowerInput(e.target.value)}
                  className="focus-ring mt-1.5 w-full rounded-lg border border-white/15 bg-ink px-3.5 py-2 text-sm text-bone"
                />
              </div>
              <div>
                <label htmlFor="ng-upper" className="block text-xs font-semibold text-bone">
                  Upper Bound
                </label>
                <input
                  id="ng-upper"
                  type="number"
                  value={upperInput}
                  onChange={(e) => setUpperInput(e.target.value)}
                  className="focus-ring mt-1.5 w-full rounded-lg border border-white/15 bg-ink px-3.5 py-2 text-sm text-bone"
                />
              </div>
            </div>
            <button
              type="submit"
              className="focus-ring w-full rounded-lg bg-crimson px-5 py-2.5 text-sm font-bold text-white transition hover:bg-crimson/90"
            >
              ▶ Start Round {round}
            </button>
          </form>
        )}

        {phase === 'playing' && (
          <form onSubmit={submitGuess} className="space-y-4">
            <p className="text-xs text-mist">
              Guessing between <strong className="text-bone">{lowerInput}</strong> and{' '}
              <strong className="text-bone">{upperInput}</strong> as{' '}
              <strong className="text-bone">{playerName || 'Player'}</strong>.
            </p>
            <div className="flex gap-2.5">
              <input
                type="number"
                value={guessInput}
                onChange={(e) => setGuessInput(e.target.value)}
                placeholder="Enter your guess..."
                autoFocus
                className="focus-ring flex-1 rounded-lg border border-white/15 bg-ink px-3.5 py-2.5 text-sm text-bone"
              />
              <button
                type="submit"
                className="focus-ring rounded-lg bg-bone px-5 py-2.5 text-sm font-bold text-ink transition hover:bg-white"
              >
                Submit Guess
              </button>
            </div>
          </form>
        )}

        {phase === 'round-over' && (
          <div className="space-y-4 rounded-xl border border-white/10 bg-ink p-4">
            <p className="text-sm font-bold text-bone">
              {guesses.some((g) => g.val === target)
                ? `🎉 Congrats ${playerName || 'Player'}! You matched ${target} (+5 points).`
                : `Better luck next time! The target number was ${target}.`}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setRound((r) => r + 1);
                  setPhase('setup');
                }}
                className="focus-ring rounded-lg bg-crimson px-4 py-2 text-xs font-bold text-white hover:bg-crimson/90"
              >
                Play Again (Keep Score)
              </button>
              <button
                type="button"
                onClick={resetAll}
                className="focus-ring rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-bone hover:bg-white/15"
              >
                Reset Score &amp; Bounds
              </button>
            </div>
          </div>
        )}

        {guesses.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-mist">Round Guesses</p>
            {guesses.map((g, i) => (
              <div key={i} className="flex items-center justify-between rounded-lg border border-white/10 bg-ink px-3.5 py-2 text-xs">
                <span className="font-mono font-bold text-bone">Attempt {i + 1}: {g.val}</span>
                <span className={g.val === target ? 'font-semibold text-emerald-300' : 'text-amber-200'}>
                  {g.hint}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Console Log Panel */}
      <div className="flex flex-col rounded-2xl border border-white/10 bg-[#05060a] p-5 font-mono text-xs">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-bold text-emerald-300">CLI Simulation Log</span>
          <button
            type="button"
            onClick={resetAll}
            className="rounded border border-white/15 px-2 py-0.5 text-[10px] text-mist hover:text-bone"
          >
            Reset Session
          </button>
        </div>
        <div className="flex-1 space-y-1.5 overflow-y-auto text-bone/85">
          {logs.map((l, i) => (
            <p key={i} className="leading-relaxed">
              <span className="mr-2 text-crimson-2">&gt;</span>
              {l}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
