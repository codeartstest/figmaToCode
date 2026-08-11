import { Tooltip as MuiTooltip, type TooltipProps as MuiTooltipProps } from '@mui/material';

/**
 * Nexus Tooltip — wraps MUI Tooltip with arrow + token-based styling. Title
 * content is supplied by the consumer (accessible labelling is the caller's
 * responsibility for icon-only buttons).
 */
export interface TooltipProps extends MuiTooltipProps {}

export function Tooltip({ arrow = true, ...props }: TooltipProps) {
  return <MuiTooltip arrow={arrow} {...props} />;
}