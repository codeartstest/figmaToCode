import { useState, type ReactNode } from 'react';
import { Box, Typography, Paper, Stack, Avatar as MuiAvatar } from '@mui/material';
import { styled } from '@mui/material/styles';
import type { SxProps, Theme } from '@mui/material/styles';

// Primitives (13)
import {
  Button,
  IconButton,
  Link,
  Badge,
  Chip,
  Tag,
  Tooltip,
  Divider,
  Eyebrow,
  SectionHeading,
  Container,
  Section,
  Grid,
} from '../components/primitives';

// Inputs (4)
import {
  TextField,
  Checkbox,
  SegmentedToggle,
  ThemeToggle,
} from '../components/inputs';

// Data-display (6)
import {
  Card,
  IconTile,
  InfoListItem,
  StatCard,
  Avatar,
  AvatarGroup,
} from '../components/data-display';

// Marketing (5)
import {
  FeatureCard,
  PricingCard,
  TeamCard,
  TrustedByLogos,
  ContactForm,
} from '../components/marketing';

// Layout (4) — PageShell wraps this very page (rendering it again would
// recurse via <Outlet/>), so it is documented with a note panel instead of
// mounted inline. Navbar + Footer are rendered in contained boxes.
import { Navbar, Footer, SectionDivider } from '../components/layout';

// Inline icons (theme-aware currentColor)
import {
  SunIcon,
  MoonIcon,
  LogoMark,
  CheckCircleIcon,
  TrendingUpIcon,
  ShieldCheckIcon,
  ChartNetworkFeatureIcon,
  MailIcon,
  PhoneCallIcon,
  MapPinIcon,
} from '../components/icons/icons';

// Typed mock data interfaces
import type { PricingTier } from '../data/pricing';
import type { TeamMember } from '../data/team';
import type { TrustedByLogo } from '../data/trustedBy';

// Team avatar PNGs (Figma exports)
import marcusAvatar from '../assets/figma/avatar-marcus-chen.png';
import zarahAvatar from '../assets/figma/avatar-zarah-vance.png';
import liamAvatar from '../assets/figma/avatar-liam-oconnor.png';
import devonAvatar from '../assets/figma/avatar-devon-brooks.png';

/**
 * CatalogPage (`/dev/catalog`) — dev-only component showcase (Issue 7 / T7.1
 * #265 / FR-12 / S-12 / AC-02).
 *
 * Renders every component from requirement.md §2.5 inventory with multiple
 * states (default / hover / focus / disabled / loading where applicable),
 * grouped into sections (Primitives, Inputs, Data-display, Marketing, Layout).
 * A ThemeToggle on the page lets the reviewer flip light/dark and see every
 * component in both themes.
 *
 * Not linked from marketing pages — direct URL only (already routed in
 * routes.tsx). Token-only styling (AC-03); zero `any` (NFR-05).
 */

// ---------------------------------------------------------------------------
// Layout helpers (token-only)
// ---------------------------------------------------------------------------

const CatalogRoot = styled(Box, { name: 'NexusCatalogRoot' })(({ theme }) => ({
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(8),
}));

const ThemeBar = styled(Box, { name: 'NexusCatalogThemeBar' })(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
  flexWrap: 'wrap',
  marginBottom: theme.spacing(4),
  paddingTop: theme.spacing(2),
  paddingBottom: theme.spacing(2),
  paddingLeft: theme.spacing(3),
  paddingRight: theme.spacing(3),
  backgroundColor: theme.palette.nexus.bg.subtle,
  borderRadius: theme.shape.borderRadius,
}));

const GroupSection = styled(Box, { name: 'NexusCatalogGroup' })(({ theme }) => ({
  marginBottom: theme.spacing(6),
}));

const DemoGrid = styled(Box, { name: 'NexusCatalogDemoGrid' })(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: theme.spacing(3),
}));

const DemoCard = styled(Paper, { name: 'NexusCatalogDemoCard' })(({ theme }) => ({
  padding: theme.spacing(3),
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: theme.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.background.default,
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2),
}));

const DemoLabel = styled(Typography, { name: 'NexusCatalogDemoLabel' })(
  ({ theme }) => ({
    color: theme.palette.text.secondary,
    fontWeight: 700,
    fontSize: theme.typography.body2.fontSize,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  }),
);

