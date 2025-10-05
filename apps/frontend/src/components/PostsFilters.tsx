import { PostStatus, Platform } from '@posts-review/shared';

import { PLATFORM_LABELS, STATUS_LABELS } from '../constants/labels';
import { usePostsFilters } from '../hooks/usePostsFilters';
import { useTags } from '../hooks/useTags';

import {
  Select,
  Button,
  TagDropdown,
  SearchInput,
  FilterGroup,
  FilterRow,
  FiltersContainer,
} from './ui';
import '../styles/components/filters.css';

export default function PostsFilters() {
  const { filters, updateFilters, clearFilters } = usePostsFilters();
  const { tags: availableTags } = useTags();

  const handleFilterChange = (key: string, value: string) => {
    updateFilters({ [key]: value || undefined });
  };

  const handleSearch = (value: string) => {
    updateFilters({ search: value || undefined });
  };

  // Get currently selected tags
  const selectedTags = filters.tag
    ? filters.tag
        .split(',')
        .map(t => t.trim())
        .filter(Boolean)
    : [];

  const handleTagToggle = (tag: string) => {
    const newSelectedTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];

    updateFilters({
      tag: newSelectedTags.length > 0 ? newSelectedTags.join(',') : undefined,
    });
  };

  const handleTagClear = () => {
    updateFilters({ tag: undefined });
  };

  const statusOptions = [
    { value: '', label: 'All' },
    ...Object.values(PostStatus).map(status => ({
      value: status,
      label: STATUS_LABELS[status],
    })),
    ...Object.values(PostStatus).map(status => ({
      value: `not:${status}`,
      label: `Not ${STATUS_LABELS[status]}`,
    })),
  ];

  const platformOptions = [
    { value: '', label: 'All' },
    ...Object.values(Platform).map(platform => ({
      value: platform,
      label: PLATFORM_LABELS[platform],
    })),
    ...Object.values(Platform).map(platform => ({
      value: `not:${platform}`,
      label: `Not ${PLATFORM_LABELS[platform]}`,
    })),
  ];

  return (
    <FiltersContainer>
      <FilterRow>
        <FilterGroup>
          <Select
            label='Status'
            value={filters.status || ''}
            onChange={e => handleFilterChange('status', e.target.value)}
            options={statusOptions}
          />
        </FilterGroup>

        <FilterGroup>
          <Select
            label='Platform'
            value={filters.platform || ''}
            onChange={e => handleFilterChange('platform', e.target.value)}
            options={platformOptions}
          />
        </FilterGroup>

        <FilterGroup>
          <TagDropdown
            label='Tags'
            availableTags={availableTags}
            selectedTags={selectedTags}
            onTagToggle={handleTagToggle}
            onTagClear={handleTagClear}
            placeholder='Select tags...'
          />
        </FilterGroup>

        <FilterGroup>
          <SearchInput
            label='Search'
            defaultValue={filters.search}
            onSearch={handleSearch}
            placeholder='Search text...'
            loadingText='Searching...'
          />
        </FilterGroup>

        <FilterGroup>
          <Button variant='secondary' onClick={clearFilters}>
            Clear Filters
          </Button>
        </FilterGroup>
      </FilterRow>
    </FiltersContainer>
  );
}
