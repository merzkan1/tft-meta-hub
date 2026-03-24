import React, { useState } from 'react';
import { X } from 'lucide-react';
import VisualPickerModal, { type PickerType } from './VisualPickerModal';

const getIcon = (type: PickerType, id: string) => {
    if (type === 'champion') return `https://assets.tftacademy.com/champions/champion_icons/${id}.webp`;
    if (type === 'item') return `https://assets.tftacademy.com/items/${id}.webp`;
    return `https://assets.tftacademy.com/augments/${id}.webp`;
};

const formatName = (id: string) =>
    id.replace(/^TFT\d+_(Item_|Augment_)?/, '').replace(/^TFT16_/, '').replace(/_/g, ' ');

interface PickerFieldProps {
    label: string;
    type: PickerType;
    selected: string[];
    onChange: (ids: string[]) => void;
    singleSelect?: boolean;
}

const PickerField: React.FC<PickerFieldProps> = ({ label, type, selected, onChange, singleSelect }) => {
    const [open, setOpen] = useState(false);

    const toggle = (id: string) => {
        if (singleSelect) {
            onChange([id]);
        } else {
            onChange(selected.includes(id) ? selected.filter(x => x !== id) : [...selected, id]);
        }
    };

    const remove = (id: string) => onChange(selected.filter(x => x !== id));

    const isChamp = type === 'champion';
    const isAug = type === 'augment';

    return (
        <>
            {open && (
                <VisualPickerModal
                    type={type}
                    selected={selected}
                    onToggle={toggle}
                    onClose={() => setOpen(false)}
                    multiSelect={!singleSelect}
                    title={label}
                />
            )}
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-text-muted uppercase tracking-wider">{label}</span>
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="text-xs text-accent-primary hover:text-white transition-colors px-2 py-0.5 bg-accent-primary/10 border border-accent-primary/20 rounded-md"
                    >
                        + Pick {type}
                    </button>
                </div>
                {selected.length > 0 ? (
                    <div className="flex flex-wrap gap-2 bg-bg-base border border-white/10 rounded-xl p-2 min-h-[52px]">
                        {selected.map(id => (
                            <div key={id} className="flex items-center gap-1 group">
                                <div className={`relative ${isChamp ? 'hex-shape' : isAug ? 'rounded-full' : 'rounded-md'} overflow-hidden w-9 h-9 bg-black/40 cursor-pointer`}
                                    onClick={() => remove(id)} title={`Remove ${formatName(id)}`}>
                                    <img src={getIcon(type, id)} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                                    <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/50 flex items-center justify-center transition-colors">
                                        <X className="w-3 h-3 text-white opacity-0 group-hover:opacity-100" />
                                    </div>
                                </div>
                                {singleSelect && <span className="text-xs text-text-muted">{formatName(id)}</span>}
                            </div>
                        ))}
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        className="min-h-[52px] bg-bg-base border border-dashed border-white/20 rounded-xl flex items-center justify-center text-text-muted text-sm hover:border-accent-primary/50 hover:text-accent-primary transition-colors"
                    >
                        Click to pick {type}s
                    </button>
                )}
            </div>
        </>
    );
};

export default PickerField;
