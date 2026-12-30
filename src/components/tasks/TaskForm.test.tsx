import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as userEvent from '@testing-library/user-event';
import { TaskForm } from './TaskForm';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

vi.mock('@/app/api/tasks/route', async () => ({
  createTask: vi.fn(),
}));

const queryClient = new QueryClient();

describe('TaskCreation', () => {
  it('should reject empty title', async () => {
    const user = userEvent.setup();
    render(
      <QueryClientProvider client={queryClient}>
        <TaskForm />
      </QueryClientProvider>
    );
    await user.click(screen.getByRole('button', { name: 'Create' }));
    screen.getByText('Title is required');
  });
});