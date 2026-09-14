import { useEffect, useRef, useState } from 'react';
import { useNavigate } from "react-router";
import { Search, X, Gamepad2, BookOpen, Tag, FileText, ChevronRight } from 'lucide-react';
import { searchNevaFind, type SearchResult } from '@/lib/search-index';
interface SearchDropdownProps {
  onClose: () => void;
}
const typeIcon = {
  category: Tag,
  guide: BookOpen,
  page: FileText,
  product: Gamepad2
};
const typeLabel = {
  category: 'Category',
  guide: 'Guide',
  page: 'Page',
  product: 'Product'
};
const platformColor = {
  playstation: 'text-primary',
  xbox: 'text-accent',
  both: 'text-muted-foreground'
};
export default function SearchDropdown({
  onClose
}: SearchDropdownProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Run search on query change
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setActiveIndex(-1);
      return;
    }
    const found = searchNevaFind(trimmed);
    setResults(found);
    setActiveIndex(-1);
  }, [query]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex(i => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = activeIndex >= 0 ? results[activeIndex] : results[0];
      if (target) navigateTo(target.href);
    }
  }
  function navigateTo(href: string) {
    onClose();
    navigate(href);
  }

  // Scroll active item into view
  useEffect(() => {
    if (activeIndex < 0 || !listRef.current) return;
    const item = listRef.current.children[activeIndex] as HTMLElement | undefined;
    item?.scrollIntoView({
      block: 'nearest'
    });
  }, [activeIndex]);
  const showResults = results.length > 0;
  const showEmpty = query.trim().length >= 2 && results.length === 0;
  return <div className="pb-3 pt-1">
      {/* Input row */}
      <div className="relative flex items-center">
        <Search size={16} className="absolute left-4 text-muted-foreground pointer-events-none" />
        <input ref={inputRef} type="search" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={handleKeyDown} placeholder="Search PS5, Xbox, games, controllers, headsets..." aria-label="Search NevaFind" aria-autocomplete="list" aria-expanded={showResults} aria-controls="search-results-list" aria-activedescendant={activeIndex >= 0 ? `search-result-${activeIndex}` : undefined} className="w-full pl-10 pr-10 py-2.5 rounded-full border border-border bg-muted text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition" />
        {query && <button onClick={() => {
        setQuery('');
        inputRef.current?.focus();
      }} aria-label="Clear search" className="absolute right-3 p-1 rounded-full text-muted-foreground hover:text-foreground transition-colors">
            <X size={14} />
          </button>}
      </div>

      {/* Results dropdown */}
      {(showResults || showEmpty) && <div className="mt-2 rounded-xl border border-border bg-card shadow-xl shadow-black/40 overflow-hidden" role="region" aria-label="Search results">
          {showResults && <ul id="search-results-list" ref={listRef} role="listbox" aria-label="Search results" className="max-h-80 overflow-y-auto divide-y divide-border/50">
              {results.map((result, i) => {
          const Icon = typeIcon[result.type];
          const isActive = i === activeIndex;
          return <li key={result.id} id={`search-result-${i}`} role="option" aria-selected={isActive}>
                    <button onClick={() => navigateTo(result.href)} onMouseEnter={() => setActiveIndex(i)} className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-150 ${isActive ? 'bg-muted' : 'hover:bg-muted/60'}`}>
                      {/* Icon */}
                      <span className={`shrink-0 ${result.platform ? platformColor[result.platform] : 'text-muted-foreground'}`}>
                        <Icon size={16} />
                      </span>

                      {/* Text */}
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-semibold text-foreground truncate">
                          {result.title}
                        </span>
                        <span className="block text-xs text-muted-foreground truncate mt-0.5">
                          {result.description}
                        </span>
                      </span>

                      {/* Type badge + arrow */}
                      <span className="shrink-0 flex items-center gap-1.5">
                        <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-background border border-border text-muted-foreground font-medium">
                          {typeLabel[result.type]}
                        </span>
                        <ChevronRight size={14} className="text-muted-foreground" />
                      </span>
                    </button>
                  </li>;
        })}
            </ul>}

          {showEmpty && <div className="px-4 py-6 text-center">
              <p className="text-sm text-muted-foreground">
                No results for <span className="text-foreground font-medium">"{query}"</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Try searching for PS5, Xbox, controllers, headsets, or guides.
              </p>
            </div>}

          {/* Footer hint */}
          {showResults && <div className="px-4 py-2 border-t border-border/50 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {results.length} result{results.length !== 1 ? 's' : ''}
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                ↑↓ navigate · Enter to go · Esc to close
              </span>
            </div>}
        </div>}
    </div>;
}
