'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BookOpen,
  Wrench,
  FilmStrip,
  Books,
  MagnifyingGlass,
  ArrowUpRight,
  CaretDown,
  CaretRight,
  Play,
} from '@phosphor-icons/react'
import { EXTERNAL_TOOLS, getToolsByBranch } from '@/data/resources/tools'
import { DOCUMENTARIES } from '@/data/resources/documentaries'
import { GLOSSARY, getGlossaryByCategory, searchGlossary, getAllCategories } from '@/data/resources/glossary'
import { BIBLIOGRAPHY } from '@/data/resources/bibliography'
import { BRANCHES } from '@/data/hiphop-data'
import { jomorEase } from '@/lib/motion'

type Tab = 'tools' | 'documentaries' | 'glossary' | 'bibliography'

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState<Tab>('tools')
  const [selectedBranch, setSelectedBranch] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  const tabs = [
    { id: 'tools' as Tab, label: 'Herramientas', icon: Wrench },
    { id: 'documentaries' as Tab, label: 'Filmografia', icon: FilmStrip },
    { id: 'glossary' as Tab, label: 'Glosario', icon: BookOpen },
    { id: 'bibliography' as Tab, label: 'Biblioteca', icon: Books }
  ]

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="pt-16 sm:pt-20 lg:pt-24 pb-16 px-6 lg:px-12">
        <div className="max-w-[90rem] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: jomorEase }}
          >
            <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-6">
              La Biblioteca
            </span>
            <h1 className="text-[clamp(2.5rem,5vw,5.5rem)] font-extralight text-[var(--content-primary)] leading-[1.1] tracking-tight">
              Recursos{' '}
              <span className="italic text-[var(--accent)]">Esenciales</span>
            </h1>
            <div className="mt-8 max-w-xl">
              <p className="text-[var(--content-secondary)] font-light leading-relaxed">
                Documentales, herramientas, glosario y bibliografia. Todo lo que necesitas para profundizar.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: jomorEase, delay: 0.3 }}
            className="h-px bg-[var(--border-default)] mt-16 origin-left"
          />
        </div>
      </section>

      {/* Tabs */}
      <section className="px-6 lg:px-12 sticky top-0 z-20 bg-[var(--surface-base)]/80 backdrop-blur-xl border-b border-[var(--border-subtle)]">
        <div className="max-w-[90rem] mx-auto">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-5 border-b-[1px] transition-all duration-500 whitespace-nowrap text-[11px] uppercase tracking-[0.1em] font-light ${
                  activeTab === tab.id
                    ? 'border-white text-[var(--content-primary)]'
                    : 'border-transparent text-[var(--content-muted)] hover:text-[var(--content-primary)]'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 lg:px-12 py-16">
        <div className="max-w-[90rem] mx-auto">
          <AnimatePresence mode="wait">
            {activeTab === 'tools' && (
              <motion.div key="tools" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <ToolsSection selectedBranch={selectedBranch} onBranchChange={setSelectedBranch} />
              </motion.div>
            )}
            {activeTab === 'documentaries' && (
              <motion.div key="docs" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <DocumentariesSection selectedBranch={selectedBranch} onBranchChange={setSelectedBranch} />
              </motion.div>
            )}
            {activeTab === 'glossary' && (
              <motion.div key="gloss" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <GlossarySection searchQuery={searchQuery} onSearchChange={setSearchQuery} expandedCategory={expandedCategory} onCategoryToggle={setExpandedCategory} />
              </motion.div>
            )}
            {activeTab === 'bibliography' && (
              <motion.div key="biblio" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <BibliographySection />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}

// ==================== TOOLS SECTION ====================
function ToolsSection({ selectedBranch, onBranchChange }: { selectedBranch: string; onBranchChange: (branch: string) => void }) {
  const filteredTools = selectedBranch === 'all' ? EXTERNAL_TOOLS : getToolsByBranch(selectedBranch)
  const branchOptions = [{ id: 'all', label: 'Todas' }, ...BRANCHES.map(b => ({ id: b.id, label: b.title }))]

  return (
    <div>
      {/* Filter */}
      <div className="mb-12">
        <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
          Filtrar por rama
        </span>
        <div className="flex flex-wrap gap-2">
          {branchOptions.map(option => (
            <button
              key={option.id}
              onClick={() => onBranchChange(option.id)}
              className={`text-[11px] px-4 py-2 rounded-full uppercase tracking-wider font-light transition-all duration-400 ${
                selectedBranch === option.id
                  ? 'bg-white text-[var(--content-inverse)]'
                  : 'border border-[var(--border-subtle)] text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:border-[var(--border-default)]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="divide-y divide-[var(--border-subtle)]">
        {filteredTools.map((tool, index) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start justify-between py-8 gap-6"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-sm text-[var(--content-muted)] font-light">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="text-lg font-light text-[var(--content-primary)] group-hover:text-[var(--accent)] transition-colors duration-500">
                  {tool.name}
                </h3>
              </div>
              <p className="text-sm text-[var(--content-muted)] font-light ml-9 mb-3">{tool.description}</p>
              <div className="flex flex-wrap gap-2 ml-9">
                <span className={`text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-light border ${
                  tool.required
                    ? 'border-[var(--feedback-success)]/30 text-[var(--feedback-success)]'
                    : 'border-[var(--border-subtle)] text-[var(--content-muted)]'
                }`}>
                  {tool.required ? 'Obligatorio' : 'Opcional'}
                </span>
                <span className="text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-light border border-[var(--border-subtle)] text-[var(--content-muted)]">
                  {tool.level}
                </span>
                <span className="text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider font-light border border-[var(--border-subtle)] text-[var(--content-muted)]">
                  {tool.type}
                </span>
              </div>
            </div>
            <ArrowUpRight size={20} className="text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-all duration-500 mt-1 flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        ))}
      </div>
    </div>
  )
}

// ==================== DOCUMENTARIES SECTION ====================
function DocumentariesSection({ selectedBranch, onBranchChange }: { selectedBranch: string; onBranchChange: (branch: string) => void }) {
  const filteredDocs = selectedBranch === 'all' ? DOCUMENTARIES : DOCUMENTARIES.filter(d => d.requiredForBranches.includes(selectedBranch))
  const branchOptions = [{ id: 'all', label: 'Todos' }, ...BRANCHES.map(b => ({ id: b.id, label: b.title }))]

  return (
    <div>
      {/* Filter */}
      <div className="mb-12">
        <span className="text-[11px] text-[var(--content-muted)] uppercase tracking-[0.1em] block mb-4">
          Filtrar por rama
        </span>
        <div className="flex flex-wrap gap-2">
          {branchOptions.map(option => (
            <button
              key={option.id}
              onClick={() => onBranchChange(option.id)}
              className={`text-[11px] px-4 py-2 rounded-full uppercase tracking-wider font-light transition-all duration-400 ${
                selectedBranch === option.id
                  ? 'bg-white text-[var(--content-inverse)]'
                  : 'border border-[var(--border-subtle)] text-[var(--content-muted)] hover:text-[var(--content-primary)] hover:border-[var(--border-default)]'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="divide-y divide-[var(--border-subtle)]">
        {filteredDocs.map((doc, index) => (
          <div key={doc.id} className="py-10 grid grid-cols-12 gap-6 items-start">
            <div className="col-span-1 hidden md:block">
              <span className="text-sm text-[var(--content-muted)] font-light">{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className="col-span-12 md:col-span-7">
              <h3 className="text-xl font-light text-[var(--content-primary)] mb-1">{doc.title}</h3>
              <p className="text-xs text-[var(--content-muted)] font-light mb-3">{doc.year} · {doc.duration}</p>
              <p className="text-sm text-[var(--content-secondary)] font-light mb-4 leading-relaxed">{doc.description}</p>
              <div className="flex flex-wrap gap-2">
                {doc.requiredForBranches.map(branch => (
                  <span key={branch} className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                    {BRANCHES.find(b => b.id === branch)?.title || branch}
                  </span>
                ))}
              </div>
            </div>
            <div className="col-span-12 md:col-span-4 flex items-start justify-end gap-4">
              <span className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                {doc.level}
              </span>
              <a
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-light text-[var(--content-primary)] border border-[var(--border-default)] rounded-full px-5 py-2 hover:bg-white hover:text-[var(--content-inverse)] transition-all duration-500"
              >
                <Play size={14} weight="fill" />
                Ver
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ==================== GLOSSARY SECTION ====================
function GlossarySection({ searchQuery, onSearchChange, expandedCategory, onCategoryToggle }: { searchQuery: string; onSearchChange: (q: string) => void; expandedCategory: string | null; onCategoryToggle: (c: string | null) => void }) {
  const categories = getAllCategories()
  const filteredTerms = searchQuery ? searchGlossary(searchQuery) : GLOSSARY

  const categoryLabels: Record<string, string> = {
    general: 'General', mcing: 'MCing', djing: 'DJing', breaking: 'Breaking', graffiti: 'Graffiti', knowledge: 'Conocimiento'
  }

  return (
    <div>
      {/* Search */}
      <div className="mb-12">
        <div className="relative max-w-lg">
          <MagnifyingGlass size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--content-muted)]" />
          <input
            type="text"
            placeholder="Buscar termino..."
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 bg-transparent border border-[var(--border-subtle)] rounded-full text-[var(--content-primary)] text-sm font-light placeholder-[var(--content-muted)] focus:outline-none focus:border-[var(--border-default)] transition-colors duration-400"
          />
        </div>
      </div>

      {searchQuery ? (
        <div className="divide-y divide-[var(--border-subtle)]">
          {filteredTerms.length === 0 ? (
            <p className="text-[var(--content-muted)] font-light py-8">No se encontraron resultados para &ldquo;{searchQuery}&rdquo;</p>
          ) : (
            filteredTerms.map(term => (
              <div key={term.term} className="py-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-[var(--content-primary)] font-light text-lg">{term.term}</h3>
                    <p className="text-sm text-[var(--content-secondary)] font-light mt-1 leading-relaxed">{term.definition}</p>
                    {term.relatedTerms && term.relatedTerms.length > 0 && (
                      <p className="text-[10px] text-[var(--content-muted)] mt-3 uppercase tracking-wider">
                        Relacionado: {term.relatedTerms.join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light flex-shrink-0">
                    {categoryLabels[term.category] || term.category}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="divide-y divide-[var(--border-subtle)]">
          {categories.map(category => {
            const terms = getGlossaryByCategory(category)
            const isExpanded = expandedCategory === category

            return (
              <div key={category}>
                <button
                  onClick={() => onCategoryToggle(isExpanded ? null : category)}
                  className="w-full flex items-center justify-between py-6 group"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-light text-[var(--content-primary)] group-hover:text-[var(--accent)] transition-colors duration-500">
                      {categoryLabels[category] || category}
                    </span>
                    <span className="text-xs text-[var(--content-muted)] font-light">{terms.length}</span>
                  </div>
                  {isExpanded ? (
                    <CaretDown size={16} className="text-[var(--content-muted)]" />
                  ) : (
                    <CaretRight size={16} className="text-[var(--content-muted)]" />
                  )}
                </button>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: jomorEase }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-6 space-y-4">
                        {terms.map(term => (
                          <div key={term.term} className="border-l border-[var(--border-subtle)] pl-6 py-2">
                            <h4 className="text-[var(--content-primary)] font-light">{term.term}</h4>
                            <p className="text-sm text-[var(--content-muted)] font-light mt-0.5">{term.definition}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

// ==================== BIBLIOGRAPHY SECTION ====================
function BibliographySection() {
  const typeLabels: Record<string, string> = { book: 'Libro', article: 'Articulo', archive: 'Archivo', documentary: 'Documental', website: 'Web' }

  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      {BIBLIOGRAPHY.map((entry, index) => (
        <a
          key={index}
          href={entry.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start justify-between py-8 gap-6"
        >
          <div className="flex items-start gap-6 flex-1 min-w-0">
            <span className="text-sm text-[var(--content-muted)] font-light mt-0.5">{String(index + 1).padStart(2, '0')}</span>
            <div className="min-w-0">
              <h3 className="text-lg font-light text-[var(--content-primary)] group-hover:text-[var(--accent)] transition-colors duration-500 truncate">
                {entry.title}
              </h3>
              {entry.author && (
                <p className="text-xs text-[var(--content-muted)] font-light mt-1">
                  {entry.author} {entry.year && `(${entry.year})`}
                </p>
              )}
              <p className="text-sm text-[var(--content-secondary)] font-light mt-2 leading-relaxed">{entry.description}</p>
              <span className="inline-block mt-3 text-[10px] px-2.5 py-1 border border-[var(--border-subtle)] text-[var(--content-muted)] rounded-full uppercase tracking-wider font-light">
                {typeLabels[entry.type]}
              </span>
            </div>
          </div>
          <ArrowUpRight size={20} className="text-[var(--content-muted)] group-hover:text-[var(--accent)] transition-all duration-500 mt-1 flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      ))}
    </div>
  )
}
