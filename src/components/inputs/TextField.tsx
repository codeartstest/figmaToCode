import { styled } from '@mui/material/styles';
import { TextField as MuiTextField, type TextFieldProps as MuiTextFieldProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus TextField — wraps MUI TextField with token-sourced styling: radius
 * 10 (md2), border.default stroke, accent focus border. Used by ContactForm
 * (name, email, message) and any future form field. Token-only; no hard-coded
 * hex/px (AC-03).
 */
export type TextFieldProps = MuiTextFieldProps;

const TextFieldRoot = styled(MuiTextField, { name: 'NexusTextField' })(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: radius.md2,
    '& fieldset': {
      borderColor: theme.palette.divider,
    },
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
    },
    '&.Mui-error fieldset': {
      borderColor: theme.palette.error.main,
    },
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.text.secondary,
    '&.Mui-focused': {
      color: theme.palette.primary.main,
    },
  },
  '& .MuiFormHelperText-root': {
    color: theme.palette.text.secondary,
    '&.Mui-error': {
      color: theme.palette.error.main,
    },
  },
}));

export function TextField({ sx, ...props }: TextFieldProps) {
  return <TextFieldRoot sx={sx} {...props} />;
}