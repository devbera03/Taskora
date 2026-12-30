import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import * as userEvent from '@testing-library/user-event';
import { TaskForm } from './TaskForm';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

describe('TaskCreation', () => {
  it('should reject empty title', async () => {
    const user = userEvent.setup();
    render(
      <QueryClientProvider client={queryClient}>
        <TaskForm />
      </QueryClientProvider>
    );
    await user.click(screen.getByRole('button', { name: 'Create', type: 'submit' }));
    screen.getByText('Title is required');
  });

  it('should sanitize HTML on submit', async () => {
    const user = userEvent.setup();
    render(
      <QueryClientProvider client={queryClient}>
        <TaskForm />
      </QueryClientProvider>
    );
    const input = screen.getByLabelText('Description');
    await user.type(input, '<script>alert("xss")</script>');
    const button = screen.getAllByRole('button', { name: 'Create', type: 'submit' })[0];
    await user.click(button);
    expect(screen.queryByText('alert')).toBeNull();
  });
});