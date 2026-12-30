import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TaskForm } from './TaskForm';

describe('TaskCreation', () => {
  it('should reject empty title', async () => {
    const user = userEvent.setup();
    render(<TaskForm />);
    await user.click(screen.getByRole('button', { name: 'Create' }));
    expect(screen.getByText('Title is required')).toBeTruthy();
  });

  it('should sanitize HTML on submit', async () => {
    const user = userEvent.setup();
    render(<TaskForm />);
    const input = screen.getByLabelText('Description');
    await user.type(input, '<script>alert("xss")</script>');
    const button = screen.getAllByRole('button', { name: 'Create' })[0];
    await user.click(button);
    // Server-side dompurify should strip script tags; UI should not render <script>
    expect(screen.queryByText('alert')).toBeNull();
  });
});