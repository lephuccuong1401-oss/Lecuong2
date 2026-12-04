export type TopicId = 'logic' | 'graph' | 'probability' | 'all';

export type CoreTopicId = Exclude<TopicId, 'all'>;

export type Difficulty = 'Dễ' | 'Trung bình' | 'Khó';

export type InputMode = 'choice' | 'number';

export interface GraphNode {
  id: string;
  x: number;
  y: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  highlightOnReveal?: boolean;
}

export type QuestionVisual =
  | {
      type: 'sequence';
      items: (number | string)[];
      label?: string;
    }
  | {
      type: 'matrix';
      rows: (number | string)[][];
      label?: string;
    }
  | {
      type: 'graph';
      nodes: GraphNode[];
      edges: GraphEdge[];
      directed?: boolean;
      label?: string;
    }
  | {
      type: 'grid';
      cols: number;
      rows: number;
      startLabel: string;
      endLabel: string;
      label?: string;
    };

export interface Question {
  id: string;
  topic: CoreTopicId;
  difficulty: Difficulty;
  inputMode: InputMode;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  correctValue?: number;
  unit?: string;
  hint: string;
  steps: string[];
  xp: number;
  damageToBoss: number;
  damageToPlayer: number;
  visual?: QuestionVisual;
}

export interface TopicMeta {
  id: TopicId;
  title: string;
  shortTitle: string;
  subtitle: string;
  bossName: string;
  bossTitle: string;
  bossImage: string;
  accentHex: string;
}

export interface TurnHistoryEntry {
  questionId: string;
  topic: CoreTopicId;
  difficulty: Difficulty;
  prompt: string;
  userAnswerLabel: string;
  correctAnswerLabel: string;
  isCorrect: boolean;
  xpEarned: number;
  damageDealt: number;
  damageTaken: number;
  usedHint: boolean;
  timedOut: boolean;
  steps: string[];
}

export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY';

export type MatchOutcome = 'victory' | 'defeat' | null;

export interface GameState {
  phase: GamePhase;
  selectedTopic: TopicId;
  timerEnabled: boolean;
  questions: Question[];
  currentIndex: number;
  playerHp: number;
  maxPlayerHp: number;
  bossHp: number;
  maxBossHp: number;
  xp: number;
  streak: number;
  maxStreak: number;
  answered: boolean;
  selectedAnswerIndex: number | null;
  submittedNumericValue: string;
  lastTurnCorrect: boolean | null;
  lastDamageDealt: number;
  lastDamageTaken: number;
  lastXpEarned: number;
  hintRevealed: boolean;
  isFinished: boolean;
  outcome: MatchOutcome;
  history: TurnHistoryEntry[];
}
