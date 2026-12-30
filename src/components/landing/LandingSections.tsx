import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Check,
  Globe,
  LayoutGrid,
  Lightbulb,
  ListChecks,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import { Logo } from '@/components/brand/Logo';

/* ---------------------------------- Logo cloud ---------------------------------- */

const TRUSTED = [
  { name: 'Northwind', className: 'font-black tracking-[-0.04em]' },
  { name: 'LUMEN', className: 'font-semibold tracking-[0.28em]' },
  { name: 'Vertex', className: 'font-bold italic tracking-[-0.03em]' },
  { name: 'orbit', className: 'font-extrabold lowercase tracking-[-0.06em]' },
  { name: 'KANSO', className: 'font-medium tracking-[0.18em]' },
  { name: 'Acme Corp', className: 'font-bold tracking-[-0.02em]' },
];

export function LogoCloud() {
  return (
    <section aria-label="Trusted by teams" className="border-y border-[#f1f1f1] bg-white py-10">
      <div className="mx-auto max-w-[1144px] px-5 sm:px-8">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">
          Trusted by 100,000+ teams around the world
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14">
          {TRUSTED.map((brand) => (
            <span
              key={brand.name}
              className={`text-[19px] text-[#9a9a9a] transition-colors hover:text-[#5c5c5c] ${brand.className}`}
            >
              {brand.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- Features ----------------------------------- */

const FEATURES = [
  {
    title: 'Tasks that keep up with you',
    body: 'Capture work in seconds, then shape it with views, statuses, priorities, and due dates that make sense for your team.',
    icon: ListChecks,
    tile: 'bg-[#f0edff]',
    iconColor: '#6647f0',
    span: 'lg:col-span-3',
    tone: 'bg-white',
    visual: 'list',
  },
  {
    title: 'A Brain that knows your work',
    body: 'Ask what is due, what is in progress, or where to focus next — and get an answer pulled straight from your workspace.',
    icon: Bot,
    tile: 'bg-[#e6f4ff]',
    iconColor: '#0091ff',
    span: 'lg:col-span-3',
    tone: 'bg-[#f7f9ff]',
    visual: 'brain',
  },
  {
    title: 'Boards, lists, and overviews',
    body: 'Switch views without losing context. Drag work across statuses on a board or zoom out to see the whole space.',
    icon: LayoutGrid,
    tile: 'bg-[#fff1e3]',
    iconColor: '#d9730d',
    span: 'lg:col-span-2',
    tone: 'bg-[#fffaf5]',
    visual: 'board',
  },
  {
    title: 'Conversations in context',
    body: 'Talk through the work right next to the task, with comments and files attached where the team can find them.',
    icon: MessageSquare,
    tile: 'bg-[#ffe9f9]',
    iconColor: '#d61bb3',
    span: 'lg:col-span-2',
    tone: 'bg-[#fff8fd]',
    visual: 'chat',
  },
  {
    title: 'Automations that save hours',
    body: 'Let routine updates happen on their own so your team can spend its energy on the work that matters.',
    icon: Zap,
    tile: 'bg-[#e9fbf0]',
    iconColor: '#16a34a',
    span: 'lg:col-span-2',
    tone: 'bg-[#f6fef9]',
    visual: 'flow',
  },
];

function FeatureVisual({ kind }: { kind: string }) {
  if (kind === 'list') {
    return (
      <div className="rounded-2xl border border-line bg-white p-3 shadow-[0_18px_40px_-28px_rgba(32,32,32,0.35)]">
        {[
          { label: 'In Progress', pill: 'bg-[#1090ff] text-white', title: 'Launch the new landing page', color: '#fd9a46' },
          { label: 'Open', pill: 'bg-[#ececec] text-[#646464]', title: 'Review onboarding emails', color: '#0091ff' },
          { label: 'Done', pill: 'bg-[#1ea672] text-white', title: 'Set up team workspace', color: '#8f8f8f' },
        ].map((row) => (
          <div key={row.title} className="flex items-center gap-2 border-b border-[#f4f4f4] py-2 last:border-b-0">
            <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${row.pill}`}>{row.label}</span>
            <span className="min-w-0 flex-1 truncate text-[12px] font-medium text-ink">{row.title}</span>
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: row.color }} />
          </div>
        ))}
      </div>
    );
  }
  if (kind === 'brain') {
    return (
      <div className="space-y-2 rounded-2xl border border-line bg-white p-3 shadow-[0_18px_40px_-28px_rgba(32,32,32,0.35)]">
        <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-3 py-2 text-[12px] font-medium text-white">
          What should I focus on today?
        </div>
        <div className="flex max-w-[92%] gap-2 rounded-2xl rounded-bl-md bg-[#f0edff] px-3 py-2 text-[12px] leading-relaxed text-[#3d2f9e]">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Start with <strong>Launch the new landing page</strong> (urgent, due in 2 days), then review the onboarding emails.
          </span>
        </div>
      </div>
    );
  }
  if (kind === 'board') {
    return (
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { label: 'Open', pill: 'bg-[#ececec] text-[#646464]', cards: ['Audit signup flow', 'Draft release notes'] },
          { label: 'In Progress', pill: 'bg-[#1090ff] text-white', cards: ['Build pricing page'] },
          { label: 'Done', pill: 'bg-[#1ea672] text-white', cards: ['Ship v1.2', 'Team retro'] },
        ].map((col) => (
          <div key={col.label} className="rounded-xl bg-white/80 p-1.5">
            <span className={`inline-block rounded px-1.5 py-0.5 text-[9px] font-semibold ${col.pill}`}>{col.label}</span>
            <div className="mt-1.5 space-y-1">
              {col.cards.map((card) => (
                <div key={card} className="rounded-lg border border-line bg-white px-1.5 py-1 text-[10px] font-medium leading-tight text-ink shadow-sm">
                  {card}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }
  if (kind === 'chat') {
    return (
      <div className="space-y-2 rounded-2xl border border-line bg-white p-3 shadow-[0_18px_40px_-28px_rgba(32,32,32,0.35)]">
        {[
          { who: 'MC', color: '#0091ff', text: 'Hero section is ready for a final look.' },
          { who: 'PS', color: '#fc6d7b', text: 'Launch email draft is linked to the task.' },
          { who: 'AM', color: '#1ea672', text: 'Approved — let’s ship it Thursday.' },
        ].map((msg) => (
          <div key={msg.who} className="flex items-start gap-2">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold text-white" style={{ backgroundColor: msg.color }}>
              {msg.who}
            </span>
            <p className="text-[11px] leading-snug text-muted-ink">{msg.text}</p>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-white px-3 py-3 shadow-[0_18px_40px_-28px_rgba(32,32,32,0.35)]">
      {[
        { icon: Target, label: 'Status → In Progress', color: '#0091ff' },
        { icon: Zap, label: 'Notify assignee', color: '#fd9a46' },
        { icon: Check, label: 'Mark complete', color: '#1ea672' },
      ].map((step, index) => (
        <div key={step.label} className="flex flex-1 items-center gap-1.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg" style={{ backgroundColor: `${step.color}1a`, color: step.color }}>
            <step.icon className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="hidden text-[10px] font-semibold leading-tight text-ink sm:block">{step.label}</span>
          {index < 2 && <ArrowRight className="ml-auto hidden h-3 w-3 text-faint sm:block" aria-hidden="true" />}
        </div>
      ))}
    </div>
  );
}

export function Features() {
  return (
    <section id="product" className="scroll-mt-20 bg-[#fafafa] py-20 sm:py-28">
      <div className="mx-auto max-w-[1144px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-[12px] font-semibold text-muted-ink">
            <Sparkles className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
            Everything in one place
          </span>
          <h2 className="mt-5 font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[50px]">
            Save time and get more done
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[17px] leading-relaxed text-muted-ink">
            Tasks, docs, goals, and conversations live together — so your team stops switching tabs and starts finishing work.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className={`group flex flex-col overflow-hidden rounded-[24px] border border-line p-6 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-34px_rgba(32,32,32,0.35)] sm:p-7 ${feature.tone} ${feature.span}`}
            >
              <div className="flex items-start justify-between gap-4">
                <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${feature.tile}`} style={{ color: feature.iconColor }}>
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-line bg-white/70 px-2.5 py-1 text-[11px] font-medium text-muted-ink">
                  Included free
                </span>
              </div>
              <h3 className="mt-5 font-display text-[22px] font-bold tracking-[-0.025em] text-ink">{feature.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-ink">{feature.body}</p>
              <div className="mt-6 flex-1">
                <FeatureVisual kind={feature.visual} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- Solutions ---------------------------------- */

const SOLUTIONS = [
  {
    title: 'Product & Engineering',
    copy: 'Plan sprints, track launches, and keep specs next to the work. Drag tasks across the board and watch progress roll up automatically.',
    icon: Rocket,
    accent: '#6647f0',
    soft: '#f0edff',
    stat: '2.4x faster launches',
    bullets: ['Sprint boards & backlogs', 'Task dependencies in comments', 'Overview dashboards'],
  },
  {
    title: 'Marketing & Creative',
    copy: 'Run campaigns from brief to publish. Keep feedback, files, and approvals attached to every deliverable.',
    icon: TrendingUp,
    accent: '#fa24ce',
    soft: '#ffe9f9',
    stat: '40% fewer status meetings',
    bullets: ['Campaign calendars', 'Review and approval notes', 'Reusable task templates'],
  },
  {
    title: 'Operations & Teams',
    copy: 'Give every team a single source of truth. Standardize intake, assign owners, and see what is blocked at a glance.',
    icon: Briefcase,
    accent: '#0091ff',
    soft: '#e6f4ff',
    stat: '12 hrs saved per week',
    bullets: ['Shared spaces & views', 'Clear owners and due dates', 'Conversations in context'],
  },
];

export function Solutions() {
  return (
    <section id="solutions" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1144px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="lg:sticky lg:top-24">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-deep">Built for every team</p>
            <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[48px]">
              One platform, shaped around how you work
            </h2>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted-ink">
              Start with a ready-made space, then tailor statuses, views, and people to match your team’s rhythm.
            </p>
            <Link
              href="/app"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Try it in your browser
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="mt-8 flex items-center gap-4 text-[13px] text-muted-ink">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#1ea672]" aria-hidden="true" />
                No credit card
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-brand" aria-hidden="true" />
                Unlimited teammates
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {SOLUTIONS.map((solution) => (
              <article
                key={solution.title}
                className="group rounded-[24px] border border-line bg-white p-6 transition duration-300 hover:border-[#d8d8d8] hover:shadow-[0_24px_60px_-36px_rgba(32,32,32,0.4)] sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl" style={{ backgroundColor: solution.soft, color: solution.accent }}>
                      <solution.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-[21px] font-bold tracking-[-0.02em] text-ink">{solution.title}</h3>
                  </div>
                  <span className="rounded-full px-3 py-1 text-[12px] font-semibold" style={{ backgroundColor: solution.soft, color: solution.accent }}>
                    {solution.stat}
                  </span>
                </div>
                <p className="mt-4 text-[14.5px] leading-relaxed text-muted-ink">{solution.copy}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {solution.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-1.5 text-[13px] font-medium text-body">
                      <Check className="h-4 w-4" style={{ color: solution.accent }} aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- Learn ------------------------------------ */

const GUIDES = [
  {
    tag: 'Guide',
    title: 'How to run a calmer weekly planning ritual',
    read: '6 min read',
    gradient: 'from-[#6647f0] via-[#8f7bff] to-[#4fb9fa]',
    icon: Timer,
  },
  {
    tag: 'Playbook',
    title: 'From scattered tasks to one source of truth',
    read: '8 min read',
    gradient: 'from-[#fa24ce] via-[#fc6d7b] to-[#fd9a46]',
    icon: Lightbulb,
  },
  {
    tag: 'Template',
    title: 'A simple launch checklist your team will use',
    read: '4 min read',
    gradient: 'from-[#0f9f6e] via-[#1ed760] to-[#4fb9fa]',
    icon: BookOpen,
  },
];

export function Learn() {
  return (
    <section id="learn" className="scroll-mt-20 bg-[#fafafa] py-20 sm:py-28">
      <div className="mx-auto max-w-[1144px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-deep">Learn &amp; get inspired</p>
            <h2 className="mt-3 max-w-xl font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[48px]">
              Work smarter with Taskora
            </h2>
          </div>
          <Link
            href="/app"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[14px] font-semibold text-ink transition hover:border-[#d5d5d5] hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            Explore the workspace
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <article key={guide.title} className="group overflow-hidden rounded-[24px] border border-line bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_60px_-38px_rgba(32,32,32,0.45)]">
              <div className={`relative flex h-44 items-end overflow-hidden bg-gradient-to-br p-5 ${guide.gradient}`}>
                <div aria-hidden="true" className="absolute -right-8 -top-10 h-36 w-36 rounded-full border-[18px] border-white/20" />
                <div aria-hidden="true" className="absolute right-12 top-10 h-16 w-16 rounded-2xl bg-white/15 backdrop-blur-sm" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-ink shadow-lg">
                  <guide.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="absolute left-5 top-5 rounded-full bg-black/25 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {guide.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[18px] font-bold leading-snug tracking-[-0.02em] text-ink group-hover:text-brand-deep">
                  {guide.title}
                </h3>
                <p className="mt-3 flex items-center gap-2 text-[13px] text-faint">
                  {guide.read}
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-medium text-body">
                    Read guide
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------ Pricing ----------------------------------- */

const TIERS = [
  {
    name: 'Free Forever',
    price: '$0',
    blurb: 'For individuals and small teams getting organized.',
    features: ['Unlimited tasks', 'List and Board views', 'Comments and attachments', 'Up to 3 spaces'],
    cta: 'Get Started. It’s FREE',
    featured: false,
  },
  {
    name: 'Unlimited',
    price: '$7',
    blurb: 'For growing teams that want more views and history.',
    features: ['Everything in Free', 'Unlimited spaces', 'Overview dashboards', 'Brain workspace insights', 'Priority support'],
    cta: 'Start free trial',
    featured: true,
  },
  {
    name: 'Business',
    price: '$12',
    blurb: 'For organizations running work across many teams.',
    features: ['Everything in Unlimited', 'Advanced automations', 'Team chat channels', 'Onboarding assistance'],
    cta: 'Talk to us',
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1144px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-brand-deep">Pricing</p>
          <h2 className="mt-3 font-display text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[50px]">
            Pricing that scales with your team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-muted-ink">
            Start free and upgrade when you are ready. Every plan includes the workspace you are exploring right now.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {TIERS.map((tier) => (
            <article
              key={tier.name}
              className={`relative flex flex-col rounded-[24px] border p-7 ${
                tier.featured
                  ? 'border-transparent bg-[#202020] text-white shadow-[0_36px_80px_-40px_rgba(32,32,32,0.7)]'
                  : 'border-line bg-white text-ink'
              }`}
            >
              {tier.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-[linear-gradient(100deg,#fa24ce,#7b68ee,#0091ff)] px-3 py-1 text-[11px] font-bold text-white">
                  Most popular
                </span>
              )}
              <h3 className={`font-display text-[18px] font-bold tracking-[-0.02em] ${tier.featured ? 'text-white' : 'text-ink'}`}>
                {tier.name}
              </h3>
              <p className={`mt-1 pr-16 text-[13px] leading-relaxed ${tier.featured ? 'text-white/65' : 'text-muted-ink'}`}>
                {tier.blurb}
              </p>
              <div className="mt-6 flex items-end gap-1.5">
                <span className="font-display text-[46px] font-extrabold leading-none tracking-[-0.045em]">
                  {tier.price}
                </span>
                <span className={`pb-1 text-[13px] ${tier.featured ? 'text-white/60' : 'text-faint'}`}>
                  per member / month
                </span>
              </div>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-[14px]">
                    <span
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                        tier.featured ? 'bg-white/15 text-[#b6b6ff]' : 'bg-[#e9f9f0] text-[#16a34a]'
                      }`}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className={tier.featured ? 'text-white/85' : 'text-body'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/app"
                className={`mt-8 inline-flex items-center justify-center rounded-xl px-4 py-3 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                  tier.featured
                    ? 'bg-white text-ink hover:bg-cloud'
                    : 'bg-[#f0f0f0] text-ink hover:bg-[#e6e6e6]'
                }`}
              >
                {tier.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------ CTA band ---------------------------------- */

export function CtaBand() {
  return (
    <section id="enterprise" className="scroll-mt-20 bg-white px-5 pb-20 sm:px-8 sm:pb-24">
      <div className="relative mx-auto max-w-[1144px] overflow-hidden rounded-[32px] bg-[#0d0d0f] px-6 py-16 text-center text-white sm:px-12 sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#6647f0]/45 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-[#fa24ce]/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-semibold text-white/85">
            <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
            Your workspace is ready
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl font-display text-[36px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[54px]">
            Ready to bring your work together?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] leading-relaxed text-white/70">
            Open Taskora and explore a live workspace — tasks, boards, comments, files, chat, and Brain are already waiting.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/app"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-ink transition hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0f] sm:w-auto"
            >
              Get Started. It’s FREE
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/app"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:w-auto"
            >
              Open workspace
            </Link>
          </div>
          <p className="mt-4 text-[12px] text-white/50">Free forever. No credit card required.</p>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------- Footer ----------------------------------- */

const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: ['Task management', 'Boards', 'Overviews', 'Brain', 'Chat', 'Integrations'],
  },
  {
    heading: 'Solutions',
    links: ['Product teams', 'Marketing', 'Operations', 'Startups', 'Agencies', 'Remote teams'],
  },
  {
    heading: 'Resources',
    links: ['Guides', 'Templates', 'Help center', 'API docs', 'Community', 'Status'],
  },
  {
    heading: 'Company',
    links: ['About Taskora', 'Careers', 'Contact us', 'Security', 'Partners', 'Press'],
  },
];

export function LandingFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-[1144px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Logo markClassName="h-7 w-7" wordmarkClassName="text-[22px]" />
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-muted-ink">
              One connected workspace where teams plan, track, and ship their best work together.
            </p>
            <div className="mt-5 flex items-center gap-2">
              {[Globe, MessageSquare, Users].map((Icon, index) => (
                <span
                  key={index}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted-ink transition hover:border-[#d5d5d5] hover:text-ink"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-[13px] font-bold text-ink">{column.heading}</h3>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="/app" className="text-[13px] text-muted-ink transition hover:text-ink">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-[12px] text-faint sm:flex-row sm:items-center">
          <p>© 2026 Taskora, Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <span className="transition hover:text-ink">Privacy Policy</span>
            <span className="transition hover:text-ink">Terms of Service</span>
            <span className="transition hover:text-ink">Cookie Settings</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#1ed760]" />
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
