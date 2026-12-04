import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  HelpCircle,
  ShieldAlert,
  Swords,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { PLAYER_EMBLEM_IMAGE, TOPICS } from '../data/questions';
import type { GameState } from '../types/game';
import {
  HINT_COST_XP,
  QUESTION_TIME_LIMIT,
  getXpMultiplier,
} from '../utils/battleEngine';
import { QuestionVisualDiagram } from './QuestionVisualDiagram';

interface BattleArenaViewProps {
  state: GameState;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSubmitChoice: (index: number) => void;
  onSubmitNumber: (value: string) => void;
  onTimeout: () => void;
  onUseHint: () => void;
  onNextTurn: () => void;
  onChangeTopic: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const BattleArenaView: React.FC<BattleArenaViewProps> = ({
  state,
  soundEnabled,
  onToggleSound,
  onSubmitChoice,
  onSubmitNumber,
  onTimeout,
  onUseHint,
  onNextTurn,
  onChangeTopic,
}) => {
  const [numericDraft, setNumericDraft] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_TIME_LIMIT);
  const [playerImgErr, setPlayerImgErr] = useState(false);
  const [bossImgErr, setBossImgErr] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const question = state.questions[state.currentIndex];
  const topicMeta = TOPICS[state.selectedTopic];
  const questionTopicMeta = question ? TOPICS[question.topic] : topicMeta;

  // Reset local numeric input & countdown timer on each new turn
  useEffect(() => {
    setNumericDraft('');
    setInputError(null);
    setSecondsLeft(QUESTION_TIME_LIMIT);
    if (question?.inputMode === 'number') {
      const id = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(id);
    }
  }, [state.currentIndex, state.questions, question?.inputMode]);

  // Countdown timer effect when enabled
  useEffect(() => {
    if (!state.timerEnabled || state.answered || state.isFinished) {
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          onTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [state.timerEnabled, state.answered, state.isFinished, state.currentIndex, onTimeout]);

  // Keyboard shortcuts: 1-4 for options, Enter to advance after answering
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!question) return;

      const target = e.target as HTMLElement | null;
      const isTypingInInput = target?.tagName === 'INPUT';

      if (!state.answered && question.inputMode === 'choice' && !isTypingInInput) {
        const keyNum = Number(e.key);
        if (keyNum >= 1 && keyNum <= (question.options?.length ?? 0)) {
          e.preventDefault();
          onSubmitChoice(keyNum - 1);
        }
      } else if (state.answered && e.key === 'Enter' && !isTypingInInput) {
        e.preventDefault();
        onNextTurn();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [question, state.answered, onSubmitChoice, onNextTurn]);

  if (!question) return null;

  const playerHpPct = Math.max(
    0,
    Math.round((state.playerHp / state.maxPlayerHp) * 100)
  );
  const bossHpPct = Math.max(
    0,
    Math.round((state.bossHp / state.maxBossHp) * 100)
  );

  const currentMultiplier = getXpMultiplier(state.streak);
  const nextWinMultiplier = getXpMultiplier(state.streak + 1);
  const canAffordHint = state.xp >= HINT_COST_XP;

  const handleNumericFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (state.answered || state.isFinished) return;

    const trimmed = numericDraft.trim();
    if (!trimmed) {
      setInputError('Vui lòng nhập một giá trị số trước khi xác nhận.');
      return;
    }
    const parsed = Number(trimmed.replace(',', '.'));
    if (Number.isNaN(parsed)) {
      setInputError('Giá trị không hợp lệ. Hãy nhập chữ số (ví dụ: 23).');
      return;
    }

    setInputError(null);
    onSubmitNumber(trimmed);
  };

