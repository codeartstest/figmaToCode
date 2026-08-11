import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { fireEvent } from '@testing-library/react';
import { Button } from '../Button';
import { renderWithTheme } from '../../../test/test-utils';

describe('Button', () => {
  it('renders with default variant (primary)', () => {
    const { getByRole } = renderWithTheme(<Button>Click me</Button>);
    expect(getByRole('button', { name: 'Click me' })).toBeInTheDocument();
  });

  it('renders with secondary variant', () => {
    const { getByRole } = renderWithTheme(<Button variant="secondary">Sign In</Button>);
    expect(getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });

  it('renders with ghost variant', () => {
    const { getByRole } = renderWithTheme(<Button variant="ghost">Cancel</Button>);
    expect(getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { getByRole } = renderWithTheme(<Button onClick={onClick}>Click</Button>);
    await user.click(getByRole('button', { name: 'Click' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does NOT call onClick when disabled', () => {
    const onClick = vi.fn();
    const { getByRole } = renderWithTheme(
      <Button onClick={onClick} disabled>
        Click
      </Button>,
    );
    const button = getByRole('button', { name: 'Click' });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('can be focused via keyboard', async () => {
    const user = userEvent.setup();
    const { getByRole } = renderWithTheme(<Button>Focus</Button>);
    const button = getByRole('button', { name: 'Focus' });
    await user.tab();
    expect(button).toHaveFocus();
  });

  it('renders in light theme without crashing', () => {
    const { getByRole } = renderWithTheme(<Button>Light</Button>, 'light');
    expect(getByRole('button', { name: 'Light' })).toBeInTheDocument();
  });

  it('renders in dark theme without crashing', () => {
    const { getByRole } = renderWithTheme(<Button>Dark</Button>, 'dark');
    expect(getByRole('button', { name: 'Dark' })).toBeInTheDocument();
  });

  it('matches snapshot (light)', () => {
    const { container } = renderWithTheme(<Button>Snapshot</Button>, 'light');
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot (dark)', () => {
    const { container } = renderWithTheme(<Button>Snapshot</Button>, 'dark');
    expect(container.firstChild).toMatchSnapshot();
  });
});