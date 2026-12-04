import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Shield,
  Trophy,
  XCircle,
} from 'lucide-react';
import { TOPICS } from '../data/questions';
import type { GameState } from '../types/game';

interface MatchSummaryViewProps {
  state: GameState;
  onReplay: () => void;
  onSwitchTopic: () => void;
}

export const MatchSummaryView: React.FC<MatchSummaryViewProps> = ({
  state,
  onReplay,
  onSwitchTopic,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [bossImgErr, setBossImgErr] = useState(false);

  const topicMeta = TOPICS[state.selectedTopic];
  const isVictory = state.outcome === 'victory';

  const totalAnswered = state.history.length;
  const correctCount = state.history.filter((h) => h.isCorrect).length;
  const accuracy =
    totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Outcome Banner */}
      <section className="rounded-2xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-slate-700 bg-[#0B1120] flex items-center justify-center">
              {!bossImgErr ? (
                <img
                  src={topicMeta.bossImage}
                  alt={topicMeta.bossName}
                  referrerPolicy="no-referrer"
                  onError={() => setBossImgErr(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Shield className="h-7 w-7 text-slate-400" aria-hidden="true" />
              )}
            </div>

            <div>
              <p
                className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                  isVictory ? 'text-emerald-400' : 'text-rose-400'
                }`}
              >
                {isVictory ? (
                  <>
                    <Trophy className="h-4 w-4" aria-hidden="true" />
                    <span>Chiến thắng Thủ vệ!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Trận đấu kết thúc</span>
                  </>
                )}
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-slate-50 sm:text-3xl">
                {isVictory
                  ? `Bạn đã khuất phục ${topicMeta.bossName}`
                  : state.playerHp <= 0
                  ? 'HP của bạn đã cạn kiệt'
                  : `${topicMeta.bossName} vẫn trụ vững (${state.bossHp} HP)`}
              </h1>
              <p className="mt-1.5 text-sm text-slate-300">
                Chuyên đề: {topicMeta.title}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onSwitchTopic}
              className="min-h-[44px] rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
            >
              Đổi chủ đề
            </button>
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Chơi lại</span>
            </button>
          </div>
        </div>

        {/* 4-column Tabular KPI Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-800 pt-6 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-4">
            <p className="text-xs text-slate-400">Tổng điểm XP</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-amber-400">
              {state.xp}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-4">
            <p className="text-xs text-slate-400">Độ chính xác</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-emerald-400">
              {accuracy}%{' '}
              <span className="text-xs font-normal text-slate-400">
                ({correctCount}/{totalAnswered})
              </span>
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-4">
            <p className="text-xs text-slate-400">Chuỗi cao nhất</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-sky-400">
              {state.maxStreak}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800/80 bg-[#0B1120] p-4">
            <p className="text-xs text-slate-400">HP còn lại</p>
            <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-100">
              {state.playerHp}/{state.maxPlayerHp}
            </p>
          </div>
        </div>
      </section>

      {/* Turn-by-Turn Review */}
      <section className="mt-8">
        <h2 className="font-display text-lg font-bold text-slate-100">
          Chi tiết từng lượt trả lời
        </h2>
        <div className="mt-4 space-y-3">
          {state.history.map((entry, idx) => {
            const isExpanded = expandedId === entry.questionId;
            return (
              <div
                key={entry.questionId}
                className="rounded-xl border border-slate-800 bg-[#11192C] p-4 sm:p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    {entry.isCorrect ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="mt-0.5 h-5 w-5 shrink-0 text-rose-400"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono font-semibold text-slate-200">
                          Lượt {idx + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{TOPICS[entry.topic].shortTitle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{entry.difficulty}</span>
                        {entry.usedHint && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-amber-400">Đã dùng gợi ý</span>
                          </>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-slate-100">
                        {entry.prompt}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                        <span className="text-slate-300">
                          Bạn chọn:{' '}
                          <strong
                            className={
                              entry.isCorrect ? 'text-emerald-400' : 'text-rose-400'
                            }
                          >
                            {entry.userAnswerLabel}
                          </strong>
                        </span>
                        {!entry.isCorrect && (
                          <span className="text-slate-300">
                            Đáp án đúng:{' '}
                            <strong className="text-emerald-400">
                              {entry.correctAnswerLabel}
                            </strong>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        entry.isCorrect ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {entry.isCorrect
                        ? `+${entry.xpEarned} XP · -${entry.damageDealt} Boss HP`
                        : `-${entry.damageTaken} HP`}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId(isExpanded ? null : entry.questionId)
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white"
                    >
                      <span>{isExpanded ? 'Ẩn lời giải' : 'Xem lời giải'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <ol className="mt-4 space-y-2 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {entry.steps.map((step, sIdx) => (
                      <li key={sIdx}>{step}</li>
                    ))}
                  </ol>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
