import React from 'react';
import type { QuestionVisual } from '../types/game';

interface QuestionVisualDiagramProps {
  visual: QuestionVisual;
  revealed: boolean;
  answerValue?: string;
}

export const QuestionVisualDiagram: React.FC<QuestionVisualDiagramProps> = ({
  visual,
  revealed,
  answerValue,
}) => {
  if (visual.type === 'sequence') {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
        {visual.label && (
          <p className="mb-3 text-xs font-medium text-slate-400">
            {visual.label}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {visual.items.map((item, idx) => {
            const isMissing = item === '?';
            const display = isMissing && revealed && answerValue ? answerValue : item;
            return (
              <React.Fragment key={idx}>
                <div
                  className={`flex h-11 min-w-[46px] items-center justify-center rounded-lg border px-2.5 font-mono text-base font-semibold tabular-nums transition-colors ${
                    isMissing
                      ? revealed
                        ? 'border-emerald-500/70 bg-emerald-500/15 text-emerald-300'
                        : 'border-amber-500/60 bg-amber-500/10 text-amber-300'
                      : 'border-slate-700 bg-slate-800/80 text-slate-100'
                  }`}
                >
                  {display}
                </div>
                {idx < visual.items.length - 1 && (
                  <span aria-hidden="true" className="text-slate-500 font-mono text-sm">
                    →
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  if (visual.type === 'matrix') {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
        {visual.label && (
          <p className="mb-3 text-xs font-medium text-slate-400">
            {visual.label}
          </p>
        )}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center font-mono tabular-nums">
            <thead>
              <tr className="text-xs text-slate-400 border-b border-slate-800">
                <th className="py-2 font-medium">Cột 1 (a)</th>
                <th className="py-2 font-medium">Cột 2 (b)</th>
                <th className="py-2 font-medium">Cột 3 (c)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {visual.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => {
                    const isMissing = cell === '?';
                    const display =
                      isMissing && revealed && answerValue ? answerValue : cell;
                    return (
                      <td
                        key={cIdx}
                        className={`py-2.5 text-base font-semibold ${
                          isMissing
                            ? revealed
                              ? 'text-emerald-400'
                              : 'text-amber-400'
                            : 'text-slate-100'
                        }`}
                      >
                        {display}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (visual.type === 'graph') {
    const nodeMap = new Map(visual.nodes.map((n) => [n.id, n]));

    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-400">
            {visual.label ?? 'Sơ đồ đồ thị'}
          </p>
          {revealed && (
            <span className="text-xs font-medium text-emerald-400">
              Cạnh tối ưu đã tô sáng
            </span>
          )}
        </div>
        <svg
          viewBox="0 0 360 205"
          className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-800/80"
          role="img"
          aria-label={visual.label ?? 'Sơ đồ đồ thị thuật toán'}
        >
          {/* Edges */}
          {visual.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const isHighlighted = revealed && edge.highlightOnReveal;
            const midX = (from.x + to.x) / 2;
            const midY = (from.y + to.y) / 2;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={isHighlighted ? '#10B981' : '#475569'}
                  strokeWidth={isHighlighted ? 3.5 : 2}
                  strokeLinecap="round"
                />
                {edge.weight !== undefined && (
                  <g transform={`translate(${midX}, ${midY})`}>
                    <rect
                      x={-12}
                      y={-10}
                      width={24}
                      height={20}
                      rx={5}
                      fill={isHighlighted ? '#064E3B' : '#1E293B'}
                      stroke={isHighlighted ? '#10B981' : '#334155'}
                      strokeWidth={1}
                    />
                    <text
                      x={0}
                      y={4}
                      textAnchor="middle"
                      fill={isHighlighted ? '#6EE7B7' : '#E2E8F0'}
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {edge.weight}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {visual.nodes.map((node) => (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              <circle
                r={17}
                fill="#0F172A"
                stroke="#38BDF8"
                strokeWidth={2}
              />
              <text
                x={0}
                y={4.5}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="13"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                {node.id}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (visual.type === 'grid') {
    const cellW = 72;
    const cellH = 56;
    const padX = 48;
    const padY = 30;
    const width = padX * 2 + visual.cols * cellW;
    const height = padY * 2 + visual.rows * cellH;

    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
        {visual.label && (
          <p className="mb-2 text-xs font-medium text-slate-400">
            {visual.label}
          </p>
        )}
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto rounded-lg bg-[#0B1120] border border-slate-800/80"
          role="img"
          aria-label="Lưới tọa độ đường đi"
        >
          {/* Vertical lines */}
          {Array.from({ length: visual.cols + 1 }).map((_, c) => (
            <line
              key={`v-${c}`}
              x1={padX + c * cellW}
              y1={padY}
              x2={padX + c * cellW}
              y2={padY + visual.rows * cellH}
              stroke="#334155"
              strokeWidth={1.5}
            />
          ))}
          {/* Horizontal lines */}
          {Array.from({ length: visual.rows + 1 }).map((_, r) => (
            <line
              key={`h-${r}`}
              x1={padX}
              y1={padY + r * cellH}
              x2={padX + visual.cols * cellW}
              y2={padY + r * cellH}
              stroke="#334155"
              strokeWidth={1.5}
            />
          ))}

          {/* Sample path highlighted when revealed */}
          {revealed && (
            <polyline
              points={`${padX},${padY + visual.rows * cellH} ${padX + cellW},${
                padY + visual.rows * cellH
              } ${padX + cellW},${padY + cellH} ${padX + visual.cols * cellW},${
                padY + cellH
              } ${padX + visual.cols * cellW},${padY}`}
              fill="none"
              stroke="#10B981"
              strokeWidth={3}
              strokeDasharray="6 4"
            />
          )}

          {/* Start point (bottom-left) */}
          <circle
            cx={padX}
            cy={padY + visual.rows * cellH}
            r={7}
            fill="#38BDF8"
          />
          <text
            x={padX - 6}
            y={padY + visual.rows * cellH + 20}
            textAnchor="middle"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            {visual.startLabel}
          </text>

          {/* End point (top-right) */}
          <circle
            cx={padX + visual.cols * cellW}
            cy={padY}
            r={7}
            fill="#10B981"
          />
          <text
            x={padX + visual.cols * cellW + 6}
            y={padY - 12}
            textAnchor="middle"
            fill="#6EE7B7"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            {visual.endLabel}
          </text>
        </svg>
      </div>
    );
  }

  return null;
};
