import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowDown, ArrowDownUp, ArrowUp, Box, ChevronDown, ChevronRight, Diamond,
  Grid2x2, ImageOff, Info, Layers, PawPrint, Rainbow, Search, Sparkles, X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { pets, variants, type Variant } from '@/lib/pets'
import '../value-list.css'

export const Route = createFileRoute('/')({ component: Home })

const filters = [
  { label: 'All variants', icon: Grid2x2 },
  { label: 'Normal', icon: Box },
  { label: 'Golden', icon: Sparkles },
  { label: 'Rainbow', icon: Rainbow },
] as const

type Filter = 'All variants' | Variant
type Sort = 'catalog' | 'asc' | 'desc'
type Pet = (typeof pets)[number]

function Brand() {
  return (
    <a className="cb-brand" href="#top" aria-label="Come Back X home">
      <span className="cb-logo"><PawPrint size={20} /></span>
      <span>Come Back <b>X</b></span>
    </a>
  )
}

function PetCard({ pet, eager }: { pet: Pet; eager: boolean }) {
  const [failed, setFailed] = useState(false)

  return (
    <article className={`cb-card cb-${pet.variant.toLowerCase()}`}>
      <div className="cb-pet-art">
        <span className="cb-variant"><span />{pet.variant}</span>
        {pet.image && !failed ? (
          <img src={pet.image} alt="" width="100" height="100" loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
        ) : (
          <div className="cb-missing"><ImageOff size={26} /><span>Icon unavailable</span></div>
        )}
      </div>
      <div className="cb-card-body">
        <h3>{pet.name}</h3>
        <dl>
          <div><dt>Value</dt><dd><Diamond size={13} aria-hidden="true" />{pet.value}</dd></div>
          <div><dt>Demand</dt><dd>{pet.demand}</dd></div>
        </dl>
      </div>
    </article>
  )
}

function Home() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('All variants')
  const [sort, setSort] = useState<Sort>('catalog')
  const searchInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      const target = event.target
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey ||
        (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)))) return
      event.preventDefault()
      searchInput.current?.focus()
    }

    window.addEventListener('keydown', focusSearch)
    return () => window.removeEventListener('keydown', focusSearch)
  }, [])

  const matchingPets = pets.filter((pet) =>
    (filter === 'All variants' || pet.variant === filter) &&
    pet.name.toLowerCase().includes(query.trim().toLowerCase()),
  )

  if (sort !== 'catalog') {
    matchingPets.sort((first, second) =>
      sort === 'asc' ? first.name.localeCompare(second.name) : second.name.localeCompare(first.name),
    )
  }

  return (
    <div className="cb-site" id="top">
      <header className="cb-header">
        <div className="cb-shell cb-navbar">
          <Brand />
          <nav aria-label="Main navigation">
            <a className="cb-nav-active" href="#value-list"><Grid2x2 size={15} />Value List</a>
            <a href="#about">About</a>
          </nav>
          <span className="cb-game"><span />Pet Simulator X</span>
        </div>
      </header>

      <main className="cb-shell">
        <div className="cb-crumb"><a href="#top">Home</a><ChevronRight size={13} /><span>Value List</span></div>
        <section className="cb-hero" aria-labelledby="page-title">
          <div className="cb-hero-copy">
            <div className="cb-eyebrow"><Sparkles size={14} /> PET SIMULATOR X CATALOG</div>
            <h1 id="page-title">Come Back X<br /><span>Value List</span></h1>
            <p>Browse Huge pets and compare Normal, Golden, and Rainbow entries in one place.</p>
            <a className="cb-cta" href="#value-list">Explore Huge Pets <ArrowDown size={16} /></a>
          </div>
          <div className="cb-hero-art" aria-hidden="true">
            <div className="cb-orbit cb-orbit-outer" />
            <div className="cb-orbit cb-orbit-inner" />
            <Sparkles className="cb-hero-spark cb-spark-one" size={25} />
            <Sparkles className="cb-hero-spark cb-spark-two" size={18} />
            <Diamond className="cb-hero-spark cb-spark-three" size={12} />
            <img className="cb-hero-pet cb-hero-left" src="/img/pets/huge-forest-wyvern-normal.webp" alt="" />
            <img className="cb-hero-pet cb-hero-right" src="/img/pets/huge-storm-agony-normal.webp" alt="" />
            <img className="cb-hero-pet cb-hero-center" src="/img/pets/huge-pumpkin-cat-normal.webp" alt="" fetchPriority="high" />
          </div>
        </section>

        <section className="cb-catalog" id="value-list" aria-labelledby="catalog-title">
          <div className="cb-section-head">
            <div className="cb-heading-group">
              <span className="cb-section-icon"><PawPrint size={23} /></span>
              <div><h2 id="catalog-title">Huge Pet Catalog</h2><p>Browse all Huge pets in the Come Back X collection.</p></div>
            </div>
            <div className="cb-counts" aria-label={`${pets.length / variants.length} Huge pets and ${pets.length} entries`}>
              <span><PawPrint size={15} /><b>{pets.length / variants.length}</b> Huge Pets</span>
              <span><Layers size={15} /><b>{pets.length}</b> Entries</span>
            </div>
          </div>

          <div className="cb-controls">
            <div className="cb-control-top">
              <div className="cb-search">
                <Search size={19} aria-hidden="true" />
                <input ref={searchInput} type="search" aria-label="Search pets by name" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pets by name..." />
                {query ? <button type="button" aria-label="Clear search" onClick={() => { setQuery(''); searchInput.current?.focus() }}><X size={17} /></button> : <kbd aria-hidden="true">/</kbd>}
              </div>
              <div className="cb-sort">
                <ArrowDownUp size={16} aria-hidden="true" />
                <select aria-label="Sort pets by name" value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
                  <option value="catalog">Catalog order</option>
                  <option value="asc">Name: A–Z</option>
                  <option value="desc">Name: Z–A</option>
                </select>
                <ChevronDown size={15} aria-hidden="true" />
              </div>
            </div>
            <div className="cb-control-bottom">
              <div className="cb-filters" role="group" aria-label="Filter by variant">
                {filters.map(({ label, icon: Icon }) => (
                  <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
                    <Icon size={16} aria-hidden="true" />{label}
                  </button>
                ))}
              </div>
              <span className="cb-result-count" role="status">{matchingPets.length} {matchingPets.length === 1 ? 'entry' : 'entries'} shown</span>
            </div>
          </div>

          {matchingPets.length > 0 ? (
            <div className="cb-grid">
              {matchingPets.map((pet, index) => <PetCard key={pet.id} pet={pet} eager={index < 4} />)}
            </div>
          ) : (
            <div className="cb-empty">
              <Search size={30} />
              <h3>No pets found</h3>
              <p>Try a different name or show all variants.</p>
              <button className="cb-cta" type="button" onClick={() => { setQuery(''); setFilter('All variants'); searchInput.current?.focus() }}>Reset filters</button>
            </div>
          )}
        </section>
      </main>

      <footer className="cb-footer" id="about">
        <div className="cb-shell cb-footer-inner">
          <div><Brand /><p>An unofficial fan catalog for Pet Simulator X. Not affiliated with BIG Games or Roblox.</p></div>
          <div className="cb-footer-side"><span><Info size={15} /> Values and demand have not been published.</span><a href="#top">Back to top <ArrowUp size={15} /></a></div>
        </div>
      </footer>
    </div>
  )
}
