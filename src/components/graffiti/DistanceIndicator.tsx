'use client';

import { motion } from 'framer-motion';
import { ArrowsIn, ArrowsOut } from '@phosphor-icons/react';
import { MIN_DISTANCE, MAX_DISTANCE, DISTANCE_STEP } from '@/lib/spray-engine';

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

interface DistanceIndicatorProps {
  distance: number;
  onDistanceChange: (distance: number) => void;
  className?: string;
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function DistanceIndicator({
  distance,
  onDistanceChange,
  className = '',
}: DistanceIndicatorProps) {
  const percentage = ((distance - MIN_DISTANCE) / (MAX_DISTANCE - MIN_DISTANCE)) * 100;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDistanceChange(Number(e.target.value));
  };

  const decrease = () => {
    onDistanceChange(Math.max(MIN_DISTANCE, distance - DISTANCE_STEP));
  };

  const increase = () => {
    onDistanceChange(Math.min(MAX_DISTANCE, distance + DISTANCE_STEP));
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Decrease button */}
      <motion.button
        onClick={decrease}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        disabled={distance <= MIN_DISTANCE}
        className="flex items-center justify-center w-8 h-8 rounded-lg
                   bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30
                   disabled:hover:bg-zinc-800 transition-colors"
        title="Acercar spray (-)"
      >
        <ArrowsIn size={16} className="text-zinc-300" />
      </motion.button>

      {/* Slider container */}
      <div className="flex-1 flex flex-col gap-1">
        {/* Labels */}
        <div className="flex justify-between text-xs text-zinc-500">
          <span>Cerca</span>
          <span className="font-mono font-bold text-zinc-300">{distance}cm</span>
          <span>Lejos</span>
        </div>

        {/* Slider track */}
        <div className="relative h-6 flex items-center">
          {/* Background track */}
          <div className="absolute inset-x-0 h-2 bg-zinc-800 rounded-full overflow-hidden">
            {/* Filled portion */}
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--element-mcing)] to-[var(--element-knowledge)]"
              initial={false}
              animate={{ width: `${percentage}%` }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          </div>

          {/* Native range input (invisible but functional) */}
          <input
            type="range"
            min={MIN_DISTANCE}
            max={MAX_DISTANCE}
            step={DISTANCE_STEP}
            value={distance}
            onChange={handleSliderChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />

          {/* Thumb indicator */}
          <motion.div
            className="absolute w-5 h-5 bg-white rounded-full shadow-lg
                       border-2 border-zinc-300 pointer-events-none"
            initial={false}
            animate={{ left: `calc(${percentage}% - 10px)` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        </div>

        {/* Spray preview indicator */}
        <div className="flex justify-center mt-1">
          <motion.div
            className="rounded-full bg-white/20 border border-white/30"
            initial={false}
            animate={{
              width: 10 + (distance / MAX_DISTANCE) * 30,
              height: 10 + (distance / MAX_DISTANCE) * 30,
              opacity: 1 - (distance / MAX_DISTANCE) * 0.5,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        </div>
      </div>

      {/* Increase button */}
      <motion.button
        onClick={increase}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        disabled={distance >= MAX_DISTANCE}
        className="flex items-center justify-center w-8 h-8 rounded-lg
                   bg-zinc-800 hover:bg-zinc-700 disabled:opacity-30
                   disabled:hover:bg-zinc-800 transition-colors"
        title="Alejar spray (+)"
      >
        <ArrowsOut size={16} className="text-zinc-300" />
      </motion.button>
    </div>
  );
}