  const correctDisplayValue =
    question.inputMode === 'number'
      ? String(question.correctValue ?? '')
      : undefined;

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      {/* Combatants HUD */}
      <section
        aria-label="Thanh trạng thái trận đấu"
        className="rounded-2xl border border-slate-800 bg-[#11192C] p-4 sm:p-5"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:items-center">
          {/* Player Side */}
          <div
            className={`md:col-span-5 flex items-center gap-3.5 ${
              state.answered && state.lastTurnCorrect === false
                ? 'animate-hit-shake'
                : state.answered && state.lastTurnCorrect === true
                ? 'animate-attack-lunge'
                : ''
            }`}
          >
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-700 bg-[#0B1120] flex items-center justify-center">
              {!playerImgErr ? (
                <img
                  src={PLAYER_EMBLEM_IMAGE}
                  alt="Biểu tượng Chiến thuật gia"
                  referrerPolicy="no-referrer"
                  onError={() => setPlayerImgErr(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <Swords className="h-6 w-6 text-emerald-400" aria-hidden="true" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-sm font-bold text-slate-100 truncate">
                  Chiến thuật gia (Bạn)
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums text-emerald-400 whitespace-nowrap">
                  HP: {state.playerHp}/{state.maxPlayerHp}
                </span>
              </div>
              <div
                className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800"
                role="progressbar"
                aria-valuenow={state.playerHp}
                aria-valuemin={0}
                aria-valuemax={state.maxPlayerHp}
                aria-label="Máu của người chơi"
              >
                <div
                  className={`h-full transition-all duration-300 ${
                    playerHpPct > 45
                      ? 'bg-emerald-500'
                      : playerHpPct > 20
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${playerHpPct}%` }}
                />
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300 font-mono tabular-nums">
                <span>
                  XP: <strong className="text-amber-400">{state.xp}</strong>
                </span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <Flame
                    className={`h-3.5 w-3.5 ${
                      state.streak >= 2 ? 'text-amber-400' : 'text-slate-500'
                    }`}
                    aria-hidden="true"
                  />
                  <span>
                    Chuỗi: <strong>{state.streak}</strong> (x{currentMultiplier})
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Center Turn / Timer Divider */}
          <div className="md:col-span-2 flex md:flex-col items-center justify-between md:justify-center gap-2 border-y border-slate-800/80 py-2.5 md:border-y-0 md:border-x md:py-0 md:px-3">
            <div className="text-center">
              <p className="text-[11px] font-medium text-slate-400">Lượt đấu</p>
              <p className="font-mono text-base font-bold tabular-nums text-slate-100">
                {state.currentIndex + 1}/{state.questions.length}
              </p>
            </div>

            {state.timerEnabled && (
              <div
                className={`inline-flex items-center gap-1 font-mono text-xs font-semibold tabular-nums ${
                  secondsLeft <= 5
                    ? 'text-rose-400'
                    : secondsLeft <= 10
                    ? 'text-amber-400'
                    : 'text-slate-300'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{secondsLeft}s</span>
              </div>
            )}

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-600 hover:text-white"
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* Boss Side */}
          <div
            className={`md:col-span-5 flex items-center gap-3.5 ${
              state.answered && state.lastTurnCorrect === true
                ? 'animate-hit-shake'
                : state.answered && state.lastTurnCorrect === false
                ? 'animate-attack-lunge'
                : ''
            }`}
          >
            <div className="min-w-0 flex-1 text-left md:text-right">
              <div className="flex items-baseline justify-between md:flex-row-reverse gap-2">
                <span className="font-display text-sm font-bold text-slate-100 truncate">
                  {topicMeta.bossName}
                </span>
                <span className="font-mono text-xs font-semibold tabular-nums text-rose-400 whitespace-nowrap">
                  HP: {state.bossHp}/{state.maxBossHp}
                </span>
              </div>
              <div
                className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-800"
                role="progressbar"
                aria-valuenow={state.bossHp}
                aria-valuemin={0}
                aria-valuemax={state.maxBossHp}
                aria-label="Máu của Boss"
              >
                <div
                  className="h-full bg-rose-500 transition-all duration-300"
                  style={{ width: `${bossHpPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs text-slate-400 truncate">
                {topicMeta.title}
              </p>
            </div>
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-700 bg-[#0B1120] flex items-center justify-center">
              {!bossImgErr ? (
                <img
                  src={topicMeta.bossImage}
                  alt={topicMeta.bossName}
                  referrerPolicy="no-referrer"
                  onError={() => setBossImgErr(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <ShieldAlert className="h-6 w-6 text-rose-400" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Battle Stage */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Question, Input, Feedback, Explanation */}
        <section
          aria-label="Câu hỏi hiện tại"
          className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#11192C] p-6 sm:p-7"
        >
          {/* Clean Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-slate-200">
                {questionTopicMeta.shortTitle}
              </span>
              <span aria-hidden="true">·</span>
              <span>Mức độ: {question.difficulty}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-amber-400">
                +{Math.round(question.xp * nextWinMultiplier)} XP nếu đúng
              </span>
            </div>

            <button
              type="button"
              onClick={onChangeTopic}
              className="text-xs font-medium text-slate-400 underline-offset-4 hover:text-slate-200 hover:underline"
            >
              Đổi chủ đề
            </button>
          </div>

          <h2 className="mt-4 font-display text-lg font-semibold leading-relaxed text-slate-50 sm:text-xl">
            {question.prompt}
          </h2>

          {/* Mobile inline visual preview so phone users see diagram before options */}
          {question.visual && (
            <div className="mt-5 lg:hidden">
              <QuestionVisualDiagram
                visual={question.visual}
                revealed={state.answered}
                answerValue={correctDisplayValue}
              />
            </div>
          )}

          {/* Answer Input Area */}
          {question.inputMode === 'choice' && question.options ? (
            <div className="mt-6 grid grid-cols-1 gap-3">
              {question.options.map((option, idx) => {
                const isSelected = state.selectedAnswerIndex === idx;
                const isCorrectOption = idx === question.correctIndex;

                let btnStyle =
                  'border-slate-700/80 bg-[#0B1120] text-slate-100 hover:border-slate-500 hover:bg-slate-900';

                if (state.answered) {
                  if (isCorrectOption) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-500/15 text-emerald-100';
                  } else if (isSelected && !isCorrectOption) {
                    btnStyle =
                      'border-rose-500 bg-rose-500/15 text-rose-100';
                  } else {
                    btnStyle =
                      'border-slate-800 bg-[#0B1120]/60 text-slate-400 opacity-75';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={state.answered}
                    onClick={() => onSubmitChoice(idx)}
                    className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left text-sm sm:text-base transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 disabled:cursor-default ${btnStyle}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold ${
                          state.answered && isCorrectOption
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                            : state.answered && isSelected && !isCorrectOption
                            ? 'border-rose-400 bg-rose-500/20 text-rose-300'
                            : 'border-slate-700 bg-slate-800/80 text-slate-300'
                        }`}
                      >
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="font-medium leading-snug">{option}</span>
                    </div>

                    {state.answered && isCorrectOption && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 whitespace-nowrap shrink-0">
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>Đáp án đúng</span>
                      </span>
                    )}
                    {state.answered && isSelected && !isCorrectOption && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-400 whitespace-nowrap shrink-0">
                        <XCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Bạn đã chọn</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <form onSubmit={handleNumericFormSubmit} className="mt-6">
              <label
                htmlFor="numeric-answer-input"
                className="block text-xs font-medium text-slate-300"
              >
                Nhập kết quả bằng số {question.unit ? `(${question.unit})` : ''}
              </label>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                <input
                  ref={inputRef}
                  id="numeric-answer-input"
                  type="text"
                  inputMode="decimal"
                  disabled={state.answered}
                  value={state.answered ? state.submittedNumericValue || 'Hết giờ' : numericDraft}
                  onChange={(e) => {
                    setNumericDraft(e.target.value);
                    if (inputError) setInputError(null);
                  }}
                  placeholder="Ví dụ: 10"
                  className="min-h-[46px] flex-1 rounded-xl border border-slate-700 bg-[#0B1120] px-4 py-2.5 font-mono text-base text-slate-100 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none disabled:opacity-80 tabular-nums"
                />
                {!state.answered && (
                  <button
                    type="submit"
                    className="min-h-[46px] rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
                  >
                    Xác nhận đáp án
                  </button>
                )}
              </div>
              {inputError && (
                <p role="alert" className="mt-2 text-xs font-medium text-rose-400">
                  {inputError}
                </p>
              )}
            </form>
          )}

          {/* Optional Hint Button & Hint Content */}
          {!state.answered && (
            <div className="mt-5 border-t border-slate-800/80 pt-4">
              {!state.hintRevealed ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={!canAffordHint}
                    onClick={onUseHint}
                    className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-amber-500/60 hover:text-amber-200 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
                  >
                    <HelpCircle className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                    <span>Mở gợi ý (-{HINT_COST_XP} XP)</span>
                  </button>
                  <span className="text-xs text-slate-400">
                    {canAffordHint
                      ? 'Sẵn sàng mở gợi ý'
                      : `Cần tối thiểu ${HINT_COST_XP} XP để mở gợi ý`}
                  </span>
                </div>
              ) : (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-sm text-amber-100">
                  <span className="font-semibold text-amber-300">Gợi ý: </span>
                  {question.hint}
                </div>
              )}
            </div>
          )}

          {/* Post-Turn Result & Step-by-step Explanation */}
          {state.answered && (
            <div className="mt-6 space-y-5 border-t border-slate-800 pt-6">
              <div
                className={`rounded-xl border p-4 ${
                  state.lastTurnCorrect
                    ? 'border-emerald-500/50 bg-emerald-500/10'
                    : 'border-rose-500/50 bg-rose-500/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  {state.lastTurnCorrect ? (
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
                  <div className="flex-1">
                    <p
                      className={`font-display text-base font-bold ${
                        state.lastTurnCorrect ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {state.lastTurnCorrect
                        ? 'Chính xác! Đòn tấn công trúng đích'
                        : state.history[state.history.length - 1]?.timedOut
                        ? 'Hết thời gian suy nghĩ!'
                        : 'Chưa chính xác! Boss đã phản công'}
                    </p>
                    <p className="mt-1 text-sm text-slate-200 font-mono tabular-nums">
                      {state.lastTurnCorrect ? (
                        <>
                          Boss -{state.lastDamageDealt} HP · +{state.lastXpEarned} XP
                          (Chuỗi {state.streak} · x{currentMultiplier})
                        </>
                      ) : (
                        <>
                          Bạn -{state.lastDamageTaken} HP · Đáp án đúng:{' '}
                          <strong className="text-emerald-300">
                            {state.history[state.history.length - 1]?.correctAnswerLabel}
                          </strong>{' '}
                          · Chuỗi thắng đặt lại về 0
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Step-by-Step Solution */}
              <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4 sm:p-5">
                <h3 className="font-display text-sm font-bold text-slate-100">
                  Giải thích từng bước
                </h3>
                <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {question.steps.map((step, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="button"
                  onClick={onNextTurn}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
                >
                  <span>
                    {state.isFinished ||
                    state.currentIndex + 1 >= state.questions.length
                      ? 'Xem tổng kết trận đấu'
                      : 'Lượt tiếp theo'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right: Visual Diagram & Tactical Telemetry */}
        <aside className="lg:col-span-5 space-y-6">
          {question.visual && (
            <div className="hidden lg:block">
              <QuestionVisualDiagram
                visual={question.visual}
                revealed={state.answered}
                answerValue={correctDisplayValue}
              />
            </div>
          )}

          {/* Combo Multiplier Reference */}
          <div className="rounded-2xl border border-slate-800 bg-[#11192C] p-5">
            <h3 className="font-display text-sm font-bold text-slate-100">
              Hệ số thưởng chuỗi thắng (Combo)
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Trả lời đúng liên tiếp để tăng hệ số XP. Từ chuỗi 3 trở lên gây thêm +5 sát thương chí mạng.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs font-mono tabular-nums">
              {[
                { label: 'Chuỗi 1', mult: 'x1.00 XP', active: state.streak === 1 },
                { label: 'Chuỗi 2', mult: 'x1.25 XP', active: state.streak === 2 },
                {
                  label: 'Chuỗi 3–4',
                  mult: 'x1.50–1.75 · +5 DMG',
                  active: state.streak === 3 || state.streak === 4,
                },
                {
                  label: 'Chuỗi 5+',
                  mult: 'x2.00 XP · +5 DMG',
                  active: state.streak >= 5,
                },
              ].map((tier) => (
                <div
                  key={tier.label}
                  className={`rounded-lg border px-3 py-2 ${
                    tier.active
                      ? 'border-amber-500/60 bg-amber-500/10 text-amber-200'
                      : 'border-slate-800 bg-[#0B1120] text-slate-400'
                  }`}
                >
                  <div className="font-semibold text-slate-200">{tier.label}</div>
                  <div className="mt-0.5 text-[11px]">{tier.mult}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Battle Log */}
          <div className="rounded-2xl border border-slate-800 bg-[#11192C] p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-slate-100">
                Diễn biến trận đấu
              </h3>
              <span className="font-mono text-xs tabular-nums text-slate-400">
                {state.history.length} lượt đã đấu
              </span>
            </div>
            {state.history.length === 0 ? (
              <p className="mt-3 text-xs text-slate-400">
                Chưa có lượt nào hoàn thành. Hãy chọn đáp án hoặc nhập kết quả để tung đòn đầu tiên.
              </p>
            ) : (
              <ul className="mt-3 space-y-2 max-h-56 overflow-y-auto pr-1">
                {[...state.history].reverse().map((item, idx) => (
                  <li
                    key={item.questionId + idx}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-800/90 bg-[#0B1120] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="font-medium text-slate-200 truncate block">
                        Câu {state.history.length - idx}:{' '}
                        {item.isCorrect ? 'Đúng' : 'Sai'} ({item.difficulty})
                      </span>
                      <span className="text-[11px] text-slate-400 truncate block">
                        Đáp án: {item.userAnswerLabel}
                      </span>
                    </div>
                    <span
                      className={`font-mono font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                        item.isCorrect ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {item.isCorrect
                        ? `-${item.damageDealt} Boss`
                        : `-${item.damageTaken} Bạn`}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
};
