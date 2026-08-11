import { styled } from '@mui/material/styles';
import { Checkbox as MuiCheckbox, type CheckboxProps as MuiCheckboxProps } from '@mui/material';

/**
 * Nexus Checkbox — wraps MUI Checkbox with accent-color when checked. Used by
 * pricing feature comparisons and any future form checkbox. Token-only.
 */
export interface CheckboxProps extends MuiCheckboxProps {}

const CheckboxRoot = styled(MuiCheckbox, { name: 'NexusCheckbox' })(({ theme }) => ({
  color: theme.palette.text.secondary,
  '&.Mui-checked, &.MuiCheckbox-indeterminate': {
    color: theme.palette.primary.main,
  },
}));

export function Checkbox({ sx, ...props }: CheckboxProps) {
  return <CheckboxRoot sx={sx} {...props} />;
}