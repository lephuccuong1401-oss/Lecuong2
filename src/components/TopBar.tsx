import React from 'react';
import type { GamePhase } from '../types/game';

export type ActiveNavSection = 'topics' | 'arena' | 'rules' | 'history';

interface TopBarProps {
  activeSection: ActiveNavSection;
  phase: GamePhase;
  onNavigate: (section: ActiveNavSection) => void;
  onPrimaryAction: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeSection,
  phase,
  onNavigate,
  onPrimaryAction,
}) => {
  const navItems: { id: ActiveNavSection; label: string }[] = [
    { id: 'topics', label: 'Chủ đề' },
    { id: 'arena', label: 'Sàn đấu' },
    { id: 'rules', label: 'Quy tắc' },
    { id: 'history', label: 'Lịch sử' },
  ];

  const primaryLabel = phase === 'PLAYING' ? 'Chơi lại' : 'Bắt đầu trận';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#0B1120]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('topics')}
          className="font-display text-left text-lg font-bold tracking-tight text-slate-100 transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
        >
          Đấu Trường Thuật Toán
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 ${
                  isActive
                    ? 'text-emerald-400'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-emerald-400 rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="rounded-lg bg-emerald-500 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 whitespace-nowrap shrink-0"
          >
            {primaryLabel}
          </button>
        </div>
      </div>

      {/* Mobile compact nav row (only below md) */}
      <nav
        aria-label="Điều hướng di động"
        className="flex md:hidden items-center justify-around border-t border-slate-800/70 px-2 py-1.5 text-xs font-medium"
      >
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`px-2.5 py-1.5 rounded-md whitespace-nowrap shrink-0 ${
                isActive ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
