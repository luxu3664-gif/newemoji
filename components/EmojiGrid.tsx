"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Flame, Search, Sparkles } from "lucide-react";
import type { EmojiItem } from "@/lib/emoji-data";

type EmojiGridProps = {
  emojis: EmojiItem[];
  searchLabel: string;
  copyLabel: string;
  copiedLabel: string;
  emptyLabel: string;
  collapsedLimit?: number;
  showMoreLabel?: string;
};

export function EmojiGrid({
  emojis,
  searchLabel,
  copyLabel,
  copiedLabel,
  emptyLabel,
  collapsedLimit,
  showMoreLabel = "Show more"
}: EmojiGridProps) {
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selected, setSelected] = useState<EmojiItem | null>(emojis[0] ?? null);
  const [recent, setRecent] = useState<string[]>([]);

  const categories = useMemo(
    () => Array.from(new Set(emojis.map((item) => item.category))),
    [emojis]
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const scoped = activeCategory === "all" ? emojis : emojis.filter((item) => item.category === activeCategory);
    if (!normalized) return scoped;

    return scoped.filter((item) => {
      const haystack = `${item.emoji} ${item.name} ${item.category} ${item.keywords.join(" ")}`.toLowerCase();
      return haystack.includes(normalized);
    });
  }, [activeCategory, emojis, query]);

  async function copyEmoji(value: string) {
    await navigator.clipboard.writeText(value);
    setToast(`${value} ${copiedLabel}`);
    setRecent((items) => [value, ...items.filter((item) => item !== value)].slice(0, 8));
    window.setTimeout(() => setToast(""), 1400);
  }

  const shouldCollapse = Boolean(collapsedLimit && filtered.length > collapsedLimit && !query.trim());
  const visibleEmojis = shouldCollapse ? filtered.slice(0, collapsedLimit) : filtered;
  const hiddenEmojis = shouldCollapse ? filtered.slice(collapsedLimit) : [];

  function renderEmojiButton(item: EmojiItem, index: number) {
    return (
      <button
        className={`emoji-card ${selected?.emoji === item.emoji ? "selected" : ""}`}
        key={`${item.category}-${item.emoji}-${index}`}
        type="button"
        title={`${copyLabel}: ${item.emoji}`}
        aria-label={`${copyLabel}: ${item.emoji}`}
        onMouseEnter={() => setSelected(item)}
        onFocus={() => setSelected(item)}
        onClick={() => {
          setSelected(item);
          copyEmoji(item.emoji);
        }}
      >
        <span className="emoji-symbol">{item.emoji}</span>
        <span className="emoji-meta">
          {recent.includes(item.emoji) ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}
          {item.category.replaceAll("-", " ")}
        </span>
      </button>
    );
  }

  return (
    <section className="emoji-panel" aria-live="polite">
      <div className="emoji-tools">
        <label className="search-box">
          <Search aria-hidden="true" size={20} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={searchLabel} />
        </label>

        <div className="quick-stats" aria-label="Emoji results">
          <span>
            <Sparkles aria-hidden="true" size={16} />
            {filtered.length}
          </span>
          <span>
            <Flame aria-hidden="true" size={16} />
            {recent.length}
          </span>
        </div>
      </div>

      {categories.length > 1 ? (
        <div className="filter-rail" aria-label="Emoji category filter">
          <button className={activeCategory === "all" ? "active" : ""} type="button" onClick={() => setActiveCategory("all")}>
            All
          </button>
          {categories.map((category) => (
            <button
              className={activeCategory === category ? "active" : ""}
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
            >
              {category.replaceAll("-", " ")}
            </button>
          ))}
        </div>
      ) : null}

      <div className="emoji-workspace">
        <aside className="emoji-inspector">
          <div className="inspector-symbol">{selected?.emoji ?? "✨"}</div>
          <div>
            <strong>{selected?.category.replaceAll("-", " ") ?? "emoji"}</strong>
            <p>{selected?.keywords.slice(1, 5).join(" · ")}</p>
          </div>
          <button type="button" onClick={() => selected && copyEmoji(selected.emoji)}>
            <Copy aria-hidden="true" size={17} />
            {copyLabel}
          </button>
          {recent.length > 0 ? (
            <div className="recent-strip" aria-label="Recently copied emoji">
              {recent.map((item) => (
                <button key={item} type="button" onClick={() => copyEmoji(item)}>
                  {item}
                </button>
              ))}
            </div>
          ) : null}
        </aside>

        {filtered.length > 0 ? (
          <>
            <div className="emoji-grid">{visibleEmojis.map(renderEmojiButton)}</div>
            {hiddenEmojis.length > 0 ? (
              <details className="more-emoji">
                <summary>
                  {showMoreLabel} {hiddenEmojis.length}
                </summary>
                <div className="emoji-grid">{hiddenEmojis.map((item, index) => renderEmojiButton(item, index + visibleEmojis.length))}</div>
              </details>
            ) : null}
          </>
        ) : (
          <p className="empty-state">{emptyLabel}</p>
        )}
      </div>

      {toast ? <div className="toast">{toast}</div> : null}
    </section>
  );
}
