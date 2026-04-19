'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSession } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChatCircle, ShareNetwork, Flame, SpinnerGap, X, PaperPlaneTilt } from '@phosphor-icons/react';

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

const RANK_COLORS: Record<string, string> = {
  Legend: 'text-[var(--element-graffiti)]',
  King: 'text-[var(--accent)]',
  Writer: 'text-[var(--element-djing)]',
  Toy: 'text-[var(--content-secondary)]',
};

function GraffitiCard({ piece, onLike, onClick }: GraffitiCardProps) {
  const [likes, setLikes] = useState(piece.likesCount);
  const [liked, setLiked] = useState(piece.liked);
  const [isLiking, setIsLiking] = useState(false);

  const handleLike = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLiking) return;

    setIsLiking(true);
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);

    try {
      const response = await fetch(`/api/graffiti/${piece.id}/like`, {
        method: 'POST',
      });

      if (!response.ok) {
        setLiked(liked);
        setLikes(liked ? likes : likes - 1);
      } else {
        onLike(piece.id);
      }
    } catch {
      setLiked(liked);
      setLikes(liked ? likes : likes - 1);
    } finally {
      setIsLiking(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      onClick={onClick}
      className="group bg-[var(--surface-raised)] rounded-xl border border-[var(--border-default)] overflow-hidden hover:border-[var(--border-strong)] transition-all cursor-pointer"
    >
      <div className="relative aspect-square bg-gradient-to-br from-[var(--surface-overlay)] to-[var(--surface-raised)] overflow-hidden">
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

        {piece.isHot && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-[var(--feedback-error)] rounded-full">
            <Flame size={12} className="text-[var(--content-primary)]" />
            <span className="text-xs font-bold text-[var(--content-primary)]">HOT</span>
          </div>
        )}

        <div className="absolute bottom-3 left-3 px-2 py-1 bg-[var(--surface-base)]/60 backdrop-blur rounded-full">
          <span className="text-xs text-[var(--content-primary)] capitalize">{piece.style}</span>
        </div>
      </div>

      <div className="p-4">
        <h4 className="font-medium text-[var(--content-primary)] truncate mb-1">{piece.title}</h4>
        <div className="flex items-center gap-2">
          <span className="text-sm text-[var(--content-primary)]">{piece.artist.name}</span>
          <span className={`text-xs ${RANK_COLORS[piece.artist.rank] || 'text-[var(--content-secondary)]'}`}>
            {piece.artist.rank}
          </span>
        </div>

        <div className="flex items-center gap-4 pt-3 mt-3 border-t border-[var(--border-default)]">
          <button
            onClick={handleLike}
            disabled={isLiking}
            aria-label={liked ? 'Quitar like' : 'Dar like'}
            className={`flex items-center gap-1 transition-colors ${
              liked ? 'text-red-500' : 'text-[var(--content-secondary)] hover:text-red-500'
            }`}
          >
            <Heart size={16} weight={liked ? 'fill' : 'regular'} />
            <span className="text-sm">{likes}</span>
          </button>
          <button
            aria-label="Ver comentarios"
            className="flex items-center gap-1 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
          >
            <ChatCircle size={16} />
            <span className="text-sm">{piece.commentsCount}</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigator.clipboard.writeText(`${window.location.origin}/graffiti/${piece.id}`);
            }}
            aria-label="Copiar enlace"
            className="flex items-center gap-1 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors ml-auto"
          >
            <ShareNetwork size={16} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

interface Comment {
  id: string;
  userName: string;
  text: string;
  createdAt: string;
}

interface PieceDetailModalProps {
  pieceId: string;
  onClose: () => void;
}

