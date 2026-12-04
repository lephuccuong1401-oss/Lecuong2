import React from 'react';
import { ArrowLeft, Trash2, Trophy, XCircle } from 'lucide-react';
import { TOPICS } from '../data/questions';
import type { MatchOutcome, TopicId } from '../types/game';

export interface SavedMatchRecord {
  id: string;
  playedAt: string;
  topic: TopicId;
  outcome: Exclude<MatchOutcome, null>;
  xp: number;
  correctCount: number;
  totalAnswered: number;
  maxStreak: number;
  playerHpRemaining: number;
}

interface HistoryViewProps {
  records: SavedMatchRecord[];
  onClearHistory: () => void;
  onBackToTopics: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  records,
  onClearHistory,
  onBackToTopics,
}) => {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
      <div className="rounded-2xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-slate-50">
              Lịch sử trận đấu (Lưu cục bộ)
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Các ván đấu gần đây được lưu trực tiếp trên trình duyệt của bạn
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            {records.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-medium text-rose-300 hover:border-rose-500/50 whitespace-nowrap shrink-0"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Xóa lịch sử</span>
              </button>
            )}
            <button
              type="button"
              onClick={onBackToTopics}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chọn chủ đề</span>
            </button>
          </div>
        </div>

        {records.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-slate-300">
              Chưa có trận đấu nào được ghi lại.
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Hoàn thành một ván đấu với Boss để xem thống kê tại đây.
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs font-medium text-slate-400">
                  <th className="py-2.5 pr-4">Kết quả</th>
                  <th className="py-2.5 pr-4">Chủ đề</th>
                  <th className="py-2.5 pr-4 font-mono">Đúng</th>
                  <th className="py-2.5 pr-4 font-mono">Combo max</th>
                  <th className="py-2.5 pr-4 font-mono">XP</th>
                  <th className="py-2.5 text-right">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {records.map((rec) => {
                  const isWin = rec.outcome === 'victory';
                  const topicTitle = TOPICS[rec.topic]?.shortTitle ?? rec.topic;
                  return (
                    <tr key={rec.id} className="text-slate-200">
                      <td className="py-3 pr-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-medium ${
                            isWin ? 'text-emerald-400' : 'text-rose-400'
                          }`}
                        >
                          {isWin ? (
                            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>{isWin ? 'Thắng' : 'Thua'}</span>
                        </span>
                      </td>
                      <td className="py-3 pr-4 font-medium">{topicTitle}</td>
                      <td className="py-3 pr-4 font-mono tabular-nums">
                        {rec.correctCount}/{rec.totalAnswered}
                      </td>
                      <td className="py-3 pr-4 font-mono tabular-nums text-sky-400">
                        {rec.maxStreak}
                      </td>
                      <td className="py-3 pr-4 font-mono tabular-nums text-amber-400">
                        +{rec.xp}
                      </td>
                      <td className="py-3 text-right text-xs text-slate-400 whitespace-nowrap">
                        {rec.playedAt}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
};
