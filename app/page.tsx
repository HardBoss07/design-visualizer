import { PreviewStage } from '@/components/features/preview/PreviewStage';
import { WorkbenchShell } from '@/components/features/workbench/WorkbenchShell';
import { WorkbenchProvider } from '@/store/workbench-context';

/**
 * Root application page rendering the interactive Design Visualizer workbench.
 * @returns Client-side workbench provider wrapping `WorkbenchShell` and `PreviewStage`.
 */
export default function Home() {
  return (
    <WorkbenchProvider>
      <WorkbenchShell>
        <PreviewStage />
      </WorkbenchShell>
    </WorkbenchProvider>
  );
}
