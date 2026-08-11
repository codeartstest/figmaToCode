import { styled } from '@mui/material/styles';
import { Typography, type TypographyProps } from '@mui/material';

/**
 * Nexus Eyebrow — small accent-colored section label (14/600, no
 * letter-spacing per the Figma revision). Renders MUI `overline` variant by
 * default so the semantic role is preserved; color is the brand accent.
 */
export interface EyebrowProps extends Omit<TypographyProps, 'variant'> {
  /** Render uppercase (default false — Figma eyebrows are mixed; we stay plain). */
  uppercase?: boolean;
  /** Override the default `overline` typography variant. */
  variant?: TypographyProps['variant'];
}

const EyebrowRoot = styled(Typography, {
  name: 'NexusEyebrow',
  shouldForwardProp: (prop) => prop !== 'uppercase',
})<{ uppercase?: boolean }>(({ uppercase = false, theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 600,
  letterSpacing: 0,
  textTransform: uppercase ? 'uppercase' : 'none',
}));

export function Eyebrow({
  uppercase = false,
  variant = 'overline',
  sx,
  ...props
}: EyebrowProps) {
  return <EyebrowRoot variant={variant} uppercase={uppercase} sx={sx} {...props} />;
}
