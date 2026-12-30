import type { Metadata } from 'next';
import { Suspense } from 'react';
import { WorkspaceApp } from '@/components/workspace/WorkspaceApp';
import { LogoMark } from '@/components/brand/Logo';

export const metadata: Metadata = {
  title: 'All Tasks',
  description:
    'Plan, track, and ship work in Taskora — lists, boards, overviews, comments, files, chat, and Brain in one workspace.',
};

function WorkspaceFallback() {
  return (
    <div className="flex h-dvh items-center justify-center bg-[#f7f7f8]">
      <div className="flex flex-col items-center gap-3">
        <LogoMark className="h-9 w-9 animate-pulse" />
        <p className="text-[13px] font-medium text-muted-ink">Loading workspace...</p>
      </div>
    </div>
  );
}

export default function WorkspacePage() {
  return (
    <Suspense fallback={<WorkspaceFallback />}>
      <WorkspaceApp />
    </Suspense>
  );
}
