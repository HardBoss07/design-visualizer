'use client';

import { createContext, type ReactNode, useContext } from 'react';
import { useThemeState } from '@/hooks/useThemeState';
import type { WorkbenchContextValue } from './workbench-types';

const WorkbenchContext = createContext<WorkbenchContextValue | null>(null);

/** Props for {@link WorkbenchProvider}. */
export interface WorkbenchProviderProps {
  children: ReactNode;
}

/**
 * Provide workbench theme state and inspector actions to the component subtree.
 *
 * @param props Children rendered inside the provider.
 * @returns Provider element wrapping the workbench UI.
 */
export function WorkbenchProvider({ children }: WorkbenchProviderProps) {
  const value = useThemeState();
  return <WorkbenchContext.Provider value={value}>{children}</WorkbenchContext.Provider>;
}

/**
 * Read the active workbench context inside {@link WorkbenchProvider}.
 *
 * @returns Active workbench state and action dispatchers.
 * @throws Error when called outside `WorkbenchProvider`.
 */
export function useWorkbench(): WorkbenchContextValue {
  const context = useContext(WorkbenchContext);
  if (!context) throw new Error('useWorkbench must be used inside WorkbenchProvider');
  return context;
}
