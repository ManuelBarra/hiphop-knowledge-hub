'use client';

import { useState, useRef, useEffect, useCallback, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, HelpCircle, Save, Loader2, Check, X } from 'lucide-react';

import type { SprayCanvasRef, ToolType } from '@/components/graffiti/SprayCanvas';
const SprayCanvas = dynamic(() => import('@/components/graffiti/SprayCanvas'), { ssr: false });
import CapSelector from '@/components/graffiti/CapSelector';
import ColorPalette from '@/components/graffiti/ColorPalette';
import DistanceIndicator from '@/components/graffiti/DistanceIndicator';
import CanvasToolbar, { ShortcutsModal } from '@/components/graffiti/CanvasToolbar';
import BackgroundSelector from '@/components/graffiti/BackgroundSelector';

import { type CapType, getCap, getCapByShortcut } from '@/data/spray-caps';
import { getDefaultColor } from '@/data/spray-colors';
import {
  DEFAULT_DISTANCE,
  MIN_DISTANCE,
  MAX_DISTANCE,
  DISTANCE_STEP,
} from '@/lib/spray-engine';
import type { GraffitiBackground } from '@/types';
import { GraffitiAudio } from '@/lib/graffiti-audio';

type GraffitiStyle = 'tag' | 'throwup' | 'piece' | 'wildstyle' | 'character';
type Step = 'select-background' | 'draw';

const styleOptions: { value: GraffitiStyle; label: string }[] = [
  { value: 'tag', label: 'Tag' },
  { value: 'throwup', label: 'Throw-up' },
  { value: 'piece', label: 'Pieza' },
  { value: 'wildstyle', label: 'Wildstyle' },
  { value: 'character', label: 'Character' },
];

function GraffitiCreateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const challenge = searchParams.get('challenge');

  // Step flow
  const [step, setStep] = useState<Step>('select-background');
  const [selectedBackground, setSelectedBackground] = useState<GraffitiBackground | null>(null);

  // Canvas ref
  const canvasRef = useRef<SprayCanvasRef>(null);

  // Tool state
  const [selectedCap, setSelectedCap] = useState<CapType>('thin');
  const [selectedColor, setSelectedColor] = useState(getDefaultColor());
  const [distance, setDistance] = useState(DEFAULT_DISTANCE);
  const [activeTool, setActiveTool] = useState<ToolType>('spray');
  const [blendMode, setBlendMode] = useState<GlobalCompositeOperation>('source-over');

  // View state
  const [showGrid, setShowGrid] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const zoomCursorRef = useRef({ x: 50, y: 50 });

  // Gradient state
  const [gradientColor, setGradientColor] = useState<string | undefined>(undefined);

  // Drip + audio state
  const [dripEnabled, setDripEnabled] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const audioRef = useRef<GraffitiAudio | null>(null);

  const ensureAudio = useCallback((): GraffitiAudio => {
    if (!audioRef.current) audioRef.current = new GraffitiAudio();
    return audioRef.current;
  }, []);

  // UI state
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showMobilePanel, setShowMobilePanel] = useState<'caps' | 'colors' | null>(null);

  // Save modal state
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [pieceTitle, setPieceTitle] = useState('');
  const [pieceStyle, setPieceStyle] = useState<GraffitiStyle>('piece');
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Update undo/redo state
  const updateHistoryState = useCallback(() => {
    if (canvasRef.current) {
      setCanUndo(canvasRef.current.canUndo());
      setCanRedo(canvasRef.current.canRedo());
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(updateHistoryState, 100);
    return () => clearInterval(interval);
  }, [updateHistoryState]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      const key = e.key.toLowerCase();

      if ((e.ctrlKey || e.metaKey) && key === 'z' && !e.shiftKey) {
        e.preventDefault();
        canvasRef.current?.undo();
        updateHistoryState();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && (key === 'y' || (key === 'z' && e.shiftKey))) {
        e.preventDefault();
        canvasRef.current?.redo();
        updateHistoryState();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && key === 's') {
        e.preventDefault();
        handleOpenSaveModal();
        return;
      }

      if (key === 'g' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShowGrid(prev => !prev);
        return;
      }

      if (key === 'delete' || key === 'backspace') {
        e.preventDefault();
        canvasRef.current?.clear();
        updateHistoryState();
        return;
      }

      if (key === '+' || key === '=') {
        e.preventDefault();
        setDistance(prev => Math.min(MAX_DISTANCE, prev + DISTANCE_STEP));
        return;
      }

      if (key === '-') {
        e.preventDefault();
        setDistance(prev => Math.max(MIN_DISTANCE, prev - DISTANCE_STEP));
        return;
      }

      if (key >= '1' && key <= '6') {
        e.preventDefault();
        const cap = getCapByShortcut(key);
        if (cap) {
          setSelectedCap(cap.type);
        }
        return;
      }

      if (key === 'a' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        handleZoomIn();
        return;
      }

      if (key === 'z' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        handleZoomOut();
        return;
      }

      if (key === 's' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setActiveTool('spray');
        return;
      }

      if (key === 'f' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setActiveTool('fill');
        return;
      }

      if (key === 'e' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setActiveTool('eraser');
        return;
      }

      if (key === 'l' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setActiveTool('line');
        return;
      }

      if (key === 'i' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setActiveTool('eyedropper');
        return;
      }

      if (key === 'd' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setDripEnabled(prev => !prev);
        return;
      }

      if (key === 'm' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setAudioMuted(prev => {
          const next = !prev;
          audioRef.current?.setMuted(next);
          return next;
        });
        return;
      }

      if (key === '?' || (e.shiftKey && key === '/')) {
        e.preventDefault();
        setShowShortcuts(true);
        return;
      }

      if (key === 'escape') {
        setShowShortcuts(false);
        setShowMobilePanel(null);
        setShowSaveModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [updateHistoryState]);

  // Scroll wheel: Ctrl = zoom toward cursor, Alt = distance
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        setZoomOrigin({ ...zoomCursorRef.current });
        const delta = e.deltaY > 0 ? -0.1 : 0.1;
        setZoom(prev => Math.max(0.25, Math.min(3, prev + delta)));
        return;
      }
      if (e.altKey) {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -DISTANCE_STEP : DISTANCE_STEP;
        setDistance(prev => Math.max(MIN_DISTANCE, Math.min(MAX_DISTANCE, prev + delta)));
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, []);

  // Handlers
  const handleUndo = () => {
    canvasRef.current?.undo();
    updateHistoryState();
  };

  const handleRedo = () => {
    canvasRef.current?.redo();
    updateHistoryState();
  };

  const handleClear = () => {
    canvasRef.current?.clear();
    updateHistoryState();
  };

  const handleDownload = () => {
    canvasRef.current?.save();
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(2, prev + 0.25));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(0.25, prev - 0.25));
  };

  const handleZoomReset = () => {
    setZoom(1);
  };

  const handleOpenSaveModal = () => {
    if (canvasRef.current?.isEmpty()) {
      setSaveError('Dibuja algo antes de guardar');
      setTimeout(() => setSaveError(null), 3000);
      return;
    }
    setShowSaveModal(true);
    setSaveError(null);
  };

  /** Genera un thumbnail comprimido (400px wide, JPEG 70%) a partir de un data URL */
  const generateThumbnail = (dataUrl: string, maxWidth = 400): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const ratio = maxWidth / img.width;
        const thumbW = maxWidth;
        const thumbH = Math.round(img.height * ratio);
        const canvas = document.createElement('canvas');
        canvas.width = thumbW;
        canvas.height = thumbH;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(img, 0, 0, thumbW, thumbH);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = () => resolve(dataUrl); // fallback a la imagen original
      img.src = dataUrl;
    });
  };

  const handleSaveToGallery = async () => {
    if (!pieceTitle.trim()) {
      setSaveError('Ingresa un titulo para tu pieza');
      return;
    }

    const imageData = canvasRef.current?.getImageData();
    if (!imageData) {
      setSaveError('Error al obtener la imagen');
      return;
    }

    setIsSaving(true);
    setSaveError(null);

    try {
      // Generar thumbnail comprimido (400px wide, JPEG ~70%)
      const thumbnail = await generateThumbnail(imageData);

      const response = await fetch('/api/graffiti', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: pieceTitle.trim(),
          imageData,
          thumbnail,
          style: pieceStyle,
          challenge: challenge || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Error al guardar');
      }

      setSaveSuccess(true);

      // Redirect to gallery after short delay
      setTimeout(() => {
        router.push('/graffiti');
      }, 1500);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Error al guardar la pieza');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    zoomCursorRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    };
  };

  const currentCap = getCap(selectedCap);

  // Step 1: background selector
  if (step === 'select-background') {
    return (
      <BackgroundSelector
        onSelect={(bg) => {
          setSelectedBackground(bg);
          setStep('draw');
        }}
        onSkip={() => {
          setSelectedBackground(null);
          setStep('draw');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[var(--surface-base)] flex flex-col">
      {/* Top Navigation */}
      <header className="flex items-center justify-between px-4 py-3 bg-[var(--surface-raised)] backdrop-blur-md border-b border-[var(--border-default)]">
        <Link
          href="/graffiti"
          className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline">Volver a Galeria</span>
        </Link>

        <div className="flex items-center gap-2">
          {challenge && (
            <span className="text-xs px-2 py-1 bg-[var(--accent)]/20 text-[var(--accent)] rounded-full">
              Reto: {challenge}
            </span>
          )}
          {selectedBackground && (
            <span className="text-xs px-2 py-1 bg-[var(--surface-overlay)] text-[var(--content-primary)] rounded-full hidden sm:inline">
              {selectedBackground.name}
            </span>
          )}
          <h1 className="text-lg font-bold text-[var(--content-primary)]">
            Crear Pieza
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenSaveModal}
            className="flex items-center gap-2 px-3 py-1.5 bg-[var(--accent)] text-[var(--content-inverse)] rounded-lg hover:opacity-90 transition-opacity font-medium text-sm"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">Publicar</span>
          </button>
          <button
            onClick={() => setShowShortcuts(true)}
            className="flex items-center gap-2 text-[var(--content-secondary)] hover:text-[var(--content-primary)] transition-colors p-2"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Toolbar */}
      <CanvasToolbar
        onUndo={handleUndo}
        onRedo={handleRedo}
        onClear={handleClear}
        onSave={handleDownload}
        onToggleGrid={() => setShowGrid(prev => !prev)}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onZoomReset={handleZoomReset}
        onShowShortcuts={() => setShowShortcuts(true)}
        onApplyOutline={() => { canvasRef.current?.applyOutline(); updateHistoryState(); }}
        onApplyDropShadow={() => { canvasRef.current?.applyDropShadow(); updateHistoryState(); }}
        canUndo={canUndo}
        canRedo={canRedo}
        showGrid={showGrid}
        zoom={zoom}
        activeTool={activeTool}
        onToolChange={setActiveTool}
        blendMode={blendMode}
        onBlendModeChange={setBlendMode}
        dripEnabled={dripEnabled}
        onToggleDrip={() => setDripEnabled(prev => !prev)}
        audioMuted={audioMuted}
        onToggleAudio={() => {
          const next = !audioMuted;
          setAudioMuted(next);
          audioRef.current?.setMuted(next);
        }}
      />

      {/* Error Toast */}
      <AnimatePresence>
        {saveError && !showSaveModal && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-1/2 -translate-x-1/2 z-50 px-4 py-2 bg-red-500 text-[var(--content-primary)] rounded-lg shadow-lg"
          >
            {saveError}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Caps (Desktop) */}
        <aside className="hidden lg:block w-64 p-4 bg-[var(--surface-raised)] border-r border-[var(--border-default)] overflow-y-auto">
          <CapSelector
            selectedCap={selectedCap}
            onSelectCap={setSelectedCap}
          />
        </aside>

        {/* Canvas Area */}
        <main className="flex-1 flex flex-col min-w-0 relative overflow-hidden" onMouseMove={handleCanvasMouseMove}>
          {/* Blurred location atmosphere behind the canvas */}
          {selectedBackground && (
            <div
              className="absolute inset-0 bg-cover bg-center scale-110"
              style={{
                backgroundImage: `url(${selectedBackground.imageUrl})`,
                filter: 'blur(12px) brightness(0.35)',
              }}
            />
          )}

          <div className="relative flex-1 flex items-center justify-center p-4 overflow-auto">
            <SprayCanvas
              ref={canvasRef}
              width={1920}
              height={1080}
              cap={currentCap}
              color={selectedColor}
              distance={distance}
              showGrid={showGrid}
              zoom={zoom}
              className="max-w-full"
              backgroundImageUrl={selectedBackground?.imageUrl}
              activeTool={activeTool}
              blendMode={blendMode}
              gradientColor={gradientColor}
              zoomOrigin={zoomOrigin}
              dripEnabled={dripEnabled}
              onColorPicked={(hex) => {
                setSelectedColor(hex);
                setActiveTool('spray');
              }}
              onDrawStart={() => {
                if (!audioMuted) ensureAudio().startSpray(distance);
              }}
              onDrawEnd={() => {
                audioRef.current?.stopSpray();
              }}
            />
          </div>

          <div className="px-4 py-3 bg-[var(--surface-raised)] border-t border-[var(--border-default)]">
            <DistanceIndicator
              distance={distance}
              onDistanceChange={setDistance}
            />
          </div>
        </main>

        {/* Right Panel - Colors (Desktop) */}
        <aside className="hidden lg:block w-72 p-4 bg-[var(--surface-raised)] border-l border-[var(--border-default)] overflow-y-auto">
          <ColorPalette
            selectedColor={selectedColor}
            onSelectColor={setSelectedColor}
            gradientColor={gradientColor}
            onSelectGradient={setGradientColor}
          />
        </aside>
      </div>

      {/* Mobile Bottom Tabs */}
      <div className="lg:hidden flex border-t border-[var(--border-default)]">
        <button
          onClick={() => setShowMobilePanel(showMobilePanel === 'caps' ? null : 'caps')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors
            ${showMobilePanel === 'caps' ? 'bg-[var(--surface-overlay)] text-[var(--content-primary)]' : 'bg-[var(--surface-raised)] text-[var(--content-secondary)]'}`}
        >
          Caps
        </button>
        <button
          onClick={() => setShowMobilePanel(showMobilePanel === 'colors' ? null : 'colors')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors
            ${showMobilePanel === 'colors' ? 'bg-[var(--surface-overlay)] text-[var(--content-primary)]' : 'bg-[var(--surface-raised)] text-[var(--content-secondary)]'}`}
        >
          Colores
        </button>
      </div>

      {/* Mobile Panel Overlay */}
      <AnimatePresence>
        {showMobilePanel && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="lg:hidden fixed bottom-12 left-0 right-0 max-h-[50vh] bg-[var(--surface-raised)] border-t border-[var(--border-strong)] overflow-y-auto z-40"
          >
            <div className="p-4">
              {showMobilePanel === 'caps' && (
                <CapSelector
                  selectedCap={selectedCap}
                  onSelectCap={(cap) => {
                    setSelectedCap(cap);
                    setShowMobilePanel(null);
                  }}
                />
              )}
              {showMobilePanel === 'colors' && (
                <ColorPalette
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                  gradientColor={gradientColor}
                  onSelectGradient={setGradientColor}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shortcuts Modal */}
      <AnimatePresence>
        {showShortcuts && (
          <ShortcutsModal
            isOpen={showShortcuts}
            onClose={() => setShowShortcuts(false)}
          />
        )}
      </AnimatePresence>

      {/* Save Modal */}
      <AnimatePresence>
        {showSaveModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => !isSaving && setShowSaveModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              className="bg-[var(--surface-raised)] rounded-2xl p-6 w-full max-w-md border border-[var(--border-strong)]"
            >
              {saveSuccess ? (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 10 }}
                    className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                  >
                    <Check className="w-8 h-8 text-[var(--content-primary)]" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-[var(--content-primary)] mb-2">Pieza Publicada</h3>
                  <p className="text-[var(--content-secondary)]">+50 XP en Graffiti</p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-[var(--content-primary)]">Publicar Pieza</h3>
                    <button
                      onClick={() => setShowSaveModal(false)}
                      disabled={isSaving}
                      className="text-[var(--content-secondary)] hover:text-[var(--content-primary)] disabled:opacity-50"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[var(--content-primary)] mb-2">
                        Titulo de la pieza
                      </label>
                      <input
                        type="text"
                        value={pieceTitle}
                        onChange={e => setPieceTitle(e.target.value)}
                        placeholder="Mi pieza increible"
                        disabled={isSaving}
                        className="w-full px-4 py-3 bg-[var(--surface-overlay)] border border-[var(--border-strong)] rounded-lg text-[var(--content-primary)] placeholder-zinc-500 focus:outline-none focus:border-[var(--accent)] disabled:opacity-50"
                        maxLength={50}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[var(--content-primary)] mb-2">
                        Estilo
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {styleOptions.map(option => (
                          <button
                            key={option.value}
                            onClick={() => setPieceStyle(option.value)}
                            disabled={isSaving}
                            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 ${
                              pieceStyle === option.value
                                ? 'bg-[var(--accent)] text-[var(--content-inverse)]'
                                : 'bg-[var(--surface-overlay)] text-[var(--content-primary)] hover:bg-[var(--surface-elevated)]'
                            }`}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {challenge && (
                      <div className="p-3 bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded-lg">
                        <p className="text-sm text-[var(--accent)]">
                          Esta pieza participara en el reto: <strong>{challenge}</strong>
                        </p>
                      </div>
                    )}

                    {saveError && (
                      <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                        <p className="text-sm text-red-400">{saveError}</p>
                      </div>
                    )}

                    <button
                      onClick={handleSaveToGallery}
                      disabled={isSaving || !pieceTitle.trim()}
                      className="w-full py-3 bg-[var(--accent)] text-[var(--content-inverse)] font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Publicando...
                        </>
                      ) : (
                        <>
                          <Save className="w-5 h-5" />
                          Publicar en Galeria
                        </>
                      )}
                    </button>

                    <p className="text-xs text-[var(--content-secondary)] text-center">
                      Ganaras 50 XP al publicar tu pieza
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GraffitiCreatePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[var(--surface-base)] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[var(--accent)]" />
      </div>
    }>
      <GraffitiCreateContent />
    </Suspense>
  );
}
