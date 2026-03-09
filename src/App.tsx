import { useState } from 'react';

interface Phase {
  id: number;
  label: string;
  weeks: string;
  dailySteps: number;
  color: string;
  darkColor: string;
  icon: string;
  rationale: string;
  calBurn: string;
  deficit: string;
  tips: string[];
}

const phases: Phase[] = [
  {
    id: 1, label: 'Foundation', weeks: 'Weeks 1–4', dailySteps: 7500,
    color: '#7ec8a0', darkColor: '#4a9e72', icon: '🌱',
    rationale: 'Build the habit steadily. A gentle step up from your ~4–5K daily baseline.',
    calBurn: '~275 cal/day', deficit: '~350 cal/day total',
    tips: [
      'Park farther from every entrance',
      'Always take stairs, skip the elevator',
      'Walk and talk — pace during phone calls',
      '10-min stroll after each meal',
    ],
  },
  {
    id: 2, label: 'Momentum', weeks: 'Weeks 5–8', dailySteps: 9500,
    color: '#f0a06a', darkColor: '#c97a3a', icon: '🔥',
    rationale: 'Your body has adapted. Time to push further and build real momentum.',
    calBurn: '~380 cal/day', deficit: '~450 cal/day total',
    tips: [
      '20-min brisk walk at lunch every day',
      'Evening 15-min neighborhood loop',
      'Use a smartwatch or step counter',
      'Try standing or walking meetings',
    ],
  },
  {
    id: 3, label: 'Accelerate', weeks: 'Weeks 9–12', dailySteps: 11500,
    color: '#a78bda', darkColor: '#7a58b0', icon: '💪',
    rationale: 'Final stretch. Brisk pace and hills significantly boost your calorie burn.',
    calBurn: '~460 cal/day', deficit: '~500+ cal/day total',
    tips: [
      '30-min brisk walk daily, non-negotiable',
      'Seek hills or inclines when possible',
      'Split into two 15-min walks if needed',
      'Weekend long walk: 45–60 minutes',
    ],
  },
];

const WEEK_STEPS: number[] = [
  7500, 7500, 7500, 7500,
  9500, 9500, 9500, 9500,
  11500, 11500, 11500, 11500,
];

const MAX_STEPS = 12000;

