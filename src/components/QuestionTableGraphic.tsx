import type { QuestionTable } from '../types';
import { StructuredText } from './StructuredText';

interface QuestionTableGraphicProps {
  table: QuestionTable;
  compact?: boolean;
  badgeLabel?: string;
}

export function QuestionTableGraphic({
  table,
  compact = false,
  badgeLabel = 'DATA SOAL',
}: QuestionTableGraphicProps) {
  return (
    <div className="my-3 border-2 border-[#181a1f] bg-[#f9f6ef] shadow-[4px_4px_0_rgba(24,26,31,0.22)] overflow-hidden">
      <div className="bg-[#1e2128] px-3 py-2 border-b-2 border-[#181a1f] flex items-center justify-between gap-2">
        <span className="font-display font-bold text-xs sm:text-sm text-[#ffd84d] tracking-wide">
          {table.title}
        </span>
        <span className="font-mono text-[11px] text-[#c7cdd8] uppercase shrink-0">
          {badgeLabel}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className={`w-full border-collapse text-left ${compact ? 'text-xs' : 'text-xs sm:text-sm'}`}>
          <thead>
            <tr className="bg-[#2c313b] text-[#f8f6f0]">
              {table.headers.map((header, idx) => (
                <th
                  key={idx}
                  className="px-3 py-2 font-display font-bold border-b-2 border-r border-[#181a1f] last:border-r-0 whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={rIdx % 2 === 0 ? 'bg-[#ffffff]' : 'bg-[#eae4d6]'}
              >
                {row.map((cell, cIdx) => {
                  const isNumeric = /^[Rp0-9.,%+\-/: ]+$/.test(cell.trim());
                  return (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 border-b border-r border-[#b8ae97] last:border-r-0 text-[#181a1f] align-top ${
                        cIdx === 0 ? 'font-semibold' : 'font-normal'
                      } ${isNumeric ? 'font-mono tabular-nums' : ''}`}
                    >
                      {isNumeric ? cell : <StructuredText text={cell} compact={compact} />}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && (
        <div className="px-3 py-1.5 bg-[#eae4d6] border-t border-[#b8ae97] text-[11px] font-medium text-[#3a352c]">
          Catatan: {table.note}
        </div>
      )}
    </div>
  );
}
