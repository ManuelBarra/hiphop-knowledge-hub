'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChatCircle, ShareNetwork, Flame, SpinnerGap, X } from '@phosphor-icons/react';
import Image from 'next/image';

interface GraffitiPiece {
  id: string;
  title: string;
  thumbnail: string;
  style: string;
  isHot: boolean;
  likesCount: number;
  commentsCount: number;
  liked: boolean;
  createdAt: string;
  artist: {
    id: string;
    name: string;
    rank: string;
  };
}

interface GraffitiCardProps {
  piece: GraffitiPiece;
  onLike: (id: string) => void;
  onClick: () => void;
}

function GraffitiCard({ piece, onLike, onClick }: GraffitiCardProps) {
  const [likes, setLikes] = useState(piece.likesCount);
  const [liked, setLiked] = useState(piece.liked);
  const [isLiking, setIsLiking] = useState(false);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiking) return;

    setIsLiking(true);
    // Optimistic update
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);

    try {
      const response = await fetch(`/api/graffiti/${piece.id}/like`, {
        method: 'POST',
      });

      if (!response.ok) {
        // Revert on error
        setLiked(liked);
        setLikes(liked ? likes : likes - 1);
      }
    } catch {
      // Revert on error
      setLiked(liked);
      setLikes(liked ? likes : likes - 1);
    } finally {
      setIsLiking(false);
    }
  };

  const rankColors: Record<string, string> = {
    Legend: 'text-purple-400',
    King: 'text-amber-400',
    Writer: 'text-blue-400',
    Toy: 'text-zinc-400',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      onClick={onClick}
      className="group bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-all cursor-pointer"
    >
      {/* Image */}
      <div className="relative aspect-square bg-gradient-to-br from-zinc-800 to-zinc-900 overflow-hidden">
        {piece.thumbnail ? (
          <img
            src={piece.thumbnail}
            alt={piece.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl opacity-30">🎨</span>
          </div>
        )}

        {/* Hot Badge */}
        {piece.isHot && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-red-600 rounded-full">
            <Flame size={12} className="text-white" />
            <span className="text-xs font-bold text-white">HOT</span>
          </div>
        )}

        {/* Style Badge */}
        <div className="absolute bottom-3 left-3 px-2 py-1 bg-black/60 backdrop-blur rounded-full">
          <span className="text-xs text-white capitalize">{piece.style}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h4 className="font-bold text-zinc-100 truncate mb-1">{piece.title}</h4>
        <div className="flex items-center gap-2">
          <span className="text-sm text-zinc-300">{piece.artist.name}</span>
          <span className={`text-xs ${rankColors[piece.artist.rank] || 'text-zinc-400'}`}>
            {piece.artist.rank}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 pt-3 mt-3 border-t border-zinc-800">
          <button
            onClick={handleLike}
            disabled={isLiking}
            className={`flex items-center gap-1 transition-colors ${
              liked ? 'text-red-500' : 'text-zinc-500 hover:text-red-500'
            }`}
          >
            <Heart size={16} weight={liked ? 'fill' : 'regular'} />
            <span className="text-sm">{likes}</span>
          </button>
          <button className="flex items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors">
            <ChatCircle size={16} />
            <span className="text-sm">{piece.commentsCount}</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(`${window.location.origin}/graffiti/${piece.id}`);
            }}
            className="flex items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors ml-auto"
          >
            <ShareNetwork size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface PieceDetailModalProps {
  pieceId: string;
  onClose: () => void;
}

