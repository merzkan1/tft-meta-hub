import React from 'react';

// The board layout definition
const BOARD_ROWS = 4;
const BOARD_COLS = 7;

interface Unit {
    unit: string;
    cost?: number;
    row: number;
    col: number;
}

interface HexBoardProps {
    units: Unit[];
}

const HexBoard: React.FC<HexBoardProps> = ({ units }) => {

    const getChampionImageUrl = (name: string) => {
        let formattedName = name.replace(/[^a-zA-Z0-9_]/g, '');
        if (formattedName === 'LucianSenna') formattedName = 'Lucian';
        if (formattedName.startsWith('TFT16_')) {
            return `https://assets.tftacademy.com/champions/champion_icons/${formattedName}.webp`;
        }
        return `https://assets.tftacademy.com/champions/champion_icons/TFT16_${formattedName}.webp`;
    };

    const getRarityBorder = (cost?: number) => {
        switch (cost) {
            case 1: return 'border-[#808080]'; // Gray
            case 2: return 'border-[#11b288]'; // Green
            case 3: return 'border-[#207ac7]'; // Blue
            case 4: return 'border-[#c440da]'; // Purple
            case 5: return 'border-[#ffb93b]'; // Gold
            default: return 'border-white/20'; // Default
        }
    };

    // Generate the cells
    const cells = [];
    for (let r = 0; r < BOARD_ROWS; r++) {
        for (let c = 0; c < BOARD_COLS; c++) {
            const isOffset = r % 2 !== 0;
            // check if unit present
            const unit = units.find(u => u.row === r && u.col === c);

            let bgStyle = {};
            if (unit && unit.unit) {
                // Background image from TFT Academy API
                bgStyle = {
                    backgroundImage: `url(${getChampionImageUrl(unit.unit)})`,
                    backgroundSize: '120%', // Zoom in slightly mapping to TFT Academy style
                    backgroundPosition: 'center'
                };
            }

            cells.push(
                <div
                    key={`${r}-${c}`}
                    className={`relative w-[4rem] h-[4rem] sm:w-[5rem] sm:h-[5rem] flex items-center justify-center hex-shape ${unit ? `border-[2px] ${getRarityBorder(unit.cost)} drop-shadow-md` : 'bg-black/60 border border-white/20 opacity-80'
                        } transition-all duration-300 pointer-events-auto`}
                    style={{
                        ...bgStyle,
                        // Adjusted margins for larger hexagons
                        marginTop: r > 0 ? '-1.0rem' : '0',
                        marginLeft: isOffset ? '2.4rem' : '0',
                        marginRight: isOffset ? '-2.4rem' : '0',
                    }}
                >
                    {unit && (
                        <div className="flex flex-col items-center justify-end pb-1 z-10 w-full h-full bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                            <span className="text-[9px] sm:text-[10px] font-bold truncate text-white drop-shadow-md">
                                {unit.unit.substring(0, 8)}
                            </span>
                        </div>
                    )}
                </div>
            );
        }
    }

    return (
        <div className="w-full flex justify-center py-4 pointer-events-auto scale-90 sm:scale-100 origin-top">
            <div className="grid grid-cols-7 pb-2 pr-6" style={{ columnGap: '0.4rem' }}>
                {cells}
            </div>
        </div>
    );
};

export default HexBoard;
