import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { THEME_CATEGORIES } from '../data/festivalThemes';
import { ThemeGallery } from '../components/themes/ThemeGallery';

export function ThemeLibrary() {
  const navigate = useNavigate();
  const {
    themes,
    activeTheme,
    storeContent,
    openPreviewModal,
    openApplyModal,
    loadThemeIntoEditor,
  } = useTheme();

  const [selectedCategory, setSelectedCategory] = useState('All Themes');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredThemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return themes.filter((theme) => {
      const matchesCat =
        selectedCategory === 'All Themes' || theme.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        theme.festivalName.toLowerCase().includes(q) ||
        theme.templateName.toLowerCase().includes(q) ||
        theme.category.toLowerCase().includes(q)
      );
    });
  }, [themes, selectedCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts = { 'All Themes': themes.length };
    themes.forEach((t) => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return counts;
  }, [themes]);

  const handleSelectTheme = (theme) => {
    loadThemeIntoEditor(theme, { silent: true });
    openApplyModal(theme);
  };

  const handleCustomizeTheme = (theme) => {
    loadThemeIntoEditor(theme, { silent: true });
    navigate('/customize');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold mb-2">
            <Sparkles className="w-3 h-3" />
            All {themes.length} Festive Templates Unlocked
          </div>
          <h1 className="text-2xl font-semibold text-[#1A1C1E] tracking-tight">
            Theme Library
          </h1>
          <p className="mt-1 text-sm text-[#616569]">
            Browse original festival and seasonal footer designs. Switch themes without losing your store links or policies.
          </p>
        </div>

        {/* Search bar */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#6D7175] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search festivals (e.g. Diwali, Holi)..."
            aria-label="Search festival themes"
            className="shopify-input pl-9 pr-8"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6D7175] hover:text-[#1A1C1E]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {THEME_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap border transition-all ${
                active
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'bg-white text-[#4A4E54] border-[#E1E3E5] hover:border-[#C9CCCF] hover:bg-[#FAFAFB]'
              }`}
            >
              <span>{category}</span>
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${
                  active ? 'bg-white/20 text-white' : 'bg-[#F1F2F4] text-[#616569]'
                }`}
              >
                {categoryCounts[category] || 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <ThemeGallery
        themes={filteredThemes}
        activeThemeId={activeTheme.id}
        storeContent={storeContent}
        onPreview={openPreviewModal}
        onSelect={handleSelectTheme}
        onCustomize={handleCustomizeTheme}
        onClearFilters={() => {
          setSelectedCategory('All Themes');
          setSearchQuery('');
        }}
      />
    </div>
  );
}
