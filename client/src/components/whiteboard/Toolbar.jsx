import React from 'react'
import { Pencil } from 'lucide-react';
import { Square } from 'lucide-react';
import { Circle } from 'lucide-react';
import { MousePointer2 } from 'lucide-react';
import { Hand } from 'lucide-react';
import { Eraser } from 'lucide-react';
import { Type } from 'lucide-react';

const Toolbar = ({ activeTool, setActiveTool, colorState, setColorState, brushWidth, setBrushWidth }) => {

  const handleButtonClick = (e, tool) => {
    e.preventDefault();
    setActiveTool(tool);
  };

  const handleColorClick = (e, color) => {
    e.preventDefault();
    setColorState(color);
  }

  const COLORS = [
    'hsl(0, 0%, 100%)',
    'hsl(357, 96%, 58%)',
    'hsl(50.44, 97.85%, 63.53%)',
    'hsl(82,84.5%,67.1%)',
    'hsl(198.4,93.2%,59.6%)',
    'hsl(328.6,85.5%,70.2%)'
  ];

  const getButtonClass = (tool) => {
    const baseClass = 'rounded-md transition-all';
    return activeTool === tool ? `${baseClass} px-2 py-1 text-black` : `${baseClass} px-2 py-1`;
  };

  return (
    <div className='fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-neutral-300/30 border border-neutral-100/30 backdrop-blur-sm text-white shadow-md rounded-lg px-3 py-2'>
      <div className='flex items-center'>
        <div className='flex gap-2'>
          <button onClick={(e) => handleButtonClick(e, 'select')} className={getButtonClass('select')} style={{ backgroundColor: activeTool === 'select' ? colorState : 'transparent' }}><MousePointer2 className="w-5 h-5" /></button>
          <button onClick={(e) => handleButtonClick(e, 'move')} className={getButtonClass('move')} style={{ backgroundColor: activeTool === 'move' ? colorState : 'transparent' }}><Hand className="w-5 h-5" /></button>
          <button onClick={(e) => handleButtonClick(e, 'brush')} className={getButtonClass('brush')} style={{ backgroundColor: activeTool === 'brush' ? colorState : 'transparent' }}><Pencil className="w-5 h-5" /></button>
          <button onClick={(e) => handleButtonClick(e, 'eraser')} className={getButtonClass('eraser')} style={{ backgroundColor: activeTool === 'eraser' ? colorState : 'transparent' }}><Eraser className="w-5 h-5" /></button>
          <button onClick={(e) => handleButtonClick(e, 'rectangle')} className={getButtonClass('rectangle')} style={{ backgroundColor: activeTool === 'rectangle' ? colorState : 'transparent' }}><Square className="w-5 h-5" /></button>
          <button onClick={(e) => handleButtonClick(e, 'circle')} className={getButtonClass('circle')} style={{ backgroundColor: activeTool === 'circle' ? colorState : 'transparent' }}><Circle className="w-5 h-5" /></button>
          <button onClick={(e) => handleButtonClick(e, 'text')} className={getButtonClass('text')} style={{ backgroundColor: activeTool === 'text' ? colorState : 'transparent' }}><Type className="w-4 h-4" /></button>
        </div>

        <div className='w-px h-6 bg-white/50 ml-4'></div>

        <div className='flex gap-2 items-center ml-4'>
          {COLORS.map((color) => (
            <button
              key={color}
              className={`w-5 h-5 rounded-full transition-all ${colorState === color ? 'border-2 border-white p-1 bg-clip-content scale-110' : 'border border-neutral-300'}`}
              style={{ backgroundColor: color }}
              onClick={(e) => handleColorClick(e, color)}
            />
          ))}

        </div>

        <div className='w-px h-6 bg-white/50 ml-4'></div>

        <div className='flex items-center ml-4 space-x-2'>
          <input
            type="range"
            min="1"
            max="10"
            value={brushWidth}
            onChange={(e) => setBrushWidth(parseInt(e.target.value))}
            className="w-16 h-1 bg-white/50 rounded-lg appearance-none cursor-pointer accent-white/50"
          />
          <span className="text-sm font-mono text-center">{brushWidth}</span>
        </div>

      </div>

    </div>
  )
}

export default Toolbar
