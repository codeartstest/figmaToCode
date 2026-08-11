import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { SegmentedToggle } from '../SegmentedToggle';
import { renderWithTheme } from '../../../test/test-utils';

describe('SegmentedToggle', () => {
  const options = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'annual', label: 'Annual' },
  ];

  it('renders all options', () => {
    const { getByText } = renderWithTheme(
      <SegmentedToggle options={options} value="monthly" onChange={() => {}} label="Billing" />,
    );
    expect(getByText('Monthly')).toBeInTheDocument();
    expect(getByText('Annual')).toBeInTheDocument();
  });

  it('marks active option as aria-checked', () => {
    const { getByText } = renderWithTheme(
      <SegmentedToggle options={options} value="monthly" onChange={() => {}} label="Billing" />,
    );
    expect(getByText('Monthly')).toHaveAttribute('aria-checked', 'true');
    expect(getByText('Annual')).toHaveAttribute('aria-checked', 'false');
  });

  it('marks active option as aria-pressed', () => {
    const { getByText } = renderWithTheme(
      <SegmentedToggle options={options} value="monthly" onChange={() => {}} label="Billing" />,
    );
    expect(getByText('Monthly')).toHaveAttribute('aria-pressed', 'true');
    expect(getByText('Annual')).toHaveAttribute('aria-pressed', 'false');
  });

  it('calls onChange with correct value when clicking inactive option', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { getByText } = renderWithTheme(
      <SegmentedToggle options={options} value="monthly" onChange={onChange} label="Billing" />,
    );
    await user.click(getByText('Annual'));
    expect(onChange).toHaveBeenCalledWith('annual');
  });

  it('has radiogroup role with aria-label', () => {
    const { getByRole } = renderWithTheme(
      <SegmentedToggle options={options} value="monthly" onChange={() => {}} label="Billing period" />,
    );
    expect(getByRole('radiogroup')).toHaveAttribute('aria-label', 'Billing period');
  });
});