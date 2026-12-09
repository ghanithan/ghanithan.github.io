import type { Metadata } from 'next';
import SignalTrace from '@/components/SignalTrace';
import ContactForm from '@/components/ContactForm';
import { ROLES } from '@/lib/career';

/* The arc in four stops: what I do now, the Rust years, the throughput
   problem, and the boards. `bullet` picks the résumé line to lead with,
   unless the role carries its own `impact` line. */
const SELECTED = [
  { id: 'opsmx', bullet: 0 },
  { id: 'astra', bullet: 0 },
  { id: 'quickplay', bullet: 1 },
  { id: 'handson', bullet: 1 },
];

/* The two that are live and still moving. Everything else is on the résumé. */
const BUILDING = [
  {
    name: 'Rust Tour',
    href: 'https://rust-tour.dev/',
    domain: 'rust-tour.dev',
    note: 'An interactive Rust course that follows The Rust Programming Language: 40 exercises across 5 chapters so far, with around 200 planned. A Monaco editor, a real terminal, and a test suite behind every exercise, so what tells you whether it works is the compiler rather than a quiz.',
  },
  {
    name: 'ArchMD',
    href: 'https://www.archmd.dev/',
    domain: 'archmd.dev',
    note: 'An offline-first PWA for system architects. Live preview, Mermaid diagrams, and it reads and writes your disk directly through the File System Access API. Its MCP server pairs it with Claude Code, so the CLI writes the markdown and ArchMD renders it. Its Mermaid diagrams can be edited by clicking on them, also on their own at diagram.archmd.dev, and its companion, ArchDB at db.archmd.dev, draws GraphQL schemas as graphs. Growing into a curation tool for architecture documentation.',
  },
];

export const metadata: Metadata = {
  title: 'About',
  description:
    'Principal engineer at OpsMx. Architecture and security tooling today, diesel engine ECUs and circuit boards before that. Rust when the choice is mine.',
};

/* This was the home page until the landing page moved to the tools. The
   contact form that used to be all of /about/ sits at the bottom. */
export default function About() {
  const selected = SELECTED.map(({ id, bullet }) => ({
    role: ROLES.find((r) => r.id === id)!,
    bullet,
  }));

  return (
    <>
      <section className="pt-6 pb-10">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight max-w-2xl">
          I started at the register level.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
          The first code I shipped controlled a water pump on a diesel truck engine.
          Since then I have laid out circuit boards and pushed Go services past 60,000
          transactions a second. These days I design systems and then build them, in
          Rust when the choice is mine. The layer keeps changing. The question
          doesn&rsquo;t: what is the machine actually doing?
        </p>
      </section>

      <section className="pb-12">
        <SignalTrace />
      </section>

      <section className="pb-12">
        <h2 className="text-sm font-medium mb-3">Now</h2>
        <div className="prose text-[15px]">
          <p>
            I am a principal engineer at OpsMx, working on how software gets delivered and
            secured. Lately that has meant the architecture underneath it: authentication
            and authorisation, an audit service, and a context service that hands cloud
            security posture to AI agents over MCP. Right now it is performance: why the
            graph database restarts, how it should be sized, and what it takes to get a
            query back in under a couple of seconds.
          </p>
          <p>
            My first six years were embedded systems and automotive software, which is
            where caring about footprint becomes a habit rather than a preference. Since
            then I have worked across most of the stack: solution design, backend, DevOps,
            testing, and enough UI to be useful in the conversation. I would rather inspire
            a team to build something together than monitor them building it.
          </p>
          <p>
            Most of my own time goes to Rust, and most of that goes to the two things
            below. If you are building something interesting, I would like to hear about
            it.
          </p>
        </div>
      </section>

      <section className="pb-12">
        <h2 className="text-sm font-medium mb-4">Building</h2>
        <ul className="list-none p-0 m-0">
          {BUILDING.map((p) => (
            <li key={p.name} className="py-4 border-t" style={{ borderColor: 'var(--rule)' }}>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <a href={p.href} className="font-medium">
                  {p.name}
                </a>
                <span className="font-mono text-xs ml-auto" style={{ color: 'var(--muted)' }}>
                  {p.domain}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed max-w-2xl">{p.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="pb-12">
        <h2 className="text-sm font-medium mb-4">Selected work</h2>
        <ul className="list-none p-0 m-0">
          {selected.map(({ role, bullet }) => (
            <li key={role.id} className="py-4 border-t" style={{ borderColor: 'var(--rule)' }}>
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="font-medium">{role.title}</span>
                <span className="text-sm" style={{ color: 'var(--muted)' }}>
                  {role.org}
                </span>
                <span className="font-mono text-xs ml-auto" style={{ color: 'var(--muted)' }}>
                  {role.period}
                </span>
              </div>
              <p className="mt-2 text-[15px] leading-relaxed max-w-2xl">
                {role.impact ?? role.bullets[bullet]}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">
          <a href="/resume/">The full history</a>
        </p>
      </section>

      <section className="pb-12">
        <h2 className="text-sm font-medium mb-3">Writing</h2>
        <p className="text-[15px] max-w-2xl leading-relaxed">
          Occasional notes on Rust, Go and whatever I am taking apart.{' '}
          <a href="/blog/">Read the blog</a>, or take <a href="/blog/feed.xml">the feed</a>.
        </p>
      </section>

      <section id="contact" className="scroll-mt-6">
        <h2 className="text-sm font-medium mb-3">Get in touch</h2>
        <p className="text-[15px] max-w-2xl leading-relaxed" style={{ color: 'var(--muted)' }}>
          Rust, Go, embedded work, or something you are stuck on. The form goes to my
          inbox. <a href="mailto:ghanithan@gmail.com">Email</a> works too.
        </p>
        <ContactForm />
      </section>
    </>
  );
}
