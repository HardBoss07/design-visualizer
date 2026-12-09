'use client';

import { useState } from 'react';
import { CategoryFilterBar } from '@/components/shared/CategoryFilterBar';
import { PresetListItem } from '@/components/shared/PresetListItem';
import { ImmuneInput } from '@/components/ui/ImmuneInput';
import { PanelSection } from '@/components/ui/PanelSection';
import { TinyButton } from '@/components/ui/TinyButton';
import { useThemeSelector } from '@/hooks/useThemeSelector';
import { CATEGORY_SUMMARIES, PRESET_COUNT } from '@/styles/registry';
import { SavedThemesPanel } from './SavedThemesPanel';

/**
 * Searchable, category-filterable aesthetic catalog selector with Starred favorites and Saved custom themes.
 * @returns Aesthetic library selector panel.
 */
export function ThemeSelector() {
  const {
    activePresetId,
    preset,
    hasCustomModifications,
    libraryTab,
    category,
    query,
    results,
    emptyMessage,
    selectLibraryTab,
    selectCategory,
    updateQuery,
    selectPreset,
    stepBy,
    shufflePreset,
    saved,
  } = useThemeSelector();

  const [saveOpen, setSaveOpen] = useState(false);
  const [customName, setCustomName] = useState('');

  const presetIndexLabel = preset.id.startsWith('random-')
    ? 'random hybrid'
    : `${preset.number}/${PRESET_COUNT}`;

  const openSaveForm = () => {
    setCustomName(`${preset.name} Custom`);
    setSaveOpen(true);
  };

  const handleSaveSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const name = customName.trim() || `${preset.name} Custom`;
    saved.saveCurrentTheme(name);
    setSaveOpen(false);
    setCustomName('');
    selectLibraryTab('saved');
  };

  return (
    <PanelSection
      title="Aesthetic Library"
      hint={`${results.length} of ${CATEGORY_SUMMARIES[0].count} styles · ${presetIndexLabel}`}
      action={
        <div className="flex items-center gap-1">
          <TinyButton onClick={() => stepBy(-1)} title="Previous style" ariaLabel="Previous style">
            ←
          </TinyButton>
          <TinyButton onClick={() => stepBy(1)} title="Next style" ariaLabel="Next style">
            →
          </TinyButton>
          <TinyButton onClick={shufflePreset} title="Random style" ariaLabel="Random style">
            ⤨
          </TinyButton>
        </div>
      }
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-1.5">
          <div
            role="tablist"
            aria-label="Aesthetic library views"
            className="flex min-w-0 flex-1 items-center gap-0.5 rounded-lg border border-white/10 bg-slate-950/60 p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={libraryTab === 'catalog'}
              onClick={() => selectLibraryTab('catalog')}
              className={`rounded-md px-2 py-1 font-mono text-[9.5px] font-semibold whitespace-nowrap transition ${
                libraryTab === 'catalog'
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              Catalog
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={libraryTab === 'starred'}
              onClick={() => selectLibraryTab('starred')}
              className={`flex-1 rounded-md px-1.5 py-1 font-mono text-[9.5px] font-semibold whitespace-nowrap transition ${
                libraryTab === 'starred'
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              Starred ({saved.starredPresetIds.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={libraryTab === 'saved'}
              onClick={() => selectLibraryTab('saved')}
              className={`flex-1 rounded-md px-1.5 py-1 font-mono text-[9.5px] font-semibold whitespace-nowrap transition ${
                libraryTab === 'saved'
                  ? 'bg-emerald-400 text-slate-950'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              Saved ({saved.savedCustomThemes.length})
            </button>
          </div>

          <button
            type="button"
            onClick={openSaveForm}
            title="Save current theme state to localStorage"
            className={`shrink-0 rounded-md border px-2 py-1 font-mono text-[9.5px] font-bold whitespace-nowrap transition ${
              hasCustomModifications
                ? 'border-emerald-300 bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            Save Custom
          </button>
        </div>

        {saveOpen ? (
          <form
            onSubmit={handleSaveSubmit}
            className="space-y-1.5 rounded-lg border border-emerald-400/40 bg-emerald-950/30 p-2"
          >
            <label
              htmlFor="dv-save-custom-name"
              className="block font-mono text-[9px] font-bold tracking-wider text-emerald-200 uppercase"
            >
              Name custom theme
            </label>
            <div className="flex items-center gap-1.5">
              <input
                id="dv-save-custom-name"
                type="text"
                value={customName}
                onChange={(event) => setCustomName(event.target.value)}
                placeholder="e.g. Midnight Solarpunk"
                className="min-w-0 flex-1 rounded border border-white/15 bg-slate-950 px-2 py-1 text-[11px] text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded bg-emerald-400 px-2 py-1 font-mono text-[10px] font-bold text-slate-950 hover:bg-emerald-300"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setSaveOpen(false)}
                className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10px] text-slate-300 hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}

        {libraryTab === 'saved' ? (
          <SavedThemesPanel
            themes={saved.savedCustomThemes}
            onLoad={saved.loadTheme}
            onRename={saved.renameTheme}
            onDelete={saved.deleteTheme}
            onExportJson={saved.exportBackupJson}
            onImportJson={saved.importBackupJson}
            onExportTokenGroup={saved.exportTokenGroupJson}
            onImportTokenGroup={saved.importTokenGroupJson}
            storageError={saved.storageError}
            onDismissStorageError={saved.dismissStorageError}
          />
        ) : (
          <>
            <ImmuneInput
              type="search"
              value={query}
              onChange={updateQuery}
              placeholder={`Search ${PRESET_COUNT} presets, motifs, fonts…`}
              ariaLabel="Search presets"
            />

            {libraryTab === 'catalog' ? (
              <CategoryFilterBar
                summaries={CATEGORY_SUMMARIES}
                activeCategory={category}
                onSelectCategory={selectCategory}
              />
            ) : null}

            <div className="max-h-60 space-y-1 overflow-y-auto pr-1">
              {results.length === 0 ? (
                <p className="py-4 text-center text-[11px] text-slate-500">{emptyMessage}</p>
              ) : (
                results.map((item) => (
                  <PresetListItem
                    key={item.id}
                    preset={item}
                    active={item.id === activePresetId}
                    starred={saved.isStarred(item.id)}
                    onSelect={selectPreset}
                    onToggleStar={saved.toggleStar}
                  />
                ))
              )}
            </div>
          </>
        )}
      </div>
    </PanelSection>
  );
}
