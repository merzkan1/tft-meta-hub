import React, { useState, useCallback } from 'react';
import { X, GripVertical, Info } from 'lucide-react';

const BOARD_ROWS = 4;
const BOARD_COLS = 7;

export interface HexPos {
    unit: string;
    row: number;
    col: number;
    cost?: number;
}

interface DraggableUnit {
    apiName: string;
    cost?: number;
}

interface DraggableHexBoardProps {
    availableUnits: DraggableUnit[];
    positions: HexPos[];
    onChange: (positions: HexPos[]) => void;
}

const getChampUrl = (apiName: string) =>
    `https://assets.tftacademy.com/champions/champion_icons/${apiName}.webp`;

const formatName = (apiName: string) =>
    apiName.replace(/^TFT\d+_/, '').replace(/_/g, ' ');

const getRarityColor = (cost?: number) => {
    switch (cost) {
        case 1: return '#808080';
        case 2: return '#11b288';
        case 3: return '#207ac7';
        case 4: return '#c440da';
        case 5: return '#ffb93b';
        default: return 'rgba(255,255,255,0.2)';
    }
};

const DraggableHexBoard: React.FC<DraggableHexBoardProps> = ({
    availableUnits,
    positions,
    onChange,
}) => {
    const [dragOverCell, setDragOverCell] = useState<string | null>(null);

    // Which units are already placed on the board
    const placedApiNames = new Set(positions.map(p => p.unit));

    // Units still in the tray (not placed yet)
    const trayUnits = availableUnits.filter(u => !placedApiNames.has(u.apiName));

    // Find unit at a board position
    const getUnitAt = (row: number, col: number) =>
        positions.find(p => p.row === row && p.col === col);

    const handleTrayDragStart = useCallback((e: React.DragEvent, unit: DraggableUnit) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'tray', ...unit }));
        e.dataTransfer.effectAllowed = 'move';
    }, []);

    const handleCellDragStart = useCallback((e: React.DragEvent, row: number, col: number) => {
        const unit = getUnitAt(row, col);
        if (!unit) return;
        const dragUnit = { apiName: unit.unit, cost: unit.cost };
        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'board', row, col, ...dragUnit }));
        e.dataTransfer.effectAllowed = 'move';
    }, [positions]);

    const handleDragOver = useCallback((e: React.DragEvent, row: number, col: number) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        setDragOverCell(`${row}-${col}`);
    }, []);

    const handleDragLeave = useCallback(() => {
        setDragOverCell(null);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent, row: number, col: number) => {
        e.preventDefault();
        setDragOverCell(null);

        try {
            const data = JSON.parse(e.dataTransfer.getData('text/plain'));
            const existingAtTarget = getUnitAt(row, col);

            let newPositions = [...positions];

            if (data.source === 'board') {
                // Moving from one cell to another
                const fromIdx = newPositions.findIndex(p => p.row === data.row && p.col === data.col);
                if (fromIdx < 0) return;

                if (existingAtTarget) {
                    // Swap the two units
                    const toIdx = newPositions.findIndex(p => p.row === row && p.col === col);
                    newPositions[fromIdx] = { ...newPositions[fromIdx], row, col };
                    newPositions[toIdx] = { ...newPositions[toIdx], row: data.row, col: data.col };
                } else {
                    // Move to empty cell
                    newPositions[fromIdx] = { ...newPositions[fromIdx], row, col };
                }
            } else {
                // Dropping from tray
                if (existingAtTarget) return; // Cell occupied, ignore
                newPositions.push({
                    unit: data.apiName,
                    row,
                    col,
                    cost: data.cost,
                });
            }

            onChange(newPositions);
        } catch { /* ignore invalid drops */ }
    }, [positions, onChange]);

    // Remove a unit from the board
    const handleRemove = (row: number, col: number) => {
        onChange(positions.filter(p => !(p.row === row && p.col === col)));
    };

    // Handle drop back to tray (remove from board)
    const handleTrayDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        try {
            const data = JSON.parse(e.dataTransfer.getData('text/plain'));
            if (data.source === 'board') {
                onChange(positions.filter(p => !(p.row === data.row && p.col === data.col)));
            }
        } catch { /* ignore */ }
        setDragOverCell(null);
    }, [positions, onChange]);

    const handleTrayDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }, []);

    // Build board cells
    const cells = [];
    for (let r = 0; r < BOARD_ROWS; r++) {
        for (let c = 0; c < BOARD_COLS; c++) {
            const isOffset = r % 2 !== 0;
            const unit = getUnitAt(r, c);
            const cellKey = `${r}-${c}`;
            const isOver = dragOverCell === cellKey;

            cells.push(
                <div
                    key={cellKey}
                    className={`relative w-[3.5rem] h-[3.5rem] sm:w-[4rem] sm:h-[4rem] flex items-center justify-center hex-shape transition-all duration-150 cursor-pointer
                        ${unit
                            ? 'border-[2px] drop-shadow-md'
                            : isOver
                                ? 'bg-accent-primary/20 border-2 border-accent-primary/60 scale-110'
                                : 'bg-black/50 border border-white/15 hover:border-white/30'
                        }`}
                    style={{
                        ...(unit ? {
                            backgroundImage: `url(${getChampUrl(unit.unit)})`,
                            backgroundSize: '120%',
                            backgroundPosition: 'center',
                            borderColor: getRarityColor(unit.cost),
                        } : {}),
                        marginTop: r > 0 ? '-0.75rem' : '0',
                        marginLeft: isOffset ? '2rem' : '0',
                        marginRight: isOffset ? '-2rem' : '0',
                    }}
                    draggable={!!unit}
                    onDragStart={e => unit && handleCellDragStart(e, r, c)}
                    onDragOver={e => handleDragOver(e, r, c)}
                    onDragLeave={handleDragLeave}
                    onDrop={e => handleDrop(e, r, c)}
                    onClick={() => unit && handleRemove(r, c)}
                    title={unit ? `${formatName(unit.unit)} — Click to remove` : `Row ${r + 1}, Col ${c + 1}`}
                >
                    {unit && (
                        <div className="flex flex-col items-center justify-end pb-0.5 z-10 w-full h-full bg-gradient-to-t from-black/80 via-black/20 to-transparent group">
                            <span className="text-[8px] sm:text-[9px] font-bold truncate text-white drop-shadow-md w-full text-center px-0.5">
                                {formatName(unit.unit).slice(0, 6)}
                            </span>
                            {/* Remove indicator on hover */}
                            <div className="absolute inset-0 bg-red-500/0 hover:bg-red-500/40 flex items-center justify-center transition-colors hex-shape">
                                <X className="w-4 h-4 text-white opacity-0 hover:opacity-100" />
                            </div>
                        </div>
                    )}
                    {!unit && !isOver && (
                        <span className="text-[8px] text-white/15 font-mono">{r + 1},{c + 1}</span>
                    )}
                </div>
            );
        }
    }

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Board Positioning</span>
                <span className="text-[10px] text-text-muted flex items-center gap-1">
                    <Info className="w-3 h-3" />
                    Drag champions to the board · Click to remove
                </span>
            </div>

            {/* Champion Tray */}
            <div
                className="bg-bg-base border border-white/10 rounded-xl p-3 min-h-[60px]"
                onDragOver={handleTrayDragOver}
                onDrop={handleTrayDrop}
            >
                <div className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-2">
                    Champions to place ({trayUnits.length} remaining)
                </div>
                {trayUnits.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                        {trayUnits.map(u => (
                            <div
                                key={u.apiName}
                                draggable
                                onDragStart={e => handleTrayDragStart(e, u)}
                                className="flex items-center gap-1.5 px-2 py-1.5 bg-bg-surface border border-white/15 rounded-lg cursor-grab active:cursor-grabbing hover:border-accent-primary/40 hover:bg-accent-primary/5 transition-all group"
                                title={`Drag ${formatName(u.apiName)} to the board`}
                            >
                                <GripVertical className="w-3 h-3 text-text-muted/40 group-hover:text-accent-primary/60" />
                                <div
                                    className="w-8 h-8 hex-shape bg-black/40 overflow-hidden flex-shrink-0"
                                    style={{
                                        backgroundImage: `url(${getChampUrl(u.apiName)})`,
                                        backgroundSize: '120%',
                                        backgroundPosition: 'center',
                                        border: `2px solid ${getRarityColor(u.cost)}`,
                                    }}
                                />
                                <span className="text-xs text-white font-medium">{formatName(u.apiName)}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-text-muted text-xs text-center py-2">
                        {positions.length > 0 ? 'All champions placed! Drag them on the board to reposition.' : 'Pick Core Units above first, then drag them here.'}
                    </div>
                )}
            </div>

            {/* Hex Board */}
            <div className="bg-bg-base border border-white/10 rounded-xl p-4 flex justify-center overflow-hidden">
                <div className="grid grid-cols-7 pb-2 pr-5" style={{ columnGap: '0.3rem' }}>
                    {cells}
                </div>
            </div>

            {/* Placed count */}
            {positions.length > 0 && (
                <div className="text-xs text-text-muted text-center">
                    {positions.length} champion{positions.length !== 1 ? 's' : ''} placed on board
                </div>
            )}
        </div>
    );
};

export default DraggableHexBoard;
