import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { ThemeToggle } from '../ThemeToggle';
import { renderWithTheme } from '../../../test/test-utils';

describe('ThemeToggle', () => {
  it('renders with accessible label', () => {
    const { getByRole } = renderWithTheme(<ThemeToggle />, 'light');
    expect(getByRole('button', { name: 'Toggle dark mode' })).toBeInTheDocument();
  });

  it('has aria-pressed=false in light mode', () => {
    const { getByRole } = renderWithTheme(<ThemeToggle />, 'light');
    expect(getByRole('button', { name: 'Toggle dark mode' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  it('has aria-pressed=true in dark mode', () => {
    const { getByRole } = renderWithTheme(<ThemeToggle />, 'dark');
    expect(getByRole('button', { name: 'Toggle dark mode' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('toggles to dark mode and persists to localStorage', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem');
    const { getByRole } = renderWithTheme(<ThemeToggle />, 'light');
    await user.click(getByRole('button', { name: 'Toggle dark mode' }));
    expect(setItemSpy).toHaveBeenCalledWith('nexus-theme', 'dark');
    expect(getByRole('button', { name: 'Toggle dark mode' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('toggles back to light mode on second click', async () => {
    const user = userEvent.setup();
    const { getByRole } = renderWithTheme(<ThemeToggle />, 'dark');
    const button = getByRole('button', { name: 'Toggle dark mode' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    await user.click(button);
    expect(getByRole('button', { name: 'Toggle dark mode' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });
});