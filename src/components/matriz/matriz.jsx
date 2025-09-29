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

  const handleFocus = useCallback(() => onEdit(row, col, { target: { value: String(value) } }), [row, col, value, onEdit]);

  return (
    <div className={`p-1 border border-gray-300 ${isAugmented ? 'border-l-4' : ''}`} style={{ width: '100%' }}>
      <input
        type="text"
        value={displayValue}
        onChange={handleChange}
        onBlur={handleBlur}
        className={`w-full p-2 border rounded-md text-center focus:outline-none ${
          readOnly
            ? 'bg-gray-100 text-gray-500'
            : 'bg-white hover:border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
        } transition`}
        readOnly={readOnly}
        step="any"
        placeholder="0"
      />
    </div>
  );
}, (prev, next) => (
  prev.value === next.value &&
  prev.edited === next.edited &&
  prev.readOnly === next.readOnly &&
  prev.isAugmented === next.isAugmented &&
  prev.row === next.row &&
  prev.col === next.col
));

const Matriz = ({
  rows = 2,
  cols = 3,
  onChange,
  initialData = null,
  readOnly = false,
  showLabels = true,
  className = ''
}) => {
  const [matriz, setMatriz] = useState(() => {
    if (initialData) return initialData;
    return Array(rows).fill().map(() => Array(cols).fill(0));
  });
  // Draft string grid para edición sin perder lo escrito
  const [draft, setDraft] = useState(() => {
    return Array(rows).fill(null).map((_, i) => (
      Array(cols).fill(null).map((_, j) => (initialData?.[i]?.[j] ? String(initialData[i][j]) : ''))
    ));
  });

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
      // Enviar snapshot numérico actualizado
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

  const rowVirtualizer = useVirtualizer({
    count: rows,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => rowHeight,
    overscan: 6,
  });

  const virtualItems = rowVirtualizer.getVirtualItems();

  // Asegurar forma consistente para renderizar aunque matriz esté en transición
  const normalizedDraft = useMemo(() => {
    const out = [];
    for (let i = 0; i < rows; i++) {
      const srcRow = Array.isArray(draft?.[i]) ? draft[i] : [];
      const newRow = [];
      for (let j = 0; j < cols; j++) {
        newRow.push(srcRow[j] ?? '');
      }
      out.push(newRow);
    }
    return out;
  }, [draft, rows, cols]);

  return (
    <div className={`overflow-auto ${className}`} ref={scrollRef} style={{ maxHeight: 400 }}>
      {/* Encabezado */}
      {showLabels && (
        <div className="bg-gray-50 flex" style={{ width: totalWidth }}>
          <div style={{ width: labelWidth }} className="p-2 border border-gray-300 text-xs font-semibold text-gray-600">E</div>
          {Array.from({ length: Math.max(0, cols - 1) }).map((_, idx) => (
            <div key={`h-${idx}`} style={{ width: colWidth }} className="p-2 border border-gray-300 text-xs font-semibold text-gray-600">
              X{idx + 1}
            </div>
          ))}
          <div style={{ width: colWidth }} className="p-2 border border-gray-300 text-xs font-semibold text-gray-600 border-l-4">b</div>
        </div>
      )}

      {/* Lista virtualizada de filas */}
      <div style={{ width: totalWidth, height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
        {virtualItems.map((vi) => {
          const index = vi.index;
          const row = normalizedDraft[index];
          return (
            <div
              key={vi.key}
              data-index={index}
              ref={rowVirtualizer.measureElement}
              className={`flex items-stretch ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: totalWidth,
                transform: `translateY(${vi.start}px)`,
                height: vi.size,
              }}
            >
              {showLabels && (
                <div style={{ width: labelWidth }} className="p-2 border border-gray-300 text-xs font-medium text-gray-700 flex items-center justify-center">
                  E{index + 1}
                </div>
              )}
              {row.map((cell, j) => {
                const isAugmented = j === row.length - 1;
                return (
                  <div key={`cell-${index}-${j}`} style={{ width: colWidth }}>
                    <MatrixCell
                      row={index}
                      col={j}
                      value={cell}
                      readOnly={readOnly}
                      isAugmented={isAugmented}
                      onEdit={handleChange}
                      onCommit={handleCommit}
                    />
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