export default function App() {
  const [activePhase, setActivePhase] = useState<number>(0);
  const [checkedWeeks, setCheckedWeeks] = useState<Set<number>>(new Set());

  const toggleWeek = (i: number): void => {
    setCheckedWeeks((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };

  const phase = phases[activePhase];
  const done = checkedWeeks.size;
  const pct = Math.round((done / 12) * 100);
  const lbsLost = (done * (10 / 12)).toFixed(1);
  const barPct = Math.round((phase.dailySteps / MAX_STEPS) * 100);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0f0e0c',
      color: '#f0ebe2',
      fontFamily: 'Georgia, serif',
      paddingBottom: 80,
    }}>

      {/* ── HERO ── */}
      <div style={{
        background: 'linear-gradient(160deg, #1a1814 0%, #0f0e0c 60%)',
        padding: '48px 24px 36px',
        textAlign: 'center',
        borderBottom: '1px solid #2a2620',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ fontSize: 46, marginBottom: 10 }}>🚶‍♀️</div>
        <h1 style={{
          margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: '0.03em',
          background: 'linear-gradient(135deg, #f0ebe2 30%, #7ec8a0 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          Your 90-Day Step Plan
        </h1>
        <p style={{ marginTop: 8, color: '#7a6e60', fontStyle: 'italic', fontSize: 14 }}>
          Mid-thirties · 130 lbs · Goal: lose 10 lbs in 12 weeks
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
          {[
            { label: 'Start Steps', val: '7,500' },
            { label: 'Peak Steps',  val: '11,500' },
            { label: 'Duration',    val: '12 Weeks' },
          ].map((s) => (
            <div key={s.label} style={{
              background: '#1e1c18', border: '1px solid #2e2b24',
              borderRadius: 99, padding: '8px 22px', textAlign: 'center',
            }}>
              <div style={{ fontSize: 17, fontWeight: 700, color: '#7ec8a0' }}>{s.val}</div>
              <div style={{ fontSize: 10, color: '#5a5248', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: 2 }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 700, margin: '0 auto', padding: '0 16px' }}>

        {/* ── OVERALL PROGRESS ── */}
        <div style={{
          background: '#16140f', border: '1px solid #2a2620',
          borderRadius: 20, padding: 24, marginTop: 16,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Overall Progress</span>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#7ec8a0' }}>{pct}% complete</span>
          </div>
          <div style={{ background: '#2a2620', borderRadius: 99, height: 10, overflow: 'hidden' }}>
            <div style={{
              width: `${pct}%`, height: '100%', borderRadius: 99,
              background: 'linear-gradient(90deg, #4a9e72, #7ec8a0)',
              transition: 'width 0.5s ease',
            }} />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            {[
              { num: done,       color: '#f0ebe2', lbl: 'Weeks Done'   },
              { num: lbsLost,    color: '#7ec8a0', lbl: 'Est. lbs Lost' },
              { num: 12 - done,  color: '#f0a06a', lbl: 'Weeks Left'   },
            ].map((s) => (
              <div key={s.lbl} style={{
                flex: 1, background: '#0f0e0c', border: '1px solid #2a2620',
                borderRadius: 14, padding: 12, textAlign: 'center',
              }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: s.color }}>{s.num}</div>
                <div style={{ fontSize: 10, color: '#5a5248', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: 2 }}>
                  {s.lbl}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── PHASE TABS ── */}
        <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
          {phases.map((p, i) => (
            <button key={i} onClick={() => setActivePhase(i)} style={{
              flex: 1, padding: '14px 6px', borderRadius: 14, cursor: 'pointer',
              border: `2px solid ${activePhase === i ? p.color : '#2a2620'}`,
              background: activePhase === i ? `${p.color}18` : '#16140f',
              color: activePhase === i ? p.color : '#5a5248',
              fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 13,
              transition: 'all 0.25s', textAlign: 'center',
            }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{p.icon}</div>
              <div>{p.label}</div>
              <div style={{ fontSize: 10, fontWeight: 400, opacity: 0.75, marginTop: 3, fontFamily: 'sans-serif' }}>
                {p.weeks}
              </div>
            </button>
          ))}
        </div>

        {/* ── PHASE DETAIL ── */}
        <div style={{
          background: '#16140f', border: `1px solid ${phase.color}44`,
          borderRadius: 20, padding: 26, marginTop: 12,
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, marginBottom: 18, flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.12em', color: phase.color, fontWeight: 700 }}>
                Phase {phase.id} · {phase.label}
              </div>
              <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1, marginTop: 4 }}>
                {phase.dailySteps.toLocaleString()}
              </div>
              <div style={{ fontSize: 13, color: '#5a5248', marginTop: 2 }}>steps per day</div>
            </div>
            <div style={{ flex: 1, minWidth: 140 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#3a3630', marginBottom: 5 }}>
                <span>0</span><span>6K</span><span>12K</span>
              </div>
              <div style={{ background: '#2a2620', borderRadius: 99, height: 12, overflow: 'hidden' }}>
                <div style={{
                  width: `${barPct}%`,
                  background: `linear-gradient(90deg, ${phase.darkColor}, ${phase.color})`,
                  height: '100%', borderRadius: 99, transition: 'width 0.5s ease',
                }} />
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                {[
                  { lbl: 'Burn',    val: phase.calBurn },
                  { lbl: 'Deficit', val: phase.deficit },
                ].map((m) => (
                  <div key={m.lbl} style={{
                    flex: 1, background: `${phase.color}15`, borderRadius: 10, padding: '8px 12px',
                  }}>
                    <div style={{ fontSize: 10, color: '#5a5248', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {m.lbl}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: phase.color, marginTop: 2 }}>{m.val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p style={{ fontSize: 14, color: '#8a7e70', lineHeight: 1.75, margin: '0 0 18px' }}>
            {phase.rationale}
          </p>

          <div style={{ borderTop: '1px solid #2a2620', paddingTop: 18 }}>
            <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#5a5248', marginBottom: 12, fontWeight: 700 }}>
              💡 Tips for This Phase
            </div>
            {phase.tips.map((tip, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14, color: '#c0b8a8', marginBottom: 8 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: '50%',
                  background: `${phase.color}20`, border: `1px solid ${phase.color}50`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 11, fontWeight: 700, color: phase.color, flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                {tip}
              </div>
            ))}
          </div>
        </div>

        {/* ── WEEKLY CHECK-OFF ── */}
        <div style={{
          background: '#16140f', border: '1px solid #2a2620',
          borderRadius: 20, padding: 24, marginTop: 16,
        }}>
          <h3 style={{ fontSize: 16, margin: '0 0 4px' }}>📅 12-Week Check-Off</h3>
          <p style={{ fontSize: 13, color: '#5a5248', margin: '0 0 18px' }}>
            Click each week to mark it complete — watch your progress grow.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {WEEK_STEPS.map((steps, i) => {
              const isDone = checkedWeeks.has(i);
              const pi = Math.floor(i / 4);
              const col = phases[pi].color;
              return (
                <button key={i} onClick={() => toggleWeek(i)} style={{
                  borderRadius: 14, padding: '12px 6px', cursor: 'pointer',
                  border: `2px solid ${isDone ? col : '#2a2620'}`,
                  background: isDone ? `${col}18` : '#0f0e0c',
                  color: '#f0ebe2', fontFamily: 'Georgia, serif',
                  transition: 'all 0.2s', textAlign: 'center',
                }}>
                  <div style={{ fontSize: 10, color: '#5a5248', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Week {i + 1}
                  </div>
                  <div style={{ fontSize: 22, margin: '4px 0' }}>{isDone ? '✅' : '⬜'}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: isDone ? col : '#3a3630' }}>
                    {(steps / 1000).toFixed(1)}K
                  </div>
                  <div style={{ fontSize: 9, color: '#3a3630', marginTop: 2 }}>
                    {phases[pi].icon} {phases[pi].label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── RAMP CHART ── */}
        <div style={{
          background: '#16140f', border: '1px solid #2a2620',
          borderRadius: 20, padding: 24, marginTop: 16,
        }}>
          <h3 style={{ fontSize: 15, margin: '0 0 16px' }}>📊 Daily Step Ramp-Up</h3>
          {phases.map((p) => (
            <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 70, fontSize: 12, color: '#5a5248', flexShrink: 0 }}>{p.weeks}</div>
              <div style={{ flex: 1, background: '#2a2620', borderRadius: 99, height: 20, overflow: 'hidden' }}>
                <div style={{
                  width: `${(p.dailySteps / MAX_STEPS) * 100}%`,
                  background: `linear-gradient(90deg, ${p.darkColor}, ${p.color})`,
                  height: '100%', borderRadius: 99,
                  display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 8,
                }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#0f0e0c' }}>
                    {p.dailySteps.toLocaleString()}
                  </span>
                </div>
              </div>
              <span style={{ fontSize: 16, flexShrink: 0 }}>{p.icon}</span>
            </div>
          ))}
        </div>

        {/* ── NUTRITION ── */}
        <div style={{
          background: 'linear-gradient(135deg, #1a2018, #141a12)',
          border: '1px solid #2e3a2a', borderRadius: 20,
          padding: 22, marginTop: 16,
        }}>
          <div style={{ fontSize: 20, marginBottom: 8 }}>🥗 Nutrition Is the Multiplier</div>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.75, color: '#8a9e80' }}>
            Steps cover ~60–70% of your calorie deficit. Close the gap with a gentle{' '}
            <strong style={{ color: '#7ec8a0' }}>150–200 cal daily reduction</strong> — swap one
            snack, shrink portions slightly, or cut sugary drinks. No crash dieting. Sustainable
            beats perfect every time. 🌿
          </p>
        </div>

        <p style={{ textAlign: 'center', fontSize: 11, color: '#3a3630', marginTop: 24, lineHeight: 1.6 }}>
          ⚕️ This plan is general wellness guidance only.<br />
          Consult your healthcare provider before starting any new fitness program.
        </p>

      </div>
    </div>
  );
}
