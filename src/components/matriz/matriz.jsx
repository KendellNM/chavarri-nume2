import React, { useState, useEffect, useMemo, useCallback, memo, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

// Permitir entradas numéricas parciales durante la edición
const partialRegex = /^-?(\d+)?([.,]\d*)?([eE]-?\d*)?$/;

const MatrixCell = memo(function MatrixCell({
  row,
  col,
  value,
  readOnly,
  isAugmented,
  onEdit,
  onCommit,
}) {
  const displayValue = value ?? '';

  const handleChange = useCallback(
    (e) => onEdit(row, col, e),
    [row, col, onEdit]
  );

  const handleBlur = useCallback(
    (e) => onCommit(row, col, e),
    [row, col, onCommit]
  );

  const handleFocus = useCallback(
    () => onEdit(row, col, { target: { value: String(value) } }),
    [row, col, value, onEdit]
  );

  return (
    <div className={`p-0.5 border border-gray-200 ${isAugmented ? 'border-l-2 border-blue-200' : ''} bg-white`} style={{ width: '100%' }}>
      <input
        type="text"
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        onFocus={handleFocus}
        className={`w-full p-2 text-center bg-transparent focus:outline-none focus:ring-0 ${readOnly ? 'bg-gray-50 text-gray-500' : 'text-gray-800'}`}
        readOnly={readOnly}
        step="any"
        placeholder="0"
      />
    </div>
  );
}, (prev, next) => (
  prev.value === next.value &&
  prev.readOnly === next.readOnly &&
  prev.isAugmented === next.isAugmented &&
  prev.row === next.row &&
  prev.col === next.col
));

const Matriz = ({ rows = 2, cols = 3, onChange, initialData = null, readOnly = false, showLabels = true, className = '' }) => {
  const [matriz, setMatriz] = useState(() => initialData ? initialData : Array(rows).fill().map(() => Array(cols).fill(0)));
  const [draft, setDraft] = useState(() => Array(rows).fill(null).map((_, i) => (
    Array(cols).fill(null).map((_, j) => (initialData?.[i]?.[j] ? String(initialData[i][j]) : ''))
  )));

  useEffect(() => {
    const source = initialData && Array.isArray(initialData) ? initialData : matriz;
    const newMatriz = [];
    const newDraft = [];
    for (let i = 0; i < rows; i++) {
      const newRow = [];
      const newDraftRow = [];
      for (let j = 0; j < cols; j++) {
        const v = source?.[i]?.[j] ?? 0;
        newRow.push(v);
        newDraftRow.push(v === 0 ? '' : String(v));
      }
      newMatriz.push(newRow);
      newDraft.push(newDraftRow);
    }
    setMatriz(newMatriz);
    setDraft(newDraft);
  }, [rows, cols, initialData]);

  const handleChange = useCallback((row, col, e) => {
    const value = e.target.value;
    if (value === '' || partialRegex.test(value)) {
      setDraft(prev => {
        const next = prev.map(r => [...r]);
        next[row][col] = value;
        return next;
      });
      return;
    }
  }, []);

  const handleCommit = useCallback((row, col, e) => {
    const raw = e.target.value;
    const numValue = raw === '' ? 0 : parseFloat(String(raw).replace(',', '.'));
    setMatriz(prev => {
      const next = prev.map(r => [...r]);
      next[row][col] = isNaN(numValue) ? 0 : numValue;
      return next;
    });
    setDraft(prev => {
      const next = prev.map(r => [...r]);
      next[row][col] = raw === '' ? '' : (isNaN(numValue) ? '' : String(numValue));
      return next;
    });
    if (onChange) {
      const snapshot = matriz.map(r => [...r]);
      snapshot[row][col] = isNaN(numValue) ? 0 : numValue;
      onChange(snapshot);
    }
  }, [onChange, matriz]);

  const colWidth = cols > 8 ? 64 : 96;
  const labelWidth = showLabels ? 40 : 0;
  const totalWidth = labelWidth + (cols * colWidth);
  const rowHeight = 44;

  const scrollRef = useRef(null);
  const rowVirtualizer = useVirtualizer({ count: rows, getScrollElement: () => scrollRef.current, estimateSize: () => rowHeight, overscan: 6 });
  const virtualItems = rowVirtualizer.getVirtualItems();

  const normalizedDraft = useMemo(() => {
    const out = [];
    for (let i = 0; i < rows; i++) {
      const srcRow = Array.isArray(draft?.[i]) ? draft[i] : [];
      const newRow = [];
      for (let j = 0; j < cols; j++) newRow.push(srcRow[j] ?? '');
      out.push(newRow);
    }
    return out;
  }, [draft, rows, cols]);

  return (
    <div className={`overflow-auto ${className}`} ref={scrollRef} style={{ maxHeight: 400 }}>
      {showLabels && (
        <div className="bg-gray-50 flex" style={{ width: totalWidth }}>
          <div style={{ width: labelWidth }} className="p-2 border border-gray-200 text-xs font-semibold text-gray-700 text-center rounded-t">E</div>
          {Array.from({ length: Math.max(0, cols - 1) }).map((_, idx) => (
            <div key={`h-${idx}`} style={{ width: colWidth }} className="p-2 border border-gray-200 text-xs font-semibold text-gray-700 text-center">X{idx + 1}</div>
          ))}
          <div style={{ width: colWidth }} className="p-2 border border-gray-200 text-xs font-semibold text-gray-700 text-center border-l-2 border-blue-200 rounded-t">b</div>
        </div>
      )}
      <div style={{ width: totalWidth, height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
        {virtualItems.map((vi) => {
          const index = vi.index;
          const row = normalizedDraft[index];
          return (
            <div key={vi.key} data-index={index} ref={rowVirtualizer.measureElement} className={`flex items-stretch ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`} style={{ position: 'absolute', top: 0, left: 0, width: totalWidth, transform: `translateY(${vi.start}px)`, height: vi.size }}>
              {showLabels && (
                <div style={{ width: labelWidth }} className="p-2 border border-gray-200 text-xs font-medium text-gray-700 flex items-center justify-center">E{index + 1}</div>
              )}
              {row.map((cell, j) => {
                const isAugmented = j === row.length - 1;
                return (
                  <div key={`cell-${index}-${j}`} style={{ width: colWidth }}>
                    <MatrixCell row={index} col={j} value={cell} readOnly={readOnly} isAugmented={isAugmented} onEdit={handleChange} onCommit={handleCommit} />
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Matriz;