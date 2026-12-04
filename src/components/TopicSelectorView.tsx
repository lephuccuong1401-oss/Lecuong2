import React, { useState } from 'react';
import { Clock, Play, Shield, Swords, Volume2, VolumeX } from 'lucide-react';
import { QUESTIONS, TOPICS } from '../data/questions';
import type { TopicId } from '../types/game';

interface TopicSelectorViewProps {
  selectedTopic: TopicId;
  timerEnabled: boolean;
  soundEnabled: boolean;
  onSelectTopic: (topic: TopicId) => void;
  onToggleTimer: (enabled: boolean) => void;
  onToggleSound: () => void;
  onStartMatch: () => void;
}

const TOPIC_ORDER: TopicId[] = ['logic', 'graph', 'probability', 'all'];

export const TopicSelectorView: React.FC<TopicSelectorViewProps> = ({
  selectedTopic,
  timerEnabled,
  soundEnabled,
  onSelectTopic,
  onToggleTimer,
  onToggleSound,
  onStartMatch,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const currentTopic = TOPICS[selectedTopic];

  const questionCount =
    selectedTopic === 'all'
      ? 9
      : QUESTIONS.filter((q) => q.topic === selectedTopic).length;
  const bossHp = selectedTopic === 'all' ? 210 : 120;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
      {/* Hero Split: Arena Briefing + Featured Boss Preview */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#11192C] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium tracking-wide text-emerald-400">
              Đấu trường giải đố theo lượt · XP &amp; Combo
            </p>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
              Đấu Trường Thuật Toán &amp; Tư Duy
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
              Chọn một chuyên đề bên dưới để đối đầu với Thủ vệ kiến thức. Trả lời
              đúng để gây sát thương lên Boss, duy trì chuỗi thắng liên tiếp nhằm
              nhân hệ số XP và xem giải thích lời giải chi tiết sau từng lượt.
            </p>

            {/* Match Rules Summary (clean unboxed rows) */}
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-800/90 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-slate-400">Đòn đánh chuẩn</p>
                <p className="mt-1 font-mono text-sm font-semibold text-emerald-400 tabular-nums">
                  25–35 sát thương
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Hệ số chuỗi (Combo)</p>
                <p className="mt-1 font-mono text-sm font-semibold text-amber-400 tabular-nums">
                  x1.0 → x2.0 XP
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Phản công khi sai</p>
                <p className="mt-1 font-mono text-sm font-semibold text-rose-400 tabular-nums">
                  -20 đến -30 HP
                </p>
              </div>
            </div>
          </div>

          {/* Match Options & Primary CTA */}
          <div className="mt-8 flex flex-col gap-4 border-t border-slate-800/90 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onToggleTimer(!timerEnabled)}
                aria-pressed={timerEnabled}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  timerEnabled
                    ? 'border-amber-500/60 bg-amber-500/15 text-amber-200'
                    : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-600'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {timerEnabled ? 'Tính giờ: 30s/câu' : 'Không giới hạn giờ'}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleSound}
                aria-pressed={soundEnabled}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                {soundEnabled ? (
                  <Volume2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                ) : (
                  <VolumeX className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
                <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onStartMatch}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Bắt đầu trận đấu</span>
            </button>
          </div>
        </div>

        {/* Right Column: Selected Boss Preview */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#11192C] p-6">
          <div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Thủ vệ đã chọn</span>
              <span className="font-mono tabular-nums text-slate-300">
                {questionCount} câu hỏi · Boss {bossHp} HP
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-slate-800 bg-[#0B1120] aspect-square max-h-[260px] w-full flex items-center justify-center">
              {!imgErrors[currentTopic.id] ? (
                <img
                  src={currentTopic.bossImage}
                  alt={currentTopic.bossName}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({ ...prev, [currentTopic.id]: true }))
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 p-6 text-slate-400">
                  <Shield className="h-12 w-12 text-slate-500" aria-hidden="true" />
                  <span className="text-sm font-medium">{currentTopic.bossName}</span>
                </div>
              )}
            </div>

            <div className="mt-4">
              <h2 className="font-display text-xl font-bold text-slate-50">
                {currentTopic.bossName}
              </h2>
              <p className="mt-0.5 text-sm text-slate-400">
                {currentTopic.bossTitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {currentTopic.subtitle}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-slate-800/90 pt-4 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Swords className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              <span>HP Người chơi: 100</span>
            </span>
            <span className="font-mono tabular-nums text-slate-300">
              Dễ → Trung bình → Khó
            </span>
          </div>
        </div>
      </section>

      {/* Topic Selection Grid */}
      <section className="mt-10" aria-labelledby="topic-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="topic-heading"
            className="font-display text-xl font-bold text-slate-100"
          >
            Chọn chuyên đề thi đấu
          </h2>
          <p className="text-xs text-slate-400">
            Mỗi chuyên đề gồm 6 câu hỏi phân tầng từ Dễ đến Khó (hoặc 9 câu cho Tổng hợp)
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOPIC_ORDER.map((id) => {
            const meta = TOPICS[id];
            const isSelected = selectedTopic === id;
            const count =
              id === 'all' ? 9 : QUESTIONS.filter((q) => q.topic === id).length;
            const hp = id === 'all' ? 210 : 120;

            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTopic(id)}
                className={`group flex flex-col justify-between rounded-xl border p-5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-800 bg-[#11192C] hover:border-slate-700 hover:bg-[#152038]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono tabular-nums">
                      {count} câu · {hp} HP
                    </span>
                    {isSelected && (
                      <span className="font-semibold text-emerald-400">
                        Đang chọn
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-bold text-slate-50 group-hover:text-white">
                    {meta.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {meta.subtitle}
                  </p>
                </div>

                <div className="mt-4 border-t border-slate-800/80 pt-3 text-xs font-medium text-slate-400">
                  Boss: <span className="text-slate-200">{meta.bossName}</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
};
