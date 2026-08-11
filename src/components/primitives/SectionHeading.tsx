import type { ReactNode } from 'react';
import { styled } from '@mui/material/styles';
import { Box, Typography, type BoxProps } from '@mui/material';
import { Eyebrow } from './Eyebrow';

/**
 * Nexus SectionHeading — composite eyebrow + title + optional subtitle block.
 * Centered by default (Figma section heads); pass `align="left"` for left
 * alignment. Title defaults to the `h2` (48/800) variant.
 */
export interface SectionHeadingProps extends Omit<BoxProps, 'title'> {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  titleVariant?: 'h2' | 'h3' | 'h4';
}

const SectionHeadingRoot = styled(Box, {
  name: 'NexusSectionHeading',
  shouldForwardProp: (prop) => prop !== 'align',
})<{ align?: 'left' | 'center' }>(({ align = 'center', theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
  alignItems: align === 'center' ? 'center' : 'flex-start',
  textAlign: align === 'center' ? 'center' : 'left',
  maxWidth: 720,
  marginLeft: 'auto',
  marginRight: align === 'center' ? 'auto' : 0,
}));

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  titleVariant = 'h2',
  sx,
  ...props
}: SectionHeadingProps) {
  return (
    <SectionHeadingRoot align={align} sx={sx} {...props}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <Typography variant={titleVariant} component="h2" sx={{ margin: 0, color: 'text.primary' }}>
        {title}
      </Typography>
      {subtitle ? (
        <Typography variant="subtitle1" sx={{ margin: 0, color: 'text.secondary', maxWidth: 640 }}>
          {subtitle}
        </Typography>
      ) : null}
    </SectionHeadingRoot>
  );
}
