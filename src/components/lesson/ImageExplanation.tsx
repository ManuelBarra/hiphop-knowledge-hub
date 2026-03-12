'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Images, X, CaretLeft, CaretRight, ArrowsOut } from '@phosphor-icons/react'

// ════════════════════════════════════════════════════════════════
// TYPES
// ════════════════════════════════════════════════════════════════

export interface ImageData {
  imageUrl: string
  caption: string
  alt: string
}

interface ImageExplanationProps {
  images: ImageData[]
  className?: string
}

// ════════════════════════════════════════════════════════════════
// COMPONENT
// ════════════════════════════════════════════════════════════════

export default function ImageExplanation({ images, className = '' }: ImageExplanationProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  if (images.length === 0) return null

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const goToPrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1)
    }
  }

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1)
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        <Images size={20} className="text-[var(--element-graffiti)]" weight="duotone" />
        <h3 className="text-sm font-medium text-[var(--content-secondary)] uppercase tracking-wider">
          Visuales
        </h3>
      </div>

      {/* Image Grid */}
      <div className={`grid gap-3 ${images.length === 1 ? 'grid-cols-1' : images.length === 2 ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-3'}`}>
        {images.map((image, index) => (
          <motion.button
            key={index}
            onClick={() => openLightbox(index)}
            className="group relative aspect-video rounded-xl overflow-hidden bg-[var(--surface-raised)] border border-[var(--border-default)] hover:border-[var(--accent)]/50 transition-colors"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <img
              src={image.imageUrl}
              alt={image.alt}
              className="w-full h-full object-cover"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowsOut size={24} className="text-[var(--content-primary)]" />
              </div>
            </div>

            {/* Caption preview */}
            <div className="absolute bottom-0 inset-x-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-xs text-[var(--content-primary)]/80 line-clamp-1">{image.caption}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 p-2 text-[var(--content-primary)]/70 hover:text-[var(--content-primary)] transition-colors z-10"
            >
              <X size={24} />
            </button>

            {/* Navigation - Previous */}
            {images.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); goToPrev() }}
                className="absolute left-4 p-3 text-[var(--content-primary)]/70 hover:text-[var(--content-primary)] bg-[var(--border-default)] hover:bg-[var(--border-strong)] rounded-full transition-colors z-10"
              >
                <CaretLeft size={24} />
              </button>
            )}

            {/* Main image */}
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-5xl max-h-[85vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={images[selectedIndex].imageUrl}
                alt={images[selectedIndex].alt}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
              <div className="mt-4 text-center">
                <p className="text-[var(--content-primary)] text-sm">{images[selectedIndex].caption}</p>
                <p className="text-[var(--content-primary)]/50 text-xs mt-1">
                  {selectedIndex + 1} / {images.length}
                </p>
              </div>
            </motion.div>

            {/* Navigation - Next */}
            {images.length > 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); goToNext() }}
                className="absolute right-4 p-3 text-[var(--content-primary)]/70 hover:text-[var(--content-primary)] bg-[var(--border-default)] hover:bg-[var(--border-strong)] rounded-full transition-colors z-10"
              >
                <CaretRight size={24} />
              </button>
            )}

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => { e.stopPropagation(); setSelectedIndex(index) }}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === selectedIndex ? 'bg-white' : 'bg-white/30 hover:bg-[var(--border-subtle)]0'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
