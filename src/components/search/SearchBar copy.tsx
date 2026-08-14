"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { searchDocs } from "@/services/searchService";

type SearchItem = {
  id: number;
  title: string;
  description: string;
  category: string;
  url: string;
};

export default function SearchBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  
  const [recent, setRecent] = useState<SearchItem[]>([]);
  const [favorites, setFavorites] = useState<SearchItem[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const listRef = useRef<HTMLDivElement>(null);
  // Ref to track the active keyboard-selected item for auto-scrolling
  const activeItemRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const savedRecent = localStorage.getItem("search_recent");
    const savedFavorites = localStorage.getItem("search_favorites");
    if (savedRecent) setRecent(JSON.parse(savedRecent));
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
  }, []);

  // Lock body scroll when search modal is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const updateRecent = (newRecent: SearchItem[]) => {
    setRecent(newRecent);
    localStorage.setItem("search_recent", JSON.stringify(newRecent));
  };

  const updateFavorites = (newFavorites: SearchItem[]) => {
    setFavorites(newFavorites);
    localStorage.setItem("search_favorites", JSON.stringify(newFavorites));
  };

  useEffect(() => {
    const fetchResults = async () => {
      const data = await searchDocs(query);
      setResults(data as SearchItem[]);
      setSelectedIndex(0);
    };
    fetchResults();
  }, [query]);

  const currentItems = useMemo(() => {
    if (!query.trim()) {
      return [...favorites, ...recent];
    }
    return results;
  }, [query, favorites, recent, results]);

  // Auto-scroll to the selected item when using arrow keys
  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") {
        setOpen(false);
      }

      if (!open) return;

      if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((prev) => (prev < currentItems.length - 1 ? prev + 1 : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : currentItems.length - 1));
      } else if (event.key === "Enter" && currentItems.length > 0) {
        event.preventDefault();
        const selected = currentItems[selectedIndex];
        if (selected) {
          handleItemClick(selected);
          window.location.href = selected.url;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, currentItems, selectedIndex]);

  const handleItemClick = (item: SearchItem) => {
    const filtered = recent.filter((r) => r.id !== item.id);
    updateRecent([item, ...filtered].slice(0, 5));
    setOpen(false);
  };

  const removeRecent = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    updateRecent(recent.filter((r) => r.id !== id));
  };

  const removeFavorite = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    updateFavorites(favorites.filter((f) => f.id !== id));
  };

  const toggleFavorite = (e: React.MouseEvent, item: SearchItem) => {
    e.preventDefault();
    e.stopPropagation();
    const exists = favorites.some((f) => f.id === item.id);
    if (exists) {
      updateFavorites(favorites.filter((f) => f.id !== item.id));
    } else {
      updateFavorites([...favorites, item]);
    }
  };

  const groupedResults = useMemo(() => {
    return results.reduce((acc, item) => {
      const cat = item.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(item);
      return acc;
    }, {} as Record<string, SearchItem[]>);
  }, [results]);

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    const parts = text.split(new RegExp(`(${highlight})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === highlight.toLowerCase() ? (
        <span key={i} className="text-orange-400 font-semibold">{part}</span>
      ) : (
        part
      )
    );
  };

  let itemGlobalIndex = -1;

  return (
    <>
      {/* Search Button matching Home Page styling */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex h-16 w-full items-center gap-3 rounded-3xl border border-cyan-500/30 px-6 text-left shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition hover:border-cyan-400/60 cursor-pointer"
      >
        <svg className="h-5 w-5 shrink-0 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="flex-1 text-sm text-slate-400 font-medium">
          Search ANZSCO code, occupation, or keyword...
        </span>
        <kbd className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-400 sm:inline-flex">
          Ctrl K
        </kbd>
      </button>

      {/* Search Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/70 px-4 pt-[22vh] backdrop-blur-md"
          onMouseDown={() => setOpen(false)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-[1.5rem] border border-cyan-500/30 bg-[#0B1422] shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
            onMouseDown={(event) => event.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className="flex h-[68px] items-center gap-3 border-b border-white/10 px-5">
              <svg className="h-5 w-5 shrink-0 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>

              <input
                autoFocus
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search docs..."
                className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-slate-500"
              />

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-slate-500 transition hover:bg-white/10 hover:text-slate-300 cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Content Area */}
            <div ref={listRef} className="max-h-[380px] overflow-y-auto p-4 space-y-6">
              {!query.trim() ? (
                <div className="space-y-5">
                  {favorites.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="px-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Favorite
                      </h3>
                      <div className="space-y-1">
                        {favorites.map((item) => {
                          itemGlobalIndex++;
                          const isActive = itemGlobalIndex === selectedIndex;
                          return (
                            <a
                              key={item.id}
                              ref={isActive ? activeItemRef : null}
                              href={item.url}
                              onClick={() => handleItemClick(item)}
                              onMouseEnter={() => setSelectedIndex(itemGlobalIndex)}
                              className={`group flex items-center justify-between rounded-xl px-3 py-3 transition cursor-pointer border ${
                                isActive ? "bg-white/10 border-white/20" : "bg-white/[0.03] border-white/5 hover:bg-white/[0.07]"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-amber-400 text-sm">★</span>
                                <span className="text-sm font-medium text-slate-200 group-hover:text-white">
                                  {item.title}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => removeFavorite(e, item.id)}
                                className="text-slate-500 hover:text-red-400 p-1.5 rounded-lg transition hover:bg-white/5"
                                title="Remove"
                              >
                                ✕
                              </button>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {recent.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="px-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Recent
                      </h3>
                      <div className="space-y-1">
                        {recent.map((item) => {
                          itemGlobalIndex++;
                          const isActive = itemGlobalIndex === selectedIndex;
                          const isFav = favorites.some((f) => f.id === item.id);
                          return (
                            <a
                              key={item.id}
                              ref={isActive ? activeItemRef : null}
                              href={item.url}
                              onClick={() => handleItemClick(item)}
                              onMouseEnter={() => setSelectedIndex(itemGlobalIndex)}
                              className={`group flex items-center justify-between rounded-xl px-3 py-2.5 transition cursor-pointer border ${
                                isActive ? "bg-white/10 border-white/20" : "bg-transparent border-transparent hover:bg-white/5"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-slate-400">🕒</span>
                                <span className="text-sm font-medium text-slate-200 group-hover:text-white">
                                  {item.title}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={(e) => toggleFavorite(e, item)}
                                  className={`p-1.5 rounded-lg transition ${isFav ? "text-amber-400" : "text-slate-500 hover:text-slate-300 hover:bg-white/5"}`}
                                  title="Favorite"
                                >
                                  {isFav ? "★" : "☆"}
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => removeRecent(e, item.id)}
                                  className="text-slate-500 hover:text-red-400 p-1.5 rounded-lg transition hover:bg-white/5"
                                  title="Remove"
                                >
                                  ✕
                                </button>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {recent.length === 0 && favorites.length === 0 && (
                    <div className="flex min-h-[220px] items-center justify-center text-center">
                      <p className="text-xs text-slate-500">No recent searches</p>
                    </div>
                  )}
                </div>
              ) : (
                results.length === 0 ? (
                  <div className="flex min-h-[240px] items-center justify-center text-center">
                    <p className="text-sm text-slate-300">No results found for "{query}"</p>
                  </div>
                ) : (
                  Object.entries(groupedResults).map(([category, items]) => (
                    <div key={category} className="space-y-2">
                      <h3 className="px-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        {category}
                      </h3>
                      <div className="space-y-1">
                        {items.map((item) => {
                          itemGlobalIndex++;
                          const isActive = itemGlobalIndex === selectedIndex;
                          const isFav = favorites.some((f) => f.id === item.id);
                          return (
                            <a
                              key={item.id}
                              ref={isActive ? activeItemRef : null}
                              href={item.url}
                              onClick={() => handleItemClick(item)}
                              onMouseEnter={() => setSelectedIndex(itemGlobalIndex)}
                              className={`group flex items-center justify-between rounded-xl px-3 py-2.5 transition cursor-pointer border ${
                                isActive ? "bg-white/10 border-white/20" : "bg-transparent border-transparent hover:bg-white/5"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-slate-400 group-hover:text-orange-400 font-mono text-xs">
                                  #
                                </div>
                                <div>
                                  <h4 className="text-sm font-medium text-slate-200 group-hover:text-white">
                                    {highlightText(item.title, query)}
                                  </h4>
                                  <p className="text-xs text-slate-500 line-clamp-1">
                                    {highlightText(item.description, query)}
                                  </p>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => toggleFavorite(e, item)}
                                className={`p-1.5 rounded-lg transition ${isFav ? "text-amber-400" : "text-slate-500 hover:text-slate-300 hover:bg-white/5"}`}
                                title="Favorite"
                              >
                                {isFav ? "★" : "☆"}
                              </button>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-5 border-t border-white/10 px-6 py-4 text-xs text-slate-500">
              <span>Search docs</span>
              <div className="flex items-center gap-4">
                <span><kbd className="mr-1 rounded border border-white/10 px-1.5 py-0.5">ESC</kbd> Close</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}