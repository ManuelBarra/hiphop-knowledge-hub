'use client';

import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react';
import type { HipHopBranch } from '@/data/hiphop-data';
import { calculateProgress } from '@/types/ranks';

interface BranchCardProps {
  branch: HipHopBranch;
  userPoints?: number;
}

export default function BranchCard({ branch, userPoints = 0 }: BranchCardProps) {
  const { currentRank, nextRank, progressPercent, pointsToNext } = calculateProgress(userPoints);

  return (
    <Link href={`/doforlove/${branch.id}`}>
      <div className="group relative overflow-hidden p-8 border border-[var(--border-subtle)] rounded-lg hover:border-[var(--border-default)] transition-all duration-400">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <span className="text-4xl" role="img" aria-label={branch.title}>{branch.emoji}</span>
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[var(--surface-overlay)] rounded-full">
            <span aria-hidden>{currentRank.badge}</span>
            <span className="text-xs font-light text-[var(--content-secondary)]">{currentRank.name}</span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-light text-[var(--content-primary)] mb-2 group-hover:text-[var(--accent)] transition-colors duration-400 tracking-tight">
          {branch.title}
        </h3>
        <p className="text-sm text-[var(--content-muted)] font-light mb-6 line-clamp-2">
          {branch.description}
        </p>

        {/* Sub-branches Preview */}
        <div className="flex flex-wrap gap-2 mb-6">
          {branch.subBranches.slice(0, 3).map((sub) => (
            <span
              key={sub}
              className="text-xs px-2 py-1 bg-[var(--surface-overlay)] text-[var(--content-tertiary)] rounded-full"
            >
              {sub}
            </span>
          ))}
          {branch.subBranches.length > 3 && (
            <span className="text-xs px-2 py-1 text-[var(--content-muted)]">
              +{branch.subBranches.length - 3}
            </span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-[var(--content-muted)]">
              {nextRank ? `Hacia ${nextRank.badge} ${nextRank.name}` : 'Rango maximo'}
            </span>
            <span className="text-[var(--content-secondary)]">
              {nextRank ? `${pointsToNext} XP` : `${userPoints} XP`}
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Arrow */}
        <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
          <ArrowRight size={20} className="text-[var(--accent)]" />
        </div>
      </div>
    </Link>
  );
}