function PieceDetailModal({ pieceId, onClose }: PieceDetailModalProps) {
  const [piece, setPiece] = useState<{
    id: string;
    title: string;
    imageData: string;
    style: string;
    isHot: boolean;
    likesCount: number;
    commentsCount: number;
    liked: boolean;
    createdAt: string;
    artist: { id: string; name: string; rank: string };
    comments: { id: string; userName: string; text: string; createdAt: string }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPiece() {
      try {
        const response = await fetch(`/api/graffiti/${pieceId}`);
        if (response.ok) {
          const data = await response.json();
          setPiece(data);
        }
      } catch (error) {
        console.error('Error loading piece:', error);
      } finally {
        setLoading(false);
      }
    }

    loadPiece();
  }, [pieceId]);

  const rankColors: Record<string, string> = {
    Legend: 'text-purple-400',
    King: 'text-amber-400',
    Writer: 'text-blue-400',
    Toy: 'text-zinc-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="bg-zinc-900 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-zinc-700"
      >
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <SpinnerGap size={32} className="animate-spin text-amber-500" />
          </div>
        ) : piece ? (
          <div className="flex flex-col md:flex-row h-full">
            {/* Image */}
            <div className="flex-1 bg-zinc-950 flex items-center justify-center">
              <img
                src={piece.imageData}
                alt={piece.title}
                className="max-w-full max-h-[60vh] object-contain"
              />
            </div>

            {/* Info */}
            <div className="w-full md:w-80 p-6 flex flex-col">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-white">{piece.title}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-zinc-300">{piece.artist.name}</span>
                    <span className={`text-sm ${rankColors[piece.artist.rank]}`}>
                      {piece.artist.rank}
                    </span>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="text-zinc-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex items-center gap-4 py-3 border-y border-zinc-800">
                <div className="flex items-center gap-1 text-zinc-400">
                  <Heart size={16} weight={piece.liked ? 'fill' : 'regular'} className={piece.liked ? 'text-red-500' : ''} />
                  <span className="text-sm">{piece.likesCount}</span>
                </div>
                <div className="flex items-center gap-1 text-zinc-400">
                  <ChatCircle size={16} />
                  <span className="text-sm">{piece.commentsCount}</span>
                </div>
                <span className="text-xs text-zinc-500 ml-auto capitalize">{piece.style}</span>
              </div>

              {/* Comments */}
              <div className="flex-1 overflow-y-auto mt-4">
                <h4 className="text-sm font-medium text-zinc-400 mb-3">Comentarios</h4>
                {piece.comments.length === 0 ? (
                  <p className="text-sm text-zinc-500">Sin comentarios aun</p>
                ) : (
                  <div className="space-y-3">
                    {piece.comments.map(comment => (
                      <div key={comment.id} className="bg-zinc-800/50 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{comment.userName}</span>
                          <span className="text-xs text-zinc-500">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-zinc-300">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-96">
            <p className="text-zinc-400">No se pudo cargar la pieza</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

type SortOption = 'recent' | 'popular';

export default function GraffitiWall() {
  const [pieces, setPieces] = useState<GraffitiPiece[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<SortOption>('recent');
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  const loadPieces = useCallback(async (sortOption: SortOption) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/graffiti?sort=${sortOption}&limit=20`);
      if (response.ok) {
        const data = await response.json();
        setPieces(data.pieces);
        setHasMore(data.hasMore);
      }
    } catch (error) {
      console.error('Error loading pieces:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPieces(sort);
  }, [sort, loadPieces]);

  const handleLike = (id: string) => {
    setPieces(prev =>
      prev.map(p =>
        p.id === id
          ? { ...p, liked: !p.liked, likesCount: p.liked ? p.likesCount - 1 : p.likesCount + 1 }
          : p
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-zinc-100">Hall of Fame</h2>
          <p className="text-zinc-400">Las mejores piezas de la comunidad</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSort('recent')}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              sort === 'recent'
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            Mas recientes
          </button>
          <button
            onClick={() => setSort('popular')}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              sort === 'popular'
                ? 'bg-amber-500 text-black font-bold'
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            Mas votadas
          </button>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-16">
          <SpinnerGap size={32} className="animate-spin text-amber-500" />
        </div>
      )}

      {/* Grid */}
      {!loading && pieces.length > 0 && (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {pieces.map((piece) => (
              <GraffitiCard
                key={piece.id}
                piece={piece}
                onLike={handleLike}
                onClick={() => setSelectedPieceId(piece.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Empty State */}
      {!loading && pieces.length === 0 && (
        <div className="text-center py-16">
          <span className="text-6xl">🎨</span>
          <h3 className="text-xl font-bold text-zinc-300 mt-4">La pared esta vacia</h3>
          <p className="text-zinc-500 mt-2">Se el primero en dejar tu marca</p>
        </div>
      )}

      {/* Load More */}
      {!loading && hasMore && (
        <div className="text-center pt-8">
          <button
            onClick={() => {
              // Could implement pagination here
            }}
            className="px-6 py-3 bg-zinc-800 text-zinc-300 rounded-lg hover:bg-zinc-700 transition-colors"
          >
            Cargar mas
          </button>
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedPieceId && (
          <PieceDetailModal
            pieceId={selectedPieceId}
            onClose={() => setSelectedPieceId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
