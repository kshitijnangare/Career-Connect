import { useState } from 'react';
import { SKILL_TESTS } from '../data/mockData.js';
import toast from 'react-hot-toast';

const BADGE_ICONS = {
  'React': '⚛️', 'Python': '🐍', 'Digital Marketing': '📣', 'Finance': '💹',
  'Node.js': '🟢', 'SQL': '🗄️', 'AWS': '☁️', 'Data Science': '📊',
};

export function SkillTestModal({ skill, onClose, onPass }) {
  const test = SKILL_TESTS[skill];
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!test) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
        <div className="relative z-10 card w-full max-w-md text-center">
          <p className="text-white text-xl mb-2">🚧</p>
          <p className="text-white font-bold">Test coming soon!</p>
          <p className="text-gray-400 text-sm mb-4">The {skill} skill test is under development.</p>
          <button onClick={onClose} className="btn-primary">Close</button>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    const correct = test.questions.filter((q, i) => answers[i] === q.ans).length;
    const pct = Math.round((correct / test.questions.length) * 100);
    setScore(pct);
    setSubmitted(true);
    if (pct >= 60) {
      onPass?.(skill, pct);
      toast.success(`You earned the ${skill} badge! 🏆`);
    } else {
      toast.error('Score below 60%. Try again!');
    }
  };

  const passed = score >= 60;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg card border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">

        {!submitted ? (
          <>
            <div className="flex items-center gap-3 mb-5">
              <div className="text-3xl">{BADGE_ICONS[skill] || '🏅'}</div>
              <div>
                <h2 className="text-xl font-bold text-white">{skill} Skill Test</h2>
                <p className="text-gray-400 text-sm">5 questions · Pass mark: 60% · Earn badge on success</p>
              </div>
              <button onClick={onClose} className="ml-auto text-gray-400 hover:text-white text-xl">✕</button>
            </div>

            <div className="space-y-5">
              {test.questions.map((q, qi) => (
                <div key={qi} className="p-4 bg-white/5 rounded-xl">
                  <p className="text-white font-medium text-sm mb-3"><span className="text-indigo-400 mr-1">Q{qi + 1}.</span> {q.q}</p>
                  <div className="space-y-2">
                    {q.options.map((opt, oi) => (
                      <label key={oi} className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors text-sm ${answers[qi] === oi ? 'bg-indigo-600/30 border border-indigo-500/50' : 'bg-white/5 hover:bg-white/10 border border-transparent'}`}>
                        <input
                          type="radio"
                          name={`q${qi}`}
                          checked={answers[qi] === oi}
                          onChange={() => setAnswers(prev => ({ ...prev, [qi]: oi }))}
                          className="accent-indigo-500"
                          id={`q${qi}-opt${oi}`}
                        />
                        <span className="text-gray-200">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-5">
              <button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length < test.questions.length}
                className="btn-primary flex-1 justify-center disabled:opacity-50"
                id="submit-skill-test"
              >
                Submit Test ({Object.keys(answers).length}/{test.questions.length} answered)
              </button>
              <button onClick={onClose} className="btn-secondary">Cancel</button>
            </div>
          </>
        ) : (
          /* Result */
          <div className="text-center">
            <div className="text-6xl mb-3">{passed ? '🏆' : '😔'}</div>
            <h2 className="text-2xl font-bold text-white mb-1">{passed ? 'Congratulations!' : 'Keep practicing!'}</h2>
            <p className="text-gray-400 text-sm mb-4">
              You scored <strong className={`text-xl ${passed ? 'text-green-400' : 'text-red-400'}`}>{score}%</strong> on the {skill} test.
              {passed ? ' You earned the badge!' : ' Minimum 60% required.'}
            </p>

            {passed && (
              <div className="p-4 bg-gradient-to-r from-indigo-500/20 to-pink-500/20 border border-indigo-500/30 rounded-xl mb-4">
                <div className="text-3xl mb-2">{BADGE_ICONS[skill] || '🏅'}</div>
                <p className="text-white font-bold">{skill} Expert Badge</p>
                <p className="text-gray-400 text-xs">Added to your profile. Visible to employers.</p>
              </div>
            )}

            {/* Answer breakdown */}
            <div className="text-left space-y-2 mb-4">
              {test.questions.map((q, qi) => {
                const userAns = answers[qi];
                const correct = userAns === q.ans;
                return (
                  <div key={qi} className={`p-2 rounded-lg text-xs ${correct ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                    <p className={`font-medium ${correct ? 'text-green-400' : 'text-red-400'}`}>{correct ? '✓' : '✗'} Q{qi + 1}: {q.q.slice(0, 60)}</p>
                    {!correct && <p className="text-gray-400">Correct: {q.options[q.ans]}</p>}
                  </div>
                );
              })}
            </div>

            <button onClick={onClose} className="btn-primary w-full justify-center" id="close-test-result">
              {passed ? 'Back to Dashboard' : 'Try Again Later'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Badge display card ────────────────────────────────────────
export function SkillBadgeCard({ skill, score, earnedOn }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-xl">
      <div className="text-2xl">{BADGE_ICONS[skill] || '🏅'}</div>
      <div className="flex-1">
        <p className="text-white font-semibold text-sm">{skill}</p>
        <p className="text-gray-400 text-xs">Scored {score}% · {earnedOn}</p>
      </div>
      <span className="badge badge-green text-xs">Verified</span>
    </div>
  );
}
