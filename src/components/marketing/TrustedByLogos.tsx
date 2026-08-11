import { styled } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';
import type { SxProps, Theme } from '@mui/material/styles';
import type { TrustedByLogo } from '../../data/trustedBy';

/**
 * Nexus TrustedByLogos — static row of logo wordmarks (no marquee/auto-scroll).
 * 6 wordmarks rendered as bold text with muted opacity (FR-03, S-03).
 * Placeholder wordmarks; real brand SVGs are a follow-up (not a blocker).
 */
export interface TrustedByLogosProps {
  logos: TrustedByLogo[];
  sx?: SxProps<Theme>;
}

const TrustedByLogosRoot = styled(Box, { name: 'NexusTrustedByLogos' })(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexWrap: 'wrap',
  gap: theme.spacing(6),
}));

export function TrustedByLogos({ logos, sx }: TrustedByLogosProps) {
  return (
    <TrustedByLogosRoot sx={sx}>
      {logos.map((logo) => (
        <Typography
          key={logo.name}
          variant="h6"
          component="span"
          sx={{
            color: 'text.secondary',
            opacity: 0.7,
            transition: 'opacity 0.2s',
            ':hover': { opacity: 1 },
          }}
        >
          {logo.name}
        </Typography>
      ))}
    </TrustedByLogosRoot>
  );
}