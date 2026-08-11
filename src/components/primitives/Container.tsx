import { forwardRef } from 'react';
import { styled } from '@mui/material/styles';
import { Container as MuiContainer, type ContainerProps as MuiContainerProps } from '@mui/material';

/**
 * Nexus Container — centered content column. Figma canvas 1440px with 80px
 * side padding -> ~1280px content. We disable MUI's default maxWidth and set
 * 1280 explicitly with responsive horizontal padding (token-scaled via MUI
 * spacing: 24 / 40 / 80).
 */
export interface ContainerProps extends MuiContainerProps {}

const ContainerRoot = styled(MuiContainer, { name: 'NexusContainer' })(({ theme }) => ({
  width: '100%',
  maxWidth: 1280,
  marginLeft: 'auto',
  marginRight: 'auto',
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
  [theme.breakpoints.up('md')]: {
    paddingLeft: theme.spacing(5),
    paddingRight: theme.spacing(5),
  },
  [theme.breakpoints.up('lg')]: {
    paddingLeft: theme.spacing(10),
    paddingRight: theme.spacing(10),
  },
}));

export const Container = forwardRef<HTMLDivElement, ContainerProps>(function Container(
  { maxWidth = false, sx, ...props },
  ref,
) {
  return <ContainerRoot ref={ref} maxWidth={maxWidth} disableGutters sx={sx} {...props} />;
});
