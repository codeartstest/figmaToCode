import { forwardRef } from 'react';
import { styled } from '@mui/material/styles';
import { Grid as MuiGrid, type GridProps as MuiGridProps } from '@mui/material';

/**
 * Nexus Grid — thin wrapper over MUI Grid (v2). Use as a container with a
 * `spacing` and wrap children as items via the `size` prop. Default gutter
 * matches the Figma 24px gap (spacing(3)).
 */
export interface GridProps extends MuiGridProps {}

const GridRoot = styled(MuiGrid, { name: 'NexusGrid' })({
  minHeight: 0,
});

export const Grid = forwardRef<HTMLDivElement, GridProps>(function Grid(
  { spacing = 3, sx, ...props },
  ref,
) {
  return (
    <GridRoot
      ref={ref}
      spacing={props.container ? spacing : undefined}
      sx={sx}
      {...props}
    />
  );
});
