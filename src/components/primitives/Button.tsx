import { forwardRef } from 'react';
import { styled } from '@mui/material/styles';
import { Button as MuiButton, type ButtonProps as MuiButtonProps } from '@mui/material';
import { radius } from '../../theme/tokens';

/**
 * Nexus Button — Figma primary (solid accent, radius 12) + secondary
 * (white + border) + ghost (text). Uses `styled()` so base + variant styles
 * are baked in; the consumer's `sx` is passed through and merged automatically
 * by MUI (avoids the strict `SxProps` array-element typing issue in MUI v6.5).
 * Token-only: radius from tokens.ts, colors from theme.palette.
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  variant?: ButtonVariant;
}

const MUI_VARIANT: Record<ButtonVariant, 'contained' | 'outlined' | 'text'> = {
  primary: 'contained',
  secondary: 'outlined',
  ghost: 'text',
};

const ButtonRoot = styled(MuiButton, {
  name: 'NexusButton',
  shouldForwardProp: (prop) => prop !== 'nexusVariant',
})<{ nexusVariant?: ButtonVariant }>(({ nexusVariant = 'primary', theme }) => ({
  borderRadius: radius.lg,
  boxShadow: 'none',
  textTransform: 'none',
  ...(nexusVariant === 'primary' && {
    ':hover': { boxShadow: 'none', backgroundColor: theme.palette.primary.dark },
    ':focus-visible': { outline: `2px solid ${theme.palette.nexus.accent.primary}` },
  }),
  ...(nexusVariant === 'secondary' && {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: theme.palette.divider,
    color: theme.palette.text.primary,
    ':hover': {
      borderColor: theme.palette.primary.main,
      backgroundColor: theme.palette.nexus.bg.subtle,
    },
  }),
  ...(nexusVariant === 'ghost' && {
    color: theme.palette.text.primary,
    ':hover': { backgroundColor: theme.palette.nexus.bg.subtle },
  }),
}));

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', sx, ...props },
  ref,
) {
  return (
    <ButtonRoot
      ref={ref}
      nexusVariant={variant}
      variant={MUI_VARIANT[variant]}
      disableElevation
      sx={sx}
      {...props}
    />
  );
});
