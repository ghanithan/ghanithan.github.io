import Icon from '@/components/Icon';
import { TOOLS } from '@/lib/tools';
import { SOCIAL } from '@/lib/social';

/* Most visitors arrive from Instagram on a phone, so the page leads with what
   they can open, not with the background. The career story lives on /resume/. */

export default function Home() {
  return (
    <>
      {/* 1. What I do */}
      <section className="pt-6 pb-12 sm:pt-10 sm:pb-16">
        <p className="font-mono text-xs uppercase tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
          Building tools
        </p>
        <h1 className="mt-3 text-[2.15rem] sm:text-5xl font-semibold tracking-tight leading-[1.08] max-w-2xl">
          I build useful tools, AI&nbsp;inside and&nbsp;out.
        </h1>
        <p className="mt-5 max-w-xl text-[17px] sm:text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
          Some tools have AI inside, like the music model in Raga Math. All of them are
          built fast with AI. Music, code, video and more, wherever my curiosity goes.
        </p>
        <div className="mt-7">
          <a href="#tools" className="btn btn-lg">
            See the tools
            <Icon name="arrow" size={18} className="self-center" />
          </a>
        </div>
      </section>

      {/* 2. The tools */}
      <section id="tools" className="pb-14 scroll-mt-6">
        <h2 className="text-sm font-medium mb-4">Tools</h2>
        <ul className="list-none p-0 m-0 grid gap-3 sm:grid-cols-2">
          {TOOLS.map((t) => (
            <li key={t.name} className="card flex flex-col">
              <div className="flex items-center gap-3">
                <span className="card-icon">
                  {t.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser
                    <img src={t.logo} alt="" height={22} className="h-[22px] w-auto" />
                  ) : (
                    <Icon name={t.icon} />
                  )}
                </span>
                <h3 className="font-medium text-[17px]">{t.name}</h3>
                {t.aiInside && <span className="tag ml-auto">AI inside</span>}
              </div>
              <p className="mt-3 text-[15px] leading-relaxed flex-1">{t.line}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                {t.href ? (
                  <a href={t.href} className="btn">
                    Try it
                    <Icon name="arrow" size={16} className="self-center" />
                  </a>
                ) : (
                  <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                    {t.pending}
                  </span>
                )}
                {t.extra?.map((l) => (
                  <a key={l.href} href={l.href} className="text-sm">
                    {l.label}
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">
          <a href="/projects/">Everything I have built</a>
        </p>
      </section>

      {/* 3. Follow along: explainers and the AI-edited Reels live on social. */}
      <section className="pb-14">
        <h2 className="text-sm font-medium mb-3">Follow along</h2>
        <p className="text-[15px] leading-relaxed max-w-xl">
          I post short explainers on how AI works and how creators can use it in their
          work. Every Reel is edited by AI, as a daily experiment.
        </p>
        <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
          {SOCIAL.map((s) => (
            <a key={s.href} href={s.href} className="btn justify-center sm:justify-start">
              <Icon name={s.icon} size={18} className="self-center" />
              {s.label}
              <span className="btn-meta">{s.handle}</span>
            </a>
          ))}
        </div>
      </section>

      {/* 4. About me */}
      <section className="pt-8 border-t" style={{ borderColor: 'var(--rule)' }}>
        <h2 className="text-sm font-medium mb-3">About me</h2>
        <div className="prose text-[15px]">
          <p>
            I&rsquo;m Ghanithan. My day job is principal engineer at OpsMx, working on how
            software gets delivered and secured. I started in embedded systems, writing code
            for diesel engine controllers, and have worked across most of the stack since.
            The tools here are what I build in my own time.
          </p>
        </div>
        <p className="mt-3 text-sm flex flex-wrap gap-x-5 gap-y-2">
          <a href="/about/">More about me</a>
          <a href="/resume/">Work history</a>
          <a href="/blog/">Writing</a>
        </p>
      </section>
    </>
  );
}
