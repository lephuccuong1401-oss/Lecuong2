import { getQuestionsForTopic } from '../data/questions';
import type { GameState, Question, TopicId, TurnHistoryEntry } from '../types/game';

export const HINT_COST_XP = 15;
export const QUESTION_TIME_LIMIT = 30;

export function getXpMultiplier(streak: number): number {
  if (streak <= 1) return 1;
  return 1 + Math.min(streak - 1, 4) * 0.25;
}

export function createInitialState(
  selectedTopic: TopicId = 'graph',
  timerEnabled = false
): GameState {
  return {
    phase: 'TITLE_MENU',
    selectedTopic,
    timerEnabled,
    questions: [],
    currentIndex: 0,
    playerHp: 100,
    maxPlayerHp: 100,
    bossHp: 120,
    maxBossHp: 120,
    xp: 0,
    streak: 0,
    maxStreak: 0,
    answered: false,
    selectedAnswerIndex: null,
    submittedNumericValue: '',
    lastTurnCorrect: null,
    lastDamageDealt: 0,
    lastDamageTaken: 0,
    lastXpEarned: 0,
    hintRevealed: false,
    isFinished: false,
    outcome: null,
    history: [],
  };
}

export function startMatch(
  selectedTopic: TopicId,
  timerEnabled: boolean
): GameState {
  const questions = getQuestionsForTopic(selectedTopic);
  const maxBossHp = selectedTopic === 'all' ? 210 : 120;

  return {
    phase: 'PLAYING',
    selectedTopic,
    timerEnabled,
    questions,
    currentIndex: 0,
    playerHp: 100,
    maxPlayerHp: 100,
    bossHp: maxBossHp,
    maxBossHp,
    xp: 0,
    streak: 0,
    maxStreak: 0,
    answered: false,
    selectedAnswerIndex: null,
    submittedNumericValue: '',
    lastTurnCorrect: null,
    lastDamageDealt: 0,
    lastDamageTaken: 0,
    lastXpEarned: 0,
    hintRevealed: false,
    isFinished: false,
    outcome: null,
    history: [],
  };
}

function getCorrectLabel(q: Question): string {
  if (q.inputMode === 'choice' && q.options && q.correctIndex !== undefined) {
    return q.options[q.correctIndex] ?? '';
  }
  return q.unit ? `${q.correctValue} ${q.unit}` : String(q.correctValue ?? '');
}

export function submitTurnAnswer(
  state: GameState,
  payload: { choiceIndex?: number; numericInput?: string; timedOut?: boolean }
): GameState {
  // Edge case guard: prevent double submission during the same turn
  if (state.phase !== 'PLAYING' || state.answered || state.isFinished) {
    return state;
  }

  const question = state.questions[state.currentIndex];
  if (!question) return state;

  let isCorrect = false;
  let userAnswerLabel = 'Hết giờ';

  if (!payload.timedOut) {
    if (question.inputMode === 'choice') {
      const idx = payload.choiceIndex;
      if (idx === undefined || idx < 0 || !question.options?.[idx]) {
        return state;
      }
      userAnswerLabel = question.options[idx];
      isCorrect = idx === question.correctIndex;
    } else {
      const raw = (payload.numericInput ?? '').trim();
      if (raw === '') return state;
      const parsed = Number(raw.replace(',', '.'));
      if (Number.isNaN(parsed)) return state;
      userAnswerLabel = question.unit ? `${parsed} ${question.unit}` : String(parsed);
      isCorrect = parsed === question.correctValue;
    }
  }

  const newStreak = isCorrect ? state.streak + 1 : 0;
  const maxStreak = Math.max(state.maxStreak, newStreak);
  const multiplier = getXpMultiplier(newStreak);
  const xpEarned = isCorrect ? Math.round(question.xp * multiplier) : 0;
  const comboBonusDmg = isCorrect && newStreak >= 3 ? 5 : 0;
  const damageDealt = isCorrect ? question.damageToBoss + comboBonusDmg : 0;
  const damageTaken = isCorrect ? 0 : question.damageToPlayer;

  const nextBossHp = Math.max(0, state.bossHp - damageDealt);
  const nextPlayerHp = Math.max(0, state.playerHp - damageTaken);

  let isFinished = false;
  let outcome: GameState['outcome'] = null;

  if (nextBossHp <= 0) {
    isFinished = true;
    outcome = 'victory';
  } else if (nextPlayerHp <= 0) {
    isFinished = true;
    outcome = 'defeat';
  }

  const entry: TurnHistoryEntry = {
    questionId: question.id,
    topic: question.topic,
    difficulty: question.difficulty,
    prompt: question.prompt,
    userAnswerLabel,
    correctAnswerLabel: getCorrectLabel(question),
    isCorrect,
    xpEarned,
    damageDealt,
    damageTaken,
    usedHint: state.hintRevealed,
    timedOut: Boolean(payload.timedOut),
    steps: question.steps,
  };

  return {
    ...state,
    playerHp: nextPlayerHp,
    bossHp: nextBossHp,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak,
    answered: true,
    selectedAnswerIndex:
      question.inputMode === 'choice' && payload.choiceIndex !== undefined
        ? payload.choiceIndex
        : null,
    submittedNumericValue:
      question.inputMode === 'number' && payload.numericInput !== undefined
        ? payload.numericInput.trim()
        : '',
    lastTurnCorrect: isCorrect,
    lastDamageDealt: damageDealt,
    lastDamageTaken: damageTaken,
    lastXpEarned: xpEarned,
    isFinished,
    outcome,
    history: [...state.history, entry],
  };
}

export function revealHint(state: GameState): GameState {
  if (
    state.phase !== 'PLAYING' ||
    state.answered ||
    state.hintRevealed ||
    state.xp < HINT_COST_XP
  ) {
    return state;
  }
  return {
    ...state,
    xp: state.xp - HINT_COST_XP,
    hintRevealed: true,
  };
}

export function advanceTurn(state: GameState): GameState {
  if (state.phase !== 'PLAYING' || !state.answered) {
    return state;
  }

  // Match ended via Boss HP = 0 or Player HP = 0 -> move to summary
  if (state.isFinished) {
    return {
      ...state,
      phase: 'ROUND_SUMMARY',
    };
  }

  // Reached end of question deck while Boss still has HP > 0 -> defeat
  if (state.currentIndex + 1 >= state.questions.length) {
    return {
      ...state,
      isFinished: true,
      outcome: state.bossHp <= 0 ? 'victory' : 'defeat',
      phase: 'ROUND_SUMMARY',
    };
  }

  return {
    ...state,
    currentIndex: state.currentIndex + 1,
    answered: false,
    selectedAnswerIndex: null,
    submittedNumericValue: '',
    lastTurnCorrect: null,
    lastDamageDealt: 0,
    lastDamageTaken: 0,
    lastXpEarned: 0,
    hintRevealed: false,
  };
}
