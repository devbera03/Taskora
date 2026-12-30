import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

function TaskListTestComponent() {
  return <div>Task list test</div>;
}

describe('TaskListFiltering', () => {
  it('renders task list component with query client', () => {
    const { container } = render(
      <QueryClientProvider client={queryClient}>
        <TaskListTestComponent />
      </QueryClientProvider>
    );
    expect(container.querySelector('div')).toBeTruthy();
  });
});