'use client';

import { ChangeEvent } from 'react';
import { FiSearch, FiTrash2 } from 'react-icons/fi';
import { Complexity, PostsFilter } from '@/src/types';
import { Input } from '@/src/components/ui/input';
import { Select } from '@/src/components/ui/select';
import { MultiSelect } from '@/src/components/ui/multi-select';
import { Button } from '@/src/components/ui/button';
import { dictionaries } from '@/src/i18n/dictionaries';
import type { Locale } from '@/src/i18n/locales';

type PostSearchProps = {
  onChange: (newValue: PostsFilter) => void;
  value: PostsFilter;
  availableTags?: string[];
  locale: Locale;
};

const complexities: Complexity[] = ['easy', 'medium', 'hard'];

export function PostSearch({ value, onChange, availableTags = [], locale }: PostSearchProps) {
  const strings = dictionaries[locale].blog;
  const complexityOptions = complexities.map((c) => ({ value: c, label: strings.complexities[c] }));

  const handleChangeQuery = (e: ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...value,
      query: e.currentTarget.value,
    });
  };

  const tagOptions = availableTags.map((t) => ({ value: t, label: t }));

  const hasActiveFilters = Boolean(value.query) || Boolean(value.complexity) || (value.tags?.length ?? 0) > 0;

  const clearAll = () => onChange({ query: '', complexity: undefined, tags: [] });

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Phones give the search its own line, with the filters below */}
      <div className="relative w-full md:w-auto md:max-w-md md:flex-1">
        <FiSearch
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
        />

        <Input
          type="text"
          placeholder={strings.searchPlaceholder}
          value={value.query}
          onChange={handleChangeQuery}
          className="pl-10 pr-4 bg-surface border-border placeholder:text-text-tertiary focus-visible:border-primary"
        />
      </div>

      <Select
        value={value.complexity}
        onChange={(v) => onChange({ ...value, complexity: v as Complexity })}
        onClear={() => onChange({ ...value, complexity: undefined })}
        placeholder={strings.complexity}
        options={complexityOptions}
      />

      {tagOptions.length > 0 && (
        <MultiSelect
          value={value.tags}
          onChange={(tags) => onChange({ ...value, tags })}
          onClear={() => onChange({ ...value, tags: [] })}
          placeholder={strings.tags}
          searchPlaceholder={strings.tagsSearchPlaceholder}
          emptyMessage={strings.noTags}
          options={tagOptions}
        />
      )}

      {hasActiveFilters && (
        <Button
          type="button"
          onClick={clearAll}
          variant="danger"
          size="sm"
          className="ml-auto h-10"
        >
          <FiTrash2 size={12} />
          {strings.clearAll}
        </Button>
      )}
    </div>
  );
}
