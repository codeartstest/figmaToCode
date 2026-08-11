import { describe, it, expect } from 'vitest';
import {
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
} from '../index';
import { renderWithTheme } from '../../../test/test-utils';

describe('IconButton', () => {
  it('renders with aria-label', () => {
    const { getByRole } = renderWithTheme(
      <IconButton aria-label="Settings">S</IconButton>,
    );
    expect(getByRole('button', { name: 'Settings' })).toBeInTheDocument();
  });
});

describe('Link', () => {
  it('renders children', () => {
    const { getByText } = renderWithTheme(<Link href="/test">Test Link</Link>);
    expect(getByText('Test Link')).toBeInTheDocument();
  });
});

describe('Badge', () => {
  it.each(['accent', 'success', 'warning', 'error'] as const)(
    'renders with %s tone',
    (tone) => {
      const { getByText } = renderWithTheme(<Badge tone={tone}>{tone}</Badge>);
      expect(getByText(tone)).toBeInTheDocument();
    },
  );
});

describe('Chip', () => {
  it('renders label', () => {
    const { getByText } = renderWithTheme(<Chip label="Filter" />);
    expect(getByText('Filter')).toBeInTheDocument();
  });
});

describe('Tag', () => {
  it('renders children', () => {
    const { getByText } = renderWithTheme(<Tag>Category</Tag>);
    expect(getByText('Category')).toBeInTheDocument();
  });
});

describe('Tooltip', () => {
  it('renders children', () => {
    const { getByText } = renderWithTheme(
      <Tooltip title="Help">
        <span>?</span>
      </Tooltip>,
    );
    expect(getByText('?')).toBeInTheDocument();
  });
});

describe('Divider', () => {
  it('renders an hr element', () => {
    const { container } = renderWithTheme(<Divider />);
    expect(container.querySelector('hr')).toBeInTheDocument();
  });
});

describe('Eyebrow', () => {
  it('renders text in default mode', () => {
    const { getByText } = renderWithTheme(<Eyebrow>Features</Eyebrow>);
    expect(getByText('Features')).toBeInTheDocument();
  });

  it('renders uppercase when prop is set', () => {
    const { getByText } = renderWithTheme(<Eyebrow uppercase>Features</Eyebrow>);
    expect(getByText('Features')).toBeInTheDocument();
  });
});

describe('SectionHeading', () => {
  it('renders eyebrow, title, and subtitle', () => {
    const { getByText } = renderWithTheme(
      <SectionHeading eyebrow="About" title="Our Team" subtitle="Meet the team" />,
    );
    expect(getByText('About')).toBeInTheDocument();
    expect(getByText('Our Team')).toBeInTheDocument();
    expect(getByText('Meet the team')).toBeInTheDocument();
  });

  it('renders without eyebrow', () => {
    const { getByText } = renderWithTheme(<SectionHeading title="Pricing" />);
    expect(getByText('Pricing')).toBeInTheDocument();
  });

  it('renders with left alignment', () => {
    const { getByText } = renderWithTheme(
      <SectionHeading title="Test" align="left" />,
    );
    expect(getByText('Test')).toBeInTheDocument();
  });

  it('renders with h3 title variant', () => {
    const { getByText } = renderWithTheme(
      <SectionHeading title="Test" titleVariant="h3" />,
    );
    expect(getByText('Test')).toBeInTheDocument();
  });
});

describe('Container', () => {
  it('renders children', () => {
    const { getByText } = renderWithTheme(<Container>Content</Container>);
    expect(getByText('Content')).toBeInTheDocument();
  });
});

describe('Section', () => {
  it('renders with default spacing', () => {
    const { getByText } = renderWithTheme(<Section>Section content</Section>);
    expect(getByText('Section content')).toBeInTheDocument();
  });

  it('renders with sm spacing', () => {
    const { getByText } = renderWithTheme(<Section spacing="sm">SM</Section>);
    expect(getByText('SM')).toBeInTheDocument();
  });

  it('renders with lg spacing', () => {
    const { getByText } = renderWithTheme(<Section spacing="lg">LG</Section>);
    expect(getByText('LG')).toBeInTheDocument();
  });

  it('renders with subtle background', () => {
    const { getByText } = renderWithTheme(<Section bg="subtle">Subtle</Section>);
    expect(getByText('Subtle')).toBeInTheDocument();
  });
});

describe('Grid', () => {
  it('renders children', () => {
    const { getByText } = renderWithTheme(<Grid>Grid item</Grid>);
    expect(getByText('Grid item')).toBeInTheDocument();
  });
});