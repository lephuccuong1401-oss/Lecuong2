/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BattleArenaView } from './components/BattleArenaView';
import { HistoryView, type SavedMatchRecord } from './components/HistoryView';
import { MatchSummaryView } from './components/MatchSummaryView';
import { RulesView } from './components/RulesView';
import { TopBar, type ActiveNavSection } from './components/TopBar';
import { TopicSelectorView } from './components/TopicSelectorView';
import type { GameState, TopicId } from './types/game';
import {
  advanceTurn,
  createInitialState,
  revealHint,
  startMatch,
  submitTurnAnswer,
} from './utils/battleEngine';
import { soundEngine } from './utils/sound';

const HISTORY_STORAGE_KEY = 'algo_battle_history_v1';

function loadSavedHistory(): SavedMatchRecord[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>(() =>
    createInitialState('graph', false)
  );
  const [activeNav, setActiveNav] = useState<ActiveNavSection>('topics');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [savedHistory, setSavedHistory] = useState<SavedMatchRecord[]>(() =>
    loadSavedHistory()
  );
  const [recordedMatchFlag, setRecordedMatchFlag] = useState(false);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.enabled = next;
      return next;
    });
  }, []);

  const handleSelectTopic = useCallback((topic: TopicId) => {
    setGameState((prev) => ({
      ...prev,
      selectedTopic: topic,
    }));
  }, []);

  const handleToggleTimer = useCallback((enabled: boolean) => {
    setGameState((prev) => ({
      ...prev,
      timerEnabled: enabled,
    }));
  }, []);

  const handleStartMatch = useCallback(() => {
    setRecordedMatchFlag(false);
    setGameState((prev) => startMatch(prev.selectedTopic, prev.timerEnabled));
    setActiveNav('arena');
  }, []);

  const handleSubmitChoice = useCallback((index: number) => {
    setGameState((prev) => {
      const next = submitTurnAnswer(prev, { choiceIndex: index });
      if (next !== prev) {
        if (next.lastTurnCorrect) {
          soundEngine.playCorrect(next.streak);
        } else {
          soundEngine.playWrong();
        }
      }
      return next;
    });
  }, []);

  const handleSubmitNumber = useCallback((value: string) => {
    setGameState((prev) => {
      const next = submitTurnAnswer(prev, { numericInput: value });
      if (next !== prev) {
        if (next.lastTurnCorrect) {
          soundEngine.playCorrect(next.streak);
        } else {
          soundEngine.playWrong();
        }
      }
      return next;
    });
  }, []);

  const handleTimeout = useCallback(() => {
    setGameState((prev) => {
      const next = submitTurnAnswer(prev, { timedOut: true });
      if (next !== prev) {
        soundEngine.playWrong();
      }
      return next;
    });
  }, []);

  const handleUseHint = useCallback(() => {
    setGameState((prev) => revealHint(prev));
  }, []);

  const handleNextTurn = useCallback(() => {
    setGameState((prev) => {
      const next = advanceTurn(prev);
      if (next.phase === 'ROUND_SUMMARY' && prev.phase !== 'ROUND_SUMMARY') {
        if (next.outcome === 'victory') {
          soundEngine.playVictory();
        } else {
          soundEngine.playDefeat();
        }
      }
      return next;
    });
  }, []);

  const handleSwitchTopic = useCallback(() => {
    setGameState((prev) =>
      createInitialState(prev.selectedTopic, prev.timerEnabled)
    );
    setActiveNav('topics');
  }, []);

  const handleNavigate = useCallback(
    (section: ActiveNavSection) => {
      if (section === 'arena') {
        if (gameState.phase === 'TITLE_MENU') {
          handleStartMatch();
          return;
        }
      }
      if (section === 'topics' && gameState.phase === 'ROUND_SUMMARY') {
        setGameState((prev) =>
          createInitialState(prev.selectedTopic, prev.timerEnabled)
        );
      }
      setActiveNav(section);
    },
    [gameState.phase, handleStartMatch]
  );

  const handleClearHistory = useCallback(() => {
    setSavedHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist completed match once when entering ROUND_SUMMARY
  useEffect(() => {
    if (
      gameState.phase === 'ROUND_SUMMARY' &&
      gameState.outcome &&
      !recordedMatchFlag
    ) {
      const now = new Date();
      const timeLabel = now.toLocaleString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
        day: '2-digit',
        month: '2-digit',
      });
      const newRecord: SavedMatchRecord = {
        id: `${Date.now()}`,
        playedAt: timeLabel,
        topic: gameState.selectedTopic,
        outcome: gameState.outcome,
        xp: gameState.xp,
        correctCount: gameState.history.filter((h) => h.isCorrect).length,
        totalAnswered: gameState.history.length,
        maxStreak: gameState.maxStreak,
        playerHpRemaining: gameState.playerHp,
      };
      setSavedHistory((prev) => {
        const updated = [newRecord, ...prev].slice(0, 20);
        try {
          window.localStorage.setItem(
            HISTORY_STORAGE_KEY,
            JSON.stringify(updated)
          );
        } catch {
          // ignore storage quota errors
        }
        return updated;
      });
      setRecordedMatchFlag(true);
    }
  }, [gameState, recordedMatchFlag]);

  const renderContent = () => {
    if (activeNav === 'rules') {
      return <RulesView onBackToTopics={() => setActiveNav('topics')} />;
    }

    if (activeNav === 'history') {
      return (
        <HistoryView
          records={savedHistory}
          onClearHistory={handleClearHistory}
          onBackToTopics={() => setActiveNav('topics')}
        />
      );
    }

    if (activeNav === 'topics' && gameState.phase === 'TITLE_MENU') {
      return (
        <TopicSelectorView
          selectedTopic={gameState.selectedTopic}
          timerEnabled={gameState.timerEnabled}
          soundEnabled={soundEnabled}
          onSelectTopic={handleSelectTopic}
          onToggleTimer={handleToggleTimer}
          onToggleSound={handleToggleSound}
          onStartMatch={handleStartMatch}
        />
      );
    }

    if (activeNav === 'topics' && gameState.phase !== 'TITLE_MENU') {
      return (
        <TopicSelectorView
          selectedTopic={gameState.selectedTopic}
          timerEnabled={gameState.timerEnabled}
          soundEnabled={soundEnabled}
          onSelectTopic={handleSelectTopic}
          onToggleTimer={handleToggleTimer}
          onToggleSound={handleToggleSound}
          onStartMatch={handleStartMatch}
        />
      );
    }

    if (gameState.phase === 'ROUND_SUMMARY') {
      return (
        <MatchSummaryView
          state={gameState}
          onReplay={handleStartMatch}
          onSwitchTopic={handleSwitchTopic}
        />
      );
    }

    return (
      <BattleArenaView
        state={gameState}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onSubmitChoice={handleSubmitChoice}
        onSubmitNumber={handleSubmitNumber}
        onTimeout={handleTimeout}
        onUseHint={handleUseHint}
        onNextTurn={handleNextTurn}
        onChangeTopic={handleSwitchTopic}
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex flex-col">
      <TopBar
        activeSection={activeNav}
        phase={gameState.phase}
        onNavigate={handleNavigate}
        onPrimaryAction={handleStartMatch}
      />
      <div className="flex-1">{renderContent()}</div>
    </div>
  );
}
