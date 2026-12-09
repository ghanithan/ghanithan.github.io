import type { IconName } from '@/components/Icon';

export type ToolLink = { label: string; href: string };

export type Tool = {
  name: string;
  /** One line: what it does for the visitor. */
  line: string;
  icon: IconName;
  /** The tool's own logo under public/, used in place of the icon when it has one. */
  logo?: string;
  /** Where "Try it" goes. Omit while the tool is not live yet. */
  href?: string;
  /** Shown in place of "Try it" when there is no href. */
  pending?: string;
  /** True when a model runs inside the tool itself, not just in building it. */
  aiInside?: boolean;
  /** Secondary links, such as a guide or roadmap. */
  extra?: ToolLink[];
};

/**
 * The tools on the landing page, in the order a visitor from Instagram should
 * meet them. Add new ones here; the grid makes room on its own.
 *
 * The fuller list, with the history behind each one, is lib/projects.ts.
 */
export const TOOLS: Tool[] = [
  {
    name: 'Raga Math',
    line: 'Carnatic ragas worked out as maths and played in your browser, with a music AI that continues the melody inside the raga.',
    icon: 'wave',
    href: '/ragamath/',
    aiInside: true,
    extra: [
      { label: 'Guide', href: '/ragamath/guide' },
      { label: 'Roadmap', href: '/ragamath/roadmap' },
    ],
  },
  {
    name: 'How AI works',
    line: 'AI explained with music: a small model in your browser guesses the next note, the way ChatGPT guesses the next word.',
    icon: 'spark',
    href: '/ragamath/how-ai-works',
    aiInside: true,
    extra: [
      { label: 'The rules', href: '/ragamath/ai-harness' },
      { label: 'Playground', href: '/ragamath/how-ai-works?step=7' },
    ],
  },
  {
    name: 'Rust Tour',
    line: 'Learn Rust by writing it: test-driven exercises with a real editor and terminal in the browser.',
    icon: 'code',
    logo: '/logos/rust-tour.png',
    href: 'https://rust-tour.dev/',
  },
  {
    name: 'ArchMD',
    line: 'A Markdown editor for architecture docs, with live diagrams. It pairs with Claude Code over MCP.',
    icon: 'doc',
    logo: '/logos/archmd.svg',
    href: 'https://www.archmd.dev/',
  },
  {
    name: 'ArchMD Diagram',
    line: 'Edit Mermaid flowcharts, state, class and sequence diagrams by clicking on them, while the Mermaid text stays yours.',
    icon: 'grid',
    logo: '/logos/archmd-diagram.svg',
    href: 'https://diagram.archmd.dev/',
    extra: [{ label: 'Guide', href: 'https://diagram.archmd.dev/guide/' }],
  },
  {
    name: 'ArchDB',
    line: 'See a GraphQL schema as a graph, check who can access each type, and export diagrams. Your schema never leaves the browser.',
    icon: 'grid',
    logo: '/logos/archdb.svg',
    href: 'https://db.archmd.dev/',
    aiInside: true,
    extra: [{ label: 'Guide', href: 'https://db.archmd.dev/guide/' }],
  },
  {
    name: 'Lock In',
    line: 'A habit tracker for one fixed four-month stretch. No account, works offline, and your plan never leaves your device.',
    icon: 'grid',
    logo: '/logos/lockin.svg',
    href: 'https://lockin.ghanithan.com/',
  },
];
