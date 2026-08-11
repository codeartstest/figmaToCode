import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import { TextField } from '../TextField';
import { Checkbox } from '../Checkbox';
import { renderWithTheme } from '../../../test/test-utils';

describe('TextField', () => {
  it('renders with label', () => {
    const { getByLabelText } = renderWithTheme(<TextField label="Name" />);
    expect(getByLabelText('Name')).toBeInTheDocument();
  });

  it('renders error state with helper text', () => {
    const { getByText } = renderWithTheme(
      <TextField label="Email" error helperText="Invalid email" />,
    );
    expect(getByText('Invalid email')).toBeInTheDocument();
  });

  it('accepts user input', async () => {
    const user = userEvent.setup();
    const { getByLabelText } = renderWithTheme(<TextField label="Name" />);
    const input = getByLabelText('Name');
    await user.type(input, 'John Doe');
    expect(input).toHaveValue('John Doe');
  });
});

describe('Checkbox', () => {
  it('renders unchecked by default', () => {
    const { getByRole } = renderWithTheme(<Checkbox />);
    expect(getByRole('checkbox')).not.toBeChecked();
  });

  it('renders checked when checked prop is set', () => {
    const { getByRole } = renderWithTheme(
      <Checkbox checked onChange={() => {}} />,
    );
    expect(getByRole('checkbox')).toBeChecked();
  });

  it('calls onChange when toggled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { getByRole } = renderWithTheme(<Checkbox onChange={onChange} />);
    await user.click(getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});