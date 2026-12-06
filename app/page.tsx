import { PreviewStage } from '@/components/preview/PreviewStage';
import { WorkbenchShell } from '@/components/workbench/WorkbenchShell';
import { WorkbenchProvider } from '@/store/workbench-context';

export default function Home() {
  return (
    <WorkbenchProvider>
      <WorkbenchShell>
        <PreviewStage />
      </WorkbenchShell>
    </WorkbenchProvider>
  );
}
