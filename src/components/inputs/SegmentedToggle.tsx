import { styled } from '@mui/material/styles';
import { Box, type BoxProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus SegmentedToggle — a segmented control (NOT MUI Switch per D13) with
 * two or more options. Primary use: Monthly/Annual pricing toggle. Exposes a
 * controlled `value` + `onChange(value)` API.
 *
 * Accessibility: renders as `role="radiogroup"` with `aria-label` (consumer
 * supplies via `label` prop → `aria-label`). Each segment is a radio-like
 * button with `aria-pressed` reflecting active state.
 */
export interface SegmentedToggleOption {
  value: string;
  label: string;
}

export interface SegmentedToggleProps extends Omit<BoxProps, 'onChange'> {
  options: SegmentedToggleOption[];
  value: string;
  onChange: (value: string) => void;
  /** Accessible label for the radiogroup (required for a11y). */
  label: string;
}

const SegmentedRoot = styled(Box, { name: 'NexusSegmentedToggle' })(({ theme }) => ({
  display: 'inline-flex',
  backgroundColor: theme.palette.nexus.bg.subtle,
  borderRadius: radius.md2,
  padding: theme.spacing(0.5),
  gap: theme.spacing(0.25),
}));

const SegmentButton = styled('button', {
  name: 'NexusSegmentButton',
  shouldForwardProp: (prop) => prop !== 'active',
})<{ active?: boolean }>(({ active = false, theme }) => ({
  border: 'none',
  borderRadius: radius.sm,
  paddingTop: theme.spacing(0.5),
  paddingBottom: theme.spacing(0.5),
  paddingLeft: theme.spacing(2),
  paddingRight: theme.spacing(2),
  ...theme.typography.button,
  cursor: 'pointer',
  transition: theme.transitions.create(['background-color', 'color']),
  ...(active
    ? {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
      }
    : {
        backgroundColor: 'transparent',
        color: theme.palette.text.secondary,
      }),
  ':hover': active
    ? {}
    : { color: theme.palette.text.primary },
}));

export function SegmentedToggle({
  options,
  value,
  onChange,
  label,
  sx,
  ...props
}: SegmentedToggleProps) {
  return (
    <SegmentedRoot role="radiogroup" aria-label={label} sx={sx} {...props}>
      {options.map((option) => (
        <SegmentButton
          key={option.value}
          role="radio"
          aria-checked={value === option.value}
          aria-pressed={value === option.value}
          active={value === option.value}
          tabIndex={value === option.value ? 0 : -1}
          onClick={() => onChange(option.value)}
          type="button"
        >
          {option.label}
        </SegmentButton>
      ))}
    </SegmentedRoot>
  );
}