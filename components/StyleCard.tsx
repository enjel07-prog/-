
import React from 'react';
import { WallpaperStyle } from '../types';

interface StyleCardProps {
  id: WallpaperStyle;
  label: string;
  icon: string;
  isSelected: boolean;
  onSelect: (id: WallpaperStyle) => void;
}

const StyleCard: React.FC<StyleCardProps> = ({ id, label, icon, isSelected, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(id)}
      className={`flex flex-col items-center justify-center min-w-[100px] h-[100px] rounded-2xl border-2 transition-all duration-300 ${
        isSelected 
          ? 'bg-blue-600 border-blue-400 shadow-lg shadow-blue-900/40' 
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
      }`}
    >
      <span className="text-2xl mb-2">{icon}</span>
      <span className="text-xs font-medium text-slate-100">{label}</span>
    </button>
  );
};

export default StyleCard;