function PieceDetailModal({ pieceId, onClose }: PieceDetailModalProps) {
  const { data: session } = useSession();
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
    comments: Comment[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submitting, setSubmitting] = useState(false);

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

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || submitting) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/graffiti/${pieceId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: commentText.trim() }),
      });

      if (res.ok) {
        const newComment: Comment = await res.json();
        setPiece(prev => prev ? {
          ...prev,
          comments: [...prev.comments, newComment],
          commentsCount: prev.commentsCount + 1,
        } : prev);
        setCommentText('');
      }
    } catch (error) {
      console.error('Error posting comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 z-50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Detalle de pieza"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="bg-[var(--surface-raised)] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden border border-[var(--border-strong)]"
      >
        {loading ? (
          <div className="flex items-center justify-center h-96">
            <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
          </div>
        ) : piece ? (
          <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
            {/* Image */}
            <div className="flex-1 bg-[var(--surface-base)] flex items-center justify-center min-h-[40vh]">
              <img
                src={piece.imageData}
                alt={`Graffiti: ${piece.title}`}
                className="max-w-full max-h-[60vh] object-contain"
              />
            </div>

            {/* Info + Comments */}
            <div className="w-full md:w-80 flex flex-col overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-[var(--border-default)]">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h2 className="text-xl font-medium text-[var(--content-primary)]">{piece.title}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[var(--content-primary)]">{piece.artist.name}</span>
                      <span className={`text-sm ${RANK_COLORS[piece.artist.rank] || 'text-[var(--content-secondary)]'}`}>
                        {piece.artist.rank}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    aria-label="Cerrar"
                    className="text-[var(--content-secondary)] hover:text-[var(--content-primary)]"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex items-center gap-4 pt-3 mt-3 border-t border-[var(--border-default)]">
                  <div className="flex items-center gap-1 text-[var(--content-secondary)]">
                    <Heart size={16} weight={piece.liked ? 'fill' : 'regular'} className={piece.liked ? 'text-red-500' : ''} />
                    <span className="text-sm">{piece.likesCount}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[var(--content-secondary)]">
                    <ChatCircle size={16} />
                    <span className="text-sm">{piece.commentsCount}</span>
                  </div>
                  <span className="text-xs text-[var(--content-secondary)] ml-auto capitalize">{piece.style}</span>
                </div>
              </div>

              {/* Comments list */}
              <div className="flex-1 overflow-y-auto p-6">
                <h4 className="text-sm font-medium text-[var(--content-secondary)] mb-3">
                  Comentarios {piece.commentsCount > 0 && `(${piece.commentsCount})`}
                </h4>
                {piece.comments.length === 0 ? (
                  <p className="text-sm text-[var(--content-secondary)]">Sin comentarios aun. ¡Sé el primero!</p>
                ) : (
                  <div className="space-y-3">
                    {piece.comments.map(comment => (
                      <div key={comment.id} className="bg-[var(--surface-overlay)] rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-[var(--content-primary)]">{comment.userName}</span>
                          <span className="text-xs text-[var(--content-secondary)]">
                            {new Date(comment.createdAt).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                        <p className="text-sm text-[var(--content-primary)]">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Comment input */}
              <div className="p-4 border-t border-[var(--border-default)]">
                {session ? (
                  <form onSubmit={handleComment} className="flex gap-2">
                    <input
                      type="text"
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      placeholder="Escribe un comentario..."
                      maxLength={500}
                      aria-label="Escribe un comentario"
                      className="flex-1 bg-[var(--surface-overlay)] text-[var(--content-primary)] text-sm rounded-lg px-3 py-2 border border-[var(--border-strong)] focus:border-[var(--border-strong)] focus:outline-none placeholder:text-[var(--content-secondary)]"
                    />
                    <button
                      type="submit"
                      disabled={!commentText.trim() || submitting}
                      aria-label="Enviar comentario"
                      className="p-2 bg-[var(--accent)] text-[var(--content-inverse)] rounded-lg hover:bg-[var(--accent-light)] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {submitting
                        ? <SpinnerGap size={18} className="animate-spin" />
                        : <PaperPlaneTilt size={18} weight="fill" />
                      }
                    </button>
                  </form>
                ) : (
                  <p className="text-xs text-[var(--content-secondary)] text-center">
                    <a href="/auth/login" className="text-[var(--accent)] hover:underline">Inicia sesión</a> para comentar
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-96">
            <p className="text-[var(--content-secondary)]">No se pudo cargar la pieza</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

type SortOption = 'recent' | 'popular';

interface GraffitiWallProps {
  style?: string;
  challenge?: string;
}

export default function GraffitiWall({ style = '', challenge = '' }: GraffitiWallProps) {
  const [pieces, setPieces] = useState<GraffitiPiece[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState<SortOption>('recent');
  const [selectedPieceId, setSelectedPieceId] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  const loadPieces = useCallback(async (sortOption: SortOption, styleFilter: string, challengeFilter: string) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ sort: sortOption, limit: '20' });
      if (styleFilter) params.set('style', styleFilter);
      if (challengeFilter) params.set('challenge', challengeFilter);
      const response = await fetch(`/api/graffiti?${params}`);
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
    loadPieces(sort, style, challenge);
  }, [sort, style, challenge, loadPieces]);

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
          <h2 className="text-2xl font-medium text-[var(--content-primary)]">Hall of Fame</h2>
          <p className="text-[var(--content-secondary)]">Las mejores piezas de la comunidad</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSort('recent')}
            aria-pressed={sort === 'recent'}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              sort === 'recent'
                ? 'bg-[var(--accent)] text-[var(--content-inverse)] font-bold'
                : 'bg-[var(--surface-overlay)] text-[var(--content-primary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            Mas recientes
          </button>
          <button
            onClick={() => setSort('popular')}
            aria-pressed={sort === 'popular'}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              sort === 'popular'
                ? 'bg-[var(--accent)] text-[var(--content-inverse)] font-bold'
                : 'bg-[var(--surface-overlay)] text-[var(--content-primary)] hover:bg-[var(--surface-elevated)]'
            }`}
          >
            Mas votadas
          </button>
        </div>
      </div>

      {loading && (
        <div className="flex items-center justify-center py-16">
          <SpinnerGap size={32} className="animate-spin text-[var(--accent)]" />
        </div>
      )}

      {!loading && pieces.length > 0 && (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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

      {!loading && pieces.length === 0 && (
        <div className="text-center py-16">
          <span className="text-6xl">🎨</span>
          <h3 className="text-xl font-bold text-[var(--content-primary)] mt-4">La pared esta vacia</h3>
          <p className="text-[var(--content-secondary)] mt-2">Se el primero en dejar tu marca</p>
        </div>
      )}

      {!loading && hasMore && (
        <div className="text-center pt-8">
          <button
            onClick={() => loadPieces(sort, style, challenge)}
            className="px-6 py-3 bg-[var(--surface-overlay)] text-[var(--content-primary)] rounded-lg hover:bg-[var(--surface-elevated)] transition-colors"
          >
            Cargar mas
          </button>
        </div>
      )}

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
