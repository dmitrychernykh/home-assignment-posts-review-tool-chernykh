import { PostsQuery } from '@posts-review/shared';
import React, { createContext, useContext, ReactNode } from 'react';

import { usePostsFilters, FilterState } from '../hooks/usePostsFilters';

interface FiltersContextType {
  filters: FilterState;
  updateFilters: (newFilters: Partial<FilterState>) => void;
  clearFilters: () => void;
  toApiQuery: () => PostsQuery;
}

const FiltersContext = createContext<FiltersContextType | undefined>(undefined);

export interface FiltersProviderProps {
  children: ReactNode;
}

export const FiltersProvider: React.FC<FiltersProviderProps> = ({
  children,
}) => {
  const filtersData = usePostsFilters();

  return (
    <FiltersContext.Provider value={filtersData}>
      {children}
    </FiltersContext.Provider>
  );
};

export const useFiltersContext = (): FiltersContextType => {
  const context = useContext(FiltersContext);
  if (context === undefined) {
    throw new Error('useFiltersContext must be used within a FiltersProvider');
  }
  return context;
};