const DemoHint = styled(Typography, { name: 'NexusCatalogDemoHint' })(
  ({ theme }) => ({
    color: theme.palette.text.secondary,
    fontSize: theme.typography.body2.fontSize,
  }),
);

const StateRow = styled(Box, { name: 'NexusCatalogStateRow' })(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  flexWrap: 'wrap',
}));

const NotePanel = styled(Box, { name: 'NexusCatalogNotePanel' })(({ theme }) => ({
  padding: theme.spacing(3),
  borderWidth: 1,
  borderStyle: 'dashed',
  borderColor: theme.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.palette.nexus.bg.subtle,
}));

/** A single component demo cell with a label and optional hint. */
interface DemoProps {
  label: string;
  hint?: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

function Demo({ label, hint, children, sx }: DemoProps) {
  return (
    <DemoCard sx={sx}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
        <DemoLabel>{label}</DemoLabel>
        {hint ? <DemoHint>{hint}</DemoHint> : null}
      </Box>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {children}
      </Box>
    </DemoCard>
  );
}

/** Section header for a component group (Primitives, Inputs, …). */
function GroupHeader({ title, count }: { title: string; count: number }) {
  return (
    <Box sx={{ marginBottom: 3 }}>
      <Eyebrow>Component group</Eyebrow>
      <Typography variant="h3" component="h3" sx={{ color: 'text.primary', mt: 1 }}>
        {title}
      </Typography>
      <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
        {count} component{count === 1 ? '' : 's'}
      </Typography>
      <SectionDivider sx={{ mt: 2, mb: 0 }} />
    </Box>
  );
}

// ---------------------------------------------------------------------------
// Mock data (typed, inline)
// ---------------------------------------------------------------------------

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 24,
    annualPrice: 240,
    description: 'For solo builders shipping a first product.',
    features: ['1 project', 'Community support', '7-day audit log'],
    cta: { label: 'Start free', href: '/contact' },
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 79,
    annualPrice: 790,
    description: 'For growing teams that need collaboration + analytics.',
    features: [
      'Unlimited projects',
      'Priority support',
      '90-day audit log',
      'Role-based access',
    ],
    cta: { label: 'Start trial', href: '/contact' },
    popular: true,
    badge: 'Popular Choice',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: 199,
    annualPrice: 1990,
    description: 'For organizations with compliance + SSO needs.',
    features: [
      'Everything in Pro',
      'SAML SSO',
      '1-year audit log',
      'Dedicated CSM',
    ],
    cta: { label: 'Contact sales', href: '/contact' },
    popular: false,
  },
];

const TEAM_MEMBERS: TeamMember[] = [
  { id: '1', name: 'Marcus Chen', role: 'CEO & Co-founder', avatar: marcusAvatar },
  { id: '2', name: 'Zarah Vance', role: 'CTO & Co-founder', avatar: zarahAvatar },
  { id: '3', name: "Liam O'Connor", role: 'VP Engineering', avatar: liamAvatar },
  { id: '4', name: 'Devon Brooks', role: 'Head of Design', avatar: devonAvatar },
];

const TRUSTED_BY_LOGOS: TrustedByLogo[] = [
  { name: 'Vercel' },
  { name: 'Stripe' },
  { name: 'Figma' },
  { name: 'Linear' },
  { name: 'Supabase' },
  { name: 'Datadog' },
];

