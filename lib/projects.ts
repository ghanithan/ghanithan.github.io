export type Project = {
  name: string;
  /** Where it runs, or where it is written up. */
  href: string;
  /** Shown next to the name, so the URL is visible without hovering. */
  where: string;
  repo?: string;
  built: string;
  note: string;
  /** Short qualifier, when the link is not a running application. */
  tag?: string;
};

/**
 * Things worth opening. Mostly that means running software, with one
 * exception kept on purpose.
 *
 * A 200 and a sensible title turned out to be no evidence at all: ReflowReader
 * is a header with no reader under it, wishMaker is the untouched SvelteKit
 * starter page, and System-Designs is a collection containing one item. Those
 * are dead ends and stay off. mp3player is also not a running app, but it is
 * the first real thing he built, so it is here and labelled as what it is.
 */
export const PROJECT_SITES: Project[] = [
  {
    name: 'Rust Tour',
    href: 'https://rust-tour.dev/',
    where: 'rust-tour.dev',
    repo: 'https://github.com/ghanithan/rust-tour',
    built: 'Rust',
    note: 'An interactive Rust course following The Rust Programming Language. 40 test-driven exercises across 5 chapters so far, with a Monaco editor and a real terminal, so what tells you whether it works is the compiler rather than a quiz.',
  },
  {
    name: 'ArchMD',
    href: 'https://www.archmd.dev/',
    where: 'archmd.dev',
    built: 'JavaScript',
    note: 'An offline-first PWA for system architects. Live preview, Mermaid diagrams, and direct disk access through the File System Access API. Its MCP server pairs it with Claude Code, so the CLI writes the markdown and ArchMD renders it.',
  },
  {
    name: 'ArchMD Diagram',
    href: 'https://diagram.archmd.dev/',
    where: 'diagram.archmd.dev',
    built: 'TypeScript, Mermaid',
    note: 'A visual editor for Mermaid, split out of ArchMD. Click a box, an arrow or a message to rename it, restyle it, drag a new connection or wrap steps in a loop, in flowcharts, state, class and sequence diagrams. Every edit is a small change to the Mermaid text, which stays the source of truth: the text you get back is the text you wrote, with only that edit in it, and each edit is checked against Mermaid’s own parser. It starts from 27 templates and runs in the browser with nothing uploaded.',
  },
  {
    name: 'ArchDB',
    href: 'https://db.archmd.dev/',
    where: 'db.archmd.dev',
    built: 'TypeScript, React',
    note: 'A GraphQL schema viewer, the companion to ArchMD. It draws a schema as a graph you can explore, finds types by meaning with a small model that runs in the browser, and reads Dgraph @auth rules into a grid of who can query, add, update and delete each type. It knows Apollo Federation, keeps the schema byte for byte as written, and exports PNG, SVG or Mermaid for ArchMD. Open a file and press reload after you change it: the graph catches up and keeps your place. Nothing is uploaded.',
  },
  {
    name: 'Raga Math',
    href: 'https://www.ghanithan.com/ragamath/',
    where: '/ragamath',
    built: 'JavaScript, Magenta.js',
    note: 'Carnatic ragas as maths, played in the browser. The 72 melakarta ragas fall out of a counting formula, rhythms come from Pingala’s Fibonacci-style ways of splitting a tala cycle, and melodies come from patterns like Fibonacci mod 14, the digits of π, or a korvai that lands exactly on beat one. Magenta.js’s MusicRNN can then continue the melody on your own machine, with its notes nudged back into the raga. There is also a page for mixing ragas, and one that draws each raga as a shape on a 12-note clock.',
  },
  {
    name: 'How AI works',
    href: 'https://www.ghanithan.com/ragamath/how-ai-works',
    where: '/ragamath/how-ai-works',
    built: 'JavaScript, Magenta.js',
    note: 'How AI works, shown with music instead of words. A small music model (MusicRNN, about 3.2 million parameters) runs in your browser and guesses the next note, the same way ChatGPT guesses the next word. Seven short steps cover notes as numbers, guessing, temperature, why it drifts off a raga, and the rules that keep it in one, ending in a playground where you write an opening and the AI continues it. A companion page explains those rules step by step.',
  },
  {
    name: 'plnnr',
    href: 'https://www.ghanithan.com/plnnr/',
    where: '/plnnr',
    repo: 'https://github.com/ghanithan/plnnr',
    built: 'Svelte',
    note: 'An offline planner that lives entirely in the browser. Nothing to sign into, nothing kept on a server.',
  },
  {
    name: 'KeyGaurdian',
    href: 'https://www.ghanithan.com/keygaurdian/',
    where: '/keygaurdian',
    built: 'Rust',
    note: 'An open-source password manager written in Rust.',
  },
  {
    name: 'mp3player',
    href: 'https://www.ghanithan.com/mp3player/',
    where: '/mp3player',
    repo: 'https://github.com/ghanithan/mp3player',
    built: 'C++, 2010',
    tag: 'the first one',
    note: 'A console MP3 library manager and playlist editor, written in C++ in my pre-final year of college. The first proper thing I built. It is source and a write-up rather than something to run in a browser, and it still compiles.',
  },
];
