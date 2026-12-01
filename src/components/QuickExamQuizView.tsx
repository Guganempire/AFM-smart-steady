import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { EXAM_DAY_QUIZ } from '../data/practiceProblems';

export const QuickExamQuizView: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    for (const q of EXAM_DAY_QUIZ) {
      const sel = answers[q.id];
      if (sel !== undefined) {
        answered += 1;
        if (sel === q.correctIndex) correct += 1;
      }
    }
    const percent = Math.round((correct / EXAM_DAY_QUIZ.length) * 100);
    return { answered, correct, percent };
  }, [answers]);

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1.5">
            15-Question Exam Day Warm-Up · Units I &amp; II
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Rapid Sem 1 Readiness Test
          </h1>
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
            Covers Concepts &amp; Conventions, Debtors vs Creditors, Golden Rules, Trade Discount, Subsidiary Books, Trial Balance Suspense A/c, and Final Accounts Adjustment traps.
          </p>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Progress
          </div>
          <div className="font-mono tabular-nums text-2xl font-bold text-slate-900">
            {stats.answered} / {EXAM_DAY_QUIZ.length}
          </div>
        </div>
      </section>

      {/* Score Banner after submission */}
      {submitted && (
        <section
          className={`rounded-xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            stats.percent >= 80
              ? 'bg-emerald-50/70 border-emerald-200'
              : stats.percent >= 50
              ? 'bg-amber-50/70 border-amber-200'
              : 'bg-rose-50/70 border-rose-200'
          }`}
        >
          <div className="flex items-start gap-3.5">
            <Award
              className={`w-7 h-7 shrink-0 mt-0.5 ${
                stats.percent >= 80
                  ? 'text-emerald-700'
                  : stats.percent >= 50
                  ? 'text-amber-700'
                  : 'text-rose-700'
              }`}
            />
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Final Score: {stats.correct} / {EXAM_DAY_QUIZ.length} ({stats.percent}%)
              </h2>
              <p className="text-sm text-slate-700 mt-1">
                {stats.percent >= 80
                  ? 'Exam-ready! Your fundamentals across Units I & II are sharp — go ace today’s exam!'
                  : 'Quickly review the red explanations below before entering the exam hall.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center gap-1.5 self-start sm:self-center cursor-pointer shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Test
          </button>
        </section>
      )}

      {/* Questions List */}
      <div className="space-y-4">
        {EXAM_DAY_QUIZ.map((q, idx) => {
          const selected = answers[q.id];
          const isCorrect = submitted && selected === q.correctIndex;
          const isWrong = submitted && selected !== q.correctIndex;

          return (
            <article
              key={q.id}
              className={`bg-white border rounded-xl p-5 sm:p-6 ${
                isWrong
                  ? 'border-rose-300'
                  : isCorrect
                  ? 'border-emerald-300'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Question {idx + 1} · {q.topic}
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900 mt-1">
                    {q.question}
                  </h3>
                </div>
                {submitted && (
                  <div className="shrink-0">
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="w-4 h-4" />
                        Correct
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700">
                        <XCircle className="w-4 h-4" />
                        Wrong
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((option, optIdx) => {
                  const isPicked = selected === optIdx;
                  const isCorrectOpt = submitted && optIdx === q.correctIndex;
                  const isWrongPicked = submitted && isPicked && optIdx !== q.correctIndex;

                  let styleClass =
                    'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
                  if (isCorrectOpt) {
                    styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                  } else if (isWrongPicked) {
                    styleClass = 'bg-rose-50 border-rose-500 text-rose-950 font-semibold';
                  } else if (isPicked) {
                    styleClass = 'bg-blue-50 border-blue-600 text-blue-950 font-semibold';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                        if (submitted) setSubmitted(false);
                      }}
                      className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${styleClass}`}
                    >
                      <span className="font-mono text-xs font-bold mt-0.5 text-slate-500 shrink-0">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-700">
                  <strong className="text-slate-900">Explanation:</strong> {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Bottom Submit Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm text-slate-600">
          Answered <strong className="font-mono text-slate-900">{stats.answered}</strong> of{' '}
          {EXAM_DAY_QUIZ.length} questions
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Clear All
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmitted(true);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold cursor-pointer"
          >
            Finalize &amp; Grade Test
          </button>
        </div>
      </div>
    </div>
  );
};