const SEGMENT_OPTIONS = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'annual', label: 'Annual' },
];

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function CatalogPage() {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [segmentValue, setSegmentValue] = useState<string>('monthly');
  const [checkboxChecked, setCheckboxChecked] = useState<boolean>(true);
  const [chipSelected, setChipSelected] = useState<boolean>(true);

  return (
    <Section spacing="lg">
      <Container>
        <CatalogRoot>
          {/* Page heading — kept as "Component Catalog" so the routing test
              (getByRole('heading', { name: 'Component Catalog' })) keeps passing. */}
          <SectionHeading
            align="left"
            eyebrow="Dev"
            title="Component Catalog"
            subtitle="Every reusable component from §2.5 of the requirement spec, rendered with representative props and multiple states. Flip the theme to see all components in light + dark."
          />

          {/* Theme toggle bar — lets the reviewer flip light/dark without
              scrolling to the navbar. */}
          <ThemeBar>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <SunIcon />
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Toggle theme to verify both palettes (AC-02).
              </Typography>
              <MoonIcon />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Theme:
              </Typography>
              <ThemeToggle />
            </Box>
          </ThemeBar>

          {/* ----------------------------------------------------------------- */}
          {/* Primitives (13)                                                   */}
          {/* ----------------------------------------------------------------- */}
          <GroupSection>
            <GroupHeader title="Primitives" count={13} />
            <DemoGrid>
              <Demo label="Button" hint="primary / secondary / ghost / disabled / sizes">
                <StateRow>
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                </StateRow>
                <StateRow>
                  <Button variant="primary" disabled>
                    Disabled
                  </Button>
                  <Button variant="secondary" disabled>
                    Disabled
                  </Button>
                  <Button variant="ghost" disabled>
                    Disabled
                  </Button>
                </StateRow>
                <StateRow>
                  <Button size="small">Small</Button>
                  <Button size="medium">Medium</Button>
                  <Button size="large">Large</Button>
                </StateRow>
                <StateRow>
                  <Button variant="primary" fullWidth>
                    Full width
                  </Button>
                </StateRow>
              </Demo>

              <Demo label="IconButton" hint="default / disabled / with Tooltip">
                <StateRow>
                  <IconButton aria-label="Settings">
                    <SunIcon />
                  </IconButton>
                  <IconButton aria-label="Delete" disabled>
                    <MoonIcon />
                  </IconButton>
                  <Tooltip title="Add to favorites">
                    <IconButton aria-label="Add to favorites">
                      <CheckCircleIcon />
                    </IconButton>
                  </Tooltip>
                </StateRow>
              </Demo>

              <Demo label="Link" hint="default + react-router Link via component prop">
                <StateRow>
                  <Link href="/pricing">Pricing</Link>
                  <Link href="/about">About</Link>
                  <Link href="/contact">Contact</Link>
                </StateRow>
              </Demo>

              <Demo label="Badge" hint="accent / success / warning / error tones">
                <StateRow>
                  <Badge tone="accent">New</Badge>
                  <Badge tone="success">Active</Badge>
                  <Badge tone="warning">Beta</Badge>
                  <Badge tone="error">Error</Badge>
                </StateRow>
                <StateRow>
                  <Badge tone="accent">Featured</Badge>
                </StateRow>
              </Demo>

              <Demo label="Chip" hint="default / clickable / deletable / disabled / selected">
                <StateRow>
                  <Chip label="Default" />
                  <Chip
                    label={chipSelected ? 'Selected' : 'Selectable'}
                    color={chipSelected ? 'primary' : 'default'}
                    onClick={() => setChipSelected((v) => !v)}
                  />
                  <Chip label="Deletable" onDelete={() => undefined} />
                  <Chip label="Disabled" disabled />
                </StateRow>
              </Demo>

              <Demo label="Tag" hint="inline hairline-border labels">
                <StateRow>
                  <Tag>Engineering</Tag>
                  <Tag>Product</Tag>
                  <Tag>Design</Tag>
                  <Tag>Open Source</Tag>
                </StateRow>
              </Demo>

              <Demo label="Tooltip" hint="hover the icon to reveal">
                <StateRow>
                  <Tooltip title="This is a tooltip">
                    <IconButton aria-label="Tooltip target">
                      <SunIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Another tooltip" placement="right">
                    <span>
                      <Tag>Hover me</Tag>
                    </span>
                  </Tooltip>
                </StateRow>
              </Demo>

              <Demo label="Divider" hint="horizontal / vertical / with text">
                <Box>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Above the divider
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Below the divider
                  </Typography>
                </Box>
                <StateRow>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Left
                  </Typography>
                  <Divider orientation="vertical" flexItem />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Right
                  </Typography>
                </StateRow>
              </Demo>

              <Demo label="Eyebrow" hint="default + uppercase">
                <Eyebrow>Features</Eyebrow>
                <Eyebrow uppercase>Uppercase Eyebrow</Eyebrow>
              </Demo>

              <Demo label="SectionHeading" hint="with eyebrow / without / left + center align">
                <SectionHeading
                  align="left"
                  eyebrow="Pricing"
                  title="Simple, transparent pricing"
                  subtitle="No hidden fees. Cancel anytime."
                />
                <SectionHeading align="left" title="No eyebrow variant" />
              </Demo>

              <Demo label="Container" hint="centered 1280px content column">
                <Box
                  sx={{
                    borderWidth: 1,
                    borderStyle: 'dashed',
                    borderColor: 'divider',
                    borderRadius: 1,
                    padding: 2,
                  }}
                >
                  <Container>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Content inside a Nexus Container (max-width 1280, responsive
                      horizontal padding).
                    </Typography>
                  </Container>
                </Box>
              </Demo>

              <Demo label="Section" hint="sm / md / lg spacing + subtle bg">
                <Box
                  sx={{
                    borderWidth: 1,
                    borderStyle: 'dashed',
                    borderColor: 'divider',
                    borderRadius: 1,
                    overflow: 'hidden',
                  }}
                >
                  <Section spacing="sm" bg="subtle">
                    <Typography variant="body2" sx={{ color: 'text.primary' }}>
                      Section spacing="sm" bg="subtle"
                    </Typography>
                  </Section>
                  <Section spacing="md">
                    <Typography variant="body2" sx={{ color: 'text.primary' }}>
                      Section spacing="md" bg="default"
                    </Typography>
                  </Section>
                </Box>
              </Demo>

              <Demo label="Grid" hint="12-col, 2/3/4 column layouts">
                <Grid container>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ bgcolor: 'nexus.bg.subtle', p: 2, borderRadius: 1 }}>
                      <Typography variant="body2">Col 1 of 2</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ bgcolor: 'nexus.bg.subtle', p: 2, borderRadius: 1 }}>
                      <Typography variant="body2">Col 2 of 2</Typography>
                    </Box>
                  </Grid>
                </Grid>
                <Grid container>
                  <Grid item xs={12} md={4}>
                    <Box sx={{ bgcolor: 'nexus.bg.subtle', p: 2, borderRadius: 1 }}>
                      <Typography variant="body2">1 of 3</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box sx={{ bgcolor: 'nexus.bg.subtle', p: 2, borderRadius: 1 }}>
                      <Typography variant="body2">2 of 3</Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <Box sx={{ bgcolor: 'nexus.bg.subtle', p: 2, borderRadius: 1 }}>
                      <Typography variant="body2">3 of 3</Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Demo>
            </DemoGrid>
          </GroupSection>

          {/* ----------------------------------------------------------------- */}
          {/* Inputs (4)                                                         */}
          {/* ----------------------------------------------------------------- */}
          <GroupSection>
            <GroupHeader title="Inputs" count={4} />
            <DemoGrid>
              <Demo label="TextField" hint="default / filled / error / disabled / multiline">
                <TextField label="Name" placeholder="Jane Doe" fullWidth />
                <TextField
                  label="Email"
                  defaultValue="jane@example.com"
                  type="email"
                  fullWidth
                />
                <TextField
                  label="Error state"
                  error
                  helperText="Please enter a valid email"
                  fullWidth
                />
                <TextField label="Disabled" defaultValue="cannot edit" disabled fullWidth />
                <TextField
                  label="Message"
                  multiline
                  rows={3}
                  placeholder="Your message…"
                  fullWidth
                />
              </Demo>

              <Demo label="Checkbox" hint="unchecked / checked / indeterminate / disabled">
                <StateRow>
                  <Checkbox />
                  <Checkbox checked onChange={() => undefined} />
                  <Checkbox indeterminate />
                  <Checkbox disabled />
                  <Checkbox checked disabled />
                </StateRow>
                <StateRow>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Checkbox
                      checked={checkboxChecked}
                      onChange={(_, v) => setCheckboxChecked(v)}
                    />
                    <Typography variant="body2" sx={{ color: 'text.primary' }}>
                      Controlled ({checkboxChecked ? 'checked' : 'unchecked'})
                    </Typography>
                  </Box>
                </StateRow>
              </Demo>

              <Demo label="SegmentedToggle" hint="Monthly/Annual — controlled">
                <SegmentedToggle
                  options={SEGMENT_OPTIONS}
                  value={segmentValue}
                  onChange={setSegmentValue}
                  label="Billing period"
                />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Current value: {segmentValue}
                </Typography>
                <SegmentedToggle
                  options={[
                    { value: 'list', label: 'List' },
                    { value: 'board', label: 'Board' },
                    { value: 'table', label: 'Table' },
                  ]}
                  value="board"
                  onChange={() => undefined}
                  label="View mode"
                />
              </Demo>

              <Demo label="ThemeToggle" hint="sun/moon — flips light/dark via ColorModeContext">
                <StateRow>
                  <ThemeToggle />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Click to toggle the entire page theme (also available in the
                    navbar and the theme bar at the top of this page).
                  </Typography>
                </StateRow>
              </Demo>
            </DemoGrid>
          </GroupSection>

          {/* ----------------------------------------------------------------- */}
          {/* Data-display (6)                                                   */}
          {/* ----------------------------------------------------------------- */}
          <GroupSection>
            <GroupHeader title="Data-display" count={6} />
            <DemoGrid>
              <Demo label="Card" hint="default elevated surface + content variants">
                <Card sx={{ p: 3 }}>
                  <Typography variant="h6" sx={{ color: 'text.primary' }}>
                    Card title
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Card body copy describing the surface.
                  </Typography>
                </Card>
                <Card sx={{ p: 2 }}>
                  <Typography variant="body2" sx={{ color: 'text.primary' }}>
                    Compact card with less padding.
                  </Typography>
                </Card>
              </Demo>

              <Demo label="IconTile" hint="accent-tint bg + each inline icon">
                <StateRow>
                  <IconTile>
                    <TrendingUpIcon />
                  </IconTile>
                  <IconTile>
                    <ShieldCheckIcon />
                  </IconTile>
                  <IconTile>
                    <ChartNetworkFeatureIcon />
                  </IconTile>
                  <IconTile>
                    <CheckCircleIcon />
                  </IconTile>
                </StateRow>
              </Demo>

              <Demo label="InfoListItem" hint="mail / phone / map-pin rows">
                <Stack spacing={2}>
                  <InfoListItem
                    icon={<MailIcon />}
                    label="Email"
                    value="hello@nexus.dev"
                  />
                  <InfoListItem
                    icon={<PhoneCallIcon />}
                    label="Phone"
                    value="+1 (555) 123-4567"
                  />
                  <InfoListItem
                    icon={<MapPinIcon />}
                    label="Office"
                    value="100 Market St, San Francisco, CA"
                  />
                </Stack>
              </Demo>

              <Demo label="StatCard" hint="40px/800 numeral + label, with + without suffix">
                <StateRow>
                  <StatCard value={99} suffix="%" label="Uptime SLA" />
                  <StatCard value={12} suffix="k+" label="Active teams" />
                  <StatCard value={42} label="Integrations" />
                </StateRow>
              </Demo>

              <Demo label="Avatar" hint="image avatar + text fallback">
                <StateRow>
                  <Avatar src={marcusAvatar} alt="Marcus Chen" />
                  <Avatar src={zarahAvatar} alt="Zarah Vance" />
                  <Avatar alt="Liam O'Connor">LO</Avatar>
                  <Avatar alt="Devon Brooks">DB</Avatar>
                </StateRow>
              </Demo>

              <Demo label="AvatarGroup" hint="max=4 with overflow +total">
                <AvatarGroup total={10}>
                  <MuiAvatar src={marcusAvatar} alt="Marcus Chen" />
                  <MuiAvatar src={zarahAvatar} alt="Zarah Vance" />
                  <MuiAvatar src={liamAvatar} alt="Liam O'Connor" />
                  <MuiAvatar src={devonAvatar} alt="Devon Brooks" />
                </AvatarGroup>
              </Demo>
            </DemoGrid>
          </GroupSection>

          {/* ----------------------------------------------------------------- */}
          {/* Marketing (5)                                                      */}
          {/* ----------------------------------------------------------------- */}
          <GroupSection>
            <GroupHeader title="Marketing" count={5} />
            <DemoGrid>
              <Demo label="FeatureCard" hint="3 cards × different icons (hover lift)">
                <FeatureCard
                  icon={<TrendingUpIcon />}
                  title="Real-time analytics"
                  description="Track every event as it happens with sub-second latency."
                />
                <FeatureCard
                  icon={<ShieldCheckIcon />}
                  title="Enterprise security"
                  description="SOC 2 Type II, SAML SSO, and role-based access control."
                />
                <FeatureCard
                  icon={<ChartNetworkFeatureIcon />}
                  title="Connected workflows"
                  description="Pipe events to 40+ destinations with no-code integrations."
                />
              </Demo>

              <Demo label="PricingCard" hint="3 tiers; middle = Popular Choice (2px accent border + badge)">
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
                    gap: 2,
                    alignItems: 'stretch',
                  }}
                >
                  {PRICING_TIERS.map((tier) => (
                    <PricingCard key={tier.id} tier={tier} billing={billing} />
                  ))}
                </Box>
                <SegmentedToggle
                  options={SEGMENT_OPTIONS}
                  value={billing}
                  onChange={(v) => setBilling(v as 'monthly' | 'annual')}
                  label="Billing period for PricingCard"
                />
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Switch the toggle to see Monthly ↔ Annual prices update across all
                  three tiers.
                </Typography>
              </Demo>

              <Demo label="TeamCard" hint="avatar + name + role (no socials per Figma)">
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                    gap: 2,
                  }}
                >
                  {TEAM_MEMBERS.map((member) => (
                    <TeamCard key={member.id} member={member} />
                  ))}
                </Box>
              </Demo>

              <Demo label="TrustedByLogos" hint="6 wordmarks in a static row (no marquee)">
                <TrustedByLogos logos={TRUSTED_BY_LOGOS} />
              </Demo>

              <Demo
                label="ContactForm"
                hint="name/email/message + client-side validation + success toast"
                sx={{ gridColumn: { xs: '1', md: 'span 2' } }}
              >
                <Box sx={{ maxWidth: 480 }}>
                  <ContactForm />
                </Box>
              </Demo>
            </DemoGrid>
          </GroupSection>

          {/* ----------------------------------------------------------------- */}
          {/* Layout (4)                                                         */}
          {/* ----------------------------------------------------------------- */}
          <GroupSection>
            <GroupHeader title="Layout" count={4} />
            <DemoGrid>
              <Demo
                label="Navbar"
                hint="sticky top — also active on this page via PageShell"
                sx={{ gridColumn: { xs: '1', md: 'span 2' } }}
              >
                <Box
                  sx={{
                    borderWidth: 1,
                    borderStyle: 'dashed',
                    borderColor: 'divider',
                    borderRadius: 1,
                    overflow: 'hidden',
                  }}
                >
                  <Navbar />
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  The Navbar above is a live instance (useLocation active-link
                  highlighting works). The same component is sticky at the top of
                  this page via the PageShell wrapper.
                </Typography>
              </Demo>

              <Demo
                label="Footer"
                hint="3 link cols + logo + legal — also active on this page"
                sx={{ gridColumn: { xs: '1', md: 'span 2' } }}
              >
                <Box
                  sx={{
                    borderWidth: 1,
                    borderStyle: 'dashed',
                    borderColor: 'divider',
                    borderRadius: 1,
                    overflow: 'hidden',
                  }}
                >
                  <Footer />
                </Box>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  The Footer above is a live instance with the default content. The
                  same component renders at the bottom of this page via PageShell.
                </Typography>
              </Demo>

              <Demo label="SectionDivider" hint="straight, solid hairline with section margins">
                <Box>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Above
                  </Typography>
                  <SectionDivider />
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Below
                  </Typography>
                </Box>
              </Demo>

              <Demo label="PageShell" hint="wrapper — currently active on this page">
                <NotePanel>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <LogoMark />
                    <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 700 }}>
                      PageShell is active on this page
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    PageShell renders Navbar + &lt;Outlet /&gt; + Footer and is the
                    layout route element in routes.tsx. Rendering it inline here
                    would recurse through the router outlet, so it is documented
                    rather than mounted. The Navbar + Footer demos above show the
                    two pieces PageShell composes.
                  </Typography>
                </NotePanel>
              </Demo>
            </DemoGrid>
          </GroupSection>

          {/* Coverage summary footer */}
          <Box sx={{ mt: 6 }}>
            <SectionDivider />
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 2 }}>
              Coverage: 13 primitives + 4 inputs + 6 data-display + 5 marketing + 4
              layout = 32 components rendered with multiple states in both themes
              (AC-02).
            </Typography>
          </Box>
        </CatalogRoot>
      </Container>
    </Section>
  );
}
